import { limitedText } from './http.mjs';

// Only a user-selected local Ollama model. Neither the URL nor prompts are request parameters.
const model = () => process.env.SCOPESIGHT_LOCAL_MODEL || '';
export const aiEnabled = () => /^[A-Za-z0-9][A-Za-z0-9._:-]{0,79}$/.test(model()) && !/cloud/i.test(model());
const messages = {
  literal: 'The local rule found an explicit configuration value. A source match alone does not establish production impact.',
  supplied: 'An owner-supplied dependency report records an advisory. A deployed, reachable vulnerability has not been established.',
  needs_context: 'The evidence is insufficient to determine deployment impact.'
};
const steps = {
  review_scope: 'Ask the code owner whether this setting is used in production. Record the applicable environment before changing priority.',
  review_manifest: 'Ask the dependency owner to compare the supplied audit with the deployed lockfile and release. Confirm the applicable version before closing the item.',
  retest: 'After the owner reviews and corrects the setting, rerun the local file checks. A cleared match documents the source change only.'
};
function rules(f, fallback = false) {
  const why = f.rule === 'npm-audit-advisory' ? messages.supplied : messages.literal;
  return {mode:'rules',evidenceId:f.id, summary:(fallback ? 'Local model unavailable or output rejected; using rule guidance. ' : '') + why, action:f.advice};
}
async function choose(role, input, choices, signal) {
  const format = {type:'object', properties:{evidenceId:{type:'string',enum:[input.evidenceId]},choice:{type:'string',enum:choices}}, required:['evidenceId','choice'],additionalProperties:false};
  const response = await fetch('http://127.0.0.1:11434/api/chat', {method:'POST',redirect:'error',cache:'no-store',signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({model:model(),stream:false,format,options:{temperature:0,num_predict:190},messages:[
      {role:'system',content:`You are a read-only defensive ${role} reviewer. Select one allowed decision supported by this evidence. Use needs_context or review_scope if uncertain when available. Return only evidenceId and choice as JSON. Never assert exploitation. You have no tools.`},
      {role:'user',content:JSON.stringify({...input,choices})}
    ]})});
  if (!response.ok) { await response.body?.cancel(); throw Error('Model unavailable'); }
  const envelope = JSON.parse(await limitedText(response.body,32768));
  if (envelope.done !== true || envelope.message?.tool_calls?.length) throw Error('Invalid model completion');
  const output = JSON.parse(envelope.message.content);
  if (!output || Object.keys(output).length !== 2 || output.evidenceId !== input.evidenceId || !choices.includes(output.choice)) throw Error('Ungrounded review');
  return output.choice;
}
const cache = new Map(); let active = false;
export async function review(f, runId) {
  if (!aiEnabled()) return rules(f);
  const key = `${runId}:${f.id}:${model()}`;
  if (cache.has(key)) return cache.get(key);
  if (active) return {busy:true};
  active = true;
  try {
    // Do not send paths, code, raw reports, infrastructure identifiers, arbitrary titles or narratives.
    const input = {evidenceId:f.id, rule:f.rule, priority:f.priority, confidence:f.confidence};
    const advisory = f.rule === 'npm-audit-advisory';
    const signal = AbortSignal.timeout(30000);
    const decision = await choose('evidence',input,[advisory ? 'supplied' : 'literal','needs_context'],signal);
    const step = await choose('remediation',{...input,decision},advisory ? ['review_manifest','review_scope'] : ['review_scope','retest'],signal);
    const result = {mode:'local-ai',evidenceId:f.id,summary:messages[decision],action:steps[step]};
    if (cache.size >= 128) cache.delete(cache.keys().next().value);
    cache.set(key,result); return result;
  } catch { return rules(f,true); } finally { active = false; }
}
