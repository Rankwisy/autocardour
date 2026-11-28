/**
 * Static site generator — no dependencies.
 * Writes dist/fr (served on autocardour.be) and dist/en (served on autocardour.com).
 * Usage: node tools/build.mjs
 */
import { writeFileSync, mkdirSync, readFileSync, rmSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, KEYS, abs, other } from '../src/site.mjs';
import { render } from '../src/layout.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const ASSETS = join(ROOT, 'src', 'assets');

const write = (rel, content) => {
  const file = join(DIST, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
};
const hash = (name) => createHash('sha1').update(readFileSync(join(ASSETS, name))).digest('hex').slice(0, 10);

rmSync(DIST, { recursive: true, force: true });
const v = { css: hash('style.css'), js: hash('main.js') };
const today = new Date().toISOString().slice(0, 10);

for (const L of LOCALES) {
  const O = other(L);
  // Both bundles must define the same pages, otherwise hreflang pairs would break.
  const missing = KEYS.filter((k) => !L.pages[k]).concat(Object.keys(L.pages).filter((k) => !KEYS.includes(k)));
  if (missing.length) throw new Error(`[${L.code}] page keys out of sync: ${missing.join(', ')}`);

  for (const key of KEYS) {
    const slug = L.pages[key].slug;
    write(`${L.code}/${slug ? `${slug}/` : ''}index.html`, render(L, key, v));
  }

  // Each language folder is self-contained: the domain rewrite maps "/" onto it.
  cpSync(ASSETS, join(DIST, L.code, 'assets'), { recursive: true });

  const indexable = KEYS.filter((k) => !L.pages[k].noindex);
  write(`${L.code}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable.map((k) => `  <url>
    <loc>${abs(L, k)}</loc>
    <xhtml:link rel="alternate" hreflang="${L.lang}" href="${abs(L, k)}"/>
    <xhtml:link rel="alternate" hreflang="${O.lang}" href="${abs(O, k)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(L.code === 'en' ? L : O, k)}"/>
    <lastmod>${today}</lastmod>
  </url>`).join('\n')}
</urlset>
`);

  write(`${L.code}/robots.txt`, `User-agent: *
Allow: /
${KEYS.filter((k) => L.pages[k].noindex).map((k) => `Disallow: /${L.pages[k].slug}/`).join('\n')}

Sitemap: ${L.domain}/sitemap.xml
`);

  console.log(`✔ ${L.code}: ${KEYS.length} pages, ${indexable.length} in sitemap → ${L.domain}`);
}

/* Shared 404 (Netlify serves /404.html for any unmatched path on either domain). */
write('404.html', `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 — AutoCar Dour</title>
<link rel="stylesheet" href="/assets/style.css?v=${v.css}">
</head>
<body>
<main class="hero hero-home">
  <div class="wrap hero-in">
    <p class="eyebrow">404</p>
    <h1>Page introuvable</h1>
    <p class="hero-lead">Cette page n'existe pas ou a été déplacée. <span lang="en">This page does not exist or has moved.</span></p>
    <div class="btn-row"><a class="btn btn-accent btn-lg" href="/">AutoCar Dour</a></div>
  </div>
</main>
</body>
</html>
`);
