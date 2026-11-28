/**
 * Post-build validation — fails the build (exit 1) on:
 * broken internal links, missing/duplicate canonicals, wrong-domain canonicals,
 * non-reciprocal hreflang, duplicate titles/descriptions, sitemap/page mismatch,
 * or the wrong contact e-mail on a domain.
 * Usage: node tools/check.mjs   (after tools/build.mjs)
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, other } from '../src/site.mjs';

const DIST = join(import.meta.dirname, '..', 'dist');
const errors = [];
const err = (m) => errors.push(m);

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : e.name === 'index.html' ? [join(dir, e.name)] : []);
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

/** Does a root-relative or same-domain URL resolve to a file in this language folder? */
const exists = (L, href) => {
  const path = href.replace(L.domain, '').split(/[?#]/)[0];
  return existsSync(join(DIST, L.code, path.endsWith('/') ? `${path}index.html` : path));
};

for (const L of LOCALES) {
  const O = other(L);
  const root = join(DIST, L.code);
  const titles = new Map(), descs = new Map(), canonicals = new Set();
  const sitemap = all(readFileSync(join(root, 'sitemap.xml'), 'utf8'), /<loc>([^<]+)<\/loc>/g);

  for (const file of walk(root)) {
    const html = readFileSync(file, 'utf8');
    const where = file.slice(DIST.length + 1);

    for (const href of all(html, /(?:href|src|action)="(\/[^"]*)"/g)) {
      if (!exists(L, href)) err(`${where}: broken internal link ${href}`);
    }

    const canon = all(html, /<link rel="canonical" href="([^"]+)"/g);
    if (canon.length !== 1) err(`${where}: expected 1 canonical, found ${canon.length}`);
    else {
      if (!canon[0].startsWith(`${L.domain}/`)) err(`${where}: canonical on wrong domain: ${canon[0]}`);
      if (canonicals.has(canon[0])) err(`${where}: duplicate canonical ${canon[0]}`);
      canonicals.add(canon[0]);
      if (!exists(L, canon[0])) err(`${where}: canonical does not resolve: ${canon[0]}`);
      const noindex = html.includes('content="noindex');
      if (noindex === sitemap.includes(canon[0])) err(`${where}: sitemap/noindex mismatch for ${canon[0]}`);
    }

    const alt = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
    if (alt[L.lang] !== canon[0]) err(`${where}: hreflang ${L.lang} must equal the canonical`);
    if (!alt[O.lang] || !exists(O, alt[O.lang])) err(`${where}: hreflang ${O.lang} target missing: ${alt[O.lang]}`);
    else if (!readFileSync(join(DIST, O.code, alt[O.lang].replace(O.domain, ''), 'index.html'), 'utf8').includes(`hreflang="${L.lang}" href="${canon[0]}"`)) {
      err(`${where}: hreflang not reciprocated by ${alt[O.lang]}`);
    }
    if (!alt['x-default']) err(`${where}: missing x-default`);

    const [title] = all(html, /<title>([^<]+)<\/title>/g);
    const [desc] = all(html, /<meta name="description" content="([^"]+)"/g);
    if (titles.has(title)) err(`${where}: duplicate title with ${titles.get(title)}`);
    if (descs.has(desc)) err(`${where}: duplicate description with ${descs.get(desc)}`);
    titles.set(title, where); descs.set(desc, where);
    if (all(html, /<h1[ >]/g).length !== 0 && (html.match(/<h1[ >]/g) || []).length !== 1) err(`${where}: expected exactly one h1`);
    if (!html.includes(`<html lang="${L.lang}">`)) err(`${where}: wrong html lang`);

    if (html.includes(O.email)) err(`${where}: contains the other domain's e-mail (${O.email})`);
    if (!html.includes(`mailto:${L.email}`)) err(`${where}: missing ${L.email}`);
  }

  if (sitemap.some((u) => !canonicals.has(u))) err(`${L.code}/sitemap.xml lists a URL with no page`);
  if (!readFileSync(join(root, 'robots.txt'), 'utf8').includes(`Sitemap: ${L.domain}/sitemap.xml`)) err(`${L.code}/robots.txt: wrong sitemap`);
  console.log(`✔ ${L.code}: ${canonicals.size} pages checked`);
}

if (errors.length) {
  console.error(`\n✖ ${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log('✔ links, canonicals, hreflang, sitemaps, metadata and e-mails are consistent');
