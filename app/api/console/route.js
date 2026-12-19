import { denied, json } from '../../../lib/http.mjs';
import { READONLY, consolePayload } from '../../../lib/deploy.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request) {
  const reject = denied(request); if (reject) return reject;
  if (READONLY) return json(consolePayload());
  try {
    // Load the SQLite-backed engines only in the local build, never in the hosted bundle.
    const [{ getStatus }, { readContextHistory }, { readWebsiteReport }, { aiEnabled }] = await Promise.all([
      import('../../../lib/engine.mjs'), import('../../../lib/context.mjs'),
      import('../../../lib/website-report.mjs'), import('../../../lib/reviewer.mjs'),
    ]);
    const { aiMethod, readAiEval } = await import('../../../lib/ai-method.mjs');
    const { readResearchStats } = await import('../../../lib/research-stats.mjs');
    const contextHistory = readContextHistory();
    return json({ ...getStatus(), deployment: 'local', context: contextHistory[0] ?? null, contextHistory, websiteReview: readWebsiteReport(), aiEval: readAiEval(), aiMethod, researchStats: readResearchStats(), aiEnabled: aiEnabled() });
  } catch { return json({ error: 'Cannot read local state. Check the app directory, private database permissions and worker status.' }, 503); }
}
