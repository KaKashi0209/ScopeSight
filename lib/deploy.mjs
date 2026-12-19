// Hosted demo path. Imports only the baked snapshot: never node:sqlite, a worker or the filesystem.
// Vercel sets VERCEL=1 automatically, so the hosted deployment is read-only without manual config.
import snapshot from './snapshot.generated.mjs';

export const READONLY = process.env.SCOPESIGHT_READONLY === '1' || process.env.VERCEL === '1';

export function consolePayload() {
  return { ...snapshot, context: snapshot.contextHistory?.[0] ?? null };
}

// Deterministic rules-mode review from baked evidence. No model runs in the hosted demo.
export function readonlyReview(id) {
  const f = snapshot.findings.find(x => x.id === id);
  if (!f) return null;
  const supplied = f.rule === 'npm-audit-advisory';
  return {
    mode: 'rules', evidenceId: f.id, fallback: true,
    summary: supplied
      ? 'An owner-supplied dependency report records an advisory. A deployed, reachable vulnerability has not been established.'
      : 'The local rule found an explicit configuration value. A source match alone does not establish production impact.',
    action: f.advice || 'Review this evidence against the deployed configuration before changing its priority.',
  };
}
