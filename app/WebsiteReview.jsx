const referenceOrigins = new Set([
  'https://owasp.org', 'https://asvs.owasp.org', 'https://cheatsheetseries.owasp.org',
  'https://www.w3.org', 'https://www.rfc-editor.org',
]);
const statuses = new Set(['Historical observation', 'Owner evidence needed', 'Source unavailable', 'Separate specimen']);
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const records = value => Array.isArray(value) ? value.filter(isRecord) : [];
const text = (value, fallback = 'Not supplied') => typeof value === 'string' && value.trim() ? value.trim() : fallback;
const strings = value => Array.isArray(value) ? value.map(item => text(item, '')).filter(Boolean) : [];

function referenceHref(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && referenceOrigins.has(url.origin) && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

function Source({ source }) {
  const digest = text(source.sha256, '');
  return <article className="review-entry">
    <h4>{text(source.label, 'Unnamed source')}</h4>
    <dl className="review-fields">
      <div><dt>Evidence ID</dt><dd><code>{text(source.id)}</code></dd></div>
      <div><dt>Source availability</dt><dd>{source.available === true ? 'Available' : source.available === false ? 'Unavailable' : 'Not supplied'}</dd></div>
      <div><dt>Capture dates</dt><dd>{text(source.dates)}</dd></div>
      <div><dt>SHA-256</dt><dd>{/^[a-f0-9]{64}$/i.test(digest) ? <code>{digest}</code> : digest ? 'Invalid digest' : 'Not supplied'}</dd></div>
      <div><dt>Source details</dt><dd>{text(source.detail)}</dd></div>
    </dl>
  </article>;
}

function Control({ control }) {
  return <article className="review-entry">
    <div className="review-entry-heading"><h4>{text(control.area, 'Unnamed control')}</h4>
      <span className="badge muted">{statuses.has(control.status) ? control.status : 'Status not supplied'}</span></div>
    <dl className="review-fields">
      <div><dt>Control ID</dt><dd><code>{text(control.id)}</code></dd></div>
      <div><dt>Evidence IDs</dt><dd><code>{strings(control.evidence).join(', ') || 'None supplied'}</code></dd></div>
      <div><dt>Observation</dt><dd>{text(control.observation)}</dd></div>
      <div><dt>Limitation</dt><dd>{text(control.limitation)}</dd></div>
      <div><dt>Owner</dt><dd>{text(control.owner)}</dd></div>
      <div><dt>Recommended next step</dt><dd>{text(control.next)}</dd></div>
      <div><dt>Reference IDs</dt><dd><code>{strings(control.refIds).join(', ') || 'None supplied'}</code></dd></div>
    </dl>
  </article>;
}

function Reference({ reference }) {
  const href = referenceHref(reference.url);
  const title = text(reference.title, 'Untitled reference');
  return <li><code>{text(reference.id)}</code>: {href
    ? <a href={href} rel="noreferrer">{title}</a>
    : <>{title} (link unavailable)</>}</li>;
}

export default function WebsiteReview({ review }) {
  const sources = records(review?.sources);
  const controls = records(review?.controls);
  const references = records(review?.references);
  const method = strings(review?.method);
  const available = isRecord(review) && Boolean(text(review.scope, '') || text(review.overview, '') || sources.length || controls.length || references.length || method.length);
  if (!available) return <p className="panel body-copy">No website review is available in the current dashboard snapshot.</p>;

  return <div className="panel website-report">
    <div className="review-actions">
      <a href="/#website-review">Direct dashboard link to this review</a>
      <button type="button" className="secondary" onClick={() => window.print()}>Print current website review</button>
    </div>
    <h3>Review overview</h3>
    <p>{text(review.overview, 'No overview supplied.')}</p>
    <dl className="review-fields">
      <div><dt>Website in scope</dt><dd>{text(review.scope)}</dd></div>
      <div><dt>Imported at</dt><dd>{text(review.importedAt)}</dd></div>
    </dl>
    <section><h3>Controls and recommendations</h3>
      {controls.length ? controls.map((control, i) => <Control key={`${text(control.id)}-${i}`} control={control}/>) : <p>No controls supplied.</p>}
    </section>
    <section><h3>Evidence sources</h3>
      {sources.length ? sources.map((source, i) => <Source key={`${text(source.id)}-${i}`} source={source}/>) : <p>No evidence sources supplied.</p>}
    </section>
    <section><h3>Method</h3>
      {method.length ? <ul>{method.map((step, i) => <li key={i}>{step}</li>)}</ul> : <p>No method supplied.</p>}
    </section>
    <section className="review-references"><h3>Standards references</h3>
      {references.length ? <ul>{references.map((reference, i) => <Reference key={`${text(reference.id)}-${i}`} reference={reference}/>)}</ul> : <p>No references supplied.</p>}
    </section>
  </div>;
}
