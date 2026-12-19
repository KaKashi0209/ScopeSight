// Worker imports only projections. The browser/API and PDF exporter both read the same private snapshot.
import path from 'node:path';
import { appRoot, boundedText, withStore } from './context-store.mjs';
import { readSiteEvidence } from './site-evidence.mjs';

const references = [
  ['ASVS','OWASP ASVS 5.0.0 · verification baseline','https://asvs.owasp.org/downloads/'],
  ['MAP','OWASP ASVS chapter and section index','https://cheatsheetseries.owasp.org/IndexASVS.html'],
  ['SRI','W3C · Subresource Integrity Recommendation','https://www.w3.org/TR/2016/REC-SRI-20160623/'],
  ['CSP','W3C · Content Security Policy Level 3','https://www.w3.org/TR/CSP3/'],
  ['FILES','OWASP · File Upload Cheat Sheet (implementation guidance)','https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html'],
  ['HSTS','RFC 6797 · HTTP Strict Transport Security','https://www.rfc-editor.org/info/rfc6797/'],
  ['COOKIE','RFC 6265 · HTTP State Management Mechanism','https://www.rfc-editor.org/info/rfc6265/'],
].map(([id,title,url])=>({id,title,url}));
const method = [
  'Scope: the exact www hostname only. Related domains, archived query values, endpoint names, personal data and local demo findings are excluded. No bank request is part of this review.',
  'Archive method: intersect the exact hostname with capture time, recorded HTTP status and PDF MIME type or filename suffix. CDX contains collapsed, sampled index rows, not a complete census. HTML resource counts are conservative: relative references are excluded. The two markup samples are not independent confirmations of a vulnerability.',
  'Confidence attaches to the observation: counts can be reproduced from the hashed source files; a claim about a current security control needs evidence for the same deployment, component and time. An unanswered control is not a failed control. No regulatory compliance opinion or exploitability score is assigned.',
  'For future releases, retain an approved artifact manifest, redacted edge-policy export, route/role CI results and a versioned SBOM with each release ID. Compare like-for-like evidence and record the responsible owner and closure decision. An archive edit or document count change alone does not establish a security regression.',
  'The separate NSE filing is a demonstration of structural PDF checks on one saved document. Its fingerprint identifies the specimen; it does not authenticate a signature. No scripts or external links from PDFs are executed.',
  'Content was rephrased for compliance with licensing restrictions.'
];
const digest = s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const validTime = t => typeof t === 'string' && t.length === 24 && Number.isFinite(Date.parse(t)) && new Date(t).toISOString() === t;
const nat = n => Number.isSafeInteger(n) && n >= 0;
const flags = ['pdf_magic','parser_opened','encrypted','catalog_open_action','catalog_aa','document_javascript_entries','embedded_files_entries','acroform','info_fields_exist'];
function pdfProjection(v) {
  if (!v || !digest(v.sha256) || !['complete','incomplete'].includes(v.status) || !flags.every(k=>typeof v[k]==='boolean' || v[k]===null) || !(v.page_count===null || (nat(v.page_count)&&v.page_count<=4096))) return null;
  if (v.status==='complete' && (flags.some(k=>v[k]===null)||v.page_count===null)) return null;
  return Object.fromEntries(['status','sha256','page_count',...flags].map(k=>[k,v[k]]));
}
function savedPdf() {
  try {const v=JSON.parse(boundedText(path.join(appRoot,'evidence','saved-pdf.json'),8192));return v?.schema_version===1 ? pdfProjection(v):null;} catch {return null;}
}
const cKeys=['rows','pdfRows','pdf2xx','pdfMime2xx','pdfExtensionOnly2xx'];
const mKeys=['samples','withExternalResources','withReportedSriOmission'];
function summarize(x,keys) {
  if (!x || !digest(x.sha256) || !keys.every(k=>nat(x[k]))) return null;
  const total=x[keys[0]];
  if (total ? (!validTime(x.first)||!validTime(x.last)||x.last<x.first) : (x.first!==null||x.last!==null)) return null;
  if (keys===cKeys ? !(x.pdfRows<=total && x.pdf2xx<=x.pdfRows && x.pdfMime2xx+x.pdfExtensionOnly2xx===x.pdf2xx) : !(x.withReportedSriOmission<=x.withExternalResources && x.withExternalResources<=total)) return null;
  return Object.fromEntries(['sha256','first','last',...keys].map(k=>[k,x[k]]));
}
export function syncWebsiteReport() {
  const {cdx,markup}=readSiteEvidence();
  const body=JSON.stringify({cdx:summarize(cdx,cKeys),markup:summarize(markup,mKeys),pdf:savedPdf()});
  return withStore(true,db=>{
    db.exec('CREATE TABLE IF NOT EXISTS website_review_v1 (id INTEGER PRIMARY KEY CHECK(id=1), at TEXT NOT NULL, body TEXT NOT NULL) STRICT');
    if (db.prepare('SELECT body FROM website_review_v1 WHERE id=1').get()?.body===body) return false;
    db.prepare('INSERT OR REPLACE INTO website_review_v1 VALUES(1,?,?)').run(new Date().toISOString(),body); return true;
  });
}
const fmt=n=>n.toLocaleString('en-US');
const range=x=>x?.first ? `${x.first} to ${x.last} (UTC)`:'No eligible capture times';
const present=v=>v===true?'present':v===false?'not observed':'unknown';
function renderReport(importedAt,c,m,p) {
  const obs='Historical observation', missing='Source unavailable', need='Owner evidence needed';
  const idC='WEB-CDX',idM='WEB-MARKUP',idP='NSE-SPECIMEN';
  const row=(id,area,status,evidence,observation,limitation,owner,next,refIds)=>({id,area,status,evidence,observation,limitation,owner,next,refIds});
  const sources=[
    {id:idC,label:'Wayback index · exact-host subset',available:!!c,sha256:c?.sha256??null,dates:range(c),detail:c?`${fmt(c.rows)} eligible rows in the saved index. Hash identifies the entire source JSON, prior to filtering.`:'Saved index missing or invalid.'},
    {id:idM,label:'Wayback · saved HTML extraction summaries',available:!!m,sha256:m?.sha256??null,dates:range(m),detail:m?`${m.samples} eligible summaries. Hash identifies the saved extractor output, not original page bytes or live HTML.`:'Saved summaries missing or invalid.'},
    {id:idP,label:'NSE filing · separate local specimen',available:!!p,sha256:p?.sha256??null,dates:'Not a website capture; filing reference dated 2026-11-02.',detail:p?`Structural review: ${p.status}. Digest is of the inspected PDF bytes, not a website or report signature.`:'No digest-bound specimen inspection available.'}
  ];
  const controls=[
    row('WEB-01','External resource integrity · ASVS V3.6',!m?missing:m.samples?obs:need,m?[idM]:[],m?`${m.withExternalResources} of ${m.samples} archived summaries corroborated an external resource. In ${m.withReportedSriOmission}, the extractor recorded an external script-like reference without a literal integrity attribute.`:'No validated markup summary available.', 'The extractor used pattern matching. This is not a full DOM or header capture. It establishes neither what executed nor whether a protected customer journey was affected.', 'Web release owner','Reconcile the release script manifest with approved third parties. For immutable dependencies retain integrity metadata; for mutable tags document publisher access, change approval and monitoring.', ['MAP','SRI']),
    row('DOC-01','Published document inventory · ASVS V5.1 / V5.4',!c?missing:c.rows?obs:need,c?[idC]:[],c?`${fmt(c.rows)} exact-host rows included ${c.pdfRows} PDF-like rows. ${c.pdf2xx} recorded a 2xx response: ${c.pdfMime2xx} with PDF MIME type and ${c.pdfExtensionOnly2xx} identified only by suffix.`:'No validated document index available.', 'These are rows, not unique PDFs. An archived success or a PDF MIME type does not establish approved publication, current access, safe content or effective redaction.', 'Document publishing owner','Reconcile a signed-off publication register with release artifacts. Record document class, owner, version, retention date and redaction approval before publication.', ['ASVS','MAP','FILES']),
    row('DOC-02','PDF contents and publishing controls · ASVS V5.2 / V14.2',need,c?[idC]:[], 'The exact-host evidence is an index, not PDF bytes. No website PDF body was examined in this review.', 'An NSE document or hackathon slide deck is not a substitute for a PDF released on this host. An approved public PDF need not be encrypted.', 'Document security and privacy','Supply a representative set of approved final PDFs by hash and classification. Retain malware/CDR decisions as applicable, metadata review and independent redaction checks against original files.', ['MAP','FILES']),
    row('WEB-02','Browser policy and HTTPS · ASVS V3.4 / V12.2',need,m?[idM]:[], 'The supplied markup summaries do not contain response headers. Neither the effective CSP nor the HSTS policy can be assessed.', 'A missing CSP meta match does not mean a missing CSP header. An HTTPS archive URL alone does not verify transport policy.', 'Web platform owner','Provide sanitized, release-matched headers or reviewed CDN policy exports. Distinguish enforced CSP from report-only and verify the intended HSTS scope and duration in configuration.', ['MAP','CSP','HSTS']),
    row('API-01','Endpoint ownership and authorization · ASVS V4.1 / V8.3',need,[], 'No approved endpoint register, operation-level authorization policy or release CI results were supplied for this host.', 'An indexed route or HTTP status says nothing about which operations and records a customer is entitled to access.', 'API product owner','For each released operation, link its owner and data classification to approved role/operation decisions. Require passing owner-controlled CI checks for allowed and denied decisions before release.', ['ASVS','MAP']),
    row('SES-01','Session cookie policy · ASVS V7',need,[], 'No owner-provided session configuration or redacted Set-Cookie evidence was available.', 'Neither public PDFs nor archived page names establish session protection. The separate local demo finding does not apply to the bank.', 'Identity and session owner','Review an approved cookie inventory without values. Match Secure, HttpOnly, scope, lifetime and invalidation rules to each session cookie and its purpose.', ['MAP','COOKIE']),
    row('DEP-01','Dependency vulnerability applicability · ASVS V15.2',need,[], 'No deployment-bound software bill of materials, package revisions or patch attestations were supplied.', 'A public hostname, vendor label or shared-IP banner is insufficient for a CVE match. No CVSS/EPSS or exploitability ranking is justified here.', 'Release and vulnerability management','Join a signed release SBOM to advisories by exact package and affected range. Retain vendor patch or backport evidence, configuration prerequisites and the review decision.', ['ASVS','MAP']),
    row('PDF-EX','Separately inspected PDF specimen',p?'Separate specimen':missing,p?[idP]:[],p?`Page count: ${p.page_count??'unknown'}; parser opened: ${p.parser_opened??'unknown'}; encrypted: ${p.encrypted??'unknown'}. Catalog OpenAction: ${present(p.catalog_open_action)}; additional actions: ${present(p.catalog_aa)}. Document JavaScript name-tree entries: ${present(p.document_javascript_entries)}; embedded file name-tree entries: ${present(p.embedded_files_entries)}. AcroForm key: ${present(p.acroform)}; Info metadata fields: ${present(p.info_fields_exist)}.`:'Separate filing was not available for structural inspection.', 'Named structural fields only. A form or metadata is not a vulnerability. This does not validate signatures, malware safety, redaction or the contents of website PDFs.', 'Document review team','Use the digest to identify the specimen. Keep its observations separate from the website controls.', ['FILES'])
  ];
  return {scope:'www.au.bank.in',importedAt,overview:'Passive review of the saved website evidence. The archive can describe document publication and script references at capture time. It does not establish a present-day vulnerability. Highest-value next evidence: the approved script manifest and document publication register for the same release.',sources,controls,references,method};
}
export function readWebsiteReport() {
  try {return withStore(false,db=>{
    const row=db.prepare('SELECT at,body FROM website_review_v1 WHERE id=1').get();
    if (!row || !validTime(row.at) || typeof row.body!=='string' || row.body.length>4096) return null;
    const v=JSON.parse(row.body);
    return renderReport(row.at,summarize(v.cdx,cKeys),summarize(v.markup,mKeys),pdfProjection(v.pdf));
  });} catch {return null;}
}
