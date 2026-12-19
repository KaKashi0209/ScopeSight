import { denied, json, limitedText } from '../../../lib/http.mjs';
import { READONLY, readonlyReview } from '../../../lib/deploy.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function POST(request) {
  const reject = denied(request, true); if (reject) return reject;
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'Expected JSON.' }, 415);
  let id;
  try {
    const body = JSON.parse(await limitedText(request.body, 256));
    if (!body || Object.keys(body).length !== 1 || typeof body.id !== 'string' || !/^[a-f0-9]{64}$/.test(body.id)) throw Error();
    id = body.id;
  } catch { return json({ error: 'Select one current evidence ID.' }, 400); }
  if (READONLY) {
    const result = readonlyReview(id);
    return result ? json(result) : json({ error: 'This evidence is not in the hosted snapshot.' }, 404);
  }
  try {
    const [{ getStatus }, { review }] = await Promise.all([import('../../../lib/engine.mjs'), import('../../../lib/reviewer.mjs')]);
    const { findings, latest } = getStatus(); const f = findings.find(x => x.id === id);
    if (!f) return json({ error: 'This evidence is no longer open. Refresh the console.' }, 404);
    const result = await review(f, latest.id);
    if (result.busy) return json({ error: 'A local model review is already running.' }, 429);
    if (result.mode === 'local-ai' && getStatus().latest?.id !== latest.id) return json({ error: 'The baseline changed during review. Refresh and retry.' }, 409);
    return json(result);
  } catch { return json({ error: 'Local review unavailable.' }, 503); }
}
