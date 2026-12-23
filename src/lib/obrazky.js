// Menší verze obrázků (scripts/obrazky-webp.mjs › npm run obrazky): jména souborů a srcset na jednom místě.
// Prosté JS, protože ho čte i skript v Node.

/** Šířky, ve kterých obrázky z public/obrazky/ existují. */
export const SIRKY = [480, 800, 1200];

/**
 * @param {string} soubor cesta v public/, např. „obrazky/platon-smk.jpg“
 * @param {number} sirka
 */
export const variantaObrazku = (soubor, sirka) => soubor.replace(/^obrazky\/(.+)\.jpe?g$/, `obrazky/w/$1-${sirka}.webp`);

/**
 * srcset pro <source type="image/webp">; obrázek mimo public/obrazky/ (náhled videa, výřez) menší verze nemá.
 * @param {string} soubor
 */
export const srcsetObrazku = (soubor) =>
  /^obrazky\/[^/]+\.jpe?g$/.test(soubor) ? SIRKY.map((s) => `/${variantaObrazku(soubor, s)} ${s}w`).join(', ') : undefined;
