/** Language-independent constants and URL helpers. */
import fr from './content/fr.mjs';
import en from './content/en.mjs';

export const SITE = { name: 'AutoCar Dour', phone: '+32 480 217 008', tel: '+32480217008' };

/* Temporary photography: Unsplash stock, or AI-generated images on Cloudinary
   ({ cld: public path, tx: transformation applied before resizing }). Replace with real photos when available. */
export const PHOTOS = {
  // AI-generated (Cloudinary): coach in the Hainaut countryside; crop removes a generated signature at the bottom.
  coach: { cld: 'autocardour/autocar-campagne-hainaut.jpg', tx: 'c_crop,h_0.9,g_north/' },
  // Supplied by the client: modern Volvo coach in Brussels (coach hire page hero).
  // textRight: the coach is on the left of this photo, so the hero text goes on the right.
  volvo: { cld: 'autocardour/location-autocar-volvo-avec-chauffeur-bruxelles', textRight: true },
  hero: 'photo-1610099610040-ab19f3a5ec35',
  chauffeur: 'photo-1558222209-134191edfe0d',
  interior: 'photo-1652860316277-370ca5b1b1df',
  airport: 'photo-1553619948-505cc1cdc320',
  event: 'photo-1540575467063-178a50c2df87',
};
export function photoUrl(key, w) {
  const p = PHOTOS[key];
  return p.cld
    ? `https://res.cloudinary.com/du4wqqv37/image/upload/${p.tx || ''}f_auto,q_auto,w_${w}/${p.cld}`
    : `https://images.unsplash.com/${p}?auto=format&q=70&w=${w}&fit=crop`;
}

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
