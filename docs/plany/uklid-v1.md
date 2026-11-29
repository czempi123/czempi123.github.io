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
| O | Opravy dvanácti nálezů R (doplňky ve `skills/`) | Opus 5.5 · medium | hotovo 29. 11. 2026 (Po O) |
| Uzavření | Schválení, sloučení, návrhy osmi skillů do účtu nástrojem `propose_skills` (bez `atlas-zkouska`, otázka 14) | Opus 5.5 · medium, jen v chatu | na řadě (Zadání Uzavření) |

**Proč v tomhle pořadí.** S1 a S2 nesou nová pravidla pro celek 11 a S2 odkazuje na katalog ze S1. S3 je mechaničtější. P přijde po skillech, aby pravidla z poučení šla do už uklizených references. D popisuje výsledek, proto až po P. R běží v novém chatu, aby kontrola nehodnotila vlastní práci.

Popis hotových kroků S1 až P je v `docs/archiv/plany/uklid-v1-kroky-S1-az-P.md`; Po S1, Po S2, Po S3, Po P, Po D a Po R v `docs/archiv/plany/uklid-v1-po-<krok>.md`, provedená zadání v `docs/archiv/zadani/uklid-v1.md`, záznam revize R v `docs/revize/uklid-v1-2026-11-29.md`.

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

Hotovo 29. 11. 2026, verdikt po opravách; celé znění je v `docs/archiv/plany/uklid-v1-po-R.md` (odpovědi 14 a 15 zůstaly prázdné: souhlas s doporučením).

## Po O

Hotovo 29. 11. 2026 (Opus 5.5 · medium s Desktop Commanderem na Macu, v chatu projektu). Odpovědi 14 a 15 prázdné: opraveno všech dvanáct nálezů z oddílu 8 záznamu R a `atlas-zkouska` do účtu nepůjde. Zadání O je v `docs/archiv/zadani/uklid-v1.md`, výstup `--porovnej` v `Claude outputs/uklid-O-porovnej.txt`, `npm test` v `Claude outputs/uklid-O-npm-test.log`.

**Co se změnilo** (číslo nálezu z oddílu 8):

1. `skills/atlas-cesta/references/aktivity.md` › Pravidla pestrosti: odstavec čtyř otázek autora doslova na konec oddílu; v `skills/atlas-obdobi/references/rozpis-aktivit.md` místo něj odkaz (jeden domov).
2. `skills/atlas-cesta/SKILL.md`, krok 5: blok Video (film celku z kroku V) → `skills/atlas-komponenta/references/video.md`.
3. Tamtéž, krok 3: má-li plán období rozpis aktivit, cesta z něj vyjde a katalogem ho jen zkontroluje.
4. `skills/atlas-osobnost/SKILL.md` › Reference: řádek na `aktivity.md` (pravidlo 11, forma portrétu podle života), čti v kroku 3. Vešel se bez zkracování jiného řádku.
5. `skills/atlas-osobnost/references/velke-myslenky.md:12`: totéž u medailonku.
6. `skills/atlas-cesta/references/bloky-obraz-a-hry.md:5`: „a co vědci změnili“ a „Ověř ve studii, s čím se srovnává…“ (obsah 15, 17).
7. `skills/atlas-osobnost/references/pribeh.md:16`: věta o scéně Sporu (obsah 11); z `skills/atlas-cesta/references/bloky-uvazovani.md` › Spor odkaz na ni.
8. `pribeh.md:25`: srovnání v Odkryj pointu neprozradí a text za blokem drží souvislost (bloky 7).
9. `skills/atlas-cesta/references/bloky-konec.md:9`: studie případu Návratu patří do listu pro učitele (obsah 106).
10. `skills/atlas-data/references/caste-pasti.md:6`: „proč“ porovnat s atributem a se vztahy osoby (technika 47).
11. `skills/atlas-komponenta/references/caste-pasti.md:5` (každý text z dat v obalu bloku, technika 147), `:12` (skripty do `scripts/`, snímky do `Claude outputs/`, jen jednorázové pokusy do `/tmp`, technika 13), `:18` (tabulátor na dvou výškách okna a `scripts/kontrola-fokus.mjs`, technika 21), `:23` (rezerva na dotahy, 390 px, technika 151); `video.md:9` (konec jen jednou a jen po stavu 1 nebo 3, `poZprave`, technika 185), `video.md:12` (obrázek bloku na stránce bez Pramenů nese licenci, `tests/e2e/obrazky-licence.spec.ts`, technika 179); `stranky-z-dat.md:7` (návrat odkazu zapiš do plánu, bloky 90).
12. `skills/atlas-komponenta/SKILL.md`, krok 1: popis aktivity v `skills/atlas-cesta/references/aktivity.md`.

**Kontroly.** `tests/data/skilly.test.ts` 12 zelených. `wc -c`: `atlas-cesta` 6 650 B, `atlas-osobnost` 7 933 B, `atlas-komponenta` 6 995 B, ostatní beze změny (nejvíc `atlas-psani` 7 954 B). `git diff main --stat -- src public` prázdný. Cesty v repozitáři ve změněných souborech existují; skript hlásil jen `docs/podklady/…`, zástupný výpis v textu. `npm test` celé: kontrola typů 0 chyb, Vitest 1 698, Playwright 945 prošlo (10,6 min).

**`--porovnej`: 54 řádků místo 41.** Těch 13 navíc jsou řádky, ke kterým O připsal větu nebo půlku pravidla, takže se doslova nenajdou. Staré znění je v novém celé, obsah se změnil jen u `test-results/`:

| Řádek ze seznamu před | Kde je teď | Co přibylo |
| --- | --- | --- |
| `atlas-cesta/SKILL.md:87` Spor | `atlas-cesta/references/bloky-uvazovani.md:13` | odkaz na `pribeh.md` (7) |
| `atlas-cesta/SKILL.md:90` Studie a graf | `atlas-cesta/references/bloky-obraz-a-hry.md:5` | co vědci změnili, ověř srovnání (6) |
| `atlas-cesta/SKILL.md:124` Případ | `atlas-cesta/references/bloky-konec.md:9` | studie do listu pro učitele (9) |
| `atlas-data/SKILL.md:99` „Proč“ opakuje atribut | `atlas-data/references/caste-pasti.md:6` | porovnej se vztahy (10) |
| `atlas-komponenta/SKILL.md:59` Nezlomitelná mezera | `atlas-komponenta/references/caste-pasti.md:5` | „delší text“ → každý text z dat v obalu bloku (11) |
| `atlas-komponenta/SKILL.md:66` Playwright | `atlas-komponenta/references/caste-pasti.md:12` | `/tmp` → `scripts/` a `Claude outputs/`, `/tmp` jen jednorázově (11; mění obsah) |
| `atlas-komponenta/SKILL.md:72` Pevná lišta | `atlas-komponenta/references/caste-pasti.md:18` | tabulátor, `kontrola-fokus.mjs` (11) |
| `atlas-komponenta/SKILL.md:77` Popisky v SVG | `atlas-komponenta/references/caste-pasti.md:23` | rezerva na dotahy, 390 px (11) |
| `atlas-komponenta/SKILL.md:99` Konec videa | `atlas-komponenta/references/video.md:9` | jen jednou, stav 1 nebo 3, `poZprave` (11) |
| `atlas-komponenta/SKILL.md:102` Náhledy s licencí | `atlas-komponenta/references/video.md:12` | obecné pravidlo licence a test (11) |
| `atlas-komponenta/SKILL.md:110` Odkaz na novou stránku | `atlas-komponenta/references/stranky-z-dat.md:7` | návrat odkazu do plánu (11) |
| `atlas-osobnost/SKILL.md:57` Co s příběhem děláme my | `atlas-osobnost/references/pribeh.md:16` | scéna Sporu (7) |
| `atlas-osobnost/SKILL.md:88` Mohl by student pohnout | `atlas-osobnost/references/velke-myslenky.md:12` | medailonek (5) |

Seznam před (`docs/revize/uklid-v1-pravidla-pred.tsv`) zůstal beze změny; těch 54 je nový výchozí stav pro příští úpravu skillů.

**Nad čím jsem váhal:**

1. **`/tmp` v nálezu 11.** Poučení (technika 13) `/tmp` nezná, R navrhl jednorázové pokusy do `/tmp` nechat. Nechal jsem je podle R: pokus, který autor nemá vidět, nepatří do `Claude outputs/` a do `scripts/` už vůbec ne.
2. **Odkaz ze Sporu (nález 7)** jsem připsal na konec odstavce Spor, ne jako nový řádek: pravidlo má jeden domov v `pribeh.md` a Spor ho jen jmenuje.
3. **Nález 10 jako věta navíc**, ne vložení do titulku řádku: titulek „„Proč“ opakuje atribut“ popisuje past, jak se stala; porovnání se vztahy je rada, jak se jí vyhnout.
4. **Nález 11, technika 147.** „Delší text z dat“ jsem nahradil „text z dat“ s výčtem z poučení. Výjimka pro krátký text tím zmizela; poučení ji nemá a past u Hypatie vznikla právě u krátké věty.
5. **Velikost `atlas-osobnost`.** Řádek se vešel (7 933 B, rezerva 67 B). Příští doplněk do `SKILL.md` už bude muset něco zkrátit nebo přesunout do reference.

**Otázky:** žádné.

## Zadání Uzavření

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu. Jen v chatu: karta `propose_skills` se v Claude Code neukáže.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Uzavření větve uklid-v1. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, Uzavření a Po O; v docs/revize/uklid-v1-2026-11-29.md oddíl 6.

1. Schválení: zeptej se mě, jestli větev schvaluji (odpovím jen já; bez schválení nic neslučuj, jen zapiš stav do plánu a skonči). Ve stejné otázce se zeptej, jestli smíš z Projektu Claude smazat docs/plany/uklid-v1.md (po archivaci podle něj už nikdo nepracuje). Po schválení: git switch main a git merge --no-ff uklid-v1 s českou zprávou. Na GitHub nic bez mého pokynu.

2. Návrhy skillů nástrojem propose_skills, tři volání po třech v pořadí z oddílu 6 záznamu revize: (1) atlas-obdobi, atlas-cesta, atlas-psani; (2) atlas-revize, atlas-osobnost, atlas-komponenta; (3) atlas-data, atlas-overeni. atlas-obdobi jako nový skill, ostatní jako úprava (improvement) celým zněním SKILL.md z repozitáře (skillMd, ne edits); název a popis z frontmatteru. atlas-zkouska ne (odpověď 14: v repozitáři je shodná s účtem). References karta nenese a zůstávají v repozitáři; SKILL.md na ně odkazuje cestou skills/<skill>/references/. Před voláním ověř wc -c skills/*/SKILL.md nejvýš 8 000 B.

3. Archiv a stav (v main po sloučení): git mv docs/plany/uklid-v1.md docs/archiv/plany/uklid-v1.md; zadání Uzavření jako provedené do docs/archiv/zadani/uklid-v1.md; v docs/plan.md › Stav po úklidu datum schválení a sloučení; v docs/plan-vetve.md řádek uklid-v1 „hotovo, schváleno, sloučeno“ s cestou do archivu a v Dalších větvích v pořadí na řadě středověk krokem Z (docs/plany/stredovek.md › Zadání Z). Odkazy na docs/plany/uklid-v1.md jinde v repozitáři (grep, mimo docs/archiv/) přepiš na archiv. Kontroly: npx vitest run tests/data/skilly.test.ts zelený, každá cesta v souborech změněných v Uzavření existuje. Commit česky.

4. Do Projektu Claude (Projects › project_write) docs/plan.md a docs/plan-vetve.md; docs/plany/uklid-v1.md z Projektu smaž jen po mém souhlasu z bodu 1. Do účtu nic kromě karet, na GitHub nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celé Zadání Z z docs/plany/stredovek.md s modelem a úsilím.
```
