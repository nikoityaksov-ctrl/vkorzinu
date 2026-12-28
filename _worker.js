export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/sb/')) {
      const sub = 'tjhlumgbbpnijwftwqav';
      const targetUrl =
        'https://' +
        sub +
        '.' +
        'supabase' +
        '.' +
        'co' +
        url.pathname.replace(/^\/sb/, '') +
        url.search;

      const headers = new Headers(request.headers);
      headers.set('Host', sub + '.' + 'supabase' + '.' + 'co');

      headers.delete('cf-connecting-ip');
      headers.delete('cf-ipcountry');
      headers.delete('cf-ray');
      headers.delete('cf-visitor');
      headers.delete('x-forwarded-for');
      headers.delete('x-forwarded-proto');

      const resp = await fetch(targetUrl, {
        method: request.method,
        headers,
        redirect: 'follow',
        body:
          request.method !== 'GET' && request.method !== 'HEAD'
            ? request.body
            : undefined,
      });

      const respHeaders = new Headers(resp.headers);
      respHeaders.set('Access-Control-Allow-Origin', '*');

      return new Response(resp.body, {
        status: resp.status,
        statusText: resp.statusText,
        headers: respHeaders,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
