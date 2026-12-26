// Astroláb (profil Hypatie): výška hvězdy nad obzorem, dvakrát po sobě. Bez DOM, testy v tests/data/astrolab.test.ts.
// Podklad: docs/podklady/antika-dluh-3.md › c) › Astroláb. Postup (nechat viset, zaměřit oběma dírkami, odečíst stupeň)
// popsal Jan Filoponos z Alexandrie asi sto let po Hypatii. Kresba nesmí říct, že takhle měřila ona ani že je to její
// astroláb. Z čísla se nepozná nic než výška: 0 je obzor, 90 bod přímo nad hlavou.
// Hvězda je Arktúros (Filoponos ho jmenuje). Kolem roku 500 měl deklinaci asi 27,5°, takže v Alexandrii (31,2° s. š.)
// na východě za půl hodiny vystoupá z 38 na 44 stupňů.

export const HVEZDA = 'Arktúros';
/** Skutečná výška hvězdy při prvním a druhém měření (stupně). */
export const VYSKY = [38, 44] as const;
/** O kolik stupňů smí být pravítko vedle, aby hvězda byla vidět oběma dírkami. */
export const PRESNOST = 1;
export const ZACATEK_PRAVITKA = 12;

export const vidi = (uhel: number, vyska: number): boolean => Math.abs(uhel - vyska) <= PRESNOST;
export const stupne = (n: number): string => `${n} ${n === 1 ? 'stupeň' : n >= 2 && n <= 4 ? 'stupně' : 'stupňů'}`;
/** Co je vidět, když student kouká přes pravítko. */
export function pohled(uhel: number, vyska: number): string {
  if (vidi(uhel, vyska)) return `${HVEZDA} je v obou dírkách`;
  return uhel < vyska ? 'hvězda je výš' : 'hvězda je níž';
}

export type Faze = 'drzi' | 'prvni' | 'cekani' | 'druhe' | 'porovnani';
export function popisFaze(faze: Faze, zamereno: boolean, mereni: number[]): string {
  switch (faze) {
    case 'drzi':
      return 'V ruce máš astroláb: mosazný kotouč se stupni na okraji a s pravítkem, které se otáčí kolem středu. Držíš ho nakřivo, takže stupně ukazují špatně. Čím začneš?';
    case 'prvni':
      return zamereno
        ? `${HVEZDA} svítí oběma dírkami najednou. Hrot pravítka teď ukazuje, jak vysoko stojí nad obzorem.`
        : `Kotouč visí a srovnal se vlastní vahou: nula míří k obzoru, devadesátka přímo nad hlavu. Natáčej pravítko, dokud neuvidíš ${HVEZDA} oběma dírkami najednou.`;
    case 'cekani':
      return `Máš zapsáno ${stupne(mereni[0])} nad obzorem. Nebe přitom vypadá, jako by stálo, a pouhým okem nepoznáš, jestli ${HVEZDA} stoupá, nebo klesá. Co s tím?`;
    case 'druhe':
      return zamereno
        ? `Znovu ho máš v obou dírkách. Kolik stupňů ukazuje hrot tentokrát?`
        : `Uplynulo půl hodiny a hvězda z dírek zmizela. Pravítko je tam, kde bylo, pohnulo se nebe. Kterým směrem ji budeš hledat?`;
    case 'porovnani':
      return `Poprvé ${stupne(mereni[0])}, o půl hodiny později ${stupne(mereni[1])}. Co tedy ${HVEZDA} dělá?`;
  }
}

export const ODPOVEDI = [
  { id: 'stoupa', text: 'Stoupá', vazba: 'Stupňů přibylo, takže je výš nad obzorem než před půl hodinou. Kdyby jich ubylo, klesal by k západu.' },
  { id: 'klesa', text: 'Klesá', vazba: 'Podívej se na stupnici ještě jednou. Nula je obzor, devadesát bod přímo nad hlavou. Je druhé číslo blíž k nule, nebo dál od ní?' },
] as const;
export const ZAVER = [
  'Takhle měření popsal učenec z Alexandrie asi sto let po Hypatii. Z výšky hvězdy a z otočné mapy nebe na druhé straně přístroje se dalo i v noci poznat, kolik je hodin.',
  'Víc v tom čísle není. Neřekne, jak je hvězda daleko, ani co tě čeká zítra.',
];

// ─── Kresba ───────────────────────────────────────────────────────────────────
/** Střed a poloměr kotouče, závěs (kolem něj se kotouč houpe), hvězda na pomyslném oblouku, pohled dírkami. */
export const PLATNO_ASTROLABU = { sirka: 400, vyska: 300, cx: 148, cy: 180, r: 90, zaves: 74, hvezda: 208, obzor: 276, dirky: { x: 344, y: 206, r: 44 } } as const;
/** Jak nakřivo drží student kotouč na začátku (stupně). */
export const NAKRIVO = 17;

const f = (n: number) => Math.round(n * 10) / 10;
/** Bod ve směru `uhel` nad obzorem ve vzdálenosti `d` od středu kotouče. */
export function smer(uhel: number, d: number): { x: number; y: number } {
  const u = (uhel * Math.PI) / 180;
  return { x: f(PLATNO_ASTROLABU.cx + d * Math.cos(u)), y: f(PLATNO_ASTROLABU.cy - d * Math.sin(u)) };
}
/** Úhel, pod kterým leží bod plátna, viděno ze středu kotouče (−180 až 180). */
export const uhelBodu = (x: number, y: number): number => (Math.atan2(PLATNO_ASTROLABU.cy - y, x - PLATNO_ASTROLABU.cx) * 180) / Math.PI;
/** Pravítko po tažení: pohne se o tolik, o kolik se otočil prst, a zůstane mezi obzorem a bodem nad hlavou. */
export function poTazeni(uhel: number, od: number, k: number): number {
  const posun = ((((k - od + 180) % 360) + 360) % 360) - 180;
  return Math.min(90, Math.max(0, Math.round(uhel + posun)));
}
/** Rysky stupnice od obzoru po bod nad hlavou: po jednom stupni, po pěti delší. */
export function rysky(po: 1 | 5): string {
  const { r } = PLATNO_ASTROLABU;
  const ven: string[] = [];
  for (let u = 0; u <= 90; u += po) {
    const a = smer(u, r - 1);
    const b = smer(u, r - (po === 5 ? 10 : 5));
    ven.push(`M${a.x},${a.y} L${b.x},${b.y}`);
  }
  return ven.join(' ');
}
/** Houpání puštěného kotouče v čase 0…1: tři zhoupnutí, která slábnou. */
export const houpani = (k: number): number => (k >= 1 ? 0 : NAKRIVO * Math.cos(k * Math.PI * 5) * (1 - k) ** 2);

/** Náhrada bez JavaScriptu: jak měření probíhá a co se z něj pozná. */
export const BEZ_SKRIPTU = [
  `Astroláb je mosazný kotouč se stupni a s otočným pravítkem. Nech ho volně viset, aby nula mířila k obzoru a devadesátka přímo nad hlavu. Pak natáčej pravítko, dokud hvězdu neuvidíš oběma dírkami, a přečti stupeň, na který ukazuje hrot.`,
  `${HVEZDA} stojí poprvé ${stupne(VYSKY[0])} nad obzorem a o půl hodiny později ${stupne(VYSKY[1])}. Stupňů přibylo, takže stoupá.`,
  ...ZAVER,
];
