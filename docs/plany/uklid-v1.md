# Plán větve uklid-v1: úklid skillů a plánů před celkem 11

Větev udělá úklid, který plán po auditu (`docs/plany/po-auditu.md` › Fáze 3) odložil až za hernu a film: skilly do 8 kB s referencemi, `docs/pouceni.md` na tři části, krátké plány větví, katalog aktivit a pravidla pestrosti ve skillech, rozpis aktivit a film jako povinná část plánu období a sedm otázek kontroly kurikula ve skillech. Založená 28. 11. 2026 z `main` hned po sloučení `film-0` (autor: „schvaluji“). Obsah atlasu se nemění.

**Proč teď.** Celek 11 bude první, který se má řídit pravidly pestrosti, kontrolou kurikula a filmem v každém celku, a ta pravidla zatím leží v plánech, ne ve skillech. Skilly mezitím narostly až na 45 kB a každé sezení platí za text, který ke kroku nepotřebuje; `CLAUDE.md` navíc posílá „vždy“ číst celé `docs/pouceni.md` (50 kB).

## Co je teď (změřeno 28. 11. 2026)

### Skilly ve `skills/` a v účtu Claude

| Skill | `SKILL.md` | `references/` | V účtu Claude |
| --- | --- | --- | --- |
| `atlas-cesta` | 44 914 B | žádné | 44 194 B; repozitář má navíc bod Osa hlasů (přes přelom letopočtu) a jinak formulované body Závěr, Závěrečný odstavec, Sazba a Hry herny |
| `atlas-psani` | 22 283 B | žádné | shodný |
| `atlas-komponenta` | 24 622 B | 9 360 B (`kontrolni-seznam.md`, `vzor-komponenty.md`) | 24 624 B; repozitář má navíc tři Časté pasti (osa přes přelom letopočtu, „asi“ z dat, ostrov s `display: contents`) a čtyři upravené body; **účet má navíc oddíl Graf kódu (Graphify)**, který v repozitáři nikdy nebyl; references v účtu nejsou |
| `atlas-osobnost` | 24 138 B | žádné | verze z 27. 11. (`bb3e45d`); repozitář o tři řádky novější (`sokrates-opravy`) |
| `atlas-revize` | 18 458 B | žádné | shodný (liší se jen koncový zlom řádku) |
| `atlas-obdobi` | 14 916 B | 9 436 B (`kontrola-planu.md`) | **chybí** |
| `atlas-data` | 13 328 B | 13 814 B (`kdo-a-proc.md`, `podklady-vlny.md`, `schema-a-priklady.md`) | verze z 26. 10. (`e3821e2`), 9 962 B; repozitář má o 19 řádků víc a tři references, které účet nemá |
| `atlas-overeni` | 4 186 B | 15 822 B (`podkladovy-list.md`, `zdroje.md`) | shodný i s references |
| `atlas-zkouska` | chybí | | **jen v účtu** (3 334 B), v historii repozitáře nikdy nebyl |

Dohromady 166,8 kB ve `SKILL.md` a 48,4 kB v references. Pod 8 kB je jen `atlas-overeni`. Porovnáno řádek po řádku bez hlavičky, protože účet hlavičku přepisuje. Ve skillu v účtu se navíc v bodu o nezlomitelné mezeře změnilo `' '` na skutečný znak, tedy přesně chyba, před kterou bod varuje.

Mimo rozsah: `.claude/skills/argument-analyst` (23,6 kB) a `transfer-bridge` (17,1 kB) jsou převzaté skilly s licencí, na které atlas-skilly odkazují. Úklid je nemění.

### Poučení

`docs/pouceni.md`, 50,3 kB:

| Oddíl | Řádků | Velikost |
| --- | --- | --- |
| Prameny a formulace | 29 | 5,0 kB |
| Bloky | 25 | 4,6 kB |
| Celek | 28 | 4,9 kB |
| Student, kterého se téma bolestně týká | 18 | 3,4 kB |
| Co se skládá z dat | 32 | 7,0 kB |
| Technika | 92 | 25,1 kB |

### Plány a soubory pro Projekt

- `docs/plany/`: `kurikulum.md` 12,9 kB, `po-auditu.md` 14,8 kB, `stredovek.md` 23,7 kB (Po auditu 5,6 kB, Zadání Z 4,0 kB), `stredovek-obsah.md` 17,4 kB. Nad 35 kB není žádný. Hotové plány větví už jsou v archivu; `film-0` ukázal, jak dlouhé oddíly Po … odkládat (`docs/archiv/plany/film-0-po-*.md`).
- Projekt: `docs/plan.md` 31,5 kB a `docs/architektura.md` 31,2 kB jsou blízko 35 kB, `docs/plan-vetve.md` 21,8 kB. `docs/plany/filmy-osobnosti.md` a `filmy-osobnosti-scenare.md` jsou jen v Projektu; v repozitáři chybí, i když na první odkazuje `docs/rozhodnuti.md` (28. 11. 2026).
- `docs/rozhodnuti.md` má 237,5 kB. Do Projektu nepatří, ale hledá se v něm v každém celku. `CLAUDE.md` má 11,1 kB.

## Co platí

1. **`SKILL.md` do 8 kB**, tedy `wc -c` nejvýš 8 000 B. Ve `SKILL.md` zůstane, co skill dělá, postup krok za krokem a kdy je hotovo; ostatní jde do `references/` téhož skillu. Každá reference začíná jednou větou, co v ní je. `SKILL.md` na ni odkazuje cestou v repozitáři (`skills/<skill>/references/<soubor>.md`) a říká, kdy ji číst.
2. **Nic se neztratí, jen přesune.** Text se přesouvá doslova; přeformulovat se smějí jen spojovací věty a odkazy. Dvě znění téhož pravidla se smějí sloučit v jedno, ale jen se záznamem v Po kroku; R to zkontroluje.
3. **Pravidla z `docs/pouceni.md` jdou do skillu, kam patří.** Každé pravidlo poučení bude i ve skillu, který ho uplatňuje. Poučení se rozdělí na rozcestník a tři části, které se čtou jen ke kroku bez skillu (krok P).
4. **Jeden zdroj, ostatní odkazují.** Katalog aktivit a pravidla pestrosti mají domov v `atlas-cesta`, kontrola kurikula v `atlas-obdobi`; ostatní skilly odkazují cestou v repozitáři.
5. **Texty pro studenty se nemění.** `git diff main --stat -- src public` zůstane prázdný. Mění se jen `skills/`, `docs/`, `CLAUDE.md`, skript na seznam pravidel a test velikosti skillů.
6. **Soubory pro Projekt pod 35 kB.** Co přeroste, rozdělí se podle oddílů (`CLAUDE.md` › Co číst a jak šetřit).
7. **Během větve se skilly čtou ze `skills/` v repozitáři**, ne z účtu. Do účtu jdou až při Uzavření.

## Kroky

Všechny kroky běží v chatu projektu Atlas filozofie s Desktop Commanderem na Macu, jako tenhle. Claude Code by zvládl S1 až R taky, Uzavření ale musí být v chatu, protože karta `propose_skills` se ukáže jen tam.

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| S1 | Seznam pravidel před; `atlas-cesta` a `atlas-psani` do 8 kB (katalog aktivit a pravidla pestrosti, rytmus vět) | Fable 5.2 · high | hotovo 28. 11. 2026 (Po S1) |
| S2 | `atlas-obdobi` a `atlas-revize` do 8 kB (rozpis aktivit, film v každém celku, kontrola kurikula, tvar plánu celku, krátké plány větví) | Fable 5.2 · high | hotovo 28. 11. 2026 (Po S2) |
| S3 | `atlas-komponenta`, `atlas-osobnost`, `atlas-data` do 8 kB; `atlas-zkouska` do repozitáře; `atlas-overeni` jen kontrola | Opus 5.5 · high | na řadě (Zadání S3) |
| P | `docs/pouceni.md` na rozcestník a tři části, každé pravidlo i ve skillu | Fable 5.2 · high | čeká |
| D | Plány, `CLAUDE.md`, `docs/plan.md` › Sada skillů, filmy osobností do repozitáře, starší rozhodnutí do archivu, test velikosti skillů | Opus 5.5 · medium | čeká |
| R | Kontrola: seznam pravidel před a po, velikosti, odkazy, beze změny `src` | Fable 5.2 · high, nový chat | čeká |
| Uzavření | Schválení, sloučení, návrhy devíti skillů do účtu nástrojem `propose_skills` | Opus 5.5 · medium, jen v chatu | čeká |

**Proč v tomhle pořadí.** S1 a S2 nesou nová pravidla pro celek 11 a S2 odkazuje na katalog ze S1. S3 je mechaničtější. P přijde po skillech, aby pravidla z poučení šla do už uklizených references. D popisuje výsledek, proto až po P. R běží v novém chatu, aby kontrola nehodnotila vlastní práci.

### S1: seznam pravidel před, `atlas-cesta` a `atlas-psani`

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

### S2: `atlas-obdobi` a `atlas-revize`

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

### S3: ostatní skilly

- **`atlas-komponenta` (24,6 kB).** Ve `SKILL.md` zůstane úvod, Postup, Zásady a Když nemáš terminál na autorově počítači. Do `references/`: `papir-a-pohyb.md` ← Papír a Pohyb (4,0 kB), `caste-pasti.md` ← Časté pasti (9,8 kB), `video.md` ← Video (3,3 kB), `stranky-z-dat.md` ← Stránky skládané z dat (2,5 kB) a `graphify.md` ← oddíl Graf kódu (Graphify) ze skillu v účtu (otázka 2). Stávající `kontrolni-seznam.md` a `vzor-komponenty.md` zůstanou.
- **`atlas-osobnost` (24,1 kB).** Ve `SKILL.md` zůstane úvod, Tři hloubky, Postup a Rychlá kontrola před odevzdáním; Čtivost a lidský hlas nahradí odkaz na `atlas-psani`. Do `references/`: `smer.md` ← Stránka směru, `pribeh.md` ← Jak najít a vyprávět příběh a Blok pro studenta v kapitole, `velke-myslenky.md` ← Výběr velkých myšlenek a Zkus to žít, `sablona-mdx.md` ← Šablona MDX, `ukazky.md` ← Ukázky z hotových stránek.
- **`atlas-data` (13,3 kB).** Ve `SKILL.md` zůstane úvod, Postup, Kdy je osoba hotová, Zásady, Kdy přepnout na `atlas-overeni` a Testy. Do `references/`: `prvky-z-dat.md` ← Prvky z dat a Místa pro Přehrát život (4,2 kB), `caste-pasti.md` ← Časté pasti (1,6 kB). Když se `SKILL.md` ani tak nevejde, jdou do references i Testy.
- **`atlas-overeni` (4,2 kB):** beze změny; s účtem sedí.
- **`atlas-zkouska`:** z účtu do `skills/atlas-zkouska/SKILL.md` beze změny (otázka 3). Znění dá nástroj Skill (`anthropic-skills:atlas-zkouska`) nebo synchronizovaná kopie skillu v sezení.

### P: poučení

- `docs/pouceni.md` se rozdělí podle toho, kdo ho čte:
  - `docs/pouceni/obsah.md` ← Prameny a formulace, Celek, Student, kterého se téma bolestně týká (13,3 kB); domov pravidel v `atlas-psani`, `atlas-overeni`, `atlas-cesta` a `atlas-osobnost`
  - `docs/pouceni/bloky-a-data.md` ← Bloky, Co se skládá z dat (11,6 kB); domov v `atlas-cesta` › bloky, `atlas-data` a `atlas-komponenta` › stránky z dat
  - `docs/pouceni/technika.md` ← Technika (25,1 kB); domov v `atlas-komponenta` › caste-pasti
  - `docs/pouceni.md` zůstane jako rozcestník do 2 kB: která část patří ke kterému kroku a že nové poučení se zapisuje rovnou do skillu a do části jen řádkem se značkou domova.
- Každé pravidlo se porovná se skillem, kam patří. Kde ho skill nemá, přepíše se do jeho reference doslova. Pravidlo v části dostane na konci značku domova („→ `atlas-komponenta` › caste-pasti“). Pravidlo, které patří dvěma skillům, má domov v tom, který ho uplatní dřív; druhý na něj odkazuje.
- Odkazy na `docs/pouceni.md` › <oddíl> ve skillech a v `CLAUDE.md` se přesměrují na novou část.

### D: plány a `CLAUDE.md`

- `CLAUDE.md`: v Co číst „vždy“ jen rozcestník poučení; Workflow a skilly: devět skillů včetně `atlas-zkouska`, references v repozitáři s odkazem cestou, změna skillu = změna ve `skills/` a návrh do účtu nástrojem `propose_skills`.
- `docs/plan.md` › Sada skillů a CLAUDE.md (4,3 kB): stav po úklidu; plán zůstane pod 35 kB.
- `docs/plany/po-auditu.md`: Katalog aktivit a Pravidla pestrosti nahradí odkaz na `skills/atlas-cesta/references/aktivity.md`; Fáze 3 dostane „hotovo“.
- `docs/plany/stredovek.md` › Po auditu: kopie pravidel pestrosti nahradí odkaz; rozpis aktivit zůstává, je obsahem plánu období.
- `docs/plany/kurikulum.md` › Kontrola kurikula zůstává jako schválený zdroj, s odkazem na referenci.
- `docs/plany/filmy-osobnosti.md` a `filmy-osobnosti-scenare.md` z Projektu do repozitáře (otázka 8).
- `docs/rozhodnuti.md`: záznamy před 12. 11. 2026 do `docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md`, v úvodu odkaz, stejně jako u záznamů z 29. 9. až 3. 10. (otázka 7).
- Test ve Vitestu: každý `skills/*/SKILL.md` má nejvýš 8 000 B a každý odkaz `skills/…/references/…` ve skillech vede na existující soubor. Skilly pak znovu nepřerostou bez povšimnutí.
- `docs/plan-vetve.md`: stav větve. Projekt: nahrát všechny změněné soubory pro Projekt, každý pod 35 kB.

### R: kontrola

- `node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv`: každý řádek ze seznamu před se po úklidu najde doslova; výjimky jen ty, které Po krocích zapsaly se zdůvodněním, a u každé R ověří, že nové znění drží totéž. Výsledek do `docs/revize/uklid-v1-<datum>.md`: počty pravidel před a po po souborech, chybějící a sloučená pravidla.
- `wc -c skills/*/SKILL.md` nejvýš 8 000 B; každá reference má odkaz ze svého `SKILL.md` a každý odkaz vede na existující soubor.
- Oddíl Graphify a `atlas-zkouska` jsou v repozitáři; tabulka „účet × repozitář“ pro Uzavření říká, co který návrh v účtu změní.
- Zkouška čtení: nové sezení se skillem `atlas-cesta` najde k zadání kroku cesty ze `SKILL.md` všechno, co potřebuje, a nemusí číst celou složku.
- `git diff main --stat -- src public` prázdný; `npm test` jednou; soubory pro Projekt pod 35 kB.

### Uzavření

- Otázka na schválení, kterou zodpoví jen autor; po ní sloučení `uklid-v1` do `main`. GitHub jen na pokyn autora (otázka 9).
- Návrhy skillů do účtu nástrojem `propose_skills`, nejvýš tři v jednom volání: `atlas-obdobi` jako nový, ostatní jako úprava celým zněním `SKILL.md`. References karta nenese, zůstávají v repozitáři (otázka 1).
- Plán do `docs/archiv/plany/`, provedená zadání do `docs/archiv/zadani/uklid-v1.md`, řádek v `docs/plan.md`; další krok je Zadání Z v `docs/plany/stredovek.md`.

## Nad čím jsem váhal

1. **References v účtu.** Karta `propose_skills` nese jen `SKILL.md`, references do účtu nedostane. Zvolil jsem references v repozitáři a odkaz cestou v repozitáři: každé sezení atlasu má repozitář (Desktop Commander nebo Claude Code), takže je najde, a `SKILL.md` v účtu zůstane krátký. Jinak by šlo po Uzavření nahrát celé složky skillů v nastavení Claude; references by pak byly i v účtu, ale každá jejich změna by znamenala nové nahrání.
2. **Poučení: text v částech i ve skillu, nebo jen ve skillu.** Zvolil jsem obojí se značkou domova. Části zůstanou záznamem, odkud pravidlo přišlo, a návodem pro krok bez skillu; tokeny ušetří to, že `CLAUDE.md` přestane posílat číst celé poučení. Čistší by bylo nechat v částech jen značky, ale pak by poučení přestalo být čitelné samo o sobě.
3. **Kontrola kurikula: jeden soubor, nebo tři kopie.** Kopie by si skilly nesly samy, ale časem by se rozešly. Zvolil jsem jeden soubor v `atlas-obdobi`, protože plán celku na sedm otázek odpovídá první; `atlas-cesta` a `atlas-revize` odkazují.
4. **Film jako vlastní krok V, ne součást P8.** Volba scény, scénář a výroba videa čekají na autora; uvnitř P8 by psaní cesty stálo. Krok V po P6 nechá čas na výrobu souběžně s P7.
5. **Hranice 8 kB** jako 8 000 B podle `wc -c`. Čeština s diakritikou bere víc bajtů než znaků, takže skutečný text je kratší, než by napovídalo „8 kB“.
6. **Graphify z účtu.** Oddíl je jen v účtu a podle nástrojů sezení se konektor Graphify dál používá. Zvolil jsem ho přenést do repozitáře, ne vypustit; vypustit ho smí rozhodnout jen autor.
7. **Seznam pravidel skriptem.** Řádkové otisky najdou každý doslovný přesun, ale ne přeformulování. Proto pravidlo „přesouvá se doslova“ a výjimky zapsané v Po krocích; R je projde jednu po druhé.
8. **Sloučení `film-0`.** Konflikty byly jen v `docs/plan-vetve.md` a `docs/rozhodnuti.md` (obě větve zapsaly záznam 28. 11.); zachoval jsem obě strany, záznamy filmu nahoře. Po sloučení prošla kontrola typů, Vitest (1 686) a Playwright (944; mapa v 390 px tmavá při plné zátěži nestihla limit 60 s, samotný `mapa.spec.ts` prošel 33 z 33). Pozor: na portu 4322 běží starý statický server a `npm test` ho použije místo nového sestavení; první běh proto testoval sestavení z `film-0`. Před testy po sloučení je potřeba `npm run build` a pak `PW_BEZ_BUILDU=1 npx playwright test`.

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením.

1. **References zůstanou v repozitáři a do účtu půjde jen `SKILL.md` s odkazy cestou v repozitáři?** Doporučení: ano. Jinak napiš „nahraju složky“ a Uzavření připraví složky skillů k nahrání.
   Odpověď:
2. **Oddíl Graf kódu (Graphify), který je jen ve skillu `atlas-komponenta` v účtu, přejde do repozitáře jako `references/graphify.md`?** Doporučení: ano.
   Odpověď:
3. **`atlas-zkouska` z účtu do `skills/` beze změny, takže skillů bude devět?** Doporučení: ano.
   Odpověď:
4. **Části poučení drží text se značkou domova a `CLAUDE.md` „vždy“ čte jen rozcestník?** Doporučení: ano.
   Odpověď:
5. **Kontrola kurikula jako jeden soubor v `atlas-obdobi`, ostatní skilly odkazují?** Doporučení: ano.
   Odpověď:
6. **Film celku jako krok V mezi P6 a P8 (návrhy scén, volba autora, scénář, video autora; blok Video v P8, nejpozději před P10)?** Doporučení: ano.
   Odpověď:
7. **Záznamy `docs/rozhodnuti.md` před 12. 11. 2026 do archivu?** Nic se nemaže, jen přesune; soubor klesne asi o polovinu. Doporučení: ano.
   Odpověď:
8. **`docs/plany/filmy-osobnosti.md` a `filmy-osobnosti-scenare.md` z Projektu do repozitáře?** Doporučení: ano.
   Odpověď:
9. **GitHub** (tady prázdná odpověď souhlas není): `main` je teď o sloučení `sokrates-opravy` a `film-0` před GitHubem. Napiš „pošli teď“, „pošli s uklid-v1“, nebo nic, a pak se na GitHub nic neposílá.
   Odpověď:

## Co zůstává na později

- `.claude/skills/argument-analyst` a `transfer-bridge`: převzaté a s licencí, nemění se.
- `docs/plan.md` a `docs/architektura.md` jsou těsně pod 35 kB; rozdělí se, až přerostou.
- Hotová antika se podle pravidel pestrosti a kontroly kurikula nepřepisuje; to je fáze 5.
- References v účtu, pokud autor u otázky 1 nezvolí nahrání složek.


## Po S1

Hotovo 28. 11. 2026 v chatu projektu s Desktop Commanderem (Opus 5.5, zadání doporučovalo Fable 5.2 · high). Odpovědi 1 až 9 v Co rozhodnout zůstaly prázdné: platí doporučení, na GitHub nic. Provedené zadání S1 je v `docs/archiv/zadani/uklid-v1.md`, aby plán zůstal pod 35 kB.

**Seznam pravidel před.** `scripts/pravidla.mjs --uloz docs/revize/uklid-v1-pravidla-pred.tsv`: 1 104 řádků (skilly 827, poučení 207, `CLAUDE.md` 35, katalog a pestrost 28, kontrola kurikula 7). Existující seznam skript nepřepíše. `--porovnej` hledá otisk mezi všemi řádky `.md`, i v odstavcích; na nezměněném repozitáři hlásil „Všech 1104 řádků seznamu je doslova na místě“.

**Co se přesunulo kam** (velikost reference v B):

| Odkud | Kam (`skills/…/references/`) | B |
| --- | --- | --- |
| `atlas-cesta` › Postup 3: tabulka pořadí, „Ne každý blok…“, Stavba podle látky | `atlas-cesta/…/osnova.md` | 1 929 |
| › Postup 4: odrážky Přehled až Krok se dvěma bloky; Postup 5 Vstupy do cesty jako poslední odrážka | `atlas-cesta/…/soubory.md` | 5 735 |
| › Jak psát | `atlas-cesta/…/jak-psat.md` | 6 542 |
| › Jak psát bloky: Otázka až Roztřiď, Slož argument, řádek „Věty do 25 slov…“ | `atlas-cesta/…/bloky-uvazovani.md` | 7 877 |
| › Jak psát bloky: Studie a graf, Křivka, Kresba s pohybem, Kdo žil dřív?, Hry herny | `atlas-cesta/…/bloky-obraz-a-hry.md` | 6 059 |
| › Jak psát bloky: Zkus to žít, Do hodiny, Sebehodnocení, Návrat | `atlas-cesta/…/bloky-konec.md` | 2 827 |
| › Stránka velké otázky, Stránka myšlenkového pokusu | `atlas-cesta/…/stranky.md` | 6 096 |
| › Časté chyby | `atlas-cesta/…/caste-chyby.md` | 4 014 |
| `po-auditu.md` › Katalog aktivit, Pravidla pestrosti (zdroj zatím zůstává, krok D) | `atlas-cesta/…/aktivity.md` | 4 587 |
| `atlas-psani` › Úvody | `atlas-psani/…/uvody.md` | 4 238 |
| › Citáty, Příběh a informace dohromady | `atlas-psani/…/citaty-a-pribeh.md` | 3 739 |
| › Ať text nezní jako stroj | `atlas-psani/…/jako-stroj.md` | 8 126 |

**Velikosti `SKILL.md`:** `atlas-cesta` 44 914 → 6 224 B, `atlas-psani` 22 283 → 7 805 B. V `atlas-cesta` zůstal úvod, Postup v osmi krocích a Kdy je hotovo doslova. Kroky 1 Přečti, 2 Podklady a 8 Zapiš jsou doslova. Nový je krok 3, Vyber aktivity a zkontroluj pestrost, s odkazem na `skills/atlas-obdobi/references/kontrola-kurikula.md`. Kroky 4 až 7 odkazují na references a říkají, kdy kterou číst. V `atlas-psani` zůstal úvod, Kdy ho použít, Co dělá dobrou knihu, oba Postupy a Rychlá kontrola. Nový je oddíl Reference (tři soubory a kdy je číst), pravidlo Rytmus vět ve scéně pod bodem 5 a řádek v Rychlé kontrole.

**Co `--porovnej` hlásí (7 řádků, všechno odkazy):**

1. `atlas-cesta/SKILL.md:16` Navrhni si osnovu: místo „Osvědčené pořadí:“ odkaz na `osnova.md`, kde tabulka stojí doslova.
2. `:34` přehled (teď `soubory.md`): „`atlas-psani` › Úvody“ → `skills/atlas-psani/references/uvody.md`.
3. `:48` Návrat (teď `soubory.md`): „níž v Jak psát bloky“ → `skills/atlas-cesta/references/bloky-konec.md`.
4. `:51` Ověř: „viz Jak psát“ → `jak-psat.md`; „Pak skill `atlas-revize`.“ → „Pak projdi `…/caste-chyby.md` a spusť skill `atlas-revize`.“
5. `:60` Citát odpovídá na otázku kroku (teď `jak-psat.md`): „`atlas-psani` › Citáty“ → `…/citaty-a-pribeh.md`.
6. `atlas-psani/SKILL.md:160` Stroj: „oddíl Ať text nezní jako stroj“ → `…/jako-stroj.md`.
7. `:173` Úvody hodnoť…: tři oddíly → tři cesty k referencím.

**Mimo seznam** (odstavce a nadpisy; porovnal jsem všechny neprázdné řádky obou původních `SKILL.md`): Stavba podle látky má místo „níž v Jak psát bloky“ odkaz na `bloky-obraz-a-hry.md` › Kresba s pohybem. Z oddílu Čtivost a lidský hlas je druhý odstavec doslova v úvodu `SKILL.md`. První odstavec jen shrnoval `atlas-psani` a na které texty platí; sloučil jsem ho s druhým odstavcem úvodu, který totéž říká a na `atlas-psani` odkazuje (Co platí 2). Nové jsou úvodní věty referencí, „Osvědčené pořadí:“ a věta o návodu v `docs/design.md` v `soubory.md`. V `aktivity.md` nahradila větu „Platí od celku 11; do skillů je zapíše `uklid-v1`. Kopie je v…“ věta „Platí od celku 11. Hotová antika se podle nich nepřepisuje; to je fáze 5.“

**Kontroly:** každá cesta v repozitáři zmíněná v obou skillech a jejich references existuje, kromě `kontrola-kurikula.md` (vznikne v S2). `git diff main --stat -- src public` je prázdný. `npm test` se nepouštěl.

**Nad čím jsem váhal:**

1. **Bloky (16,3 kB) do tří souborů, ne do dvou.** Blok se čte, až když se píše, a tři skupiny (rozhodnutí a argument, obraz a hry, konec cesty) ušetří čtení. Slož argument šel k rozhodovacím blokům, kde stojí i rozbor argumentu před Sporem. Pořadí uvnitř skupin zůstalo. Řádek „Věty do 25 slov…“ platí pro všechny bloky a je i v `CLAUDE.md`; nechal jsem ho jen v `bloky-uvazovani.md`.
2. **Podrobnosti Postupu.** Plán neřekl, kam s nimi; vznikly `osnova.md` a `soubory.md`.
3. **Rytmus vět pod bodem 5, ne jako bod 9.** Bod 5 už o rytmu mluví, nové pravidlo je jeho druhá strana. Důvod z auditu (necelých deset slov na větu) jsem nechal v pravidle, aby bylo vidět, proč nestačí „za dlouhou větou krátká“.
4. **Katalog aktivit doslova, i když neodpovídá stavu** (otázka 10).
5. **Odkaz na kontrolu kurikula vede na soubor ze S2.** Výhled do té doby jsem nepsal, S2 by ho musel mazat. Kopie katalogu a pestrosti v `po-auditu.md` a `stredovek.md` zůstaly; odkaz místo nich má v plánu krok D.

**Co by šlo jinak:** bloky ve dvou souborech podle původního pořadí (8,9 a 7,4 kB) by se v R kontrolovaly snáz, ale četly by se déle. Postup mohl zůstat delší (rezerva 1,8 kB); kratší `SKILL.md` nechává místo pro budoucí kroky. Reference začínají nadpisem a hned pod ním větou, co v nich je.

**Odkazy na přesunuté oddíly v ostatních skillech:** `atlas-obdobi/SKILL.md:41` (› Stránka velké otázky → `skills/atlas-cesta/references/stranky.md`) a `atlas-revize/SKILL.md:163` (Ať text nezní jako stroj → `skills/atlas-psani/references/jako-stroj.md`, ověřit, že jde o odkaz) opraví S2. `atlas-data/SKILL.md:36` (→ `jako-stroj.md`) a `atlas-osobnost/SKILL.md:51` a `:102` (› Citáty, Příběh a informace, Ať text nezní jako stroj) opraví S3. Odkazy na `atlas-cesta` › Postup a `atlas-psani` › Postup při revizi platí dál.

**Otázka** (prázdná odpověď znamená souhlas s doporučením):

10. **Ztučnit v `aktivity.md` hotové formáty?** V atlasu už jsou (komponenty v `src/components`) Kdo to řekl?, Kdo by to řekl?, Doplň citát, Co ti zůstalo?, kartičky v deníku, Tipni si, Seřaď na ose, Kde to bylo?, Najdi slabé místo, Páry a Pravý, nebo podvržený?. Katalog z 12. 11. je tučně nemá. Doporučení: ano, v S2 vlastním commitem. Jinak by výběr aktivit pro celek 11 počítal s nimi jako s nehotovými.
   Odpověď:

## Po S2

Hotovo 28. 11. 2026 (Opus 5.5 s Desktop Commanderem; doporučeno Fable 5.2 · high). Otázka 10 zůstala prázdná: hotové formáty jsou v `aktivity.md` tučně (vlastní commit). Zadání S2 je v `docs/archiv/zadani/uklid-v1.md`.

**Přesuny** (`skills/<skill>/references/`): šest oddílů `atlas-obdobi` (Lidé a hloubky až Pohyblivá myšlenka) → `obsah-obdobi.md` (8 868 B); `kurikulum.md` › Kontrola kurikula (zdroj zůstává) → `atlas-obdobi/…/kontrola-kurikula.md` (1 286 B); `atlas-revize` › Kontrolní seznam revize → `kontrolni-seznam.md` (11 164 B, nadpisy o úroveň výš). Nové: `rozpis-aktivit.md` (3 196 B) a v `kontrola-planu.md` oddíl Rozpis aktivit a film a bod o krátkém plánu. `SKILL.md`: `atlas-obdobi` 14 916 → 7 916 B (Postup krok 7, Tvar plánu body 8 až 10, řádek v Kdy je plán hotový), `atlas-revize` 18 458 → 7 852 B (krok 5, tři kontroly).

**`--porovnej` navíc 7 řádků, všechno odkazy:** `atlas-obdobi/SKILL.md:14` a `:78` (`references/kontrola-planu.md` → cesta v repozitáři, „reference ›“ → „`kontrola-planu.md` ›“, i v odstavci Dluh), `:16` („oddíly níže“ → `obsah-obdobi.md`), `:21` („referencí“ → „`kontrola-planu.md`“), `:41` v `obsah-obdobi.md` (→ `skills/atlas-cesta/references/stranky.md`), `atlas-revize/SKILL.md:14` (`atlas-cesta` › Postup, krok 3 → `skills/atlas-cesta/references/osnova.md` › Stavba podle látky, kde je od S1 příkaz na bloky) a `:15` (seznam „níže“ → cesta). Mimo seznam: věta o podrobném seznamu v `kontrolni-seznam.md` vede na `jako-stroj.md`. Pět ztučněných řádků katalogu drží doslova i `po-auditu.md`; po kroku D je R najde jen ztučněné.

**Kontroly:** 107 cest ze tří skillů a jejich references existuje; `--porovnej` 14 řádků (7 z Po S1, 7 výš); `src` a `public` beze změny.

**Nad čím jsem váhal:** (1) Napoprvé 8 078 B: rozpis a kontrolu kurikula jsem dal do jednoho kroku; kdy kterou referenci číst, říkají kroky Postupu. (2) Sedm odpovědí kontroly kurikula má plán celku (Tvar plánu, bod 8); plán období je předepíše v zadání. (3) Rozpis pravidla pestrosti nekopíruje, jen jmenuje ta, která z něj jdou vidět (1 až 4, 11); čtyři otázky autora z 12. 11. 2026 jsou ze `stredovek.md`, v `aktivity.md` chybí. (4) Po S1 zůstal, ač by ho bod 10 poslal do archivu; S3 tam pošle Po S2.

**Co by šlo jinak:** tři kontroly revize jako osmá perspektiva v `kontrolni-seznam.md`; ukázka řádku rozpisu jen odkazem.

## Zadání S3

Model **Opus 5.5 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok S3 větve uklid-v1: atlas-komponenta, atlas-osobnost a atlas-data do 8 kB s referencemi, atlas-zkouska do repozitáře, atlas-overeni jen kontrola.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, S3 a Po S2, z Po S1 jen Co --porovnej hlásí a Odkazy na přesunuté oddíly. Celé čti jen SKILL.md skillů atlas-komponenta, atlas-osobnost a atlas-data ve skills/. Z účtu vezmi jen oddíl Graf kódu (Graphify) skillu atlas-komponenta a celý atlas-zkouska (nástroj Skill anthropic-skills:<skill>, nebo synchronizovaná kopie v sezení). docs/pouceni.md, ostatní skilly a archiv nečti.
1. atlas-komponenta podle plánu (S3), Graphify z účtu doslova do skills/atlas-komponenta/references/graphify.md; kontrolni-seznam.md a vzor-komponenty.md zůstávají. wc -c nejvýš 8000. Commit.
2. atlas-osobnost podle plánu; Čtivost a lidský hlas nahradí odkaz na atlas-psani jako v S1 u atlas-cesta; odkazy na oddíly atlas-psani (SKILL.md:51 a :102) vedou na skills/atlas-psani/references/citaty-a-pribeh.md a jako-stroj.md. wc -c nejvýš 8000. Commit.
3. atlas-data podle plánu, Testy do references jen tehdy, když se SKILL.md jinak nevejde; odkaz na Ať text nezní jako stroj (SKILL.md:36) vede na skills/atlas-psani/references/jako-stroj.md. wc -c nejvýš 8000. Commit.
4. atlas-zkouska z účtu do skills/atlas-zkouska/SKILL.md beze změny; atlas-overeni porovnej s účtem, beze změny. Commit.
5. Ve skills/ přesměruj odkazy na přesunuté oddíly těch tří skillů cestou v repozitáři (známé: skills/atlas-obdobi/references/obsah-obdobi.md › Stránka směru, skills/atlas-revize/references/kontrolni-seznam.md › Zkus to žít). Takové odkazy v docs/ a CLAUDE.md jen vypiš do Po S3 pro krok D.
6. Kontrola: wc -c skills/*/SKILL.md (všech devět nejvýš 8000); každá cesta v repozitáři ve čtyřech skillech kroku a jejich references existuje; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí jen 14 řádků z Po S1 a Po S2 a to, co zapíšeš do Po S3 se zdůvodněním; git diff main --stat -- src public je prázdný. npm test netřeba.
7. Do plánu Po S3 (přesuny, velikosti před a po, nad čím jsi váhal, co by šlo jinak, odkazy pro D) a plné zadání P s modelem a úsilím. Zadání S3 za S2 do docs/archiv/zadani/uklid-v1.md; Po S2 podle Tvaru plánu (skills/atlas-obdobi/SKILL.md, bod 10) do docs/archiv/plany/uklid-v1-po-S2.md s řádkem odkazu v plánu; Po S1 zůstává pro R; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku P s modelem a úsilím.
```
