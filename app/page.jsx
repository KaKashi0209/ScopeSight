'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import WebsiteReview from './WebsiteReview';
import AiMethod from './AiMethod';
import ResearchStats from './ResearchStats';

const INTENT = { 'X-ScopeSight-Intent': 'local-review' };
const POLL_MS = 12000;
const PAGE_SIZE = 8;
const CONTEXT_METRICS = [
  ['names', 'Inventory names'], ['aRecords', 'Names with A records'],
  ['ctNames', 'Reported CT names (certificate transparency)'], ['vendors', 'Mapped vendors'],
];
const NAV = [
  ['overview', 'Overview', 'grid'], ['activity', 'Activity', 'pulse'],
  ['evidence', 'Evidence review', 'layers'], ['history', 'Run history', 'clock'],
  ['research-stats', 'Research statistics', 'pulse'], ['context', 'Historical context', 'archive'],
  ['website-review', 'Website review', 'layers'], ['ai-method', 'AI / ML', 'shield'],
];

const ICONS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  pulse: <path d="M2 12h5l3-8 4 16 3-8h5"/>, layers: <><path d="m3 7 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  archive: <><rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v12h14V8M10 12h4"/></>,
  scan: <><path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4M2 12h20"/></>,
  refresh: <><path d="M20 9a8 8 0 1 0 0 7M20 3v6h-6"/></>,
  folder: <path d="M3 6h6l2 2h10v12H3V6Z"/>,
  check: <><path d="M13 3H5v18h14V9l-6-6Zm0 0v6h6M8 15l2 2 5-5"/></>,
  flag: <><path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/></>,
  diff: <><path d="M5 7h14m-4-4 4 4-4 4M19 17H5m4-4-4 4 4 4"/></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>, info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/></>,
  shield: <><path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
  search: <><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></>,
};
function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>;
}
function Brand() {
  return <a className="brand" href="#overview" aria-label="ScopeSight overview"><svg aria-hidden="true" width="34" height="38" viewBox="0 0 34 38" fill="none"><path d="M17 2 31 10v9L17 11 6 17l-4-3v-4L17 2Z" fill="#ffad9a"/><path d="m2 19 15 8 14-8v9l-14 8L2 28v-9Z" fill="#fff6f1"/><path d="m10 18 7-4 7 4-7 4-7-4Z" fill="#e6b9ec"/></svg><span>ScopeSight</span></a>;
}
function count(value) {
  if (Array.isArray(value)) return value.length;
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}
const metric = value => count(value)?.toLocaleString() ?? '—';
function dateText(value, time = true) {
  if (!value) return 'Not recorded';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return 'Unknown date';
  return date.toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', ...(time ? { hour: '2-digit', minute: '2-digit' } : { timeZone: 'UTC' }) });
}
function triggerText(run) {
  if (run.baseline) return 'Baseline';
  return String(run.trigger || 'Unspecified').replace(/[-_]/g, ' ');
}
async function api(path, options, signal, timeoutMs = 20000) {
  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  if (signal.aborted) abort();
  signal.addEventListener('abort', abort, { once: true });
  const timeout = setTimeout(() => { timedOut = true; abort(); }, timeoutMs);
  try {
    const response = await fetch(path, { ...options, cache: 'no-store', credentials: 'same-origin', mode: 'same-origin', redirect: 'error', signal: controller.signal });
    const body = await response.json().catch(() => null);
    if (!response.ok) throw new Error(typeof body?.error === 'string' ? body.error : `Request failed (HTTP ${response.status}).`);
    if (!body || typeof body !== 'object') throw new Error('The console received an unreadable response.');
    return body;
  } catch (error) {
    if (timedOut) throw new Error('The request timed out.');
    throw error;
  } finally {
    clearTimeout(timeout); signal.removeEventListener('abort', abort);
  }
}
function useConsole() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [updated, setUpdated] = useState(null);
  const [reading, setReading] = useState(false);
  const request = useRef(null);
  const refresh = useCallback(() => request.current?.(), []);
  useEffect(() => {
    const lifetime = new AbortController();
    let timer, running = null, again = false, failures = 0;
    async function drain() {
      setReading(true);
      do {
        again = false;
        try {
          const next = await api('/api/console', {}, lifetime.signal);
          if (!('latest' in next) || !['history', 'findings', 'changes', 'findingChanges', 'contextHistory'].every(key => Array.isArray(next[key])) || typeof next.aiEnabled !== 'boolean' || !next.watcher) throw new Error('Console status is incomplete.');
          if (!lifetime.signal.aborted) { setData(next); setUpdated(new Date()); setError(''); failures = 0; }
        } catch (err) {
          if (!lifetime.signal.aborted) { setError(err.message || 'Could not read console status.'); failures++; }
        }
      } while (again && !document.hidden && !lifetime.signal.aborted);
      if (!lifetime.signal.aborted) setReading(false);
    }
    function sync() {
      clearTimeout(timer);
      if (document.hidden || lifetime.signal.aborted) return;
      // A mutation can finish while a pre-mutation read is still in flight.
      // Queue one trailing read so that response cannot become the final snapshot.
      if (running) { again = true; return running; }
      running = drain().finally(() => {
        running = null;
        if (!document.hidden && !lifetime.signal.aborted) timer = setTimeout(sync, Math.min(60000, POLL_MS * 2 ** Math.min(failures, 3)));
      });
      return running;
    }
    request.current = sync;
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => { request.current = null; lifetime.abort(); clearTimeout(timer); document.removeEventListener('visibilitychange', sync); };
  }, []);
  return { data, error, updated, reading, refresh };
}
function sidebarSection() {
  let current = 'overview';
  for (const [id] of NAV) {
    if (document.getElementById(id)?.getBoundingClientRect().top <= 110) current = id;
  }
  return current;
}
function Sidebar() {
  const [section, setSection] = useState('overview');
  useEffect(() => {
    let frame = 0;
    const update = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; setSection(sidebarSection()); }); };
    update(); window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); cancelAnimationFrame(frame); };
  }, []);
  return <aside className="rail"><Brand/><p className="rail-sub">AU SFB project prototype</p><div className="rail-label eyebrow">Navigation</div><nav aria-label="Console sections">{NAV.map(([id, label, icon]) => <a key={id} href={`#${id}`} aria-current={id === section ? 'location' : undefined}><Icon name={icon}/>{label}</a>)}</nav><div className="rail-foot"><Icon name="shield"/><div><strong>Local workspace</strong><span>File evidence only</span></div></div></aside>;
}
function SectionTitle({ number, title, subtitle }) {
  return <header className="section-title"><span className="index">{number}</span><div><h2>{title}</h2><p>{subtitle}</p></div></header>;
}
function Empty({ icon = 'folder', title, children }) {
  return <div className="empty"><span className="empty-icon"><Icon name={icon}/></span><div><strong>{title}</strong><p>{children}</p></div></div>;
}
function More({ total, limit, expand }) {
  return total > limit ? <button type="button" className="more" onClick={expand}>Show {Math.min(PAGE_SIZE, total - limit)} more <span aria-hidden="true">↓</span></button> : null;
}
function Overview({ data, error, scan, busy, message, scanError }) {
  const latest = data?.latest;
  const readonly = data?.deployment === 'readonly';
  const deltas = latest && [latest.addedFiles, latest.modifiedFiles, latest.removedFiles].map(count);
  const changes = deltas && deltas.every(n => n != null) ? deltas.reduce((a, b) => a + b, 0) : null;
  const cards = [['folder', 'Files in scope', latest?.files, 'Paths in the local inventory'], ['check', 'Files analyzed', latest?.analyzed, 'Distinct language/content hashes analyzed this run. Cached results are excluded.'], ['flag', 'Open findings', latest?.open, 'Rule matches to review'], ['diff', 'File changes', latest?.baseline ? null : changes, latest?.baseline ? 'Baseline reference run' : 'Added, modified or removed']];
  return <section id="overview" aria-labelledby="page-title"><p className="eyebrow plum">AU Small Finance Bank (AU SFB) project prototype</p><h1 id="page-title">Local analyst console</h1><p className="intro">The baseline and findings cover the local sample fixture only. Historical bank data appears separately under <a href="#context">Historical context</a>.</p>
    <div className="hero"><div className="hero-copy"><span className="hero-tag"><span className="dot"/>{latest ? 'Baseline established' : data ? 'Awaiting baseline' : 'Workspace status'}</span>
      <h2>{latest ? 'Local baseline in place' : data ? 'Establish your baseline' : error ? 'Status unavailable' : 'Reading workspace status…'}</h2>
      <p>{latest ? <>Last recorded run: {dateText(latest.at)}. Rescan to compare the current files with the previous run.</> : data ? 'Record the current local files as a reference. Future runs will show what changed.' : 'Scan controls become available after the console reads the workspace.'}</p>
      <dl className="scope-details">
        <div><dt>Local baseline scope</dt><dd><code>scopesight-console/monitored/</code></dd></div>
        <div><dt>Configured review mode</dt><dd>{!data ? 'Unknown' : data.aiEnabled ? 'Local AI with rules fallback' : 'Rules only'}</dd></div>
      </dl>
      <div className="hero-actions">
        {readonly
        ? <p className="hint" style={{ marginTop: 18 }}>Hosted demo is read-only. Baseline and rescan run in the local build — see Instructions to Run.</p>
        : <button className="primary" type="button" disabled={!data || busy || !!error} onClick={scan}><Icon name="scan"/>{busy ? 'Checking local files…' : latest ? 'Rescan local fixture' : 'Create local baseline'}</button>}
        <a className="secondary" href="/#website-review">View website review <Icon name="arrow"/></a>
      </div>
    </div><div className="hero-art" aria-hidden="true"><i/><b/><span/></div></div>
    {scanError && <p role="alert" className="notice error">Scan request: {scanError}</p>}<p role="status" className="action-message">{message}</p>
    <div className="metrics">{cards.map(([icon, title, value, caption]) => <div key={title} className="stat"><div className="stat-head"><span>{title}</span><Icon name={icon}/></div><strong>{metric(value)}</strong><small>{caption}</small></div>)}</div>
  </section>;
}
function Heartbeat({ data }) {
  const w = data?.watcher;
  const at = w?.lastSeen ? Date.parse(w.lastSeen) : NaN;
  const interval = count(w?.intervalSeconds);
  const valid = Number.isFinite(at) && interval > 0 && at <= Date.now() + interval * 1000;
  const fresh = valid && Date.now() - at <= interval * 3000;
  const label = !w ? 'Unknown' : !w.lastSeen ? 'Not reporting' : !valid ? 'Unknown' : fresh ? 'Recent heartbeat' : 'Stale heartbeat';
  return <article className="panel"><div className="panel-heading"><Icon name="pulse"/><h3>Watcher heartbeat</h3></div><p className={`badge ${fresh ? 'good' : 'muted'}`}><span className="dot"/>{label}</p><p className="body-copy">{!w ? 'Waiting for watcher status.' : !w.lastSeen ? 'No heartbeat recorded. The watcher may be stopped or may never have started.' : !valid ? 'The reported timestamp or interval cannot be evaluated.' : fresh ? 'The local watcher has reported within three expected intervals.' : 'No recent heartbeat. The watcher may be stopped or delayed.'}</p><dl className="pairs"><div><dt>Last seen</dt><dd>{dateText(w?.lastSeen)}</dd></div><div><dt>Expected interval</dt><dd>{interval > 0 ? `${metric(interval)} seconds` : 'Unknown'}</dd></div></dl></article>;
}
function Changes({ data }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const changes = data?.changes || [];
  const labels = { added: 'Added', add: 'Added', modified: 'Modified', modify: 'Modified', removed: 'Removed', remove: 'Removed' };
  return <article className="panel"><div className="panel-heading"><Icon name="diff"/><h3>File change feed</h3><span className="counter">{data ? metric(changes.length) : '—'}</span></div>{changes.length ? <><ul className="change-list">{changes.slice(0, limit).map((c, i) => { const label = Object.hasOwn(labels, c.kind) ? labels[c.kind] : 'Changed'; return <li key={`${c.path}-${i}`}><span className={`change-tag ${label.toLowerCase()}`}>{label}</span><code>{c.path}</code></li>; })}</ul><More total={changes.length} limit={limit} expand={() => setLimit(n => n + PAGE_SIZE)}/></> : <Empty icon="diff" title={!data ? 'No status loaded' : !data.latest ? 'No comparisons yet' : data.latest.baseline ? 'Reference snapshot' : 'No file changes'}>{!data ? 'Change data is unavailable.' : !data.latest || data.latest.baseline ? 'The next run after the baseline can show file changes.' : 'The last comparison reported no added, modified or removed files.'}</Empty>}</article>;
}
function FindingChanges({ data }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const changes = data?.findingChanges || [];
  const run = data?.latest;
  return <article className="panel finding-changes">
    <div className="panel-heading"><Icon name="diff"/><h3>Latest finding changes</h3><span className="counter">{data ? metric(changes.length) : '—'}</span></div>
    {run && <p className="body-copy">Run {run.id} · {dateText(run.at)}. {run.baseline ? 'Baseline matches are listed as added.' : 'Added and cleared matches are relative to the previous recorded run. Cleared rows retain the previous evidence.'}</p>}
    {changes.length ? <><ul className="change-list">{changes.slice(0, limit).map(f => <li key={`${f.kind}:${f.id}`}>
      <span className={`change-tag ${f.kind === 'cleared' ? 'cleared' : 'added'}`}>{f.kind === 'cleared' ? 'Cleared' : 'Added'}</span>
      <div className="change-evidence"><strong>{f.title}</strong><code>{f.path}{f.line != null && `:${f.line}`}</code>
        <small>Rule: <code>{f.rule}</code> · Evidence ID: <code>{f.id}</code></small>
      </div>
    </li>)}</ul><More total={changes.length} limit={limit} expand={() => setLimit(n => n + PAGE_SIZE)}/></> :
      <Empty icon="flag" title={!data ? 'Finding changes unavailable' : !run ? 'Awaiting baseline' : 'No finding changes'}>{!data ? 'Finding changes will appear when status loads.' : !run ? 'The first local baseline will record any initial matches.' : 'This run added or cleared no rule matches.'}</Empty>}
  </article>;
}
function ReviewDetail({ finding: f, ai, enabled }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const pending = useRef(null);
  useEffect(() => () => pending.current?.abort(), []);
  async function review() {
    if (!enabled || pending.current) return;
    const controller = new AbortController(); pending.current = controller;
    setBusy(true); setResult(null); setError('');
    try {
      const body = await api('/api/review', { method: 'POST', headers: { ...INTENT, 'Content-Type': 'application/json' }, body: JSON.stringify({ id: f.id }) }, controller.signal, 120000);
      if (body.evidenceId !== f.id || !['rules', 'local-ai'].includes(body.mode) || typeof body.summary !== 'string' || typeof body.action !== 'string') throw new Error('The response did not contain a valid review for this evidence.');
      if (!controller.signal.aborted) setResult(body);
    } catch (err) { if (!controller.signal.aborted) setError(err.message || 'Review failed.'); }
    finally { pending.current = null; if (!controller.signal.aborted) setBusy(false); }
  }
  return <article className="detail"><p className="eyebrow plum">Selected evidence</p><h3>{f.title}</h3><p className="file-ref"><Icon name="check"/><code>{f.path}{f.line != null && `:${f.line}`}</code></p><dl className="pairs"><div><dt>Rule</dt><dd>{f.rule}</dd></div><div><dt>Priority</dt><dd>{f.priority}</dd></div><div><dt>Rule-match confidence</dt><dd>{f.confidence}</dd></div><div><dt>Evidence ID</dt><dd><code>{f.id}</code></dd></div></dl><h4>Rule guidance</h4><p className="body-copy">{f.advice || 'No guidance supplied.'}</p><button className="secondary" type="button" disabled={!enabled || busy} onClick={review}><Icon name="layers"/>{busy ? 'Reviewing…' : ai ? 'Request local AI review' : 'Request rules review'}</button><p className="hint">{ai ? 'Local AI is enabled. The returned review identifies the mode actually used.' : 'Local AI is disabled. This review uses rule guidance.'}</p>
    {error && <p className="notice error" role="alert">Review request: {error}</p>}<div role="status">{result && <div className="review-output"><p className="eyebrow plum">{result.mode === 'local-ai' ? 'Local AI review' : result.fallback === true ? 'Rules review (fallback)' : 'Rules review'}</p><p>{result.summary}</p><h4>Suggested action</h4><p>{result.action}</p><small>Evidence: <code>{result.evidenceId}</code></small></div>}</div></article>;
}
function Evidence({ data, enabled }) {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const findings = data?.findings || [];
  const term = query.trim().toLowerCase();
  const matches = term ? findings.filter(f => [f.title, f.path, f.rule].some(s => String(s || '').toLowerCase().includes(term))) : findings;
  const visible = matches.slice(0, limit);
  const active = visible.find(f => f.id === selected) || visible[0];
  return <section id="evidence" aria-label="Evidence review"><SectionTitle number="02" title="Evidence review" subtitle="Confidence describes the rule match. It does not establish an exploitable gap or production impact."/><div className="panel"><div className="panel-heading"><Icon name="flag"/><h3>Open findings</h3><span className="counter">{data ? metric(findings.length) : '—'}</span></div>{findings.length ? <div className="evidence-grid"><div><label htmlFor="filter" className="field-label">Filter findings</label><div className="search"><Icon name="search"/><input id="filter" type="search" placeholder="Title, rule or file path" value={query} onChange={e => { setQuery(e.target.value); setLimit(PAGE_SIZE); }}/></div><ul className="findings">{visible.map(f => <li key={f.id}><button type="button" aria-pressed={f.id === active?.id} onClick={() => setSelected(f.id)}><span className="finding-rule">{f.priority} · {f.rule}</span><strong>{f.title}</strong><code>{f.path}</code></button></li>)}</ul>{!matches.length && <p className="body-copy">No findings match this filter.</p>}<More total={matches.length} limit={limit} expand={() => setLimit(n => n + PAGE_SIZE)}/></div>{active && <ReviewDetail key={JSON.stringify([data.latest?.id, active, data.aiEnabled])} finding={active} ai={data.aiEnabled} enabled={enabled}/>}</div> : <Empty icon="layers" title={!data ? 'No status loaded' : !data.latest ? 'Awaiting first scan' : 'No open findings'}>{!data ? 'Evidence is unavailable until status loads.' : !data.latest ? 'Findings and their file references will appear here after the baseline.' : 'No current rule matches were reported. This does not rule out other issues.'}</Empty>}</div></section>;
}
function History({ data }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const runs = [...(data?.history || [])].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  return <section id="history" aria-label="Run history"><SectionTitle number="03" title="Run history" subtitle="Recorded local runs, newest first. Analyzed counts distinct language/content hashes processed without a cached result. New and cleared count rule matches."/><div className="panel">{runs.length ? <><div className="table-wrap" role="region" aria-label="Recorded runs, scroll horizontally if needed" tabIndex={0}><table><caption className="sr-only">Local scan run history</caption><thead><tr>{['Recorded at / Run ID', 'Trigger', 'Analyzed', 'Open', 'New', 'Cleared'].map(s => <th key={s} scope="col">{s}</th>)}</tr></thead><tbody>{runs.slice(0, limit).map(run => <tr key={run.id}><th scope="row">{dateText(run.at)}<code>{run.id}</code></th><td><span className="run-type">{triggerText(run)}</span></td>{['analyzed', 'open', 'newFindings', 'clearedFindings'].map(k => <td key={k}>{metric(run[k])}</td>)}</tr>)}</tbody></table></div><More total={runs.length} limit={limit} expand={() => setLimit(n => n + PAGE_SIZE)}/></> : <Empty icon="clock" title={data ? 'No recorded runs' : 'History unavailable'}>{data ? 'Creating a baseline records the first entry in this history.' : 'Run history will appear when status loads.'}</Empty>}</div></section>;
}
function deltaText(value) {
  if (!Number.isSafeInteger(value)) return '—';
  return value > 0 ? `+${value.toLocaleString()}` : value.toLocaleString();
}
function HistoricalContext({ data }) {
  const imports = data?.contextHistory || [];
  return <section id="context" aria-label="Historical bank context">
    <SectionTitle number="05" title="Historical bank context" subtitle="These AU SFB counts come from saved passive data. Importing a snapshot does not run a new bank scan."/>
    <div className="archive-panel"><div className="panel-heading"><Icon name="archive"/><h3>Passive context import history</h3><span className="badge muted">Historical</span></div>
      {imports.length ? <><p className="body-copy">Up to 12 imports, newest first. Each count shows its net change from the preceding import in parentheses. These differences do not identify individual additions or removals.</p>
        <div className="table-wrap" role="region" aria-label="Passive context imports, scroll horizontally if needed" tabIndex={0}><table className="context-history">
          <caption className="sr-only">Saved totals and net changes by import time and reported collection date</caption>
          <thead><tr><th scope="col">Imported at</th><th scope="col">Reported collection date</th>{CONTEXT_METRICS.map(([key, label]) => <th key={key} scope="col">{label}</th>)}</tr></thead>
          <tbody>{imports.map(row => <tr key={row.at}>
            <th scope="row">{dateText(row.at)}{row.delta === null && <small>First import · no prior comparison</small>}</th><td>{dateText(row.date, false)}</td>
            {CONTEXT_METRICS.map(([key]) => <td key={key}>{metric(row[key])}{row.delta && <span className="net-change"> ({deltaText(row.delta[key])})</span>}</td>)}
          </tr>)}</tbody>
        </table></div></> : <p className="body-copy">{data ? 'No historical aggregate imports are available.' : 'Historical context is unavailable until status loads.'}</p>}
    </div><aside className="limits" aria-label="Coverage limitations"><Icon name="info"/><div><h3>Coverage limits</h3><p>Scans compare local files and apply configured rules. They do not test live network systems or establish that the workspace is free of vulnerabilities. Review rule and AI suggestions against the underlying evidence.</p></div></aside>
  </section>;
}
export default function ConsolePage() {
  const { data, error, updated, reading, refresh } = useConsole();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [scanError, setScanError] = useState('');
  const pending = useRef(null);
  useEffect(() => () => pending.current?.abort(), []);
  async function scan() {
    if (pending.current || !data || error) return;
    const controller = new AbortController(); pending.current = controller;
    setBusy(true); setMessage(''); setScanError('');
    try {
      const result = await api('/api/scan', { method: 'POST', headers: INTENT }, controller.signal, 120000);
      let outcome;
      if (result.changed === false && result.runId === null) outcome = 'Local files are unchanged. No new run was recorded.';
      else if (result.changed === true && Number.isSafeInteger(result.runId) && result.runId > 0) outcome = `Run ${result.runId} recorded for the local fixture.`;
      else throw new Error('Scan response is incomplete. Check run history before retrying.');
      if (!controller.signal.aborted) setMessage(outcome);
    } catch (err) { if (!controller.signal.aborted) setScanError(err.message || 'Scan request failed.'); }
    finally {
      if (!controller.signal.aborted) await refresh();
      pending.current = null; if (!controller.signal.aborted) setBusy(false);
    }
  }
  return <div className="shell"><a className="skip" href="#main">Skip to content</a><Sidebar/><div className="workspace"><header className="topbar"><div className="crumb">Workspace <span>/</span> <strong>Console</strong></div><div className="sync"><span className={`badge ${error ? 'warn' : updated ? 'good' : 'muted'}`}><span className="dot"/>{error ? 'Sync issue' : updated ? 'Auto-refresh on' : 'Connecting'}</span><button type="button" className="icon-button" disabled={reading} onClick={refresh} aria-label="Refresh console status" title="Refresh console status"><Icon name="refresh"/></button></div></header>
    <main id="main" tabIndex={-1}>{data?.deployment === 'readonly' && <div className="notice readonly" role="note"><strong>Hosted demo · read-only snapshot{data.bakedAt ? ` (${dateText(data.bakedAt)})` : ''}.</strong> Findings, run history, change feed and the website review below are real, reproducible evidence. Live baseline, rescan and the continuous watcher run in the local build (Instructions to Run).</div>}
      {error && <div className="notice error" role="alert"><strong>Console update failed.</strong> {error} {data ? 'Showing the last successful snapshot.' : 'No snapshot is available.'} <button type="button" disabled={reading} onClick={refresh}>Retry status</button></div>}
      <Overview data={data} error={error} scan={scan} busy={busy} message={message} scanError={scanError}/>
      <section id="activity" aria-label="Activity"><SectionTitle number="01" title="Workspace activity" subtitle="Local watcher status and changes from the latest recorded fixture run."/><div className="activity-grid"><Heartbeat data={data}/><Changes key={data?.latest?.id ?? 'empty'} data={data}/></div>
        <FindingChanges key={data?.latest?.id ?? 'empty'} data={data}/>
      </section>
      <Evidence data={data} enabled={!!data && !error && !busy}/><History data={data}/>
      <section id="research-stats" aria-label="Research statistics" tabIndex={-1}>
        <SectionTitle number="04" title="Research statistics" subtitle="What the passive research found, visualised. Aggregate counts only — no hostnames, IPs or URLs."/>
        <ResearchStats stats={data?.researchStats}/>
      </section>
      <HistoricalContext data={data}/>
      <section id="website-review" aria-label="Website review" tabIndex={-1}>
        <SectionTitle number="06" title="Website review" subtitle="This review uses saved evidence. It does not assess the live website. The published PDF is a separate specimen."/>
        <WebsiteReview review={data?.websiteReview}/>
      </section>
      <section id="ai-method" aria-label="AI and ML method" tabIndex={-1}>
        <SectionTitle number="07" title="AI / ML" subtitle="Where the platform genuinely uses AI, measured against rule baselines, with guardrails."/>
        <AiMethod ai={data?.aiMethod} evalData={data?.aiEval} aiEnabled={data?.aiEnabled}/>
      </section>
      <footer><span>ScopeSight / Local console</span><span>Last status update: {updated ? dateText(updated) : 'None yet'}</span></footer>
    </main></div></div>;
}
