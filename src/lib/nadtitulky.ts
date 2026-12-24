// Výchozí nadtitulky bloků: slovo nad blokem na stránce, když ho autor v YAML ani v MDX nepřepíše.
// Čtou je komponenty bloků i katalog hodin (src/lib/hodiny.ts), aby student na stránce hodiny viděl nad
// zastavením totéž slovo jako na stránce atlasu. Klíč je jméno komponenty, jak se píše v MDX.
// Nadtitulky kreseb jsou v src/lib/kresby.ts (NADTITULKY_KRESEB). Závěr cesty nadtitulek nemá.
export const VYCHOZI_NADTITULKY = {
  Volba: 'Co uděláš?',
  Uryvek: 'Najdi to v textu',
  Clanek: 'Námitka a odpověď',
  Dialog: 'Rozhovor',
  Roztrid: 'Roztřiď',
  ZmenJednuVec: 'Myšlenkový pokus',
  Spor: 'Spor',
  Odkryj: 'Než budeš číst dál',
  NejdrivSam: 'Než budeš číst dál',
  KdoZilDriv: 'Kdo žil dřív?',
  SlozArgument: 'Slož argument',
  Porota: 'Porota',
  PribehVObrazech: 'Příběh v obrazech',
  ObhajOpak: 'Obhaj opak',
  // Hry herny (herna-v1): rodina aktivit „Hra“, název formátu stojí pod ní (RamAktivity › nazev).
  SeradNaOse: 'Hra',
  KdoToRekl: 'Hra',
  TipniSi: 'Hra',
  KdeToBylo: 'Hra',
  DoplnCitat: 'Hra',
  Pary: 'Hra',
  PravyNeboPodvrzeny: 'Hra',
  // Názorové formáty herny (K3) nemají správnou odpověď: vlastní slovo místo „Hra“.
  NajdiSlabeMisto: 'Tvůj škrt',
  KdoByToRekl: 'Dnešní věta',
  // Cesta knihy (celek 14, K1): hračka na mapě, bez správné odpovědi.
  CestaKnihy: 'Na cestách',
} as const;

export type BlokSNadtitulkem = keyof typeof VYCHOZI_NADTITULKY;
