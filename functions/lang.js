// Which language the staff speaks to this visitor. Cloudflare knows the country of every request, so nobody has to look at an address.
// Only the language leaves this endpoint. It keeps nothing and writes nothing down, and no cache may give one visitor's answer to another.
export const onRequestGet = ({request}) =>
  Response.json({lang: request.cf?.country === 'MA' ? 'ary' : 'en'}, {headers: {'Cache-Control': 'private, no-store'}});
