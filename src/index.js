// oilgaterealty.com: static site served from ./public.
// www -> apex. App routes serve index.html (the shell routes on the client).
// Unknown paths on the apex go to the vacation rentals site (old Lodgify links).
// Any host other than the apex is a preview and is marked noindex.
const PROD = "oilgaterealty.com";
const VR = "https://vacationrentals.oilgaterealty.com/";
const ROUTES = new Set([
  "/", "/stays", "/rentals", "/rentals/1801-malasia", "/rentals/2293-quayle", "/scout",
  "/construction", "/calculators", "/commercial", "/tenants", "/capital",
  "/capital/investors", "/capital/lenders",
]);
const SECURITY = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=()",
  "Strict-Transport-Security": "max-age=31536000",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www." + PROD) {
      url.hostname = PROD;
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
    const target = ROUTES.has(path) ? new Request(new URL("/", url), request) : request;
    const asset = await env.ASSETS.fetch(target);
    if (asset.status === 404 && url.hostname === PROD) return Response.redirect(VR, 301);
    const res = new Response(asset.body, asset);
    for (const [k, v] of Object.entries(SECURITY)) res.headers.set(k, v);
    if (url.hostname !== PROD) res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  },
};
