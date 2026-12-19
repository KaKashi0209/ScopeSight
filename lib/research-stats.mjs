// Reads the committed aggregate research statistics (no hostnames/IPs/URLs).
// Used by build-snapshot (baked for hosted) and the local console route.
import { readFileSync } from 'node:fs';
import path from 'node:path';

export function readResearchStats() {
  try {
    return JSON.parse(readFileSync(path.resolve(process.cwd(), 'data', 'research-stats.json'), 'utf8'));
  } catch { return null; }
}
