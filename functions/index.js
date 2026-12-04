// Cloudflare Pages Function: "/" -> /pt/ for Brazil, /en/ for everyone else.
export function onRequest({ request }) {
  const url = new URL(request.url);
  url.pathname = request.cf?.country === "BR" ? "/pt/" : "/en/";
  return Response.redirect(url.toString(), 302);
}
