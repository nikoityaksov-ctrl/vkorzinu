export async function onRequest(context) {
  const url = new URL(context.request.url);
  const pathname = url.pathname.replace(/^\/sb/, '');
  const targetUrl = 'https://tjhlumgbbpnijwftwqav.supabase.co' + pathname + url.search;

  const headers = new Headers(context.request.headers);
  headers.set('Host', 'tjhlumgbbpnijwftwqav.supabase.co');

  return fetch(new Request(targetUrl, {
    method: context.request.method,
    headers,
    body: context.request.body
  }));
}