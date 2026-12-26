// Hlasování telefonem (větev hlasovani-qr, docs/plany/hlasovani-qr.md): pravidla jedné místnosti a tvar zpráv.
// Místnost založí plátno učitele, telefony do ní vstoupí kódem z QR. Čisté funkce bez sítě: běží ve službě
// (sluzba/src/index.ts), v testech (tests/data/hlasovani.test.ts) i v náhradě služby v tests/e2e/hlas.spec.ts.
// Místnost nenese žádný text ani jméno: jen id prvku, id možností a náhodnou značku telefonu u hlasu.
// Texty otázek má telefon ze stránky atlasu (/hlas/otazky.json).

/** Znaky kódu: bez těch, které se na plátně pletou (0 a O, 1, I a L). */
export const ZNAKY_KODU = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const DELKA_KODU = 6;
/** Jak dlouho místnost žije; pak se smaže i s hlasy. */
export const ZIVOT_MISTNOSTI = 4 * 60 * 60 * 1000;
/** Nejvíc spojení v jedné místnosti (třída, plátno a rezerva na telefony, které se vracejí). */
export const NEJVIC_SPOJENI = 120;
export const NEJVIC_HLASU = 99;

/** Zavřená spojení: služba řekne proč a klient se už nevrací. */
export const KONEC = 4001;
export const NENI = 4004;

export type OdKlienta =
  | { t: 'ucitel'; klic: string }
  | { t: 'telefon'; z: string }
  | { t: 'otevri'; prvek: string; moznosti: string[] }
  | { t: 'zavri' }
  | { t: 'konec' }
  | { t: 'hlas'; prvek: string; volba: string };

/** Co vidí plátno. Počty přijdou, až když se hlasování zavře: průběžný výsledek by napovídal. */
export interface ProPlatno { t: 'trida'; prvek: string | null; otevreno: boolean; hlasovalo: number; pripojeno: number; pocty: Record<string, number> | null }
/** Co vidí telefon: která otázka běží a co sám zvolil. */
export interface ProTelefon { t: 'otazka'; prvek: string | null; otevreno: boolean; muj: string | null }
export type OdSluzby = ProPlatno | ProTelefon;

export interface Mistnost {
  klic: string;
  prvek: string | null;
  moznosti: string[];
  otevreno: boolean;
  /** hlasy běžící otázky: značka telefonu → id možnosti; nová otázka je smaže */
  hlasy: Record<string, string>;
}

export const novaMistnost = (klic: string): Mistnost => ({ klic, prvek: null, moznosti: [], otevreno: false, hlasy: {} });

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const jeId = (x: unknown): x is string => typeof x === 'string' && x.length <= 80 && ID.test(x);
const jeZnacka = (x: unknown): x is string => typeof x === 'string' && /^[0-9a-f]{32}$/.test(x);

/** Náhodný řetězec ze znaků; `bajty` dodá crypto.getRandomValues. Bajty nad násobkem délky abecedy se přeskočí. */
export function nahodne(delka: number, znaky: string, bajty: (n: number) => Uint8Array): string {
  const mez = 256 - (256 % znaky.length);
  let s = '';
  while (s.length < delka) for (const b of bajty(delka)) if (b < mez && s.length < delka) s += znaky[b % znaky.length];
  return s;
}
export const bajty = (n: number): Uint8Array => crypto.getRandomValues(new Uint8Array(n));
export const novyKod = () => nahodne(DELKA_KODU, ZNAKY_KODU, bajty);
export const novaZnacka = () => nahodne(32, '0123456789abcdef', bajty);

/** Kód z pole nebo z kotvy adresy: velká písmena, mezery a pomlčky pryč; null, když to kód není. */
export function ctiKod(x: string): string | null {
  const s = x.replace(/^#/, '').replace(/[\s-]/g, '').toUpperCase();
  return s.length === DELKA_KODU && [...s].every((z) => ZNAKY_KODU.includes(z)) ? s : null;
}
/** Kód po trojicích, jak stojí na plátně („K7M 2PQ“). */
export const napisKod = (kod: string) => `${kod.slice(0, 3)} ${kod.slice(3)}`;

/** Zpráva od klienta, nebo null pro cokoli jiného. */
export function ctiZpravu(text: unknown): OdKlienta | null {
  if (typeof text !== 'string' || text.length > 1000) return null;
  let x: Record<string, unknown>;
  try { x = JSON.parse(text); } catch { return null; }
  if (!x || typeof x !== 'object') return null;
  switch (x.t) {
    case 'ucitel': return jeZnacka(x.klic) ? { t: 'ucitel', klic: x.klic } : null;
    case 'telefon': return jeZnacka(x.z) ? { t: 'telefon', z: x.z } : null;
    case 'otevri':
      return jeId(x.prvek) && Array.isArray(x.moznosti) && x.moznosti.length >= 2 && x.moznosti.length <= 6 && x.moznosti.every(jeId) && new Set(x.moznosti).size === x.moznosti.length
        ? { t: 'otevri', prvek: x.prvek, moznosti: x.moznosti } : null;
    case 'zavri': return { t: 'zavri' };
    case 'konec': return { t: 'konec' };
    case 'hlas': return jeId(x.prvek) && jeId(x.volba) ? { t: 'hlas', prvek: x.prvek, volba: x.volba } : null;
    default: return null;
  }
}

/** Otevře otázku od nuly; předchozí hlasy zmizí. */
export const otevri = (m: Mistnost, prvek: string, moznosti: string[]): Mistnost => ({ ...m, prvek, moznosti, otevreno: true, hlasy: {} });
export const zavri = (m: Mistnost): Mistnost => ({ ...m, otevreno: false });

/** Zapíše hlas telefonu; dokud se hlasuje, další hlas téhož telefonu přepíše předchozí. Co neplatí, místnost nezmění. */
export function hlasuj(m: Mistnost, z: string, prvek: string, volba: string): Mistnost {
  if (!m.otevreno || m.prvek !== prvek || !m.moznosti.includes(volba)) return m;
  if (!Object.hasOwn(m.hlasy, z) && Object.keys(m.hlasy).length >= NEJVIC_HLASU) return m;
  return { ...m, hlasy: { ...m.hlasy, [z]: volba } };
}

export function proPlatno(m: Mistnost, pripojeno: number): ProPlatno {
  const volby = Object.values(m.hlasy);
  const pocty = m.prvek && !m.otevreno ? Object.fromEntries(m.moznosti.map((id) => [id, volby.filter((v) => v === id).length])) : null;
  return { t: 'trida', prvek: m.prvek, otevreno: m.otevreno, hlasovalo: volby.length, pripojeno, pocty };
}
export const proTelefon = (m: Mistnost, z: string): ProTelefon => ({ t: 'otazka', prvek: m.prvek, otevreno: m.otevreno, muj: Object.hasOwn(m.hlasy, z) ? m.hlasy[z] : null });

/** „Hlasů: 17, telefonů: 24.“ Hlas telefonu, který se mezitím odpojil, zůstává, proto je celek aspoň počet hlasů. */
export function kolikHlasovalo(hlasovalo: number, pripojeno: number): string {
  const celkem = Math.max(hlasovalo, pripojeno);
  if (!celkem) return 'Zatím se nikdo nepřipojil.';
  return `Hlasů: ${hlasovalo}, telefonů: ${celkem}.`;
}
