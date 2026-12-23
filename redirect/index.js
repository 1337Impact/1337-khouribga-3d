// Sends visitors of the old workers.dev link to the new domain and keeps the path.
const NEW = 'https://1337-campus.benkhattab.com';

export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    return new Response(null, { status: 302, headers: { Location: NEW + pathname + search } });
  },
};
