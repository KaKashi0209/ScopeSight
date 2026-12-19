import { createHash } from 'node:crypto';
import path from 'node:path';
import { appRoot, boundedText, fileStamp } from './context-store.mjs';

const scope = 'www.au.bank.in';
const raw = path.resolve(appRoot, '..', 'osint', 'raw');
const columns = ['timestamp', 'original', 'statuscode', 'mimetype'];
const markupFields = ['snapshot', 'third_party_hosts', 'scripts_without_sri', 'tag_ids', 'meta_generator', 'csp_meta'];
const mediaType = /^[A-Za-z0-9!#$%&'*+.^_`|~-]+\/[A-Za-z0-9!#$%&'*+.^_`|~-]+$/;
const limitations = Object.freeze([
  'CDX counts saved index rows, not unique files. Success means a recorded 2xx status.',
  'External-resource counts are a lower bound: only reported hosts corroborated by an absolute or scheme-relative web reference in an in-scope sample qualify.',
  'Reported integrity omissions describe archived markup, not verified loads or current behavior.',
]);

function check(ok) { if (!ok) throw new Error('Invalid saved evidence.'); }
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const string = value => typeof value === 'string' && value.length > 0;

function timestamp(value) {
  check(typeof value === 'string' && value.length === 14 && /^\d{14}$/.test(value) && !value.startsWith('0000'));
  const iso = `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}T${value.slice(8, 10)}:${value.slice(10, 12)}:${value.slice(12)}.000Z`;
  check(new Date(iso).toISOString() === iso); // Reject normalized dates, including 24:00 and invalid leap days.
  return iso;
}

function includeTime(counts, at) {
  if (counts.first === null || at < counts.first) counts.first = at;
  if (counts.last === null || at > counts.last) counts.last = at;
}

// Invalid source locators fail validation. Valid but ineligible authorities are not matches.
function webUrl(text) {
  const url = new URL(text);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  const authority = /^https?:\/\/([^/?#]+)/i.exec(text)?.[1];
  check(authority && !/[\s\\\u0000-\u001f\u007f]/u.test(text));
  // Reject even empty userinfo and encoded/lookalike authorities normalized by the URL parser.
  if (/[@%]|[^\x21-\x7e]/.test(authority) || url.username || url.password || url.port) return null;
  return url;
}

function cdxCounts(data) {
  check(Array.isArray(data) && Array.isArray(data[0]) && data[0].length === columns.length &&
    columns.every((key, i) => data[0][i] === key));
  const counts = { rows: 0, first: null, last: null, pdfRows: 0, pdf2xx: 0, pdfMime2xx: 0, pdfExtensionOnly2xx: 0 };
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    check(Array.isArray(row) && row.length === columns.length && row.every(string));
    const [time, original, status, mime] = row;
    const at = timestamp(time);
    check(/^(?:-|[1-5]\d{2})$/.test(status));
    check(mediaType.test(mime) || ['-', 'unknown', 'unk'].includes(mime));
    const url = webUrl(original);
    if (url?.hostname !== scope) continue;
    counts.rows++;
    includeTime(counts, at);
    const pdfMime = mime.toLowerCase() === 'application/pdf';
    if (!pdfMime && !/\.pdf$/i.test(url.pathname)) continue;
    counts.pdfRows++;
    if (status[0] !== '2') continue;
    counts.pdf2xx++;
    if (pdfMime) counts.pdfMime2xx++;
    else counts.pdfExtensionOnly2xx++;
  }
  return counts;
}

function externalHost(ref) {
  // The producer can concatenate a page hostname and a relative filename. Never resolve relative paths.
  if (!/^(?:https?:)?\/\//i.test(ref)) return null;
  let host;
  try { host = webUrl(ref.startsWith('//') ? `https:${ref}` : ref)?.hostname; } catch { return null; }
  if (!host || host.startsWith(scope) || host.length > 253) return null;
  if (['au.bank.in', 'aubank.in'].some(domain => host === domain || host.endsWith(`.${domain}`))) return null;
  const labels = host.split('.');
  if (labels.length < 2 || !/^[a-z]{2,63}$/.test(labels.at(-1)) ||
      !labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return null;
  return host;
}

function markupCounts(data) {
  check(record(data));
  const counts = { samples: 0, withExternalResources: 0, withReportedSriOmission: 0, first: null, last: null };
  const observed = new Set();
  const sampleHosts = [];
  for (const [page, sample] of Object.entries(data)) {
    check(record(sample) && Object.keys(sample).length === markupFields.length && markupFields.every(k => Object.hasOwn(sample, k)));
    const at = timestamp(sample.snapshot);
    const hosts = sample.third_party_hosts;
    check(record(hosts) && Object.entries(hosts).every(([h, n]) => string(h) && Number.isSafeInteger(n) && n > 0));
    for (const k of ['scripts_without_sri', 'tag_ids', 'meta_generator', 'csp_meta']) {
      check(Array.isArray(sample[k]) && sample[k].every(string));
    }
    if (webUrl(page)?.hostname !== scope) continue;
    counts.samples++;
    includeTime(counts, at);
    const reported = new Set(Object.keys(hosts).map(h => h.toLowerCase()));
    sampleHosts.push(reported);
    let omission = false;
    for (const ref of sample.scripts_without_sri) {
      const host = externalHost(ref);
      if (!host || !reported.has(host)) continue;
      observed.add(host);
      omission = true;
    }
    if (omission) counts.withReportedSriOmission++;
  }
  // A host-only entry can count on another sample, but only after independent URL corroboration.
  for (const hosts of sampleHosts) {
    for (const host of hosts) {
      if (observed.has(host)) { counts.withExternalResources++; break; }
    }
  }
  return counts;
}

// One stamp and one immutable aggregate per fixed file. Never retain raw evidence or use stale data on error.
function reader(filename, maxBytes, project) {
  const file = path.join(raw, filename);
  let cached;
  return () => {
    try {
      const stamp = fileStamp(file, maxBytes);
      if (cached?.stamp === stamp) return cached.value;
      const text = boundedText(file, maxBytes, stamp);
      let value = null;
      try {
        const counts = project(JSON.parse(text));
        value = Object.freeze({ sha256: createHash('sha256').update(text, 'utf8').digest('hex'), ...counts });
      } catch { /* This stamp contains invalid evidence. Do not report a zero or a partial aggregate. */ }
      cached = { stamp, value };
      return value;
    } catch {
      cached = undefined; // Retry transient file errors on the next call.
      return null;
    }
  };
}
const readCdx = reader('wayback_au.bank.in.json', 8 * 1024 * 1024, cdxCounts);
const readMarkup = reader('archived_scripts.json', 1024 * 1024, markupCounts);

export function readSiteEvidence() {
  return { scope, cdx: readCdx(), markup: readMarkup(), limitations };
}
