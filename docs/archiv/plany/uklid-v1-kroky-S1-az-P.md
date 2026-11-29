# Plán větve uklid-v1: kroky S1 až P

Popis kroků S1, S2, S3 a P z oddílu Kroky v `docs/plany/uklid-v1.md`, přesunutý po kroku P, aby plán zůstal pod 35 kB. Co který krok udělal, říkají Po S1 (v plánu), Po S2, Po S3 (`docs/archiv/plany/`) a Po P (v plánu).

## S1: seznam pravidel před, `atlas-cesta` a `atlas-psani`

- **Seznam pravidel před.** Skript `scripts/pravidla.mjs` vypíše každý odrážkový a číslovaný řádek a každý řádek tabulky ze `skills/*/SKILL.md`, `skills/*/references/*.md`, `docs/pouceni.md`, `CLAUDE.md`, z oddílů Katalog aktivit a Pravidla pestrosti v `docs/plany/po-auditu.md` a z oddílu Kontrola kurikula v `docs/plany/kurikulum.md`. Ke každému řádku soubor, číslo řádku, otisk normalizovaného textu (bez odrážky a čísla, sjednocené mezery) a prvních 80 znaků; výstup `docs/revize/uklid-v1-pravidla-pred.tsv`. Přepínač `--porovnej <soubor>` vypíše řádky ze seznamu, které po úklidu nejsou doslova nikde ve `skills/`, v `docs/` mimo `docs/archiv/` a `docs/revize/uklid-v1-*` ani v `CLAUDE.md`. Seznam vznikne jednou, před první změnou, a už se nepřepisuje.
- **`atlas-cesta` (44,9 kB).** Ve `SKILL.md` zůstane úvod, Postup zkrácený na kroky s odkazy a Kdy je hotovo; oddíl Čtivost a lidský hlas nahradí odkaz na `atlas-psani`. Do `references/`:
  - `jak-psat.md` ← Jak psát (6,3 kB)
  - `bloky.md` ← Jak psát bloky (16,3 kB); když po přesunu přeroste 12 kB, rozdělí se podle skupin bloků
  - `stranky.md` ← Stránka velké otázky a Stránka myšlenkového pokusu (6,0 kB)
  - `caste-chyby.md` ← Časté chyby (3,9 kB)
  - `aktivity.md`, nová ← Katalog aktivit a Pravidla pestrosti z `docs/plany/po-auditu.md` doslova, s větou, že pestrost platí od celku 11. Postup cesty dostane krok: před psaním vyber aktivity z katalogu a zkontroluj pestrost.
  - Kontrola kurikula: v Postupu jen odkaz na `skills/atlas-obdobi/references/kontrola-kurikula.md` (vznikne v S2).
- **`atlas-psani` (22,3 kB).** Ve `SKILL.md` zůstane úvod, Kdy ho použít, Co dělá dobrou knihu, Postup při psaní, Postup při revizi, Rychlá kontrola a nové krátké pravidlo **rytmu vět** podle auditu (`docs/revize/audit-2026-11-12.md`, nález 5). Do `references/`:
  - `uvody.md` ← Úvody: o čem to je a co si odneseš (4,1 kB)
  - `citaty-a-pribeh.md` ← Citáty a Příběh a informace dohromady (3,6 kB)
  - `jako-stroj.md` ← Ať text nezní jako stroj (8,0 kB)
  - Rytmus vět dostane i řádek v Rychlé kontrole.

## S2: `atlas-obdobi` a `atlas-revize`

- **`atlas-obdobi` (14,9 kB).** Ve `SKILL.md` zůstane úvod, Postup, Tvar plánu (rozšířený níž), Kdy je plán hotový a Na které skilly plán navazuje. Do `references/`:
  - `obsah-obdobi.md` ← Lidé a hloubky; Otázky doby, cesty a celky; Mapa, čas a data; Náboženství doby a Mezitím jinde; Stránky ze šablon; Pohyblivá myšlenka (8,9 kB)
  - `kontrola-kurikula.md`, nová ← sedm otázek z `docs/plany/kurikulum.md` › Kontrola kurikula doslova; zdroj zůstává v plánu kurikula, schváleném 14. 11. 2026
  - `rozpis-aktivit.md`, nová: **rozpis aktivit je povinná část plánu období.** U každého celku aktivity podle druhu z katalogu (`skills/atlas-cesta/references/aktivity.md`), kontrola pravidel pestrosti napříč celky (žádné dvě cesty po sobě se stejnou kostrou, každé období dva nové formáty) a návrhy scén filmu. Vzor je rozpis v `docs/plany/stredovek.md` › Po auditu.
  - Stávající `kontrola-planu.md` zůstane a dostane otázky na rozpis aktivit a film.
- **Film v každém celku** (`docs/rozhodnuti.md`, 28. 11. 2026) do Tvaru plánu i do Kdy je plán hotový. Kroky celku dostanou krok **V** mezi P6 a P8: Claude navrhne dvě až tři scény, autor vybere, scénář napíšou spolu, video vyrobí autor. Blok Video vloží P8; když video ještě není hotové, vloží ho krátký krok před revizí P10. Podoba: dvě části s prostorem na zamyšlení, pod každou Video slovy, část 2 na kanálu jako neveřejná.
- **Tvar plánu celku** (`docs/plany/kurikulum.md` › Co se mění v plánu): řádek kompetencí (dvě až tři a kterou aktivitou), jedna společná aktivita, vyznačené jádro a rozšíření, list pro učitele s Otázkami do hodiny, odpovědi na sedm otázek a rozpis aktivit celku.
- **Krátké plány větví** do Tvaru plánu: oddíl Po … delší než 3 kB a provedené zadání jdou hned po kroku do `docs/archiv/plany/<větev>-po-<krok>.md` a `docs/archiv/zadani/<větev>.md`. V plánu zůstane tabulka kroků, Co rozhodnout, poslední Po … a další zadání.
- **`atlas-revize` (18,5 kB).** Ve `SKILL.md` zůstane úvod, Postup, Formát nálezu, Zásady a Kdy je hotovo; Kontrolní seznam revize (11,0 kB) jde do `references/kontrolni-seznam.md`. Postup dostane tři kontroly s odkazem: sedm otázek kontroly kurikula, pravidla pestrosti a film celku (dvě části, prostor na zamyšlení, Video slovy).
- `atlas-cesta` dostane odkaz na kontrolu kurikula, pokud ho S1 nechal jen jako výhled.

## S3: ostatní skilly

- **`atlas-komponenta` (24,6 kB).** Ve `SKILL.md` zůstane úvod, Postup, Zásady a Když nemáš terminál na autorově počítači. Do `references/`: `papir-a-pohyb.md` ← Papír a Pohyb (4,0 kB), `caste-pasti.md` ← Časté pasti (9,8 kB), `video.md` ← Video (3,3 kB), `stranky-z-dat.md` ← Stránky skládané z dat (2,5 kB) a `graphify.md` ← oddíl Graf kódu (Graphify) ze skillu v účtu (otázka 2). Stávající `kontrolni-seznam.md` a `vzor-komponenty.md` zůstanou.
- **`atlas-osobnost` (24,1 kB).** Ve `SKILL.md` zůstane úvod, Tři hloubky, Postup a Rychlá kontrola před odevzdáním; Čtivost a lidský hlas nahradí odkaz na `atlas-psani`. Do `references/`: `smer.md` ← Stránka směru, `pribeh.md` ← Jak najít a vyprávět příběh a Blok pro studenta v kapitole, `velke-myslenky.md` ← Výběr velkých myšlenek a Zkus to žít, `sablona-mdx.md` ← Šablona MDX, `ukazky.md` ← Ukázky z hotových stránek.
- **`atlas-data` (13,3 kB).** Ve `SKILL.md` zůstane úvod, Postup, Kdy je osoba hotová, Zásady, Kdy přepnout na `atlas-overeni` a Testy. Do `references/`: `prvky-z-dat.md` ← Prvky z dat a Místa pro Přehrát život (4,2 kB), `caste-pasti.md` ← Časté pasti (1,6 kB). Když se `SKILL.md` ani tak nevejde, jdou do references i Testy.
- **`atlas-overeni` (4,2 kB):** beze změny; s účtem sedí.
- **`atlas-zkouska`:** z účtu do `skills/atlas-zkouska/SKILL.md` beze změny (otázka 3). Znění dá nástroj Skill (`anthropic-skills:atlas-zkouska`) nebo synchronizovaná kopie skillu v sezení.

## P: poučení

- `docs/pouceni.md` se rozdělí podle toho, kdo ho čte:
  - `docs/pouceni/obsah.md` ← Prameny a formulace, Celek, Student, kterého se téma bolestně týká (13,3 kB); domov pravidel v `atlas-psani`, `atlas-overeni`, `atlas-cesta` a `atlas-osobnost`
  - `docs/pouceni/bloky-a-data.md` ← Bloky, Co se skládá z dat (11,6 kB); domov v `atlas-cesta` › bloky, `atlas-data` a `atlas-komponenta` › stránky z dat
  - `docs/pouceni/technika.md` ← Technika (25,1 kB); domov v `atlas-komponenta` › caste-pasti
  - `docs/pouceni.md` zůstane jako rozcestník do 2 kB: která část patří ke kterému kroku a že nové poučení se zapisuje rovnou do skillu a do části jen řádkem se značkou domova.
- Každé pravidlo se porovná se skillem, kam patří. Kde ho skill nemá, přepíše se do jeho reference doslova. Pravidlo v části dostane na konci značku domova („→ `atlas-komponenta` › caste-pasti“). Pravidlo, které patří dvěma skillům, má domov v tom, který ho uplatní dřív; druhý na něj odkazuje.
- Odkazy na `docs/pouceni.md` › <oddíl> ve skillech a v `CLAUDE.md` se přesměrují na novou část.
