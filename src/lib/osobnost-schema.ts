// Schéma stránky osobnosti (portrét a profil, src/content/osobnosti). Sdílí ho src/content.config.ts
// i testy (tests/data/osobnosti.test.ts). Celek 11, P9: ústřední myšlenka a místo, rok a nálada kapitoly
// pro Mapu při čtení a náladu stránky (K3).
import { z } from 'astro/zod';

const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id: malá písmena bez diakritiky, číslice a pomlčky');
const Rok = z.number().int().refine((r) => r !== 0, 'Rok nula neexistuje.');

export const KapitolaOsobnosti = z.object({
  cislo: z.string().regex(/^\d{2}$/),
  kotva: Id,
  nazev: z.string(),
  /** hotovo = napsaná v tomto souboru; osnova = zatím jen plán */
  stav: z.enum(['hotovo', 'osnova']),
  osnova: z.string().optional(),
  /** místo kapitoly (id v mista.yaml, jedno z míst osoby v lide.yaml); Mapa při čtení ho rozsvítí */
  misto: Id.optional(),
  /** rok kapitoly pro lištu Mapy při čtení (záporný = př. n. l.) */
  rok: Rok.optional(),
  /** rok kapitoly je přibližný (v datech osoby `priblizne`): lišta napíše „asi 345 př. n. l.“ */
  priblizne: z.boolean().optional(),
  /** nálada stránky v kapitole: 0 světlá až 1 nejtemnější; jen u stránek, které náladu mají */
  nalada: z.number().min(0).max(1).optional(),
  /**
   * Kapitola jako dopis (společný portrét, celek 15, K2): kdo píše a komu, id osob stránky. Kapitola dostane
   * hlavičku „Od … · Komu …“ a stranu pisatele (src/lib/dvojice-portret.ts › stranaDopisu).
   */
  od: Id.optional(),
  komu: Id.optional(),
  /** adresát mimo dvojici, prostým textem („příteli“: Příběh mých útrap); místo `komu` */
  adresat: z.string().trim().min(1).optional(),
});

export const Osobnost = z.object({
  /** id osoby v src/data/lide.yaml */
  osoba: Id,
  /**
   * Další osoby téže stránky (společný profil Kratéta a Hipparchie: `dalsi: [hipparchia]`).
   * Hlavní osoba (`osoba`) dává stránce období a pořadí; adresu všech osob skládá adresaOsoby (src/lib/adresa-osoby.ts).
   */
  dalsi: z.array(Id).optional(),
  /**
   * Společný portrét dvou rovnocenných osob (Abelárd a Héloïsa, celek 15, K2): ani jedna není hlavní.
   * Hlavička má dvě stejné karty osob s kotvami `#<id>`, adresa každé osoby vede na stránku s její kotvou
   * a Doba a lidé ukáže Dva životy právě téhle dvojice. Pořadí `osoba` a `dalsi` nic neznamená; patří k němu
   * právě jedna další osoba (hlídá tests/data/osobnosti.test.ts).
   */
  rovnocenni: z.literal(true).optional(),
  /** společný obraz dvojice (id v zdroje.yaml); bez něj stojí v hlavičce razítka obou osob */
  obrazek: Id.optional(),
  nadtitulek: z.string(),
  /** titulek bez tečky, např. „Sókratés“ */
  titulek: z.string(),
  /** pointa titulku, vysází se kurzívou („Muž, který se ptal.“) */
  pointa: z.string(),
  /** ústřední myšlenka stránky jednou větou: vysloví ji úvod a každá kapitola ji posune (kontrola revize) */
  myslenka: z.string().trim().min(1).optional(),
  /** hlavní citát stránky (id v zdroje.yaml) */
  citat: Id.optional(),
  kapitoly: z.array(KapitolaOsobnosti),
});
export type Osobnost = z.infer<typeof Osobnost>;
