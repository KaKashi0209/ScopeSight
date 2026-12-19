import { syncWebsiteReport, readWebsiteReport } from '../lib/website-report.mjs';
try {
  const changed=syncWebsiteReport();
  const r=readWebsiteReport();
  if(!r) throw Error();
  console.log(JSON.stringify({changed, scope:r.scope, importedAt:r.importedAt,sources:r.sources.map(({id,available})=>({id,available})),controls:r.controls.length}));
  if(r.sources.some(s=>!s.available)) process.exitCode=2;
} catch {console.error('Website evidence import failed. Check the app root, fixed evidence sources and private state.');process.exitCode=1;}
