import { line } from '../source/door.js';
// addresses that have knocked too often, and until when. it spares a question for each knock of a script that never stops
const shut = new Map(), REST = 5e3;
// The door to the rooms. Cloudflare Pages runs this for /ws and answers everything else from site.
// It checks who knocks and passes them on to a room in source/server.js.
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const room = url.searchParams.get('room') || 'campus';
  if (request.headers.get('Upgrade') !== 'websocket') return new Response('This address is for the walkthrough', { status: 426 });
  // other websites cannot use this server
  let from = '';
  try { from = new URL(request.headers.get('Origin')).host; } catch {}
  if (from !== url.host) return new Response('Wrong origin', { status: 403 });
  if (!/^[a-z0-9-]{1,40}$/.test(room)) return new Response('Bad room', { status: 400 });
  // how many new lines one address may open, see source/door.js. when nobody can answer, people still come in
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown', home = line(ip), now = Date.now();
  let ok = !(shut.get(home) > now);
  if (ok) try { ok = await env.DOOR.get(env.DOOR.idFromName(home)).knock() !== false; } catch (e) { console.error('door', e.message); }
  if (!ok) {
    if (!(shut.get(home) > now)) { if (shut.size > 5000) shut.clear(); shut.set(home, now + REST); }
    return new Response('Too many connections', { status: 429, headers: { 'Retry-After': '10' } });
  }
  // Overwrite any client-supplied value at the Pages edge, before the Worker hop.
  const forward=new Request(request);
  forward.headers.set('X-Campus-IP',ip);
  // only a server on your own computer has this setting. in the tests visitors jump from place to place, which the room refuses otherwise
  forward.headers.set('X-Campus-Test',env.TEST_MOVES==='1'?'1':'0');
  return env.CAMPUS.get(env.CAMPUS.idFromName(room)).fetch(forward);
}
