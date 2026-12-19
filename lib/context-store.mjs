// Fixed local paths only. Readers never create the directory, database, or schema.
import * as fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const appRoot = process.cwd();
const dir = path.join(appRoot, '.context');
const file = path.join(dir, 'history.sqlite');
const maxDB = 1024 * 1024;
const stat = p => fs.lstatSync(p, { bigint: true });
const stamp = s => [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join(':');
function requireSafe(ok) { if (!ok) throw new Error('Unsafe local context state.'); }

function checkedPath(p, directory, max = 0) {
  const s = stat(p);
  requireSafe(directory ? s.isDirectory() : s.isFile() && s.nlink === 1n && s.size <= max);
  requireSafe(path.relative(p, fs.realpathSync.native(p)) === ''); // Includes ancestor redirects/junctions.
  return s;
}
export function fileStamp(p, max) { return stamp(checkedPath(p, false, max)); }

// Bound the allocation even if a producer grows/replaces the file during the read.
export function boundedText(p, max, expected = fileStamp(p, max)) {
  const flags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
  const fd = fs.openSync(p, flags);
  try {
    const s = fs.fstatSync(fd, { bigint: true });
    requireSafe(s.isFile() && s.nlink === 1n && s.size <= max && stamp(s) === expected);
    const bytes = Buffer.alloc(Number(s.size));
    for (let n = 0; n < bytes.length;) {
      const got = fs.readSync(fd, bytes, n, bytes.length - n, null);
      requireSafe(got > 0);
      n += got;
    }
    requireSafe(stamp(fs.fstatSync(fd, { bigint: true })) === expected && fileStamp(p, max) === expected);
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } finally { fs.closeSync(fd); }
}

let verifiedManifest;
function checkApp() {
  requireSafe(!appRoot.startsWith('\\\\') && !appRoot.startsWith('//'));
  checkedPath(appRoot, true);
  const manifest = path.join(appRoot, 'package.json');
  const signature = fileStamp(manifest, 65536);
  if (signature !== verifiedManifest) {
    requireSafe(JSON.parse(boundedText(manifest, 65536, signature)).name === 'scopesight-console');
    verifiedManifest = signature;
  }
}
function privatePath(p, directory) {
  const s = checkedPath(p, directory, maxDB);
  // On Windows the private directory inherits the console owner's ACL.
  if (process.platform !== 'win32') requireSafe(s.uid === BigInt(process.geteuid()) && (s.mode & 0o077n) === 0n);
  return s;
}
function ifExists(action) {
  try { return action(); } catch (e) { if (e.code !== 'ENOENT') throw e; }
}
function createOnce(action) {
  try { action(); } catch (e) { if (e.code !== 'EEXIST') throw e; }
}
function sameNode(a, b) { return a.dev === b.dev && a.ino === b.ino; }

export function withStore(write, operation) {
  checkApp();
  if (write) createOnce(() => fs.mkdirSync(dir, { mode: 0o700 }));
  const folder = privatePath(dir, true);
  // Only a rollback journal is expected. It can disappear as another writer commits.
  ifExists(() => privatePath(file + '-journal', false));
  for (const suffix of ['-wal', '-shm']) requireSafe(!ifExists(() => stat(file + suffix)));
  if (write) createOnce(() => fs.closeSync(fs.openSync(file, 'wx', 0o600)));
  const original = privatePath(file, false);
  const db = new DatabaseSync(file, { readOnly: !write, allowExtension: false });
  try {
    requireSafe(sameNode(folder, privatePath(dir, true)) && sameNode(original, privatePath(file, false)));
    db.exec('PRAGMA busy_timeout = 3000; PRAGMA trusted_schema = OFF; PRAGMA temp_store = MEMORY');
    requireSafe(db.prepare('PRAGMA journal_mode').get().journal_mode === 'delete');
    if (write) db.exec('PRAGMA synchronous = FULL');
    db.exec(write ? 'BEGIN IMMEDIATE' : 'BEGIN');
    const version = db.prepare('PRAGMA user_version').get().user_version;
    if (version !== 1) {
      requireSafe(write && version === 0 && !db.prepare('SELECT 1 FROM sqlite_schema LIMIT 1').get());
      db.exec(`CREATE TABLE snapshots (
        id INTEGER PRIMARY KEY, at TEXT NOT NULL, date TEXT NOT NULL, names INTEGER NOT NULL,
        aRecords INTEGER NOT NULL, ctNames INTEGER NOT NULL, vendors INTEGER NOT NULL, stamp TEXT NOT NULL
      ) STRICT; PRAGMA user_version = 1`);
    }
    const value = operation(db);
    db.exec('COMMIT');
    return value;
  } finally { db.close(); } // Rolls back an uncommitted transaction on any error.
}
