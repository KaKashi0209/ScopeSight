#!/usr/bin/env node
import { intervalSeconds, runScan } from '../lib/engine.mjs';

import { syncContext } from '../lib/context.mjs';
import { syncWebsiteReport } from '../lib/website-report.mjs';
let previousContext;
let websiteWriteFailed = false;
const args = process.argv.slice(2);
const once = args.length === 1 && args[0] === '--once';
if (args.length && !once) {
  console.error('Usage: node scripts/watch.mjs [--once]');
  process.exitCode = 2;
} else {
  let timer;
  function poll() {
    if (!once) {
      const context = syncContext();
      if (context.status !== previousContext && !context.ok) console.error(`Archive refresh skipped (${context.status}); retaining last good counts.`);
      previousContext = context.status;
      try { syncWebsiteReport(); websiteWriteFailed = false; }
      catch { if (!websiteWriteFailed) console.error('Website evidence import failed; check the private store.'); websiteWriteFailed = true; }
    }
    try {
      const result = runScan(once ? 'manual' : 'watcher');
      if (once || result.changed) console.log(JSON.stringify(result));
    } catch (err) {
      // Do not log native exceptions that may contain absolute paths or source details.
      console.error(`Local scan failed; no baseline update. (${err.code === 'ERR_SQLITE_ERROR' ? 'database' : 'input or state'})`);
      if (once) process.exitCode = 1;
    }
    if (!once) timer = setTimeout(poll, intervalSeconds * 1000);
  }
  if (!once) {
    const stop = () => clearTimeout(timer);
    process.once('SIGINT', stop); process.once('SIGTERM', stop);
  }
  poll();
}
