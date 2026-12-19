import { denied, json, limitedText } from '../../../lib/http.mjs';
import { READONLY } from '../../../lib/deploy.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
let busy = false;
export async function POST(request) {
  const reject = denied(request, true); if (reject) return reject;
  if (READONLY) return json({ error: 'This hosted demo is read-only. Live baseline and rescan run in the local build (see Instructions to Run).' }, 403);
  // Next can supply an empty stream even for a bodyless browser POST. Reject actual bytes, not the stream object.
  try {
    if (Number(request.headers.get('content-length') || '0') !== 0) throw Error('Nonempty request');
    if (request.body) await limitedText(request.body, 0);
  } catch { return json({ error: 'This action takes no inputs or targets.' }, 400); }
  if (busy) return json({ error: 'A manual scan is already running.' }, 409);
  busy = true;
  try {
    const { execFile } = await import('node:child_process');
    const { promisify } = await import('node:util');
    const path = (await import('node:path')).default;
    const { stdout } = await promisify(execFile)(process.execPath, [path.resolve('scripts', 'watch.mjs'), '--once'],
      { shell: false, windowsHide: true, timeout: 20000, maxBuffer: 4096 });
    const { changed, runId } = JSON.parse(stdout.trim());
    return json({ changed, runId });
  } catch { return json({ error: 'Scan did not complete. Check the monitored file types, size limits and local state. The last committed baseline is retained.' }, 422); }
  finally { busy = false; }
}
