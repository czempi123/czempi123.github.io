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
| R | Kontrola: seznam pravidel před a po, velikosti, odkazy, beze změny `src` | Fable 5.2 · high, nový chat | na řadě (Zadání R) |
| Uzavření | Schválení, sloučení, návrhy devíti skillů do účtu nástrojem `propose_skills` | Opus 5.5 · medium, jen v chatu | čeká |

**Proč v tomhle pořadí.** S1 a S2 nesou nová pravidla pro celek 11 a S2 odkazuje na katalog ze S1. S3 je mechaničtější. P přijde po skillech, aby pravidla z poučení šla do už uklizených references. D popisuje výsledek, proto až po P. R běží v novém chatu, aby kontrola nehodnotila vlastní práci.

Popis hotových kroků S1 až P je v `docs/archiv/plany/uklid-v1-kroky-S1-az-P.md`; Po P v `docs/archiv/plany/uklid-v1-po-P.md`, provedená zadání v `docs/archiv/zadani/uklid-v1.md`.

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

## Po D

Hotovo 29. 11. 2026 (Opus 5.5 s Desktop Commanderem na Macu, jak zadání doporučovalo). Odpovědi 11 až 13 v Po P zůstaly prázdné: platí doporučení. Zadání D je v `docs/archiv/zadani/uklid-v1.md`, Po P v `docs/archiv/plany/uklid-v1-po-P.md`. Po S1 zůstává níž pro R.

**Co se změnilo kde:**

- `CLAUDE.md` (11 085 → 11 986 B): v úvodu a v Co číst „Vždy“ jen rozcestník `docs/pouceni.md`; část poučení jen ke kroku bez skillu; Archiv nečti odkazuje na reference a rozcestník. Workflow a skilly: devět skillů včetně `atlas-zkouska`, `SKILL.md` do 8 000 B s testem, references ve `skills/<skill>/references/` s odkazem cestou v repozitáři, změna skillu ve `skills/` a při Uzavření návrh do účtu nástrojem `propose_skills`, nové poučení rovnou do reference a do části se značkou domova.
- Krok 1 v `skills/atlas-cesta`, `atlas-data` a `atlas-obdobi`: „rozcestník `docs/pouceni.md`“ (u `atlas-cesta` se závorkou, že pravidla z revizí nese skill v references). Vešlo se: 6 410, 7 851 a 7 928 B.
- `docs/plan.md` (31 487 → 32 319 B): oddíl Sada skillů a CLAUDE.md popisuje stav po úklidu (tabulka Devět skillů s velikostí `SKILL.md` a references, jediné domovy katalogu aktivit a kontroly kurikula, rozcestník a tři části, test); v Shrnutí „devět skillů“.
- `docs/plany/po-auditu.md` (14 784 → 10 902 B): Katalog aktivit a Pravidla pestrosti jsou odkazy na `skills/atlas-cesta/references/aktivity.md`; Fáze 3 „Hotovo (uklid-v1)“. Hračky podle období a Větve zůstaly.
- `docs/plany/stredovek.md` (23 689 → 21 865 B): Po auditu › Pravidla pestrosti je odkaz, rozpis aktivit a věta o čtyřech otázkách zůstaly; zadání Z čte rozcestník poučení.
- `docs/plany/kurikulum.md` (12 869 → 13 015 B): Kontrola kurikula zůstává jako schválený zdroj, pod úvodní větou odkaz na `skills/atlas-obdobi/references/kontrola-kurikula.md`.
- Odkazy z Po P: `docs/plany/stredovek-obsah.md:102` vede na `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky, `docs/plan-vetve.md:69` (film-0) má cestu k `skills/atlas-komponenta/references/video.md`.
- Odpovědi 11 až 13: `zdroje.md` › Perseus má pod větou o robotech řádek o `curl` na Macu s odkazem na `pasti-overeni.md`; `papir-a-pohyb.md` radí `--update-snapshots=all`; `zdroje.md` (14 332 → 9 392 B) a nový `podvrzene-citaty.md` (5 470 B) s úvodní větou; Reference v `skills/atlas-overeni/SKILL.md` (4 437 → 4 902 B) jmenuje celými cestami `zdroje.md`, `podvrzene-citaty.md` a `podkladovy-list.md`.
- `docs/plany/filmy-osobnosti.md` (7 329 B) a `filmy-osobnosti-scenare.md` (3 213 B) z Projektu beze změny; v `docs/plan-vetve.md` řádek `filmy-osobnosti` v Plánech větví.
- `docs/rozhodnuti.md` (237 527 → 46 158 B): 93 záznamů před 12. 11. 2026 doslova v `docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md` (191 980 B), v úvodu nový odstavec s odkazem. Skript (`Claude outputs/uklid-D/over-rozhodnuti.py`): všech 1 407 řádků původního souboru je v pořadí v jednom z obou souborů, navíc jen hlavička archivu a odstavec s odkazem.
- `tests/data/skilly.test.ts`: devět skillů, každý `SKILL.md` nejvýš 8 000 B, každý odkaz `skills/…/references/….md` ve `skills/`, v `docs/pouceni.md` a v `docs/pouceni/` vede na soubor, každá reference má celou cestou odkaz ze svého `SKILL.md`. 12 testů prošlo.

**Velikosti `SKILL.md`** (B): `atlas-psani` 7 954, `atlas-obdobi` 7 928, `atlas-revize` 7 852, `atlas-data` 7 851, `atlas-osobnost` 7 796, `atlas-komponenta` 6 932, `atlas-cesta` 6 410, `atlas-overeni` 4 902, `atlas-zkouska` 3 334. Reference: 44 souborů.

**`--porovnej` hlásí 41 řádků:** 31 z Po S1 až Po P a deset z D:

- `skills/atlas-cesta/SKILL.md:14`, `atlas-data/SKILL.md:12` (seznam před) a `CLAUDE.md:25`, `:27`: změnil se jen odkaz na poučení (rozcestník, reference). `atlas-obdobi/SKILL.md:14` byl mezi 31 už po S2.
- `skills/atlas-komponenta/SKILL.md:43` (dnes `references/papir-a-pohyb.md:17`): `--update-snapshots=all` podle odpovědi 12.
- `docs/plany/po-auditu.md:47` až `:51` (Katalog aktivit, řádky Vybavení z paměti, Odhad a překvapení, Čas, Prostor, Stavba myšlenky): v `skills/atlas-cesta/references/aktivity.md` jsou od S2 s tučně vyznačenými hotovými formáty (herna-v1). Text je stejný, liší se jen tučné písmo; dokud stál katalog i v po-auditu, `--porovnej` je našel tam.

**Kontroly:** 514 cest v repozitáři v 18 souborech změněných v D; 20 neexistuje a všechny jsou buď v záznamech rozhodnutí (staré cesty, záznamy se nemění), nebo soubor teprve vznikne (`docs/plany/trida-v1.md`, `celek-11.md`, `docs/archiv/plany/stredovek.md`); D žádnou mrtvou cestu nepřidal (`Claude outputs/uklid-D/cesty.py`). `git diff main --stat -- src public` je prázdný. Soubory pro Projekt (B): `docs/plany/uklid-v1.md` 34 110, `docs/plan.md` 32 319, `docs/plan-vetve.md` 23 834, `docs/plany/stredovek.md` 21 865, `docs/plany/stredovek-obsah.md` 17 414, `docs/plany/kurikulum.md` 13 015, `docs/plany/po-auditu.md` 10 902. `npm test`: 944 prošlo, 1 selhal: `tests/e2e/herna-k4.spec.ts:230` (Přehrát období, časový průběh pod zátěží celé sady); samostatně s `--repeat-each=3` prošel 12×, D se `src` ani testu nedotkl. Zapsat do R jako nestabilní test.

**Nad čím jsem váhal:**

1. **Čtyři záznamy z 3. 10. 2026 v archivu „od 4. 10.“** V `docs/rozhodnuti.md` zůstaly čtyři pozdější záznamy z 3. 10. (Podklady celku 4, Rozhraní v2 R1 a R2, Celek 4 a skilly), které první archiv nemá. Šly do nového archivu s názvem ze zadání; hlavička i odkaz to říkají.
2. **Odkaz v úvodu `rozhodnuti.md` jako nový odstavec**, ne rozšíření prvního: kontrola „každý původní řádek doslova“ by jinak hlásila změněný řádek.
3. **Reference `atlas-overeni` celými cestami.** Kroky 2 a 6 jmenovaly `references/zdroje.md` a `references/podkladovy-list.md` krátce; test chce celou cestu. Místo změny kroků (dvě další výjimky v `--porovnej`) jsem obě reference připsal do oddílu Reference.
4. **Dělení `zdroje.md` v jednom commitu se `SKILL.md`**, ne po souborech: obojí dohromady je jedna změna a test by mezi nimi neprošel.
5. **Katalog v po-auditu nahrazený odkazem**, i když pět řádků v referenci má jiné tučné písmo: domov je reference (Co platí 4), starší znění je v gitu.

**Co by šlo jinak:** krok 1 skillů bez poučení vůbec (skill ho nepotřebuje, `CLAUDE.md` ho čte stejně); archiv rozhodnutí pojmenovaný `…-2026-10-03-az-…`; test, který vezme i krátký odkaz `references/<soubor>.md`.

## Zadání R

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu, aby kontrola nehodnotila vlastní práci (D psal Opus 5.5).

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok R větve uklid-v1: kontrola úklidu skillů a plánů. Nic nepiš nově, jen ověř, drobnosti oprav a zbytek zapiš jako nálezy. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv jen v místech jmenovaných níž.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník) a v docs/plany/uklid-v1.md oddíly Co platí, R, Po S1 a Po D. Po P je v docs/archiv/plany/uklid-v1-po-P.md, tabulka domovů pravidel z poučení v docs/revize/uklid-v1-P-domovy.md, Po S2 a Po S3 v docs/archiv/plany/uklid-v1-po-S2.md a uklid-v1-po-S3.md. Záznam revize piš do docs/revize/uklid-v1-<datum>.md.

1. Pravidla před a po: node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí 41 řádků. Každý musí mít zdůvodnění v Po S1, Po S2, Po S3, Po P nebo Po D. U každého ověř, že nové znění drží totéž (najdi ho grepem a porovnej s řádkem ze seznamu před); kde ne, je to nález. Do záznamu tabulka: řádek ze seznamu před, kde je teď, verdikt (drží / drží se ztrátou / chybí). Pak počty pravidel před a po po souborech (skripty smíš napsat do Claude outputs/uklid-R/).

2. Jiným zněním: v docs/revize/uklid-v1-P-domovy.md je 71 dvojic „jiným zněním“ (pravidlo v části poučení a jeho domov ve skillu, co znění ve skillu chybí). Projdi všechny: drží domov jádro pravidla? Kde skillu chybí podstatná půlka (ne jen příklad), je to nález s návrhem doplnění. Kde jsou dvě znění téhož ve skillu (Po P, Nad čím jsem váhal 3), navrhni sloučení se záznamem; slučuj jen tam, kde je to jednoznačné, a zapiš to do Po R.

3. Velikosti a odkazy: npx vitest run tests/data/skilly.test.ts zelený; wc -c skills/*/SKILL.md nejvýš 8 000 B; každá reference začíná větou, co v ní je (projdi první tři řádky každé, ne celé). Ověř, že test opravdu chytá chybu: dočasně přidej do jednoho SKILL.md odkaz skills/atlas-cesta/references/neni.md, pusť test, vrať změnu (git diff prázdný).

4. Jediné domovy: katalog aktivit a pravidla pestrosti jen v skills/atlas-cesta/references/aktivity.md (docs/plany/po-auditu.md a docs/plany/stredovek.md › Po auditu jen odkazují), kontrola kurikula v skills/atlas-obdobi/references/kontrola-kurikula.md a shodně v docs/plany/kurikulum.md › Kontrola kurikula (porovnej sedm otázek doslova). Oddíl Graphify (skills/atlas-komponenta/references/graphify.md) a skills/atlas-zkouska jsou v repozitáři.

5. Zkouška čtení: představ si nové sezení se skillem atlas-cesta a zadáním „krok P8 celku 11: cesta 10 o Augustinovi podle rozpisu aktivit v docs/plany/stredovek.md“. Přečti jen skills/atlas-cesta/SKILL.md a zapiš, kterou referenci by sezení otevřelo v kterém kroku a jestli k ní SKILL.md říká kdy. Chybí-li něco, co krok potřebuje (pravidla pestrosti, citlivé téma, film jako krok V, kontrola kurikula), je to nález. Totéž krátce pro atlas-osobnost (portrét Augustina jako zpověď) a atlas-komponenta (nový blok Porota).

6. Tabulka účet × repozitář pro Uzavření: pro každý z devíti skillů jedna řádka: verze v účtu (z popisu skillu v seznamu skillů v tomto sezení: název a popis; SKILL.md z účtu nečti celé), verze v repozitáři (velikost, počet referencí), co návrh propose_skills v účtu změní (nový skill / úprava celým zněním SKILL.md) a že references karta nenese, zůstávají v repozitáři. Pořadí návrhů po třech do Uzavření.

7. Kontroly: git diff main --stat -- src public prázdný; každá cesta v repozitáři v souborech změněných ve větvi existuje (skript; staré cesty v záznamech rozhodnutí a soubory, které teprve vzniknou, vypiš zvlášť); soubory pro Projekt pod 35 kB (wc -c). npm test celé jednou, na pozadí s výstupem do souboru; tests/e2e/herna-k4.spec.ts:230 (Přehrát období) v D jednou selhal pod zátěží a samostatně prošel, když selže znovu, je to nález pro větev mimo úklid.

8. Záznam revize: verdikt (připraveno ke schválení / po opravách / zpět), nálezy podle dopadu s návrhem opravy, co jsi opravil rovnou (jen drobnosti: překlep v odkazu, chybějící úvodní věta reference). Do plánu Po R (verdikt, co se změnilo, nad čím jsi váhal, otázky na autora s doporučením a prázdnou odpovědí) a plné zadání dalšího kroku s modelem a úsilím: O (opravy), pokud jsou nálezy, jinak Uzavření (Opus 5.5 · medium, jen v chatu: otázka na schválení, sloučení, návrhy devíti skillů nástrojem propose_skills po třech, archiv plánu a zadání). Zadání R do docs/archiv/zadani/uklid-v1.md, Po D do docs/archiv/plany/uklid-v1-po-D.md s řádkem odkazu; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude (Projects › project_write) docs/plany/uklid-v1.md a docs/plan-vetve.md, pokud se změnily. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi verdikt, nálezy, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt dalšího kroku s modelem a úsilím.
```
