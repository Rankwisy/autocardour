/** Language-independent constants and URL helpers. */
import fr from './content/fr.mjs';
import en from './content/en.mjs';

export const SITE = { name: 'AutoCar Dour' };

/* Temporary stock photography (Unsplash CDN). Replace with real photos when available. */
export const PHOTOS = {
  coach: 'photo-1544620347-c4fd4a3d5957',
  coachSide: 'photo-1557223562-6c77ef16210f',
  hero: 'photo-1610099610040-ab19f3a5ec35',
  chauffeur: 'photo-1558222209-134191edfe0d',
  interior: 'photo-1652860316277-370ca5b1b1df',
  airport: 'photo-1553619948-505cc1cdc320',
  event: 'photo-1540575467063-178a50c2df87',
};
export const photoUrl = (key, w) =>
  `https://images.unsplash.com/${PHOTOS[key]}?auto=format&q=70&w=${w}&fit=crop`;

export const LOCALES = [fr, en];
export const other = (L) => LOCALES.find((o) => o !== L);

/** Page keys in a stable order (French bundle is the reference list). */
export const KEYS = Object.keys(fr.pages);

/** Root-relative URL of a page in its own language. */
export function url(L, key) {
  const p = L.pages[key];
  if (!p) throw new Error(`[${L.code}] unknown page key: ${key}`);
  return p.slug ? `/${p.slug}/` : '/';
}

/** Absolute canonical URL (each language lives on its own domain). */
export const abs = (L, key) => L.domain + url(L, key);
