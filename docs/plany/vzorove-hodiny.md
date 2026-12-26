# Větev `vzorove-hodiny`: hodiny, které učitel převezme

Zadání autora (24. 12. 2026): soubor vzorových hodin. Každá je ucelená, používá prvky z atlasu a tam, kde to její téma chce, dostane prvky, které jinde v atlasu nejsou. Východiskem je RVP, ŠVP a skutečný čas. Doplnění téhož dne: textu má být málo, v hodině bude i výklad.

Větev vychází z `main` (dc62767), worktree `.claude/worktrees/vzorove-hodiny`. Naplňuje část plánované větve `trida-v1`: cíl a zhodnocení, hlasování třídy a úkoly ve dvojici. Lístek z cesty pro učitele a hry pro dvojici na ní zůstávají.

## Kolik je času

- **RVP G (znění 2021)** pro filozofii samostatnou dotaci neurčuje, je uvnitř oblasti Člověk a společnost. Platí šest výstupů Úvodu do filozofie a religionistiky (`ucitel/kurikulum.md`). Revize RVP G běží od roku 2025 a pevné datum zavedení nemá, proto hodiny stojí na znění 2021.
- **ŠVP Gymnázia Třinec:** ZSV 1, 2, 2, 1 hodina týdně. Třetí ročník úvod do filozofie a religionistika, čtvrtý ročník dějiny filozofie, 25 až 30 hodin na sedm bloků.
- **Jiné školy** (ŠVP a maturitní témata, 24. 12. 2026): Gymnázium Jilemnice má filozofii také ve čtvrtém ročníku. Gymnázium Česká v Českých Budějovicích má mezi 27 maturitními tématy ZSV sedm filozofických, na antiku připadají asi dvě a půl.
- **Závěr:** na antiku tři až čtyři hodiny, na středověk dvě. Hodina proto stojí na jedné otázce, ne na přehledu jmen.

## Podoba hodiny

45 minut, z toho 8 až 13 výklad. Pevné části: hlas nebo úkol na začátek, výklad, společná práce, návrat k začátku, lístek na odchod. Na plátně je co nejméně textu. Co k bodům výkladu říct, má učitel jen v plánu a v poznámkách převzaté hodiny.

| Prvek (`src/components/hodina/trida/`) | Co dělá |
| --- | --- |
| Hlasování | počty rukou; druhý hlas umí na požádání ukázat první |
| Opora výkladu | krátké body po jednom, nejvýš devět slov |
| Stopy | třída smí otevřít jen tři stopy z pěti |
| Role | karty na papíře, na plátně fáze a časomíra |
| Prsty | 0 až 5 prstů, rozptyl třídy, druhé kolo |
| Kdo ještě stojí? | věty po jedné, počet stojících |
| Lístek na odchod | začátky vět a čas |

Obsah hodiny je jeden soubor `src/content/hodiny/<slug>.yaml`; schéma a pravidla (45 minut, věty do 25 slov) hlídá `src/lib/vzorove-hodiny.ts`. Stránky: `/hodina/vzory/`, plán, `trida/` a `list/`. Nová hodina nepotřebuje kód, pokud jí stačí tyhle prvky.

## Soubor dvanácti hodin

| Kam | Hodina | Nový prvek | Stav |
| --- | --- | --- | --- |
| 3. ročník, úvod | Proč se ptát? | žebřík otázek „a proč?“ | navrženo |
| 3. ročník, úvod | Kdy mám dobrý důvod věřit? | Stopy | hotovo |
| 3. ročník, úvod | Kterou větu škrtáš? (klamy) | dražba důvodů | navrženo |
| 4. ročník, antika | Mění se všechno, nebo nic? (Hérakleitos, Parmenidés, loď) | čára v místnosti | navrženo |
| 4. ročník, antika | Měl Sókratés utéct? | Role | hotovo |
| 4. ročník, antika | Je to, co vidím, celá skutečnost? (Platón, Aristotelés) | popis věci, kterou vidí jen jeden | navrženo |
| 4. ročník, antika | Stačí vědět, co je správné? | Hlasování s důvodem | navrženo |
| 4. ročník, antika | Co mám ve svých rukou? | Prsty | hotovo |
| 4. ročník, středověk | Proč dělám, co nechci? (Augustin) | dopis sám sobě | navrženo |
| 4. ročník, středověk | Může rozum dokázat Boha? | stavba argumentu z karet | navrženo |
| 4. ročník, středověk | Smím neposlechnout? | Kdo ještě stojí? | hotovo |
| suplování | Kam mi mizí čas? (Seneca) | den na proužku papíru | navrženo |

Náboženství mají jen dvě hodiny středověku. Až bude `jinde-asie` v hlavní větvi, stojí za úvahu třináctá hodina k religionistice.

## Co jsem vážil

- **Čtyři hodiny hned, ne dvanáct:** autor nejdřív posoudí podobu, oprava ve čtyřech souborech je levná.
- **Převzít znamená vlastní kopii** v Přípravě hodiny; vzor se nemění.
- **Celý krok nebo kapitola se na plátno nedává:** je to text ke čtení. Příběh vypráví učitel, celý text je na doma.
- **Zpráva o koncertu a článek o jídelně jsou vymyšlené,** skutečné zprávy by hodinu otočily ve spor o názory.
- **Počty třídy zůstávají v kartě prohlížeče** (`src/lib/trida-stav.ts`), do deníku nejdou.
- **Hodiny nebyly vyzkoušené ve třídě.** Minuty jsou odhad.

## Další krok

První čtveřici a její podobu autor schválil 24. 12. 2026, je na webu. Následuje druhá čtveřice: Proč se ptát?, Mění se všechno, nebo nic?, Je to, co vidím, celá skutečnost?, Proč dělám, co nechci? Doporučený model Opus, úsilí střední, v Claude Code.

```
Pracuj ve worktree .claude/worktrees/vzorove-hodiny (větev vzorove-hodiny), nejdřív do ní převezmi main.
Přečti docs/plany/vzorove-hodiny.md, src/lib/vzorove-hodiny.ts a jako vzor src/content/hodiny/mel-sokrates-utect.yaml.
Použij skilly atlas-psani a atlas-komponenta. Napiš hodiny Proč se ptát?, Mění se všechno, nebo nic?,
Je to, co vidím, celá skutečnost? a Proč dělám, co nechci? Fakta ber jen z hotových stránek atlasu.
Na plátně co nejméně textu, příběh patří výkladu. Nový prvek přidej jen tam, kde stávající nestačí.
Spusť npx vitest run tests/data/vzorove-hodiny.test.ts, sestavení a tests/e2e/vzorove-hodiny.spec.ts (přidej nové slugy),
prohlédni snímky, zapiš stav do plánu a commitni česky. Na GitHub ani do main nic neposílej.
```
