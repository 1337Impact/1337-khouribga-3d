// Only the public count leaves this endpoint. Never forward visitor headers or query strings.
export async function onRequestGet({request, waitUntil}) {
  const key = new URL('/stars', request.url).href;
  const cache = caches.default;
  const hit = await cache.match(key);
  if (hit) return hit;
  let stars = null;
  try {
    const repo = await fetch('https://api.github.com/repos/1337Impact/1337-khouribga-3d', {
      headers: {'User-Agent': '1337-campus'},
      signal: AbortSignal.timeout(5000)
    });
    if (repo.ok) {
      const n = (await repo.json()).stargazers_count;
      if (Number.isSafeInteger(n) && n >= 0) stars = n;
    }
  } catch {} // Leave the link usable if GitHub is unavailable.
  const response = Response.json({stars}, {headers: {'Cache-Control': 'public, max-age=120'}});
  waitUntil(cache.put(key, response.clone()));
  return response;
}
