// Only the public count leaves this endpoint. Never forward visitor headers or query strings.
const repo = '1337Impact/1337-khouribga-3d';
const valid = n => Number.isSafeInteger(n) && n >= 0;
async function readStars() {
  const options = () => ({headers: {'User-Agent': '1337-campus'}, signal: AbortSignal.timeout(3000)});
  try {
    const response = await fetch('https://api.github.com/repos/' + repo, options());
    if (response.ok) {
      const n = (await response.json()).stargazers_count;
      if (valid(n)) return n;
    }
  } catch {}
  // Shared Cloudflare addresses can hit the anonymous API limit. The public
  // repository page also includes the unrounded count in its embedded data.
  try {
    const page = await fetch('https://github.com/' + repo, options());
    if (page.ok) {
      const match = /"stargazerCount":(\d+)[,}]/.exec(await page.text());
      if (match && valid(Number(match[1]))) return Number(match[1]);
    }
  } catch {}
  return null;
}

export async function onRequestGet({request, waitUntil}) {
  const key = new URL('/stars', request.url).href;
  const cache = caches.default;
  const hit = await cache.match(key);
  if (hit) return hit;
  const stars = await readStars();
  const ttl = stars === null ? 10 : 120;
  const response = Response.json({stars}, {headers: {'Cache-Control': 'public, max-age=' + ttl}});
  waitUntil(cache.put(key, response.clone()));
  return response;
}
