// Single-user, loopback-only console. Not an authentication layer for remote deployments.
import { READONLY } from './deploy.mjs';
const localHost = /^(127\.0\.0\.1|localhost|\[::1\])(?::[0-9]{1,5})?$/i;
export function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store, private', 'X-Content-Type-Options': 'nosniff' } });
}
export function denied(request, write = false) { 
 const host = request.headers.get('host') || ''; 
 const site = request.headers.get('sec-fetch-site'); 
 if (READONLY) { 
 if (!write) return null; 
 const origin = request.headers.get('origin'); 
 if ((origin && origin !== `https://${host}` && origin !== `http://${host}`) || 
 request.headers.get('x-scopesight-intent') !== 'local-review') return json({ error: 'A same-origin request is required.' }, 403); 
 return null; 
 } 
 if (!localHost.test(host) || (site && !['same-origin','none'].includes(site))) return json({error:'Local console access only.'},403); 
 if (!write) return null; 
 if (request.headers.get('origin') !== `http://${host}` || request.headers.get('x-scopesight-intent') !== 'local-review') return json({error:'A same-origin local console action is required.'},403); 
 return null; 
 }
export async function limitedText(body, limit) {
  if (!body) throw Error('Missing body');
  const reader = body.getReader(); let length = 0; const chunks = [];
  try {
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) { await reader.cancel(); throw Error('Size limit'); }
      chunks.push(Buffer.from(value));
    }
    return new TextDecoder('utf-8', {fatal:true}).decode(Buffer.concat(chunks));
  } finally { reader.releaseLock(); }
}
