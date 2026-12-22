// Závěr cesty: panel „Na začátku“ × „Teď“ v posledním kroku (src/components/ostrovy/ZaverCesty.svelte).
// Čisté funkce nad zápisem z deníku. Počáteční odpověď se ukazuje tak, jak ji student tehdy uložil:
// nic se neukládá podruhé a nic se nedomýšlí. Když zápis chybí, panel není.

/**
 * Co student na konci cesty napíše: pravidlo, větu, nebo odpověď (pole `zaver` v přehledu cesty).
 * Odpověď: cesta 12 končí odpovědí Filozofii na otázku, na kterou student odpovídal už v rozhovoru (dřív a teď).
 * Otázka: cesta 9 končí otázkou, kterou si student odnáší (celek 13, P8); zapisuje otázku, ne odpověď.
 * Prohlášení: cesta 11 končí prohlášením po vzoru Husova z 1. 7. 1415: co odvolám a na čem trvám (celek 15, P8).
 * Dopis: cesta 36 končí dopisem, který student vloží do knihy a pošle dál někomu, kdo neví, komu věřit (celek 14, P8).
 */
export type DruhZaveru = 'pravidlo' | 'veta' | 'odpoved' | 'otazka' | 'prohlaseni' | 'dopis';

/** Jak o závěru mluví Návrat, nabídka v deníku a sebehodnocení. Rod se mění se slovem („ho“, „ji“). */
export const SLOVA_ZAVERU: Record<DruhZaveru, {
  /** holé slovo („dopis z cesty …“ v Moje filozofie) */
  slovo: string; tvoje: string; zapises: string; zustava: string; otazka: string; upravim: string; otazkaZapisu: string; nabidka: string; vedle: string;
}> = {
  pravidlo: {
    slovo: 'pravidlo',
    tvoje: 'Tvoje pravidlo',
    zapises: 'Své pravidlo si zapíšeš',
    zustava: 'Tvoje pravidlo zůstává beze změny.',
    otazka: 'Platí tvoje pravidlo i tady?',
    upravim: 'Upravím ho',
    otazkaZapisu: 'platí moje pravidlo i tady?',
    nabidka: 'Zkusíš své pravidlo na jednom novém případu?',
    vedle: 'vedle svého pravidla',
  },
  veta: {
    slovo: 'věta',
    tvoje: 'Tvoje věta',
    zapises: 'Svou větu si zapíšeš',
    zustava: 'Tvoje věta zůstává beze změny.',
    otazka: 'Hodí se tvoje věta i sem?',
    upravim: 'Upravím ji',
    otazkaZapisu: 'hodí se moje věta i sem?',
    nabidka: 'Zkusíš svou větu na jednom novém případu?',
    vedle: 'vedle své věty',
  },
  odpoved: {
    slovo: 'odpověď',
    tvoje: 'Tvoje odpověď',
    zapises: 'Svou odpověď si zapíšeš',
    zustava: 'Tvoje odpověď zůstává beze změny.',
    otazka: 'Obstojí tvoje odpověď i tady?',
    upravim: 'Upravím ji',
    otazkaZapisu: 'obstojí moje odpověď i tady?',
    nabidka: 'Zkusíš svou odpověď na jednom novém případu?',
    vedle: 'vedle své odpovědi',
  },
  otazka: {
    slovo: 'otázka',
    tvoje: 'Tvoje otázka',
    zapises: 'Svou otázku si zapíšeš',
    zustava: 'Tvoje otázka zůstává beze změny.',
    otazka: 'Hodí se tvoje otázka i sem?',
    upravim: 'Upravím ji',
    otazkaZapisu: 'hodí se moje otázka i sem?',
    nabidka: 'Zkusíš svou otázku na jednom novém případu?',
    vedle: 'vedle své otázky',
  },
  prohlaseni: {
    slovo: 'prohlášení',
    tvoje: 'Tvoje prohlášení',
    zapises: 'Své prohlášení si zapíšeš',
    zustava: 'Tvoje prohlášení zůstává beze změny.',
    otazka: 'Platí tvoje prohlášení i tady?',
    upravim: 'Upravím ho',
    otazkaZapisu: 'platí moje prohlášení i tady?',
    nabidka: 'Zkusíš své prohlášení na jednom novém případu?',
    vedle: 'vedle svého prohlášení',
  },
  dopis: {
    slovo: 'dopis',
    tvoje: 'Tvůj dopis',
    zapises: 'Svůj dopis si zapíšeš',
    zustava: 'Tvůj dopis zůstává beze změny.',
    otazka: 'Hodí se tvůj dopis i sem?',
    upravim: 'Upravím ho',
    otazkaZapisu: 'hodí se můj dopis i sem?',
    nabidka: 'Zkusíš svůj dopis na jednom novém případu?',
    vedle: 'vedle svého dopisu',
  },
};

/** Z jakého bloku počáteční odpověď je; podle toho se zápis rozloží na části. */
export type DruhZacatku = 'volba' | 'roztrid' | 'jiny';

export interface CastZacatku {
  /** malý nadpis části: název koše nebo „Proč“ */
  nadpis?: string;
  radky: string[];
}

const escapuj = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Zápis z Roztřiď („Potřebuju: spánek; přítel. Těší mě: pizza.“) po koších; null, když názvy košů nesedí. */
function castiRoztrid(text: string, kose: string[]): CastZacatku[] | null {
  if (!kose.length) return null;
  const nazvy = [...kose].sort((a, b) => b.length - a.length).map(escapuj).join('|');
  const vzor = new RegExp(`(^|[.!?…“] )(${nazvy}): `, 'g');
  const hranice: { nazev: string; od: number; obsah: number }[] = [];
  for (let m = vzor.exec(text); m; m = vzor.exec(text)) {
    hranice.push({ nazev: m[2], od: m.index + m[1].length, obsah: m.index + m[0].length });
  }
  if (!hranice.length || hranice[0].od !== 0) return null;
  return hranice.map((h, i) => {
    const konec = i + 1 < hranice.length ? hranice[i + 1].od : text.length;
    const obsah = text.slice(h.obsah, konec).trim().replace(/\.$/, '');
    return { nadpis: h.nazev, radky: obsah.split('; ').map((r) => r.trim()).filter(Boolean) };
  });
}

/**
 * Rozloží uložený zápis počáteční odpovědi na části pro panel „Na začátku“.
 * Volba: zvolená možnost bez písmene a zvlášť „Proč“. Roztřiď: koše s kartami po řádcích
 * (`kose` = názvy košů z bloku; když v zápisu nejsou, zůstane text vcelku). Ostatní: text po odstavcích.
 * Prázdný zápis nemá žádnou část, a panel se tedy neukáže.
 */
export function castiZacatku(odpoved: string, druh: DruhZacatku, kose: string[] = []): CastZacatku[] {
  const text = odpoved.trim();
  if (!text) return [];
  if (druh === 'volba') {
    const bezPismene = text.replace(/^[A-D] · /, '');
    const i = bezPismene.indexOf(' Proč: ');
    if (i < 0) return [{ radky: [bezPismene] }];
    return [{ radky: [bezPismene.slice(0, i)] }, { nadpis: 'Proč', radky: [bezPismene.slice(i + ' Proč: '.length)] }];
  }
  if (druh === 'roztrid') {
    const casti = castiRoztrid(text, kose);
    if (casti) return casti;
  }
  return [{ radky: text.split(/\n+/).map((r) => r.trim()).filter(Boolean) }];
}
