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
| D | Plány, `CLAUDE.md`, `docs/plan.md` › Sada skillů, filmy osobností do repozitáře, starší rozhodnutí do archivu, test velikosti skillů | Opus 5.5 · medium | na řadě (Zadání D) |
| R | Kontrola: seznam pravidel před a po, velikosti, odkazy, beze změny `src` | Fable 5.2 · high, nový chat | čeká |
| Uzavření | Schválení, sloučení, návrhy devíti skillů do účtu nástrojem `propose_skills` | Opus 5.5 · medium, jen v chatu | čeká |

**Proč v tomhle pořadí.** S1 a S2 nesou nová pravidla pro celek 11 a S2 odkazuje na katalog ze S1. S3 je mechaničtější. P přijde po skillech, aby pravidla z poučení šla do už uklizených references. D popisuje výsledek, proto až po P. R běží v novém chatu, aby kontrola nehodnotila vlastní práci.

Popis hotových kroků S1 až P je v `docs/archiv/plany/uklid-v1-kroky-S1-az-P.md`.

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

## Po P

Hotovo 29. 11. 2026 (Opus 5.5 · high s Desktop Commanderem, zadání doporučovalo Fable 5.2 · high). Zadání P je v `docs/archiv/zadani/uklid-v1.md`. **Po S2 a Po S3 jsou v `docs/archiv/plany/uklid-v1-po-S2.md` a `docs/archiv/plany/uklid-v1-po-S3.md`.**

**Části.** `docs/pouceni.md` 50 306 → 1 062 B: rozcestník s tabulkou částí, ke kterému kroku se která čte (jen ke kroku bez skillu), a jak zapsat nové poučení. Oddíly šly doslova do `docs/pouceni/obsah.md` (Prameny a formulace, Celek, Student, kterého se téma bolestně týká; 17 138 B se značkami), `docs/pouceni/bloky-a-data.md` (Bloky, Co se skládá z dat; 14 806 B) a `docs/pouceni/technika.md` (Technika; 30 660 B). Každá začíná nadpisem a větou, co v ní je a ke kterému kroku se čte.

**Domov každého pravidla:**

| Část | Pravidel | Přepsané doslova | Už ve skillu doslova | Jiným zněním |
| --- | --- | --- | --- | --- |
| `obsah.md` | 66 | 37 | 1 | 28 |
| `bloky-a-data.md` | 51 | 30 | 0 | 21 |
| `technika.md` | 90 | 68 | 0 | 22 |
| celkem | 207 | 135 | 1 | 71 |

Pravidlo po pravidle (řádek v části, domov s číslem řádku, co znění ve skillu nemá) je v `docs/revize/uklid-v1-P-domovy.md`; tam jsou i všechny dvojice „jiným zněním“ pro R. V plánu by se nevešla (34 kB).

**Kam šla přepsaná pravidla** (počet; velikost reference po P):

- `atlas-psani`: nová `prameny.md` (8; 1 788 B: shrnutí, dialog, spojovací věta, závěr podle pramene), `citaty-a-pribeh.md` (1; 3 954 B). `SKILL.md` ji jmenuje v Reference.
- `atlas-overeni`: nová `pasti-overeni.md` (11; 2 857 B: záporná tvrzení, hotové věty z revize, studie s několika pokusy, SEP, IEP, Britannica, Perseus). `SKILL.md` dostal oddíl Reference.
- `atlas-cesta`: nová `citlive-tema.md` (11; 3 012 B; `SKILL.md` krok 5 ji jmenuje), `jak-psat.md` (2; 6 979 B), `stranky.md` (4; 7 067 B), `soubory.md` (5; 6 907 B), `bloky-uvazovani.md` (3; 8 483 B), `bloky-obraz-a-hry.md` (5; 7 099 B).
- `atlas-osobnost`: `sablona-mdx.md` (1; 4 569 B); Reference v `SKILL.md` jmenuje `citlive-tema.md` z `atlas-cesta`.
- `atlas-data`: `caste-pasti.md` (11; 4 046 B), `prvky-z-dat.md` (2; 4 792 B).
- `atlas-komponenta`: `caste-pasti.md` (1; 10 553 B), nové `pasti-stylu.md` (10; 2 704 B), `pasti-ostrovu.md` (21; 6 432 B), `pasti-testu.md` (24; 7 153 B) a `pasti-nastroju.md` (8; 2 350 B), `video.md` (5; 4 720 B), `stranky-z-dat.md` (2; 3 103 B). Reference v `SKILL.md` říká, kdy kterou číst.

Pravidla v referenci stojí na konci souboru, nebo na konci oddílu, kam patří (`stranky.md` › Stránka velké otázky, `citaty-a-pribeh.md` › Citáty, `prvky-z-dat.md` › Prvky z dat). Nové reference začínají nadpisem a větou, co v nich je.

**Značka domova** je pokračovací řádek pod pravidlem, odsazený dvěma mezerami: „→ `skills/<skill>/references/<soubor>.md`“. V Markdownu se vykreslí na konci pravidla. Řádek pravidla tak zůstal doslova a `--porovnej` ho najde.

**Velikosti `SKILL.md`** (B): `atlas-psani` 7 805 → 7 954, `atlas-cesta` 6 224 → 6 397, `atlas-osobnost` 7 590 → 7 796, `atlas-komponenta` 6 190 → 6 932, `atlas-overeni` 4 186 → 4 437; ostatní beze změny (`atlas-obdobi` 7 916, `atlas-revize` 7 852, `atlas-data` 7 839, `atlas-zkouska` 3 334). Nové jsou jen řádky v Reference, staré se neměnily.

**Odkazy (krok 3):** `skills/atlas-obdobi/references/obsah-obdobi.md:30` (› Co se skládá z dat → `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky), `skills/atlas-cesta/references/stranky.md:28` (→ `skills/atlas-cesta/references/citlive-tema.md`), `skills/atlas-psani/references/citaty-a-pribeh.md:13` (→ `docs/pouceni/obsah.md`). Řádky „Přečti … `docs/pouceni.md`“ v `atlas-cesta/SKILL.md:16`, `atlas-data/SKILL.md:12`, `atlas-obdobi/SKILL.md:14` a v `CLAUDE.md:7`, `:25`, `:27` míří na celé poučení, tedy na rozcestník, který na tom místě zůstal; nechal jsem je pro D.

**`--porovnej` hlásí 31 řádků:** 28 z Po S1 až Po S3 a tři odkazy z kroku 3 (v seznamu před `atlas-cesta/SKILL.md:154`, `atlas-obdobi/SKILL.md:49` a `atlas-psani/SKILL.md:77`); změnil se v nich jen odkaz.

**Kontroly:** devět `SKILL.md` nejvýš 7 954 B, `docs/pouceni.md` 1 062 B; 466 cest v repozitáři ve 49 dotčených souborech existuje (skript); žádná dotčená reference nemá přes 12 kB; `git diff main --stat -- src public` je prázdný. `npm test` se nepouštěl.

**Nad čím jsem váhal:**

1. **Značka na pokračovacím řádku, ne na konci téhož řádku.** Na konci řádku by `--porovnej` hlásil 72 pravidel (už ve skillu a jiným zněním), i když se jejich text v poučení nezměnil.
2. **Domov podle toho, kdo pravidlo uplatní při psaní.** Kde ho měla jen `atlas-revize` jako otázku (obsah 14, 15, 17, 56; bloky 33, 38), přepsal jsem ho do psacího skillu a poznámka v tabulce ukazuje na otázku v revizi.
3. **Částečná shoda.** Kde skill drží jádro, je to „jiným zněním“ a tabulka říká, co mu chybí (třeba „bez ‚co vědci změnili‘“). Kde chybí samostatný pokyn (bloky 11, technika 11, 15, 29, 44, 46, 92, 95), přepsal jsem pravidlo celé a poznámka ukazuje na půlku, která už ve skillu je. Sloučit je smí až R se záznamem.
4. **Technika ve čtyřech nových souborech** podle druhu chyby: v `caste-pasti.md` by měla 30 kB. Citlivé téma má vlastní soubor v `atlas-cesta`: `atlas-psani` by s dalším řádkem v Reference přetekl 8 000 B; `atlas-osobnost` na soubor odkazuje.
5. **Ověřování do `atlas-overeni`, nástroje do `atlas-komponenta`.** SEP, Perseus a záporná tvrzení se uplatní při podkladech, ne až při psaní. zsh a Desktop Commander vlastní skill nemají; nejčastěji je pouští `atlas-komponenta`.
6. **Odkaz ve skillu na oddíl poučení vede na domov, ne na část.** Skill se čte bez částí (Co platí 3). Jen `citaty-a-pribeh.md:13` ukazuje na část: pravidlo stojí v tomtéž řádku.
7. **`skills/atlas-overeni/references/zdroje.md` má 14 332 B.** P ho neměnil (otázka 13).

**Co by šlo jinak:** citlivé téma v `atlas-psani` (jen se zkrácenými spojovacími větami v Reference); technika ve dvou souborech místo čtyř; značka na konci řádku a 72 výjimek v Po P.

**Odkazy na `docs/pouceni.md` v `docs/` pro krok D** (mimo archiv):

- Mění se v D: `CLAUDE.md:7`, `:25`, `:27` (Co číst; celé poučení → rozcestník a části), `docs/plany/stredovek.md:169` (zadání Z: Přečti … `docs/pouceni.md`), `docs/plany/stredovek-obsah.md:102` (› Co se skládá z dat → `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky), `docs/plan-vetve.md:69` (`atlas-komponenta` › Video → `skills/atlas-komponenta/references/video.md`, z Po S3).
- Popis úklidu, nemění se: `docs/plany/po-auditu.md:101`, `docs/plan-vetve.md:70`, `docs/plany/uklid-v1.md`.
- Záznamy v `docs/rozhodnuti.md`, `docs/podklady/` a `docs/revize/` se nemění; výpis je na konci `docs/revize/uklid-v1-P-domovy.md`.

**Otázky** (prázdná odpověď znamená souhlas s doporučením):

11. **Perseus: dvě rady proti sobě.** `skills/atlas-overeni/references/zdroje.md` › Primární texty říká, že web Persea roboty nepustí, a posílá na repozitář PerseusDL na GitHubu. Poučení z design-v2 (teď `pasti-overeni.md`) říká, že Perseus Hopper přes `curl` na Macu jde (dvakrát kvůli cookie) a text Diogena Laertia je tak lepší než XML z GitHubu. Doporučení: v D připsat do `zdroje.md` › Perseus větu s odkazem na `pasti-overeni.md`; GitHub zůstává pro WebFetch, `curl` pro Mac.
    Odpověď:
12. **Obnova referenčních snímků.** `papir-a-pohyb.md` › Po záměrné změně vzhledu radí `--update-snapshots`, poučení z denik-v2 (teď `pasti-testu.md`) `--update-snapshots=all`, protože bez `=all` zůstane starý snímek, který prošel tolerancí. Doporučení: v D v `papir-a-pohyb.md` napsat `--update-snapshots=all` (novější zjištění) a zapsat řádek do Po D.
    Odpověď:
13. **`zdroje.md` (14,3 kB) rozdělit v D** podle oddílů na `zdroje.md` (Primární texty až Rozcestníky) a `podvrzene-citaty.md` (Známé podvržené nebo zkreslené citáty), s řádkem v `SKILL.md`? Doporučení: ano.
    Odpověď:

## Zadání D

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu (filmy osobností jsou jen v Projektu, ten Claude Code nevidí).

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok D větve uklid-v1: CLAUDE.md, plány a docs/plan.md › Sada skillů po úklidu, filmy osobností do repozitáře, starší rozhodnutí do archivu, test skillů ve Vitestu.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník) a v docs/plany/uklid-v1.md oddíly Co platí, D a Po P i s odpověďmi na otázky 11 až 13. Části poučení, docs/revize/uklid-v1-P-domovy.md, archiv a skilly v účtu nečti; ve skills/ a v plánech jen oddíly, které měníš (nejdřív grep).
1. CLAUDE.md: v Co číst „Vždy“ jen rozcestník docs/pouceni.md, části jen ke kroku bez skillu; úvodní odstavec a „Archiv nečti“ tomu přizpůsob. Workflow a skilly: devět skillů včetně atlas-zkouska; references ve skills/<skill>/references/ a odkaz na ně cestou v repozitáři; změna skillu je změna ve skills/ a při Uzavření větve návrh do účtu nástrojem propose_skills; nové poučení rovnou do reference skillu a do části jednou větou se značkou domova. Řádky „Přečti … docs/pouceni.md“ v skills/atlas-cesta, atlas-data a atlas-obdobi (SKILL.md, krok 1) uprav, jen když to každý SKILL.md unese do 8 000 B; jinak je nech. Commit.
2. docs/plan.md › Sada skillů a CLAUDE.md: stav po úklidu (devět skillů a jejich velikost, references, poučení na rozcestník a tři části, test skillů); plán pod 35 kB. Commit.
3. docs/plany/po-auditu.md: oddíly Katalog aktivit a Pravidla pestrosti nahraď odkazem na skills/atlas-cesta/references/aktivity.md, Fáze 3 dostane „hotovo (uklid-v1)“. docs/plany/stredovek.md › Po auditu: kopii pravidel pestrosti nahraď odkazem, rozpis aktivit zůstává; v zadání Z (řádek 169) čte docs/pouceni.md jako rozcestník. docs/plany/kurikulum.md › Kontrola kurikula zůstává, připiš odkaz na skills/atlas-obdobi/references/kontrola-kurikula.md. Přesměruj odkazy z Po P (docs/plany/stredovek-obsah.md:102, docs/plan-vetve.md:69); záznamy v docs/podklady/, docs/revize/ a docs/rozhodnuti.md se nemění. Podle odpovědí 11 až 13 v Po P: odkaz v zdroje.md › Perseus na pasti-overeni.md, --update-snapshots=all v papir-a-pohyb.md, zdroje.md rozdělený podle oddílů s řádkem v SKILL.md atlas-overeni. Commit po souborech.
4. Z Projektu Claude (Projects › project_read) docs/plany/filmy-osobnosti.md a filmy-osobnosti-scenare.md do repozitáře beze změny (porovnej velikost); v docs/plan-vetve.md řádek, kde je hledat. Commit.
5. docs/rozhodnuti.md: záznamy před 12. 11. 2026 doslova do docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md (hlavička jako u docs/archiv/rozhodnuti-2026-09-29-az-2026-10-03.md, jen její první řádky), v úvodu rozhodnuti.md odkaz jako u záznamů 29. 9. až 3. 10. Skriptem ověř, že každý řádek původního souboru je v jednom z obou souborů a pořadí sedí. Commit.
6. Test tests/data/skilly.test.ts (Vitest): každý skills/*/SKILL.md má nejvýš 8 000 B; každý odkaz skills/…/references/….md ve skills/, v docs/pouceni.md a v docs/pouceni/ vede na existující soubor; každá reference má odkaz ze svého SKILL.md. Pusť npx vitest run tests/data/skilly.test.ts. Commit.
7. Kontrola: node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí jen 31 řádků z Po S1 až Po P a to, co zapíšeš do Po D se zdůvodněním (řádky CLAUDE.md, odkazy a odpověď 12); každá cesta v repozitáři v dotčených souborech existuje (skriptem); git diff main --stat -- src public je prázdný; soubory pro Projekt pod 35 kB (wc -c). npm test celé jednou, na pozadí s výstupem do souboru.
8. Do plánu Po D (co se změnilo kde, velikosti, výjimky z porovnání, váhání, co jinak) a plné zadání R s modelem a úsilím (Fable 5.2 · high, nový chat, aby kontrola nehodnotila vlastní práci; R dostane cesty k Po S1, Po P a docs/revize/uklid-v1-P-domovy.md). Zadání D za P do docs/archiv/zadani/uklid-v1.md, Po P do docs/archiv/plany/uklid-v1-po-P.md s řádkem odkazu v plánu; Po S1 zůstává pro R; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude ty z docs/plany/uklid-v1.md, docs/plan-vetve.md, docs/plan.md, docs/plany/kurikulum.md, docs/plany/stredovek.md a docs/plany/stredovek-obsah.md, které se změnily. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku R s modelem a úsilím.
```
