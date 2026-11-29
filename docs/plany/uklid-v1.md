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
| S3 | `atlas-komponenta`, `atlas-osobnost`, `atlas-data` do 8 kB; `atlas-zkouska` do repozitáře; `atlas-overeni` jen kontrola | Opus 5.5 · high | hotovo 29. 11. 2026 (Po S3) |
| P | `docs/pouceni.md` na rozcestník a tři části, každé pravidlo i ve skillu | Fable 5.2 · high | hotovo 29. 11. 2026 (Po P) |
| D | Plány, `CLAUDE.md`, `docs/plan.md` › Sada skillů, filmy osobností do repozitáře, starší rozhodnutí do archivu, test velikosti skillů | Opus 5.5 · medium | hotovo 29. 11. 2026 (Po D) |
| R | Kontrola: seznam pravidel před a po, velikosti, odkazy, beze změny `src` | Fable 5.2 · high, nový chat | hotovo 29. 11. 2026 (Po R): po opravách |
| O | Opravy dvanácti nálezů R (doplňky ve `skills/`) | Opus 5.5 · medium | na řadě (Zadání O) |
| Uzavření | Schválení, sloučení, návrhy devíti skillů do účtu nástrojem `propose_skills` | Opus 5.5 · medium, jen v chatu | čeká |

**Proč v tomhle pořadí.** S1 a S2 nesou nová pravidla pro celek 11 a S2 odkazuje na katalog ze S1. S3 je mechaničtější. P přijde po skillech, aby pravidla z poučení šla do už uklizených references. D popisuje výsledek, proto až po P. R běží v novém chatu, aby kontrola nehodnotila vlastní práci.

Popis hotových kroků S1 až P je v `docs/archiv/plany/uklid-v1-kroky-S1-az-P.md`; Po S1, Po S2, Po S3, Po P a Po D v `docs/archiv/plany/uklid-v1-po-<krok>.md`, provedená zadání v `docs/archiv/zadani/uklid-v1.md`, záznam revize R v `docs/revize/uklid-v1-2026-11-29.md`.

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

## Po R

Hotovo 29. 11. 2026 (Opus 5.5 s Desktop Commanderem na Macu; zadání doporučovalo Fable 5.2 · high v novém chatu, R běžel v novém chatu). Záznam revize je v `docs/revize/uklid-v1-2026-11-29.md`, skripty v `Claude outputs/uklid-R/`. Zadání R je v `docs/archiv/zadani/uklid-v1.md`, Po S1 a Po D v `docs/archiv/plany/uklid-v1-po-S1.md` a `uklid-v1-po-D.md`.

**Verdikt: po opravách.** Úklid drží: všech 41 řádků, které `--porovnej` hlásí, drží totéž (jen odkaz nebo tučné písmo), všech 71 dvojic „jiným zněním“ drží jádro, test skillů chybu chytá, `src` a `public` beze změny, 27 neexistujících cest jsou staré cesty v záznamech, soubory, které vzniknou, nebo záměrné. `npm test`: 945 prošlo, i `herna-k4.spec.ts:230`. Dvanáct nálezů (pět středních, sedm nízkých) jsou doplňky ve `skills/`; střední se týkají toho, co skill podá sezení celku 11: čtyři otázky autora k aktivitám, blok Video a rozpis aktivit v `atlas-cesta`, forma portrétu podle života v `atlas-osobnost`, prvek k pohnutí na medailonku.

**Co se změnilo:**

- Úvodní věta v `skills/atlas-komponenta/references/kontrolni-seznam.md` a `vzor-komponenty.md` (jediné dvě reference bez ní).
- Sloučená dvě znění téhož: `skills/atlas-data/references/caste-pasti.md:24` odkazuje na Stejné jméno, jiný člověk (řádek 8) místo opakovaného Plútarcha; `skills/atlas-komponenta/references/pasti-ostrovu.md:18` odkazuje na `caste-pasti.md` › Přeskládání po hydrataci; `skills/atlas-cesta/references/stranky.md:20` bez dvou vět, které opakovaly řádky 11 a 12 (Nejdřív odpověď, Poznal by se v tom?). Pravidla v částech poučení zůstala doslova.
- Plán: Po S1 a Po D do archivu, Po R a Zadání O; `docs/plan-vetve.md` stav větve.

**Nad čím jsem váhal:**

1. **Verdikt „po opravách“, ne „připraveno“.** Žádné pravidlo nechybí a nálezy jsou krátké. Střední nálezy ale padnou hned na první krok celku 11 (cesta 10 začíná filmem, portrét Augustina má být zpověď), a návrhy do účtu by je nesly dál; opravit je před Uzavřením stojí jeden krátký krok.
2. **Hranice „podstatná půlka“.** Za nález jsem bral půlku, kterou sezení při psaní potřebuje k činu (ověř, zapiš, porovnej s), ne příklad nebo důvod. 57 dvojic drží celé pravidlo, 14 ne.
3. **Slučoval jsem jen opakování v témže skillu**, kde jedno znění celé obsahuje druhé. Pravidlo a jeho položka v seznamu chyb (`caste-chyby.md`) jsem nechal: seznam se čte před revizí jako kontrola.
4. **Po S1 do archivu.** Zadání ho nechávalo „pro R“; R ho přečetl, a plán tak klesl pod 35 kB i s Po R a zadáním O.
5. **`atlas-zkouska` bez návrhu do účtu.** S3 ji přenesl z účtu beze změny a větev ji nezměnila; karta by ukázala totéž (otázka 14).

**Otázky** (prázdná odpověď znamená souhlas s doporučením):

14. **Návrh `atlas-zkouska` do účtu vynechat?** V repozitáři je shodná s účtem. Doporučení: vynechat, návrhů bude osm (třetí karta `atlas-data` a `atlas-overeni`). Jinak napiš „i zkouška“.
    Odpověď:
15. **V O opravit všech dvanáct nálezů, i nízké?** Doporučení: ano; každý je jedna věta, do `SKILL.md` sahají nálezy 2, 3, 4 a 12 a těsně je jen u 4 (`atlas-osobnost`, rezerva 204 B). Jinak napiš „jen střední“ a nízké zůstanou v záznamu revize pro příští úpravu skillů.
    Odpověď:

## Zadání O

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu. Opravy jsou krátké doplňky podle hotových návrhů; Claude Code by je zvládl taky, chat ale rovnou připraví Uzavření, které musí běžet v chatu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok O větve uklid-v1: opravy nálezů revize R. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník), v docs/plany/uklid-v1.md oddíly Co platí, Uzavření a Po R (odpovědi 14 a 15) a v docs/revize/uklid-v1-2026-11-29.md oddíly 6 a 8.

1. Oprav nálezy z oddílu 8 záznamu podle návrhů tam: při odpovědi 15 prázdné všech dvanáct, při „jen střední“ nálezy 1 až 5. Každou referenci a SKILL.md otevři jen v místě, které nález jmenuje (řádek, oddíl). Doplňuj doslova to, co chybí; pravidlo z části poučení vezmi z docs/pouceni/<část>.md (číslo řádku je v nálezu) a zkrať jen spojovací slova. Nález 1: odstavec čtyř otázek doslova z skills/atlas-obdobi/references/rozpis-aktivit.md:36 do skills/atlas-cesta/references/aktivity.md › Pravidla pestrosti, v rozpis-aktivit.md místo něj odkaz. Nález 4: SKILL.md atlas-osobnost musí zůstat do 8 000 B; když se řádek nevejde, zkrať spojovací slova v jiném řádku Reference, ne pravidlo. Kde návrh nesedí s tím, co v souboru najdeš, zvol nejlepší cestu a zapiš to do Po O.

2. Kontroly: npx vitest run tests/data/skilly.test.ts zelený; wc -c skills/*/SKILL.md nejvýš 8 000 B; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv a u každého řádku navíc proti 41 z R zapiš do Po O, co se změnilo; git diff main --stat -- src public prázdný; každá cesta v repozitáři v souborech změněných v O existuje. npm test celé jednou před posledním commitem, na pozadí s výstupem do souboru.

3. Do plánu Po O (co se změnilo kde, nad čím jsi váhal, otázky s doporučením a prázdnou odpovědí, jestli nějaké jsou) a plné zadání Uzavření s modelem a úsilím: Opus 5.5 · medium, jen v chatu projektu (karta propose_skills se ukáže jen tam), s Desktop Commanderem. Uzavření: otázka na schválení větve, kterou zodpoví jen autor; po schválení sloučení uklid-v1 do main (GitHub jen na pokyn autora); návrhy skillů nástrojem propose_skills po třech v pořadí z oddílu 6 záznamu revize (atlas-obdobi jako nový, ostatní jako úprava celým zněním SKILL.md z repozitáře; atlas-zkouska podle odpovědi 14); references karta nenese, zůstávají v repozitáři; plán do docs/archiv/plany/, provedená zadání do docs/archiv/zadani/uklid-v1.md, řádek v docs/plan.md a stav v docs/plan-vetve.md; další krok je Zadání Z v docs/plany/stredovek.md. Zadání O do docs/archiv/zadani/uklid-v1.md, Po R do docs/archiv/plany/uklid-v1-po-R.md s řádkem odkazu; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude (Projects › project_write) docs/plany/uklid-v1.md a docs/plan-vetve.md, pokud se změnily. Projekt měl v R oba soubory ještě ve znění před D: porovnej project_read u docs/plan.md, docs/plany/kurikulum.md, docs/plany/stredovek.md, docs/plany/stredovek-obsah.md a docs/plany/po-auditu.md s repozitářem (stačí hledat větu, kterou D přidal) a nahraj ty, které se liší. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt Uzavření s modelem a úsilím.
```
