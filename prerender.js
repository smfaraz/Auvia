// Pre-renders every public page to static HTML (handoff build rule 1): full copy, one H1, links, title,
// description, canonical, hreflang and JSON-LD are in the HTML that search engines and AI crawlers receive.
// Also writes sitemap.xml (with hreflang alternates) and robots.txt (AI search crawlers allowed).
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const ssrEntry = path.join(__dirname, 'dist-ssr', 'entry-server.js');
const SITE = 'https://www.auviatherapy.com';

const { render, missingWords, ROUTES, canonicalOf, hreflangOf, schemaOf, isPublished, preloadAllPages, styleRouteOf } = await import(pathToFileURL(ssrEntry).href);
await preloadAllPages();
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Each lazy page keeps its own stylesheet. Without a link in the HTML the page shows unstyled until its script arrives.
const cssFile = (name) => {
  const file = fs.readdirSync(path.join(dist, 'assets')).find((f) => f.startsWith(`${name}-`) && f.endsWith('.css'));
  if (!file) throw new Error(`stylesheet missing from the build: ${name}`);
  return `<link rel="stylesheet" crossorigin href="/assets/${file}">`;
};
const PAGE_CSS = [
  [/^\/$/, cssFile('Home')],
  [/^\/locations\/irving-tx$/, cssFile('LocationDetail')],
  [/^\/(services|insurance|about|careers|contact|parent-help-center|parent-guide|what-is-aba|what-is-autism|privacy|terms|accessibility)$/, cssFile('pages')],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const now = new Date();
// The same escaping React uses for text.
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const live = ROUTES.filter((r) => isPublished(r, now));
let ok = 0;
const failed = [];

for (const meta of live) {
  let body;
  const preloads = [];
  try {
    // React 19 hoists Helmet tags into the rendered body; the head copies are written below, so drop these.
    missingWords.clear();
    body = render(meta.path).html
      .replace(/<title[^>]*>[\s\S]*?<\/title>/g, '')
      .replace(/<meta [^>]*>/g, '')
      .replace(/<link rel="(canonical|alternate)"[^>]*>/g, '')
      .replace(/^(<link rel="preload"[^>]*>)+/, (links) => { preloads.push(links); return ''; });
    // The schema stays where React draws it in the body: moving it would make the browser redraw the whole page.
    // Shared pages: any English still showing on the Spanish page stops the build. Text in hidden sections does not count.
    const untranslated = [...missingWords].filter((words) => body.includes(escapeHtml(words)));
    if (untranslated.length) throw new Error(`no Spanish for: ${untranslated.join(' | ')}`);
    if (schemaOf(meta).length && !body.includes('application/ld+json')) throw new Error('schema missing from the page');
  } catch (err) {
    failed.push(`${meta.path}: ${err.message}`);
    continue;
  }
  const canonical = canonicalOf(meta.path);
  // data-rh lets react-helmet-async take these tags over in the browser instead of duplicating them.
  const head = [
    `<meta name="description" content="${esc(meta.description)}" data-rh="true" />`,
    `<link rel="canonical" href="${canonical}" data-rh="true" />`,
    ...hreflangOf(meta).map((h) => `<link rel="alternate" hreflang="${h.hreflang}" href="${h.href}" data-rh="true" />`),
    `<meta property="og:type" content="${meta.article ? 'article' : 'website'}" data-rh="true" />`,
    `<meta property="og:title" content="${esc(meta.title)}" data-rh="true" />`,
    `<meta property="og:description" content="${esc(meta.description)}" data-rh="true" />`,
    `<meta property="og:url" content="${canonical}" data-rh="true" />`,
    `<meta property="og:locale" content="${meta.lang === 'es' ? 'es_US' : 'en_US'}" data-rh="true" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" data-rh="true" />`,
    ...preloads,
  ].join('\n  ');
  const html = template
    .replace('<html lang="en">', `<html lang="${meta.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title data-rh="true">${esc(meta.title)}</title>`)
    .replace('<!--app-head-->', head)
    .replace('data-page=""', `data-page="${meta.path}"`)
    .replace('<!--app-html-->', () => body);
  const pageCss = PAGE_CSS.find(([route]) => route.test(styleRouteOf(meta.path)))?.[1];
  // After the main stylesheet, the same order the browser uses when it adds the file itself.
  const styled = pageCss ? html.replace(/<link rel="stylesheet"[^>]*href="\/assets\/index-[^>]*>/, (link) => `${link}\n  ${pageCss}`) : html;
  if (pageCss && styled === html) { failed.push(`${meta.path}: page stylesheet not linked`); continue; }
  const outDir = meta.path === '/' ? dist : path.join(dist, meta.path.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), styled);
  ok++;
}

// Admin gets an empty shell. Unknown addresses get 404.html, which Vercel serves with a real "404 not found" status.
const plain = (title) => template
  .replace(/<title>[\s\S]*?<\/title>/, `<title data-rh="true">${title}</title>`)
  .replace('<!--app-head-->', '<meta name="robots" content="noindex, nofollow" data-rh="true" />')
  .replace('<!--app-html-->', '');
fs.writeFileSync(path.join(dist, 'admin.html'), plain('Admin | Auvia Behavior Centers'));
fs.writeFileSync(path.join(dist, '404.html'), plain('Page not found | Auvia Behavior Centers'));

// Sitemap: every live English and Spanish page and post, with hreflang alternates.
const urls = live.filter((meta) => !meta.noindex).map((meta) => {
  const alts = hreflangOf(meta).map((h) => `    <xhtml:link rel="alternate" hreflang="${h.hreflang}" href="${h.href}" />`).join('\n');
  return `  <url>\n    <loc>${canonicalOf(meta.path)}</loc>\n    <lastmod>${now.toISOString().slice(0, 10)}</lastmod>${alts ? `\n${alts}` : ''}\n  </url>`;
});
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);

// robots.txt exactly as the handoff (LAUNCH-SEO.md "AI search readiness"), plus the admin area kept out of search.
const bots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot'];
const robots = [
  'User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /unapproved-sections', '',
  '# AI search and assistant crawlers: allowed so AI tools can find and cite Auvia',
  ...bots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
  `Sitemap: ${SITE}/sitemap.xml`, '',
].join('\n');
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);

console.log(`Prerendered ${ok} of ${live.length} pages. Sitemap: ${urls.length} URLs.`);
if (failed.length) {
  console.error('Prerender failed for:\n' + failed.join('\n'));
  process.exit(1);
}
