// Preview share for MBB Companion: /app/mbb-companion
// Serves the same index.html with app-specific Open Graph / Twitter meta so
// WhatsApp, Facebook, X and Telegram render the proper preview card.
const SITE = 'MBB Companion';
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ENTITIES[c]);

function metaDescription(app) {
  let text = String(app.description || app.tagline || '').replace(/\s+/g, ' ').trim();
  if (text.length > 185) text = text.slice(0, 182).replace(/\s+\S*$/, '') + '…';
  return text;
}

export async function onRequestGet({ params, request, env }) {
  const slug = decodeURIComponent(String(params.slug || ''));
  const origin = new URL(request.url).origin;
  const asset = (path) => env.ASSETS.fetch(new URL(path, origin).toString());
  const [pageRes, dataRes] = await Promise.all([
    asset('/index.html'),
    asset('/data/apps.json'),
  ]);
  if (!pageRes.ok) return pageRes;
  let app = null;
  try {
    const data = await dataRes.json();
    app = (data.apps || []).find((a) => a.slug === slug) || null;
  } catch { app = null; }
  if (!app) return Response.redirect(new URL('/', origin).toString(), 302);

  let html = await pageRes.text();
  const title = `${app.name} — ${app.tagline}`;
  const description = metaDescription(app);
  const pageUrl = `${origin}/app/${encodeURIComponent(slug)}`;
  const image = `${origin}/assets/og/mbb-companion.png`;
  html = html
    .replace(/<head>/, `<head>\n<base href="/">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(pageUrl)}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(image)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(description)}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${esc(image)}">`)
    .replace(/<\/head>/, `<link rel="canonical" href="${esc(pageUrl)}">\n<script>window.__APP_SLUG__=${JSON.stringify(slug)};</script>\n</head>`);
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=3600' } });
}
