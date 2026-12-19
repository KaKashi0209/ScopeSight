// Research statistics: dependency-free SVG charts over the aggregate research data.
const PALETTE = ['#6d3f87', '#9a5fb5', '#c08457', '#f0995a', '#4c7fb0', '#5aa88f', '#b05a7e', '#8a7bb8'];
const SEV = { critical: '#c0392b', high: '#e67e22', medium: '#d4a017', low: '#2e8b57' };
const POSTURE = { pass: '#2e8b57', warn: '#d4a017', fail: '#c0392b' };

const arr = v => (Array.isArray(v) ? v.filter(d => d && Number.isFinite(d.value) && d.value >= 0) : []);
const sum = d => d.reduce((a, b) => a + b.value, 0);
const nice = n => (Number.isFinite(n) ? n.toLocaleString() : '—');
const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

function Donut({ data, colors, size = 160, label }) {
  const d = arr(data); const total = sum(d) || 1; const R = size / 2; const r = R - 14; const w = 22;
  let a = -Math.PI / 2; const segs = [];
  d.forEach((seg, i) => {
    const frac = seg.value / total; const a2 = a + frac * 2 * Math.PI;
    const [x1, y1] = polar(R, R, r, a); const [x2, y2] = polar(R, R, r, a2);
    const large = a2 - a > Math.PI ? 1 : 0;
    segs.push(<path key={i} d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`} fill="none"
      stroke={(colors && colors[seg.label]) || PALETTE[i % PALETTE.length]} strokeWidth={w}/>);
    a = a2;
  });
  return <div className="chart-with-legend">
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label={label || 'distribution'}>
      {segs}<text x={R} y={R - 2} textAnchor="middle" className="donut-total">{nice(total)}</text>
      <text x={R} y={R + 15} textAnchor="middle" className="donut-sub">total</text></svg>
    <ul className="legend">{d.map((s, i) => <li key={i}>
      <span className="sw" style={{ background: (colors && colors[s.label]) || PALETTE[i % PALETTE.length] }}/>
      <span className="lg-label">{s.label}</span><b>{nice(s.value)}</b></li>)}</ul>
  </div>;
}

function Bars({ data, colors, unit }) {
  const d = arr(data); const max = Math.max(1, ...d.map(x => x.value));
  return <div className="barchart">{d.map((x, i) => <div className="barrow" key={i}>
    <span className="barlabel" title={x.label}>{x.label}</span>
    <span className="bartrack"><span className="barfill" style={{ width: `${Math.max(2, x.value / max * 100)}%`, background: (colors && colors[x.label]) || PALETTE[i % PALETTE.length] }}/></span>
    <b className="barval">{nice(x.value)}{unit || ''}</b></div>)}</div>;
}

function Line({ data, height = 170 }) {
  const d = arr(data); if (d.length < 2) return <p className="body-copy">Not enough points.</p>;
  const W = 520; const H = height; const pad = 34; const max = Math.max(1, ...d.map(x => x.value));
  const x = i => pad + i * (W - pad * 2) / (d.length - 1);
  const y = v => H - pad - v / max * (H - pad * 2);
  const pts = d.map((p, i) => `${x(i)},${y(p.value)}`).join(' ');
  const area = `${pad},${H - pad} ${pts} ${x(d.length - 1)},${H - pad}`;
  return <svg viewBox={`0 0 ${W} ${H}`} className="linechart" role="img" aria-label="trend">
    <polygon points={area} fill="rgba(122,77,158,.12)"/>
    <polyline points={pts} fill="none" stroke="#7a4d9e" strokeWidth="2.5"/>
    {d.map((p, i) => <g key={i}><circle cx={x(i)} cy={y(p.value)} r="3.5" fill="#f0995a"/>
      <text x={x(i)} y={H - pad + 16} textAnchor="middle" className="axis">{p.label}</text>
      <text x={x(i)} y={y(p.value) - 8} textAnchor="middle" className="pointval">{p.value}</text></g>)}
  </svg>;
}

function Histogram({ data }) {
  const d = arr(data); const max = Math.max(1, ...d.map(x => x.value)); const W = 460; const H = 180; const pad = 30;
  const bw = (W - pad * 2) / d.length;
  return <svg viewBox={`0 0 ${W} ${H}`} className="histogram" role="img" aria-label="distribution">
    {d.map((x, i) => { const h = x.value / max * (H - pad * 2); return <g key={i}>
      <rect x={pad + i * bw + 6} y={H - pad - h} width={bw - 12} height={h} rx="3" fill={PALETTE[i % PALETTE.length]}/>
      <text x={pad + i * bw + bw / 2} y={H - pad + 15} textAnchor="middle" className="axis">{x.label}</text>
      <text x={pad + i * bw + bw / 2} y={H - pad - h - 6} textAnchor="middle" className="pointval">{x.value}</text></g>; })}
  </svg>;
}

function Funnel({ data }) {
  const d = arr(data); const max = Math.max(1, ...d.map(x => x.value));
  const tone = ['#9a5fb5', '#c08457', '#e67e22', '#2e8b57'];
  return <div className="funnelchart">{d.map((x, i) => <div className="funnelrow" key={i}>
    <span className="funnellabel">{x.label}</span>
    <span className="funnelbar" style={{ width: `${Math.max(6, x.value / max * 100)}%`, background: tone[i % tone.length] }}>{nice(x.value)}</span>
  </div>)}</div>;
}

function Calibration({ cal }) {
  const d = (cal || []).filter(b => b && Number.isFinite(b.predicted) && Number.isFinite(b.actual));
  if (!d.length) return null;
  const W = 300; const H = 180; const pad = 34;
  const sx = v => pad + v * (W - pad * 2); const sy = v => H - pad - v * (H - pad * 2);
  return <svg viewBox={`0 0 ${W} ${H}`} className="linechart" role="img" aria-label="calibration">
    <line x1={pad} y1={H - pad} x2={W - pad} y2={pad} stroke="#cbb9d6" strokeDasharray="4 4"/>
    <polyline points={d.map(b => `${sx(b.predicted)},${sy(b.actual)}`).join(' ')} fill="none" stroke="#7a4d9e" strokeWidth="2.5"/>
    {d.map((b, i) => <circle key={i} cx={sx(b.predicted)} cy={sy(b.actual)} r="4" fill="#f0995a"/>)}
    <text x={W / 2} y={H - 6} textAnchor="middle" className="axis">predicted confidence →</text>
  </svg>;
}

function Card({ title, sub, children, wide }) {
  return <article className={`chart-card${wide ? ' wide' : ''}`}><div className="chart-head"><h4>{title}</h4>{sub && <span>{sub}</span>}</div>{children}</article>;
}

export default function ResearchStats({ stats }) {
  if (!stats || typeof stats !== 'object') return <p className="panel body-copy">Research statistics are not in the current snapshot.</p>;
  const h = stats.headline || {};
  const ml = stats.ml_benchmark || {};
  const kpis = [
    ['CT hostnames', h.ct_names], ['Assets inventoried', h.assets], ['Live (resolving)', h.live],
    ['Third parties', h.vendors], ['Findings', h.findings], ['Requests to bank hosts', h.requests_to_bank_hosts],
  ];
  return <div className="panel stats-panel">
    <p className="body-copy">Aggregate results of the passive research on <b>www.au.bank.in</b> and related domains. Counts only — no hostnames, IPs or URLs. {stats.collected && <>Collected {stats.collected}.</>}</p>
    <div className="stat-kpis">{kpis.map(([l, v], i) => <div key={i} className={`stat-kpi${l.includes('bank hosts') ? ' zero' : ''}`}>
      <strong>{nice(v)}</strong><span>{l}</span></div>)}</div>

    <div className="chart-grid">
      <Card title="Certificates discovered per year" sub="Certificate Transparency, first-seen"><Line data={stats.certs_per_year}/></Card>
      <Card title="Certificate issuers" sub="who signs the bank's certs"><Donut data={stats.issuers} label="issuers"/></Card>
      <Card title="Assets by environment" sub="name + DNS inferred"><Donut data={stats.by_environment} label="environments"/></Card>
      <Card title="Assets by exposure" sub="DNS resolution state"><Donut data={stats.by_exposure} label="exposure"/></Card>
      <Card title="Live hosting footprint" sub="where live assets resolve"><Bars data={stats.by_hosting}/></Card>
      <Card title="Passive sources used" sub="breadth of collection"><Bars data={stats.sources}/></Card>
      <Card title="Findings by severity" sub="risk-ranked"><Donut data={stats.findings_by_severity} colors={SEV} label="severity"/></Card>
      <Card title="Risk score distribution" sub="ScopeSight risk formula"><Histogram data={stats.risk_histogram}/></Card>
      <Card title="Third parties by category" sub="supply chain"><Bars data={stats.vendors_by_category}/></Card>
      <Card title="Email & DNS posture" sub="pass / warn / fail"><Donut data={stats.email_posture} colors={POSTURE} label="posture"/></Card>
      <Card title="Dangling-DNS precision (noise → signal)" sub="false-positive reduction" wide><Funnel data={stats.dangling_funnel}/></Card>
      <Card title="ML calibration vs rule baseline" sub={`acc ${ml.accuracy ?? '—'} · macro-F1 ${ml.macro_f1 ?? '—'} · Brier ${ml.brier ?? '—'}`}>
        <Calibration cal={ml.calibration}/></Card>
    </div>
  </div>;
}
