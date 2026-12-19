// Fixed commands. The watchdog and Next share a lifecycle; never bind to the LAN.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(import.meta.url);
const [mode,...rest] = process.argv.slice(2);
if (!['dev','start'].includes(mode) || rest.length) throw Error('Use npm run dev or npm start.');
const args = [require.resolve('next/dist/bin/next'),mode,...(mode==='dev' ? ['--webpack'] : []),'-H','127.0.0.1','-p','3000'];
// Run the watcher in a separate process so file reads never block browser requests.
const spawnNode = a => spawn(process.execPath,a,{shell:false,stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});
const children = [spawnNode(args),spawnNode([resolve('scripts/watch.mjs')])];
let stopping = false;
function stop(code) { if (stopping) return; stopping = true; process.exitCode = code; for (const p of children) if (p.exitCode===null && p.signalCode===null) p.kill(); }
for (const child of children) { child.on('error',()=>stop(1)); child.on('exit',code=>stop(code ?? 1)); }
process.once('SIGINT',()=>stop(0)); process.once('SIGTERM',()=>stop(0));
