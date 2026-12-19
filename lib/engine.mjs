// Local-only review. npm starts the server/CLI in the owner-controlled app directory.
// Capture that cwd once: a bundled module URL may point into .next. No request, env override,
// report field, or scan argument selects a root. Validate the anchor on connect, not on import.
import * as fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const APP = process.cwd();
const INPUT = path.join(APP, 'monitored');
const STATE = path.join(APP, '.state');
const DB = path.join(STATE, 'review.sqlite');
const VERSION = 'literal-settings/2+npm-audit/1'; // Invalidates cached hits, not schema v1 or historical finding IDs.
const AUDIT = 'npm-audit-v2';
export const intervalSeconds = 10;
const HISTORY = 32, ENTRIES = 2048, FILES = 512, DEPTH = 12;
const FILE_BYTES = 512 * 1024, TOTAL_BYTES = 8 * 1024 * 1024, FINDINGS = 1024;
const languages = new Map(Object.entries({ '.js':'js', '.jsx':'js', '.ts':'js', '.tsx':'js', '.mjs':'js', '.cjs':'js', '.py':'py', '.json':'json' }));
const hash = value => createHash('sha256').update(value).digest('hex');
const cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function check(ok, message) { if (!ok) throw new Error(message); }
const stat = p => fs.lstatSync(p, { bigint:true });
const sameNode = (a, b) => a.dev === b.dev && a.ino === b.ino;
const sameStamp = (a, b) => sameNode(a, b) && a.ctimeNs === b.ctimeNs && a.mtimeNs === b.mtimeNs && a.size === b.size;
const plainFile = s => s.isFile() && !s.isSymbolicLink() && s.nlink === 1n;
function verifyPath(p, directory, s = stat(p)) {
  check(directory ? s.isDirectory() && !s.isSymbolicLink() : plainFile(s), 'Unsafe filesystem entry.');
  check(path.relative(p, fs.realpathSync.native(p)) === '', 'Path is redirected.');
  return s;
}
function privateMode(s) {
  // Windows inherits the app owner's ACL; POSIX also enforces owner-only mode here.
  if (process.platform !== 'win32') check(s.uid === BigInt(process.geteuid()) && (s.mode & 0o077n) === 0n, 'State must be owner-private.');
}
function safeName(name) {
  check(/^[A-Za-z0-9._ -]{1,120}$/.test(name) && !/[. ]$/.test(name) &&
    !/^(?:aux|con|prn|nul|com[0-9]|lpt[0-9])(?:\.|$)/i.test(name), 'Non-portable or unsafe entry name.');
}
function stateFiles() {
  const dir = fs.opendirSync(STATE);
  try {
    let ent;
    while ((ent = dir.readSync())) {
      check(ent.name === 'review.sqlite' || ent.name === 'review.sqlite-journal', 'Unexpected private state entry.');
      try { privateMode(verifyPath(path.join(STATE, ent.name), false)); }
      catch (err) { // Another transaction may just have unlinked its rollback journal.
        if (!(err.code === 'ENOENT' && ent.name.endsWith('-journal'))) throw err;
      }
    }
  } finally { dir.closeSync(); }
}
function verifyApp() {
  verifyPath(APP, true);
  check(path.basename(APP) === 'scopesight-console', 'Unexpected app directory.');
  const manifest = path.join(APP, 'package.json');
  const s = verifyPath(manifest, false);
  check(s.size <= BigInt(FILE_BYTES), 'App manifest too large.');
  const bytes = readBytes(manifest, s);
  let pkg;
  try { pkg = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(bytes)); }
  catch { throw new Error('Invalid app manifest.'); }
  check(pkg?.name === 'scopesight-console', 'Unexpected app manifest.');
}
function connect(write) {
  verifyApp();
  // Only writers bootstrap private state. ENOENT is empty; unsafe or unreadable state is an error.
  if (write) {
    try { fs.mkdirSync(STATE, { mode:0o700 }); } catch (e) { if (e.code !== 'EEXIST') throw e; }
  }
  const dir = fs.lstatSync(STATE, { bigint:true, throwIfNoEntry:false });
  if (!dir && !write) return null;
  privateMode(verifyPath(STATE, true, dir));
  stateFiles();
  if (write) {
    try { fs.closeSync(fs.openSync(DB, 'wx', 0o600)); } catch (e) { if (e.code !== 'EEXIST') throw e; }
  }
  const file = fs.lstatSync(DB, { bigint:true, throwIfNoEntry:false });
  if (!file && !write) return null;
  privateMode(verifyPath(DB, false, file));
  const db = new DatabaseSync(DB, { timeout:5000, allowExtension:false, readOnly:!write });
  try {
    check(sameNode(dir, verifyPath(STATE, true)) && sameNode(file, verifyPath(DB, false)), 'State moved during open.');
    db.exec('PRAGMA trusted_schema=OFF; PRAGMA synchronous=FULL; PRAGMA temp_store=MEMORY');
    check(db.prepare('PRAGMA journal_mode').get().journal_mode === 'delete', 'Unexpected journal mode.');
    return db;
  } catch (e) { db.close(); throw e; }
}
function transaction(write, fn) {
  const db = connect(write);
  if (!db) return null; // Read before the first writer created state.
  try {
    db.exec(write ? 'BEGIN IMMEDIATE' : 'BEGIN');
    const value = fn(db);
    db.exec('COMMIT');
    return value;
  } finally { db.close(); } // Closing a connection rolls back any unfinished transaction.
}
function schema(db, initialize) {
  const { user_version:v } = db.prepare('PRAGMA user_version').get();
  if (v === 1) return true;
  check(v === 0 && !db.prepare('SELECT 1 FROM sqlite_schema LIMIT 1').get(), 'Unknown state schema.');
  if (!initialize) return false;
  db.exec(`CREATE TABLE runs(id INTEGER PRIMARY KEY, at TEXT NOT NULL, trigger TEXT NOT NULL,
    baseline INTEGER NOT NULL, files INTEGER NOT NULL, analyzed INTEGER NOT NULL, open INTEGER NOT NULL,
    addedFiles INTEGER NOT NULL, modifiedFiles INTEGER NOT NULL, removedFiles INTEGER NOT NULL,
    newFindings INTEGER NOT NULL, clearedFindings INTEGER NOT NULL) STRICT;
    CREATE TABLE current(id INTEGER PRIMARY KEY CHECK(id=1), version TEXT NOT NULL, files TEXT NOT NULL,
    cache TEXT NOT NULL, findings TEXT NOT NULL, changes TEXT NOT NULL, findingChanges TEXT NOT NULL) STRICT;
    CREATE TABLE watcher(id INTEGER PRIMARY KEY CHECK(id=1), lastSeen TEXT NOT NULL) STRICT;
    PRAGMA user_version=1`);
  return true;
}

// Take bounded descriptor reads, not readFileSync: a growing file cannot exceed its checked budget.
function readBytes(p, original) {
  const flags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
  const fd = fs.openSync(p, flags);
  try {
    const before = fs.fstatSync(fd, { bigint:true });
    check(plainFile(before) && sameStamp(original, before), 'Input changed before reading.');
    const bytes = Buffer.alloc(Number(before.size));
    let n = 0;
    while (n < bytes.length) {
      const count = fs.readSync(fd, bytes, n, bytes.length - n, null);
      check(count > 0, 'Input shrank during read.'); n += count;
    }
    const after = fs.fstatSync(fd, { bigint:true });
    check(plainFile(after) && sameStamp(before, after), 'Input changed during read.');
    return bytes;
  } finally { fs.closeSync(fd); }
}
function walk(visit) {
  const stamps = []; let entries = 0, files = 0, total = 0;
  function descend(p, rel, depth) {
    check(depth <= DEPTH, 'Directory depth limit exceeded.');
    stamps.push([p, true, verifyPath(p, true)]);
    const dir = fs.opendirSync(p), names = [];
    try {
      let ent;
      while ((ent = dir.readSync())) {
        check(++entries <= ENTRIES, 'Entry limit exceeded.'); safeName(ent.name); names.push(ent.name);
      }
    } finally { dir.closeSync(); }
    for (const name of names.sort(cmp)) {
      const r = rel ? `${rel}/${name}` : name;
      const full = path.join(INPUT, r);
      check(r.length <= 320 && path.relative(INPUT, full).split(path.sep).join('/') === r, 'Unsafe relative path.');
      const s = stat(full);
      if (s.isDirectory() && !s.isSymbolicLink()) { descend(full, r, depth + 1); continue; }
      verifyPath(full, false, s); // Refuse links and special files even when their extension is unsupported.
      stamps.push([full, false, s]);
      const lang = name.endsWith('.npm-audit.json') ? AUDIT : languages.get(path.extname(name).toLowerCase());
      if (!lang) continue;
      check(++files <= FILES && s.size <= BigInt(FILE_BYTES), 'File count or size limit exceeded.');
      total += Number(s.size); check(total <= TOTAL_BYTES, 'Total input size limit exceeded.');
      visit(r, lang, readBytes(full, s));
    }
  }
  descend(INPUT, '', 0);
  for (const [p, directory, before] of stamps) {
    check(sameStamp(before, verifyPath(p, directory)), 'Input tree changed during scan.');
  }
}

const rules = {
  'tls-peer-check': ['TLS peer verification disabled', 'high', 'Remove the false override and configure a trusted CA for the connection.'],
  'tls-process-check': ['Process-wide TLS verification disabled', 'high', 'Remove the NODE_TLS_REJECT_UNAUTHORIZED override and trust the required CA explicitly.'],
  'tls-requests-check': ['Requests certificate verification disabled', 'high', 'Keep verification enabled or pass a trusted CA bundle.'],
  'cookie-secure': ['Secure cookie flag disabled', 'medium', 'Set the secure flag for cookies transmitted over HTTPS.'],
  'cookie-httponly': ['HttpOnly cookie flag disabled', 'medium', 'Set HttpOnly on session cookies so client scripts cannot read them.'],
};
const words = new Set(('cookie cookieOptions secure httpOnly rejectUnauthorized false NODE_TLS_REJECT_UNAUTHORIZED process env 0 '+
  'requests get post put patch delete head options request verify False SESSION_COOKIE_SECURE CSRF_COOKIE_SECURE SESSION_COOKIE_HTTPONLY').split(' '));
const httpMethods = new Set('get post put patch delete head options request'.split(' '));
const django = new Map([['SESSION_COOKIE_SECURE','cookie-secure'],['CSRF_COOKIE_SECURE','cookie-secure'],['SESSION_COOKIE_HTTPONLY','cookie-httponly']]);
const idStart = /[A-Za-z_$]/, idPart = /[A-Za-z0-9_$]/;
// This is a literal matcher, not a language parser. Discard comment bodies and opaque strings.
// Tokens keep only fixed vocabulary and line numbers; source text never enters the database.
function tokens(text, lang) {
  const out = []; let i = 0, line = 1;
  function emit(v, n) { check(out.length < 65536, 'Token limit exceeded.'); out.push({v, line:n}); }
  while (i < text.length) {
    const c = text[i], n = line;
    if (/\s/.test(c)) { if (c === '\n') line++; i++; continue; }
    if ((lang === 'py' && c === '#') || (lang === 'js' && text.startsWith('//', i))) {
      const end = text.indexOf('\n', i); i = end < 0 ? text.length : end; continue;
    }
    if (lang === 'js' && text.startsWith('/*', i)) {
      i += 2; while (i < text.length && !text.startsWith('*/', i)) if (text[i++] === '\n') line++;
      i += 2; continue;
    }
    if (c === '"' || c === "'" || (lang === 'js' && c === '`')) {
      const quote = lang === 'py' && text.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
      i += quote.length; const start = i;
      while (i < text.length && !text.startsWith(quote, i)) {
        if (text[i] === '\\' && i+1 < text.length) i++;
        if (text[i++] === '\n') line++;
      }
      const word = i-start <= 32 && i < text.length && quote.length === 1 && c !== '`' ? text.slice(start, i) : '';
      emit(words.has(word) ? `q:${word}` : '?', n); i += quote.length; continue;
    }
    if (idStart.test(c) || /[0-9]/.test(c)) {
      const start = i++; while (i < text.length && idPart.test(text[i])) i++;
      const word = i-start <= 32 ? text.slice(start, i) : ''; emit(words.has(word) ? word : '?', n); continue;
    }
    emit(c, n); i++;
  }
  return out;
}
function analyze(bytes, lang) {
  let text = new TextDecoder('utf-8', {fatal:true}).decode(bytes).replace(/\r\n?/g, '\n');
  check(!text.includes('\0'), 'Unsupported binary input.');
  const ts = tokens(text, lang); const at = i => ts[i]?.v;
  const key = i => (at(i) ?? '').replace(/^q:/, '');
  const stack = [], hits = [];
  function hit(rule, line) { check(hits.length < FINDINGS, 'Finding limit exceeded.'); hits.push([rule, line]); }
  for (let i=0; i<ts.length; i++) {
    const {v,line} = ts[i], prev = at(i-1), top = stack.at(-1);
    if (v === '{' || v === '[' || v === '(') {
      check(stack.length < 256, 'Nesting limit exceeded.');
      const cookie = v === '{' && prev === ':' && ['cookie','cookieOptions'].includes(key(i-2));
      const request = v === '(' && at(i-3) === 'requests' && at(i-2) === '.' && httpMethods.has(prev);
      stack.push({v,cookie,request}); continue;
    }
    if (v === '}' || v === ']' || v === ')') {
      if (top?.v === ({'}':'{',']':'[',')':'('})[v]) stack.pop(); else stack.length = 0;
      continue;
    }
    if (lang !== 'py' && top?.v === '{' && (prev === '{' || prev === ',') && at(i+1) === ':' && [',','}'].includes(at(i+3))) {
      const k = key(i), val = at(i+2);
      if (k === 'rejectUnauthorized' && val === 'false') hit('tls-peer-check', line);
      if (k === 'NODE_TLS_REJECT_UNAUTHORIZED' && val === 'q:0') hit('tls-process-check', line);
      if (top.cookie && val === 'false' && k === 'secure') hit('cookie-secure', line);
      if (top.cookie && val === 'false' && k === 'httpOnly') hit('cookie-httponly', line);
    }
    if (lang === 'js' && v === 'process' && prev !== '.' && at(i+1) === '.' && at(i+2) === 'env' && at(i+3) === '.' &&
      at(i+4) === 'NODE_TLS_REJECT_UNAUTHORIZED' && at(i+5) === '=' && at(i+6) === 'q:0' &&
      (at(i+7) === ';' || at(i+7) === '}' || !ts[i+7])) hit('tls-process-check', line);
    if (lang === 'py' && top?.request && (prev === '(' || prev === ',') && v === 'verify' && at(i+1) === '=' &&
      at(i+2) === 'False' && [',',')'].includes(at(i+3))) hit('tls-requests-check', line);
    if (lang === 'py' && django.has(v) && (!ts[i-1] || ts[i-1].line < line) && at(i+1) === '=' && at(i+2) === 'False' &&
      (!ts[i+3] || ts[i+3].line > ts[i+2].line || at(i+3) === ';')) hit(django.get(v), line);
  }
  return hits;
}

// Owner CI may place a completed *.npm-audit.json under monitored/. This is data, never
// a command or a location to fetch. A recognized report cannot fall back to literal scanning.
const auditSeverities = new Set(['info', 'low', 'moderate', 'high', 'critical']);
const isRecord = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const packageName = x => typeof x === 'string' && x.length <= 214 &&
  /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(x);
function auditCheck(ok) { check(ok, 'Invalid or over-limit npm audit v2 report.'); }

function parseAudit(bytes) {
  try {
    const text = new TextDecoder('utf-8', {fatal:true, ignoreBOM:true}).decode(bytes);
    // Bound nesting before JSON.parse's reviver. Reject duplicate (including escaped) keys:
    // otherwise a second vulnerabilities/via field could silently erase reported evidence.
    // This pass guards structure only; the native parser enforces the full JSON grammar.
    const stack = []; let items = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '{' || c === '[') {
        auditCheck(stack.length < 32 && ++items <= 65536);
        stack.push(c === '{' ? new Set() : null);
      } else if (c === '}' || c === ']') {
        auditCheck(stack.length && (stack.pop() === null) === (c === ']'));
      } else if (c === ',') {
        auditCheck(++items <= 65536);
      } else if (c === '"') {
        const start = i++;
        while (i < text.length && text[i] !== '"') { if (text[i] === '\\') i++; i++; }
        auditCheck(i < text.length);
        let j = i + 1;
        while (' \t\r\n'.includes(text[j]) && j < text.length) j++;
        if (text[j] === ':') {
          const keys = stack.at(-1), key = JSON.parse(text.slice(start, i + 1));
          auditCheck(keys && !keys.has(key)); keys.add(key);
        }
      }
    }
    auditCheck(!stack.length);
    return JSON.parse(text, (key, value, ctx) => {
      if (typeof value === 'number') {
        auditCheck(Number.isFinite(value));
        // Require decimal integer tokens for identifiers/version: JS rounds some fractions to integers.
        if (key === 'source' || key === 'auditReportVersion') auditCheck(/^\d+$/.test(ctx.source));
      }
      return value;
    });
  } catch { throw new Error('Invalid or over-limit npm audit v2 report.'); } // Never echo JSON parser excerpts.
}
function auditHits(bytes) {
  const report = parseAudit(bytes);
  auditCheck(isRecord(report) && report.auditReportVersion === 2 && !Object.hasOwn(report, 'error') && isRecord(report.vulnerabilities));
  const entries = Object.entries(report.vulnerabilities), hits = [];
  auditCheck(entries.length <= 1024);
  let examined = 0;
  for (const [pkg, record] of entries) {
    auditCheck(packageName(pkg) && isRecord(record) && Array.isArray(record.via) &&
      (!Object.hasOwn(record, 'name') || record.name === pkg) &&
      (!Object.hasOwn(record, 'severity') || auditSeverities.has(record.severity)));
    examined += record.via.length; auditCheck(examined <= 4096);
    const seen = new Map();
    for (const via of record.via) {
      // A string names a transitive/metavulnerability reference, not a direct advisory.
      // isDirect describes the dependency relationship to the project, not advisory provenance.
      if (typeof via === 'string') { auditCheck(packageName(via)); continue; }
      auditCheck(isRecord(via) && Number.isSafeInteger(via.source) && via.source > 0 && auditSeverities.has(via.severity) &&
        (!Object.hasOwn(via, 'name') || via.name === pkg) && (!Object.hasOwn(via, 'dependency') || via.dependency === pkg));
      if (seen.has(via.source)) { auditCheck(seen.get(via.source) === via.severity); continue; }
      seen.set(via.source, via.severity);
      auditCheck(hits.length < FINDINGS);
      hits.push([pkg, via.source, via.severity]); // The only report values permitted in cache or findings.
    }
  }
  return hits.sort((a,b) => cmp(a[0],b[0]) || a[1]-b[1]);
}
function auditFinding(p, [pkg, source, priority]) {
  const rule = 'npm-audit-advisory', ref = `${pkg} (advisory ${source})`;
  return {id:hash(JSON.stringify([p,rule,pkg,source])), rule, path:p, line:null, priority, confidence:'source-reported',
    title:`${ref} reported by supplied audit`,
    advice:`Check ${ref} against the deployed dependency tree. The supplied audit does not establish runtime applicability.`};
}

export function runScan(trigger = 'manual') {
  check(typeof trigger === 'string' && /^[a-z][a-z0-9_-]{0,31}$/.test(trigger), 'Invalid scan trigger.');
  return transaction(true, db => {
    schema(db, true);
    const old = db.prepare('SELECT version, files, cache, findings FROM current WHERE id=1').get();
    const baseline = !old, sameVersion = old?.version === VERSION;
    const previous = new Map(old ? JSON.parse(old.files) : []);
    const priorCache = new Map(sameVersion ? JSON.parse(old.cache) : []);
    const priorFindings = old ? JSON.parse(old.findings) : [];
    const files = new Map(), cache = new Map(), findings = [], changes = [];
    let analyzed = 0;
    walk((p, lang, bytes) => {
      const k = `${lang}:${hash(bytes)}`; files.set(p,k);
      if (!previous.has(p)) changes.push({kind:'added', path:p});
      else if (previous.get(p) !== k) changes.push({kind:'modified', path:p});
      let hits = cache.get(k) ?? priorCache.get(k);
      if (!hits) { hits = lang === AUDIT ? auditHits(bytes) : analyze(bytes,lang); analyzed++; }
      cache.set(k,hits);
      check(findings.length + hits.length <= FINDINGS, 'Finding limit exceeded.');
      if (lang === AUDIT) {
        for (const hit of hits) findings.push(auditFinding(p, hit));
        return;
      }
      const occurrence = new Map();
      for (const [rule,line] of hits) {
        const n = 1 + (occurrence.get(rule) ?? 0); occurrence.set(rule,n);
        const id = hash(JSON.stringify([p,rule,n]));
        const [title,priority,advice] = rules[rule];
        findings.push({id, rule, title, path:p, line, priority, confidence:'high', advice});
      }
    });
    for (const p of previous.keys()) if (!files.has(p)) changes.push({kind:'removed', path:p});
    const at = new Date().toISOString();
    if (trigger === 'watcher') db.prepare('INSERT OR REPLACE INTO watcher VALUES(1,?)').run(at);
    if (!baseline && sameVersion && !changes.length) return {changed:false,runId:null};
    changes.sort((a,b) => cmp(a.path,b.path));
    findings.sort((a,b) => cmp(a.path,b.path) || a.line-b.line || cmp(a.rule,b.rule));
    const priorIds = new Set(priorFindings.map(f=>f.id)), ids = new Set(findings.map(f=>f.id));
    const added = findings.filter(f=>!priorIds.has(f.id)), cleared = priorFindings.filter(f=>!ids.has(f.id));
    const delta = [...added.map(f=>({kind:'added',...f})), ...cleared.map(f=>({kind:'cleared',...f}))];
    const count = kind => changes.filter(c=>c.kind === kind).length;
    const result = db.prepare(`INSERT INTO runs(at,trigger,baseline,files,analyzed,open,addedFiles,modifiedFiles,
      removedFiles,newFindings,clearedFindings) VALUES (?,?,?,?,?,?,?,?,?,?,?)`).run(at,trigger,Number(baseline),files.size,
      analyzed,findings.length,count('added'),count('modified'),count('removed'),added.length,cleared.length);
    const runId = Number(result.lastInsertRowid);
    db.prepare('INSERT OR REPLACE INTO current VALUES(1,?,?,?,?,?,?)').run(VERSION,JSON.stringify([...files]),
      JSON.stringify([...cache]),JSON.stringify(findings),JSON.stringify(changes),JSON.stringify(delta));
    db.prepare('DELETE FROM runs WHERE id <= ?').run(runId-HISTORY);
    return {changed:true,runId};
  });
}
function statusSnapshot() {
  return transaction(false, db => {
    if (!schema(db,false)) return null;
    const history = db.prepare('SELECT * FROM runs ORDER BY id DESC LIMIT ?').all(HISTORY).map(r=>({...r,baseline:Boolean(r.baseline)}));
    if (!history.length) return null;
    const row = db.prepare('SELECT findings,changes,findingChanges FROM current WHERE id=1').get();
    const lastSeen = db.prepare('SELECT lastSeen FROM watcher WHERE id=1').get()?.lastSeen ?? null;
    return {latest:history[0], history, findings:JSON.parse(row.findings), changes:JSON.parse(row.changes),
      findingChanges:JSON.parse(row.findingChanges), watcher:{lastSeen,intervalSeconds}};
  });
}
export function getStatus() {
  return statusSnapshot() ?? {latest:null, history:[], findings:[], changes:[], findingChanges:[],
    watcher:{lastSeen:null,intervalSeconds}}; // A GET never starts a scan or updates the heartbeat.
}
