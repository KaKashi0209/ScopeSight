import { syncContext } from '../lib/context.mjs';

// No source overrides or raw diagnostics. The worker consumes one fixed local snapshot.
if (process.argv.length !== 2) {
  console.error('This command takes no arguments.');
  process.exitCode = 2;
} else {
  const result = syncContext();
  console.log(JSON.stringify(result));
  if (!result.ok) process.exitCode = 1;
}
