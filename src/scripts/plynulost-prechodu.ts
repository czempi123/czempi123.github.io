// Plynulost otočení listu (revize design-v2, R): kde otočení listu mezi stránkami trhá, přepne se samo na krátký přechod.
// Skript v hlavičce Zakladni.astro změří při každém otočení snímky za sekundu (requestAnimationFrame od pagereveal
// do konce přechodu) a výsledek předá funkci zapsatMereni. Když aspoň dvě ze tří posledních otočení měla pod 30 snímků
// za sekundu, další příchody dostanou typ přechodu „kratky“ (global.css › Krátký přechod) a list se neotáčí.
// Krátký přechod platí tři dny (od), pak se list zkusí otáčet znovu: jedno přetížené odpoledne (indexování, staré
// záložky) nesmí zařízení vzít otočení navždy (autor 6. 12. 2026: „přechody zmizely“). Záznam bez `od` je starý a neplatí.
// Funkce se do hlavičky vkládají jako text (toString), proto smějí sahat jen na své parametry. Test:
// tests/data/plynulost-prechodu.test.ts; v prohlížeči tests/e2e/ram.spec.ts (krátký přechod po pomalých měřeních).

export const KLIC_PLYNULOSTI = 'atlas-plynulost';

/** Ze záznamu v localStorage (JSON nebo null) a nového měření vrátí nový záznam: tři poslední měření a krátký přechod. */
export function zapsatMereni(ulozeno: string | null, fps: number): string {
  let mereni: number[] = [];
  try {
    const o = JSON.parse(ulozeno || '{}');
    if (o && Array.isArray(o.mereni)) mereni = o.mereni.filter((x: unknown) => typeof x === 'number' && isFinite(x));
    if (o && o.kratky === true && typeof o.od === 'number' && Date.now() - o.od < 3 * 864e5) return JSON.stringify({ mereni, kratky: true, od: o.od });
    if (o && o.kratky === true) mereni = [];
  } catch (e) { /* poškozený záznam: začne se znovu */ }
  mereni = mereni.concat([Math.round(fps)]).slice(-3);
  const pomalych = mereni.filter((x) => x < 30).length;
  return pomalych >= 2 ? JSON.stringify({ mereni, kratky: true, od: Date.now() }) : JSON.stringify({ mereni, kratky: false });
}

/** Má tohle zařízení dostat krátký přechod místo otočení listu? */
export function kratkyPrechod(ulozeno: string | null): boolean {
  try {
    const o = JSON.parse(ulozeno || '{}');
    return o.kratky === true && typeof o.od === 'number' && Date.now() - o.od < 3 * 864e5;
  } catch (e) { return false; }
}

/** Platí měření? Jen když přechod doběhl ve viditelném okně a ne déle než dvojnásobek otočení (900 ms):
 *  ve skrytém panelu requestAnimationFrame stojí a prohlížeč přechod po čase ukončí, takže by vyšla nula. */
export function platneMereni(ms: number, snimku: number, viditelne: boolean): boolean {
  return viditelne && snimku >= 3 && ms >= 300 && ms <= 1800;
}
