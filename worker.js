// "/" -> /pt/ for Brazil, /en/ for everyone else. Everything else is served from _site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = request.cf?.country === "BR" ? "/pt/" : "/en/";
      return Response.redirect(url.toString(), 302);
    }
    return env.ASSETS.fetch(request);
  },
};
