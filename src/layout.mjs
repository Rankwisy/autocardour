/** Shared page template. Every function receives `L`, the language bundle being rendered. */
import { SITE, PHOTOS, photoUrl, other, url, abs } from './site.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const stripTags = (s) => s.replace(/<[^>]+>/g, '');

/** Resolve {{pageKey}} tokens in content to same-language URLs (throws on unknown keys). */
const links = (L, html) => html.replace(/\{\{(\w+)\}\}/g, (_, key) => url(L, key));

const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function photo(key, alt, { w = 1200, eager = false, sizes = '100vw' } = {}) {
  if (!PHOTOS[key]) throw new Error(`unknown photo: ${key}`);
  const widths = [640, 1000, 1600].filter((px) => px <= w * 1.5);
  return `<img src="${photoUrl(key, w)}" srcset="${widths.map((px) => `${photoUrl(key, px)} ${px}w`).join(', ')}" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${Math.round(w * 0.66)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}>`;
}

/* ---------- <head> ---------- */
function head(L, key, v) {
  const p = L.pages[key];
  const O = other(L);
  const canonical = abs(L, key);
  const org = {
    '@type': 'Organization',
    '@id': `${L.domain}/#organization`,
    name: SITE.name,
    url: `${L.domain}/`,
    email: L.email,
    telephone: SITE.tel,
    areaServed: [
      { '@type': 'City', name: 'Dour' },
      { '@type': 'AdministrativeArea', name: 'Hainaut' },
    ],
  };
  const graph = [org];
  if (key === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${L.domain}/#website`, url: `${L.domain}/`, name: SITE.name, inLanguage: L.lang, publisher: { '@id': org['@id'] } });
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.ui.home, item: `${L.domain}/` },
        { '@type': 'ListItem', position: 2, name: p.nav, item: canonical },
      ],
    });
  }
  if (p.service) {
    graph.push({ '@type': 'Service', name: p.service, description: p.desc, url: canonical, provider: { '@id': org['@id'] }, areaServed: org.areaServed });
  }
  if (p.faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: stripTags(links(L, a)) } })),
    });
  }
  const ogImg = photoUrl(p.img || 'hero', 1200);
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="${L.lang}" href="${canonical}">
<link rel="alternate" hreflang="${O.lang}" href="${abs(O, key)}">
<link rel="alternate" hreflang="x-default" href="${abs(L.code === 'en' ? L : O, key)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="${L.ogLocale}">
<meta property="og:locale:alternate" content="${O.ogLocale}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${esc(ogImg)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f1a17">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/style.css?v=${v.css}">
<script src="/assets/main.js?v=${v.js}" defer></script>
${ld({ '@context': 'https://schema.org', '@graph': graph })}`;
}

/* ---------- Header / footer ---------- */
const PHONE_ICON = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>';
const tel = (cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="tel:${SITE.tel}">${PHONE_ICON} ${SITE.phone}</a>`;

function header(L, key) {
  const O = other(L);
  return `<a class="skip" href="#main">${L.ui.skip}</a>
<header class="hdr">
  <div class="topbar"><div class="wrap topbar-in">
    <span class="topbar-txt">${L.ui.callUs}</span>
    ${tel('topbar-tel')}
  </div></div>
  <div class="wrap hdr-in">
    <a class="brand" href="/" aria-label="${SITE.name} — ${L.ui.home}">AutoCar <span>Dour</span></a>
    <button class="nav-btn" type="button" aria-expanded="false" aria-controls="nav">${L.ui.menu}</button>
    <nav id="nav" class="nav" aria-label="${L.ui.mainNav}">
      <ul>
        ${L.nav.map((k) => `<li><a href="${url(L, k)}"${k === key ? ' aria-current="page"' : ''}>${L.pages[k].nav}</a></li>`).join('\n        ')}
        <li><a class="lang" href="${abs(O, key)}" hreflang="${O.lang}" lang="${O.code}">${O.ui.langName}</a></li>
        <li><a class="btn btn-accent" href="${url(L, 'contact')}">${L.ui.quote}</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function footer(L, key) {
  const O = other(L);
  const col = ([title, keys]) => `<div>
      <h2>${title}</h2>
      <ul>${keys.map((k) => `<li><a href="${url(L, k)}">${L.pages[k].nav}</a></li>`).join('')}</ul>
    </div>`;
  return `<footer class="ftr">
  <div class="wrap ftr-grid">
    <div>
      <p class="brand">AutoCar <span>Dour</span></p>
      <p>${L.ui.footerAbout}</p>
      <p>${tel()}<br><a href="mailto:${L.email}">${L.email}</a></p>
    </div>
    ${L.footer.map(col).join('\n    ')}
  </div>
  <div class="wrap ftr-base">
    <p>© ${new Date().getFullYear()} ${SITE.name} · 7370 Dour, Hainaut</p>
    <p><a href="${url(L, 'privacy')}">${L.pages.privacy.nav}</a> · <a href="${abs(O, key)}" hreflang="${O.lang}" lang="${O.code}">${O.ui.langName}</a></p>
  </div>
</footer>`;
}

/* ---------- Sections ---------- */
function hero(L, key) {
  const p = L.pages[key];
  const crumbs = key === 'home' ? '' : `<nav class="crumbs" aria-label="${L.ui.breadcrumb}"><a href="/">${L.ui.home}</a> <span aria-hidden="true">/</span> <span aria-current="page">${p.nav}</span></nav>`;
  return `<section class="hero${key === 'home' ? ' hero-home' : ''}${PHOTOS[p.img]?.textRight ? ' hero-right' : ''}">
  ${p.img ? `<div class="hero-media">${photo(p.img, p.imgAlt, { w: 1600, eager: true })}</div>` : ''}
  <div class="wrap hero-in">
    ${crumbs}
    <p class="eyebrow">${p.eyebrow}</p>
    <h1>${p.h1}</h1>
    <p class="hero-lead">${links(L, p.lead)}</p>
    ${p.plain ? '' : `<div class="btn-row">
      <a class="btn btn-accent btn-lg" href="${key === 'contact' ? '#quote' : url(L, 'contact')}">${L.ui.quote}</a>
      ${tel('btn btn-ghost btn-lg btn-tel')}
      <a class="btn btn-ghost btn-lg" href="mailto:${L.email}">${L.email}</a>
    </div>`}
  </div>
</section>`;
}

function section(L, s, i) {
  let body = s.html ? `<div class="prose">${links(L, s.html)}</div>` : '';
  if (s.cards) {
    body += `<div class="grid">
      ${s.cards.map((k) => `<article class="card">
        <h3><a href="${url(L, k)}">${L.pages[k].nav}</a></h3>
        <p>${L.pages[k].card}</p>
        <a class="more" href="${url(L, k)}" aria-label="${esc(`${L.ui.more} : ${L.pages[k].nav}`)}">${L.ui.more} →</a>
      </article>`).join('\n      ')}
    </div>`;
  }
  if (s.steps) {
    body += `<ol class="steps">
      ${s.steps.map(([t, x]) => `<li><h3>${t}</h3><p>${links(L, x)}</p></li>`).join('\n      ')}
    </ol>`;
  }
  return `<section class="sec${i % 2 ? ' sec-alt' : ''}">
  <div class="wrap">
    <h2>${s.h2}</h2>
    ${s.lead ? `<p class="lead">${links(L, s.lead)}</p>` : ''}
    ${body}
  </div>
</section>`;
}

function faq(L, p) {
  return `<section class="sec sec-faq">
  <div class="wrap">
    <h2>${L.ui.faq}</h2>
    <div class="faq">
      ${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${links(L, a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function related(L, p) {
  return `<section class="sec sec-alt">
  <div class="wrap">
    <h2>${L.ui.related}</h2>
    <ul class="related">
      ${p.related.map((k) => `<li><a href="${url(L, k)}"><strong>${L.pages[k].nav}</strong><span>${L.pages[k].card}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
}

/** Quote form — handled by Netlify Forms (no third-party script). */
function quote(L, key) {
  const f = L.form;
  const field = (id, label, attrs, req = true) => `<div class="field">
          <label for="${id}">${label}${req ? ' <span aria-hidden="true">*</span>' : ''}</label>
          <input id="${id}" name="${id}" ${attrs}${req ? ' required' : ''}>
        </div>`;
  return `<section class="sec sec-dark" id="quote">
  <div class="wrap quote">
    <div>
      <h2>${f.title}</h2>
      <p class="lead">${f.intro}</p>
      <p class="quote-mail">${f.mailLabel}<br>${tel()}<br><a href="mailto:${L.email}">${L.email}</a></p>
    </div>
    <form class="form" name="${f.name}" method="POST" action="${url(L, 'thanks')}" data-netlify="true" netlify-honeypot="bot-field">
      <input type="hidden" name="form-name" value="${f.name}">
      <input type="hidden" name="page" value="${key}">
      <p class="hp"><label>${f.hp} <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="form-grid">
        ${field('name', f.fields.name, 'type="text" autocomplete="name"')}
        ${field('email', f.fields.email, 'type="email" autocomplete="email"')}
        ${field('phone', f.fields.phone, 'type="tel" autocomplete="tel"', false)}
        ${field('date', f.fields.date, 'type="date"')}
        ${field('from', f.fields.from, `type="text" placeholder="${esc(f.fields.fromPh)}"`)}
        ${field('to', f.fields.to, `type="text" placeholder="${esc(f.fields.toPh)}"`)}
        ${field('passengers', f.fields.pax, 'type="number" min="1" max="99" inputmode="numeric"')}
      </div>
      <div class="field">
        <label for="message">${f.fields.message}</label>
        <textarea id="message" name="message" rows="4"></textarea>
      </div>
      <button class="btn btn-accent btn-lg" type="submit">${f.submit}</button>
      <p class="form-note">${links(L, f.note)}</p>
    </form>
  </div>
</section>`;
}

/* ---------- Page ---------- */
export function render(L, key, v) {
  const p = L.pages[key];
  return `<!doctype html>
<html lang="${L.lang}">
<head>
${head(L, key, v)}
</head>
<body>
${header(L, key)}
<main id="main">
${hero(L, key)}
${(p.sections || []).map((s, i) => section(L, s, i)).join('\n')}
${p.faq ? faq(L, p) : ''}
${p.related ? related(L, p) : ''}
${p.plain ? '' : quote(L, key)}
</main>
${footer(L, key)}
</body>
</html>
`;
}
