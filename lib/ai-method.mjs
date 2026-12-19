// Static AI/ML methodology plus a sanitized reader for the local ML benchmark result.
// No secrets, no bank hostnames. Baked into the hosted snapshot; read live in local mode.
import { readFileSync } from 'node:fs';
import path from 'node:path';

export function readAiEval() {
  try {
    const m = JSON.parse(readFileSync(path.resolve(process.cwd(), '..', 'osint', 'raw', 'ml_env.json'), 'utf8'));
    return {
      task: m.task, model: m.model, baseline: m.baseline, rulesWin: m.rules_win, verdict: m.verdict,
      nHosts: m.n_hosts, classSupport: m.class_support, labelDistribution: m.full_label_distribution,
      heldout: m.heldout, calibrationBins: m.calibration_bins,
      ambiguousCount: m.ambiguous_count, disagreementsCount: m.disagreements_count,
      topTokens: m.top_tokens_per_class,
    };
  } catch { return null; }
}

export const aiMethod = {
  principle: 'AI is used only where it measurably beats a transparent rule baseline, and only under guardrails. Rules decide first; models assist on ambiguity and explanation; every AI output must cite evidence we supplied.',
  applied: [
    {
      name: 'Guardrailed finding reviewer (optional local LLM)',
      status: 'Built',
      what: 'On demand, explains or triages one selected finding. Receives only an evidence ID, rule label, priority and confidence — never source code, paths or bank data.',
      guardrails: [
        'Runs against a loopback-only local model (Ollama); redirects refused; no tools, shell or filesystem.',
        'Output constrained to a JSON schema with an allowed-decision enum; the evidence ID must match the request.',
        'Cannot create findings, raise severity, close evidence or approve a target.',
        'Temperature 0; one concurrent review; cached. A timeout or invalid reply falls back to deterministic rules.',
      ],
    },
  ],
  benchmark: {
    name: 'Environment classifier vs regex baseline',
    status: 'Measured — rules win, so rules kept',
    note: 'We trained a calibrated char-n-gram classifier on the hostname corpus and compared it to the boundary-anchored regex. It reproduced the rule without beating it, so we did not add model complexity. This is the discipline, not a shipped model.',
  },
  roadmap: [
    { name: 'CVE applicability triage (LLM, schema-bound)', why: 'Reads affected-range, backport and prerequisite conditions. Needs a labeled evaluation set before we claim precision; today the rule+evidence pipeline handles it with a "needs review" verdict.' },
    { name: 'Supply-chain graph risk propagation (GraphSAGE/GAT)', why: 'Propagates risk across the vendor/dependency graph. Justified once the dependency graph has enough owner-confirmed edges to evaluate.' },
    { name: 'Evidence-entailment check (NLI, e.g. DeBERTa)', why: 'Verifies an LLM claim is entailed by retrieved evidence. A strong hallucination guard; deferred because it needs a local model and a labeled claim/evidence set to calibrate.' },
  ],
};
