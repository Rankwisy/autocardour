# AutoCar Dour

Bilingual static website for AutoCar Dour — one repository, one Netlify site, two domains:

| Domain | Language | Build output |
|---|---|---|
| https://autocardour.be | French (fr-BE) | `dist/fr/` |
| https://autocardour.com | English (en) | `dist/en/` |

No framework and no dependencies: a small Node script (adapted from the limousinebruxelles.com generator) renders every page from the content files.

## Commands

```
node tools/build.mjs   # writes dist/
node tools/check.mjs   # validates dist/ (fails on broken links, canonical/hreflang/sitemap errors, wrong e-mail)
node tools/serve.mjs   # preview: French on http://localhost:4321, English on http://localhost:4322
```

Requires Node 20+.

## Structure

```
src/
  content/fr.mjs   French pages (text, slugs, titles, descriptions, FAQ)
  content/en.mjs   English pages — same page keys, own slugs and wording
  layout.mjs       shared template: head/SEO, header, sections, FAQ, quote form, footer
  site.mjs         locales, URL helpers, photo list
  assets/          style.css, main.js, favicon.svg (copied into each language folder)
tools/             build, check, local preview
netlify.toml       build settings, domain rewrites, security headers
```

Each page has a key (e.g. `airport`) shared by both languages. That key drives the language switcher, `hreflang` pairs and sitemap alternates. In body text, `{{key}}` becomes a link to that page in the same language; an unknown key fails the build.

## How the two domains work

The build produces two self-contained folders. `netlify.toml` rewrites each domain onto its folder with status 200, so URLs stay clean (`autocardour.com/airport-transfer-dour/` serves `dist/en/airport-transfer-dour/index.html`). Nobody is redirected to another domain; the language switcher links to the equivalent page on the other domain.

- Each domain has its own canonical URLs, `sitemap.xml` and `robots.txt`.
- Every page carries `hreflang="fr-BE"`, `hreflang="en"` and `x-default` (English), and the sitemaps carry the same alternates.
- `www.` redirects (301) to the bare domain.
- On `*.netlify.app` and deploy previews the French site is shown at `/`; `/en/...` is also reachable there for checking.

## Netlify setup (one-time, in the Netlify UI)

1. Create **one** site from `Rankwisy/autocardour`, production branch `main`. Build command and publish directory are read from `netlify.toml`.
2. Domain management: add `autocardour.be` as the primary domain and `autocardour.com` as a **domain alias** (add `www.` for both). The domain rewrites only work for domains assigned to this site.
3. Point DNS for both domains to Netlify and let Netlify provision the SSL certificates for all four hostnames.
4. Forms: enable form detection. Submissions arrive as forms `devis` (French) and `quote` (English). Add e-mail notifications to info@autocardour.be and info@autocardour.com respectively.
5. Submit each sitemap separately in Google Search Console (one property per domain).

## Content rules

The site only publishes confirmed business information: the name and the two e-mail addresses. Phone number, address, opening hours, prices, fleet, licences and reviews are deliberately absent — from the text and from the structured data. Add them in `src/content/*.mjs` (and in `layout.mjs` for schema.org) once they are confirmed.

Items to re-check before or after launch:
- Dour Festival 2027 dates (7–11 July 2027) and the population figure on the guide pages.
- Photos are temporary Unsplash stock images (`src/site.mjs` → `PHOTOS`); replace with real ones when available.
