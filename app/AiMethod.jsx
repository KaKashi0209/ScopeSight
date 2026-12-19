const isRecord = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const text = (v, f = 'Not supplied') => typeof v === 'string' && v.trim() ? v.trim() : f;
const num = v => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const pct = v => (num(v) === null ? '—' : `${Math.round(v * 100)}%`);

function Metric({ label, value }) {
  return <div className="ai-metric"><span>{label}</span><strong>{value}</strong></div>;
}

function Benchmark({ evalData }) {
  if (!isRecord(evalData)) return <p className="body-copy">The ML benchmark result is not in this snapshot.</p>;
  const h = evalData.heldout || {};
  const bins = Array.isArray(evalData.calibrationBins) ? evalData.calibrationBins : [];
  const dist = isRecord(evalData.labelDistribution) ? Object.entries(evalData.labelDistribution) : [];
  return <div className="ai-benchmark">
    <div className="review-entry-heading"><h4>{text(evalData.task, 'Rule-vs-model benchmark')}</h4>
      <span className={`badge ${evalData.rulesWin ? 'muted' : 'good'}`}>{evalData.rulesWin ? 'Rules win — kept' : 'Model wins — adopted'}</span></div>
    <p className="body-copy">{text(evalData.verdict)}</p>
    <div className="ai-metrics">
      <Metric label="Hosts evaluated" value={num(evalData.nHosts) ?? '—'}/>
      <Metric label="Held-out accuracy" value={pct(h.accuracy)}/>
      <Metric label="Macro-F1" value={num(h.macro_f1) ?? '—'}/>
      <Metric label="Brier (lower better)" value={num(h.brier) ?? '—'}/>
    </div>
    <dl className="review-fields">
      <div><dt>Model</dt><dd>{text(evalData.model)}</dd></div>
      <div><dt>Baseline</dt><dd>{text(evalData.baseline)}</dd></div>
      <div><dt>Label distribution</dt><dd>{dist.length ? dist.map(([k, v]) => `${k}: ${v}`).join(' · ') : '—'}</dd></div>
      <div><dt>Ambiguous / disagreements</dt><dd>{num(evalData.ambiguousCount) ?? '—'} ambiguous, {num(evalData.disagreementsCount) ?? '—'} high-confidence disagreements</dd></div>
    </dl>
    {bins.length > 0 && <div className="table-wrap"><table><caption className="sr-only">Calibration reliability bins</caption>
      <thead><tr><th scope="col">Confidence band</th><th scope="col">Predicted</th><th scope="col">Actual</th><th scope="col">n</th></tr></thead>
      <tbody>{bins.map((b, i) => <tr key={i}><th scope="row">{text(b.range)}</th><td>{pct(b.predicted)}</td><td>{pct(b.actual)}</td><td>{num(b.n) ?? '—'}</td></tr>)}</tbody>
    </table></div>}
  </div>;
}

export default function AiMethod({ ai, evalData, aiEnabled }) {
  if (!isRecord(ai)) return <p className="panel body-copy">AI/ML methodology is not in the current snapshot.</p>;
  const applied = Array.isArray(ai.applied) ? ai.applied : [];
  const roadmap = Array.isArray(ai.roadmap) ? ai.roadmap : [];
  return <div className="panel">
    <p className="body-copy ai-principle">{text(ai.principle)}</p>
    <section><h3>Measured: model vs rule baseline</h3>
      <Benchmark evalData={evalData}/>
      {isRecord(ai.benchmark) && <p className="hint">{text(ai.benchmark.note)}</p>}
    </section>
    <section><h3>Applied AI</h3>
      {applied.map((a, i) => <article className="ai-applied" key={i}>
        <div className="review-entry-heading"><h4>{text(a.name)}</h4>
          <span className="badge good">{text(a.status, 'Built')}{aiEnabled === false ? ' · model off in this demo' : ''}</span></div>
        <p className="body-copy">{text(a.what)}</p>
        {Array.isArray(a.guardrails) && <ul className="ai-guardrails">{a.guardrails.map((g, j) => <li key={j}>{text(g)}</li>)}</ul>}
      </article>)}
    </section>
    <section><h3>Roadmap — only where it will measurably help</h3>
      <ul className="ai-roadmap">{roadmap.map((r, i) => <li key={i}><strong>{text(r.name)}</strong><span>{text(r.why)}</span></li>)}</ul>
    </section>
  </div>;
}
