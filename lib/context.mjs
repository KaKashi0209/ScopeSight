import path from 'node:path';
import { appRoot, boundedText, fileStamp, withStore } from './context-store.mjs';

const source = path.join(appRoot, 'data', 'context-source.js');
const maxSource = 8 * 1024 * 1024;
const prefix = 'window.SCOPESIGHT_DATA = ';
const metrics = ['names', 'aRecords', 'ctNames', 'vendors'];
const columns = 'at, date, names, aRecords, ctNames, vendors';
const historyLimit = 12;
const sourceError = new Error('Invalid saved snapshot.');
const exposures = new Set(['live', 'cname-only', 'nxdomain', 'no-A']);
function check(ok) { if (!ok) throw sourceError; }

// Use the reported collection date verbatim, never the import time or file timestamp.
function projection({ date, names, aRecords, ctNames, vendors }) {
  check(typeof date === 'string' && date.length === 10 && /^\d{4}-\d{2}-\d{2}$/.test(date));
  const day = new Date(date + 'T00:00:00.000Z');
  check(Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === date);
  check([names, aRecords, ctNames, vendors].every(n => Number.isSafeInteger(n) && n >= 0));
  check(aRecords <= names);
  return { date, names, aRecords, ctNames, vendors };
}
function parseProjection(text) {
  const end = text.endsWith(';\r\n') ? 3 : text.endsWith(';\n') ? 2 : text.endsWith(';') ? 1 : 0;
  check(end && text.startsWith(prefix));
  const { meta, kpis, assets, vendors } = JSON.parse(text.slice(prefix.length, -end));
  // CT inventory is not in this file. Only the reported CT count can be validated.
  const value = projection({ date: meta.collected, names: kpis.assets, aRecords: kpis.live,
    ctNames: kpis.ct_names, vendors: kpis.vendors });
  check(Array.isArray(assets) && assets.length === value.names);
  check(Array.isArray(vendors) && vendors.length === value.vendors);
  let live = 0;
  for (const asset of assets) {
    check(exposures.has(asset?.exposure));
    const hasA = asset.exposure === 'live';
    if (Object.hasOwn(asset, 'ips')) check(Array.isArray(asset.ips) && (asset.ips.length > 0) === hasA);
    if (hasA) live++;
  }
  check(live === value.aRecords); // Counts names with A answers, not individual IP addresses.
  return value;
}

/** Worker only. A write lock orders the source observations as well as the commits. */
export function syncContext() {
  try {
    const changed = withStore(true, db => {
      const last = db.prepare(`SELECT ${columns}, id, stamp FROM snapshots ORDER BY id DESC LIMIT 1`).get();
      let stamp, value;
      try {
        stamp = fileStamp(source, maxSource);
        if (last?.stamp === stamp) return false;
        value = parseProjection(boundedText(source, maxSource, stamp));
      } catch { throw sourceError; }
      if (last && last.date === value.date && metrics.every(k => last[k] === value[k])) {
        db.prepare('UPDATE snapshots SET stamp = ? WHERE id = ?').run(stamp, last.id);
        return false;
      }
      db.prepare(`INSERT INTO snapshots (${columns}, stamp) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
        new Date().toISOString(), value.date, ...metrics.map(k => value[k]), stamp);
      // Keep one predecessor so the oldest visible delta survives history rotation.
      db.prepare('DELETE FROM snapshots WHERE id <= (SELECT id FROM snapshots ORDER BY id DESC LIMIT 1 OFFSET ?)')
        .run(historyLimit + 1);
      return true;
    });
    return { ok: true, changed, status: changed ? 'recorded' : 'unchanged' };
  } catch (error) {
    return { ok: false, changed: false, status: error === sourceError ? 'source-error' : 'store-error' };
  }
}

/** Read-only web API. Both reads work without access to the saved dashboard. */
export function readContext() {
  try {
    return withStore(false, db => {
      const row = db.prepare(`SELECT ${columns} FROM snapshots ORDER BY id DESC LIMIT 1`).get();
      return row ? projection(row) : null;
    });
  } catch { return null; }
}

/** Net differences in aggregate counts only; individual additions/removals are unknowable. */
export function readContextHistory() {
  try {
    return withStore(false, db => {
      const rows = db.prepare(`SELECT ${columns} FROM snapshots ORDER BY id DESC LIMIT ?`).all(historyLimit + 1);
      const snapshots = rows.map(row => {
        check(typeof row.at === 'string' && new Date(row.at).toISOString() === row.at);
        return { at: row.at, ...projection(row) };
      });
      return snapshots.slice(0, historyLimit).map((row, i) => {
        const prior = snapshots[i + 1];
        const delta = prior ? Object.fromEntries(metrics.map(k => [k, row[k] - prior[k]])) : null;
        return { ...row, delta };
      });
    });
  } catch { return []; }
}
