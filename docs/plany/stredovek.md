# Plán středověku (P12)

Plán 3. období, Středověk (400–1450), podle `docs/architektura.md` a skillu `atlas-obdobi`. Předem rozhoduje, co z architektury vznikne, v jakém pořadí a z jakých šablon: pět celků (11 až 15), vlnu medailonků, okno do Asie, souhrnnou revizi a hodinu se studenty. Plán nepíše studentský text a nemění kód ani data. Založen 6. 11. 2026 po uzavření větve `interaktivita-v2` na pokyn autora „připrav se na další celek“.

**Proč teď.** Antika je uzavřená, zveřejněná a skill `atlas-obdobi` je hotový. Středověk má jinou zátěž než antika: v datech z něj není ani jeden člověk, architektura mu dává jen čtyři cesty, zato jedenáct stránek osob, a víra a rozum v něm nejsou okrajové téma, ale jádro.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| `design-v2` | Úprava designu před středověkem: styl scrapbooku s prvky neumorfismu, krátké vysvětlení pojmu po najetí na slovo (`docs/archiv/plany/design-v2.md`) | Opus 5.5 · high se skilly `frontend-design` a `atlas-komponenta`; ladí se společně s autorem | běží: D1 až K3 hotové 7. až 9. 11. 2026; po auditu přibyly D5, K3 dodatek, K4a a K4b, K7a a K7b (12. 11. 2026) |
| `herna-v1`, `denik-v2`, `film-0`, `uklid-v1` | Po auditu (oddíl Po auditu): knihovna nových aktivit, deník se sbírkou a kvízem, zkouška filmu (zvuk později), úklid skillů a plánů s pravidly pestrosti | podle `docs/plan.md` › Plány větví | hotové: `herna-v1`, `denik-v2`, `film-0` 28. 11. 2026 (blok Video; film dostane každý celek, `docs/rozhodnuti.md` 28. 11. 2026), `uklid-v1` 29. 11. 2026 |
| Z | Odpovědi k tomuto plánu, větev a plán celku 11 se zadáním P6 | Opus 5.5 · medium | hotovo 29. 11. 2026: odpovědi zapsané (oddíl Po odpovědích), větev a plán `celek-11` |
| `celek-11` | „Proč dělám, co nechci?“: portrét Augustina, cesta 10, stránka období Středověk, křesťanství, blok Úryvek s otázkou; blok Video Augustinovy hrušky z `film-0` v prvním kroku cesty 10 (`<Video id="augustin-hrusky" />`; P6 převezme `docs/podklady/film-0-hrusky.md`, citát přejde do `zdroje.yaml` s osobou `augustin`) | P6 Opus 5.5 · high s vyhledáváním (`atlas-overeni`), P6N Opus 5.5 · high, K Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`, P7 Opus 5.5 · high (`atlas-osobnost`, `atlas-psani`), P8 Opus 5.5 · high (`atlas-cesta`, `atlas-psani`), R a O Opus 5.5 · high (`atlas-revize`), Uzavření Opus 5.5 · medium | hotovo 5. 12. 2026: P6 až O, revize po opravách (`docs/archiv/revize/celek-11.md`); uzavření 5. 12. 2026: schváleno, sloučeno do hlavní větve, na GitHubu (plán `docs/archiv/plany/celek-11.md`) |
| `celek-12` | „Kde je štěstí, když o všechno přijdu?“: profily Boëthia a Hildegardy z Bingenu, cesta 12, stránka otázky 10, blok Dialog, kresba Kolo Štěstěny | jako celek 11 | na řadě: krok Z12 (větev a plán, zadání níže) |
| `antika-dluh` | Co antika dluží architektuře: devět profilů a pokusy Achilleus a želva a Karneadova deska | P6 Sonnet 5.5 · high s vyhledáváním, P7 Opus 5.5 · medium, K Opus 5.5 · high, R a O Opus 5.5 · high | čeká (mezi celky 12 a 13, odpověď 1) |
| `celek-13` | „Může rozum dokázat Boha?“: profily Anselma z Canterbury a Viléma Ockhama, portrét Tomáše Akvinského, cesta 9, stránka otázky 9 | jako celek 11 | čeká |
| `celek-14` | „Co když si víra a rozum odporují?“ (nová cesta 36): profily Avicenny, Averroa a Maimonida, islám, směr islámská filozofie, pokus Létající člověk | jako celek 11 | větev a plán `docs/plany/celek-14.md` 10. 12. 2026 (P6 až K2 souběžně s celky 12 a 13, P7 po sloučení celku 13); na řadě P6 |
| `celek-15` | „Smím neposlechnout, když mi to zakazuje svědomí?“: profil Jana Husa, společný portrét Abeláda a Héloïsy, cesta 11, směr scholastika, Tvoje středověk | jako celek 11 | čeká |
| `medailonky-stredovek` | Vlna medailonků (P9): Eriugena, Roger Bacon, Duns Scotus, Mistr Eckhart, Buridan s oslem, Christine de Pizan s hlasem na otázce 8 | Sonnet 5.5 · medium se skillem `atlas-data`; sporné prameny Opus 5.5 · high s `atlas-overeni` | čeká |
| `jinde-asie` | Okno Mezitím jinde s vloženou mapkou: buddhismus, čínská tradice, hinduismus a Šankara | P6N Opus 5.5 · high, K Opus 5.5 · high, texty Opus 5.5 · high | čeká (po vlně medailonků, odpověď 1) |
| `revize-stredoveku` | P11 souhrnná revize období, P13 úprava skillů | P11 Fable 5.2 · high, P13 Opus 5.5 · high | čeká |
| Hodina | Jedna skutečná hodina nebo průchody se studenty (cesty 10 a 11) | autor | čeká, až autor bude mít studenty |

**Proč v tomhle pořadí**

- **Celky jdou podle doby příběhu:** Augustin v zahradě v Miláně (386), Boëthius ve vězení (524), Anselmův Proslogion (1078), Averroes před chalífou (asi 1169), Hus v Kostnici (1415). Mapa, osa a Doba a lidé se plní popořadě a každý celek má z čeho skládat: Augustin je v datech dřív než Boëthius, Avicenna dřív než Averroes, Tomáš dřív než Hus.
- **První dvě cesty mají jinou stavbu než antika.** Augustinova Vyznání se nejlíp čtou z textu (Úryvek s otázkou) a Boëthiova Útěcha filozofií je sama rozhovor (Dialog). Oba bloky vzniknou v kroku K dřív, než se napíše další cesta stavby antiky.
- **Design před středověkem** (rozhodnutí autora z 1. 11. a 7. 11. 2026): stránka období, Úryvek s otázkou, Dialog, Kolo Štěstěny i texty s pojmy vzniknou rovnou v novém stylu a nebudou se předělávat; středověk je na pojmy bohatý (univerzálie, scholastika, důkaz z pojmu).
- **Dluh antiky mezi celky 12 a 13:** profily jsou lehčí než cesty a mohou použít nové bloky. Plótínos a Hypatia navazují na Augustina a Boëthia, kteří už budou mít stránku.
- **Medailonky až po celcích** (vznikají hromadně), okno do Asie před souhrnnou revizí, aby ho revize viděla.

## Co už atlas má (6. 11. 2026)

Výpis z repozitáře (`ls src/content/*/`, výpis dat skriptem s `js-yaml`):

- **Lidé:** 50, všichni z období 1 a 2; ze středověku nikdo. Na hranici stojí Plótínos (204–270) a Hypatia (370–415), oba s medailonkem a štítkem novoplatonismus. Na středověk navážou vztahy k Aristotelovi, Platónovi, Epiktétovi a Senekovi (portréty) a k Ciceronovi, Plótínovi a Filónovi (medailonky).
- **Cesty:** 10. K otázce 1 čtyři, k otázce 3 dvě, k otázkám 4, 5, 6 a 7 po jedné, k otázkám 2, 8, 9 a 10 žádná.
- **Stránky otázek:** 8 se 42 hlasy (otázka 5 už sedm). Otázky 9 a 10 mají v `src/content/otazky/` jen záhlaví bez stránky; Co je náboženství? čeká s odkazem na otázku 9.
- **Bloky:** Slož argument stojí od `interaktivita-v1` (zatím jen v cestě 8). Dialog a Úryvek s otázkou postavené nejsou (v `src/components/bloky/` chybí).
- **Prvky z dat:** 13 kreseb na rámu `Kresba.svelte`, Dva životy, Kdo žil dřív?, osa hlasů, Přehrát život.
- **Období 3** v `src/data/obdobi.yaml`: okno 400–1450, lapis lazuli, výřez `stav: navrh` (střed 16° v. d. a 40° s. š., měřítko 720). Stránka `/obdobi/stredovek/` není; Kam dál z Helenismu a Říma na ni vede čárkovaně.
- **Události:** z období 3 jen sesazení posledního západořímského císaře (476).
- **Náboženství:** judaismus (zmiňuje Maimonida); křesťanství a islám stránku nemají.
- **Směry:** z období 3 žádný. **Deník:** Tvoje antika (`src/lib/tvoje-obdobi.ts`, `katalogObdobi`), Stoický týden.

## Obsah období

Přesunuto do `docs/plany/stredovek-obsah.md` (1. Dluh antiky, 2. Lidé a hloubky, 3. Celky, otázky a cesty, 4. Hlasy na stránkách otázek, 5. Mapa, čas a data, 6. Náboženství doby a Mezitím jinde, 7. Stránky ze šablon, 8. Co připomenout v zadání každého celku).

## Nad čím jsem váhal

- **Nová cesta 36** jde proti schválené architektuře (35 cest). Bez ní ale islámská a židovská filozofie, kterou architektura bere jako páteř středověku, nenese ani jednu cestu: Avicenna by mluvil jen v cestě 9, Averroes a Maimonides jen na profilech. Proto bod 3, ne hotová věc.
- **Ockham v celku 13, ne v 15.** Příběhem (útěk od papeže) patří k cestě 11, myšlenkou k otázkám 9 a 6. Celek 15 už nese společný portrét a Husa, a celek 13 je bez Ockhama nejlehčí.
- **Avicenna a Maimonides mluví v celku 13 jen z dat** (medailonek s atributem) a stránku dostanou až v celku 14 s falsafou. Jinak by celek 13 nesl čtyři stránky osob.
- **Spor celku 11 s Epiktétem:** historický protivník Augustina v otázce vůle je Pelagius, ten ale v Kostře není. Epiktétos navazuje na cestu 5 (stejná otázka) a Augustin se se stoiky přímo přel. Když P6 oporu nenajde, navrhne jiného.
- **Spor celku 12 s Aristotelem:** je to nejsilnější námitka, ale Aristotelés mluví v sedmi cestách antiky. Ve středověku mluví jen v této jedné.
- **Christine de Pizan jen medailonkem:** architektura ji tak vede. Její Město dam vědomě navazuje na Boëthiovu Útěchu (alegorické postavy u lůžka), takže by mohla mluvit i v celku 12; nechávám ji ve vlně medailonků s hlasem na otázce 8.
- **Scéna stránky období:** Dům moudrosti bez jmen, nebo Córdoba, kde se Averroes a Maimonides narodili dvanáct let po sobě. Córdoba je silnější, ale oba přijdou do dat až v celku 14, kdežto stránka období vzniká v celku 11.
- **Stránka otázky 10 už teď:** zaplní mezeru, ale do osvícenství se k ní nepřidá cesta. Proto bod 4.

## Co zůstává na později

- Buridanův osel jako samostatná stránka pokusu (zatím prvek medailonku).
- Pýthagorás a Lucretius bez stránky.
- Mapa a čas na stránce období: rok a osoba po celku 14.
- Výřez na telefonu pro východ (Bagdád, Persie, Buchara) se rozhodne v celku 14.
- Otázky 8 a 10 bez cesty ve středověku.
- Okno Čuang-c’ (období 2) zůstává dvěma větami do větve `jinde-asie`.

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 2 ne.

1. **Dluh antiky: kdy dodělat, co antika proti architektuře nemá?** Devět profilů, dva pokusy, buddhismus a čínská tradice (oddíl 1). Doporučuji souběžně: větev `antika-dluh` (profily a pokusy) mezi celky 12 a 13, buddhismus a čínská tradice ve větvi `jinde-asie` s hinduismem a Šankarou po vlně medailonků. Před prvním celkem by dluh posunul středověk asi o dva týdny; na konci období by se opakovala `antika-doplnky`.
   Odpověď:

2. **Nové osoby v datech: smím přidat 21 lidí z Kostry osobností středověku** (oddíl 2), každého až v celku, který ho potřebuje? Doporučuji ano, nikoho mimo Kostru. Lao-c’ a Čuang-c’ pro `jinde-asie` přijdou jako otázka v plánu té větve. **Tady prázdná odpověď souhlas není.**
   Odpověď: Ano, všech 21 (na dotaz v kroku Z, 29. 11. 2026).

3. **Nová cesta 36 „Co když si víra a rozum odporují?“ (otázka 7) jako celek 14?** Averroes před chalífou, spor na dálku Averroa s al-Ghazálím, Maimonides o věčnosti světa. Doporučuji ano. Když ne: Averroes a Maimonides jdou do celku 13 jako profily k otázce 9, islám, falsafa a létající člověk taky, a celek 14 odpadne.
   Odpověď:

4. **Stránka otázky 10 „Proč nás něco dojímá?“ už v celku 12** s hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy? Doporučuji ano: otázka 10 dostane stránku o dvě období dřív než cestu a Hildegarda hlas, který nese její hudbu. Když ne, Hildegarda půjde do celku 15 a otázka 10 počká na osvícenství.
   Odpověď:

5. **Pořadí a rozdělení celků podle oddílu 3** (11 Augustin, 12 Boëthius, 13 Anselm, 14 víra a rozum, 15 Hus)? Doporučuji ano.
   Odpověď:

6. **Výřez mapy středověku schválit?** Na notebooku se vejde všech 35 míst, na telefonu ukážou Bagdád, Persie a Buchara jen štítek u okraje. Doporučuji výřez schválit (`stav: schvaleny` v kroku K2 celku 11) a o telefonu rozhodnout v celku 14, až tam lidé budou: zkusit menší měřítko telefonu jen pro období 3.
   Odpověď:

7. **Stránku dostanou směry islámská filozofie (celek 14) a scholastika (celek 15);** patristika, židovská filozofie, mystika a nominalismus zůstanou štítkem? Doporučuji ano: oba mají zakladatele, rodokmen mezi lidmi atlasu a spor s jiným směrem, patristika ne.
   Odpověď:

8. **Úprava designu: kdy?** Rozhodnuto autorem 7. 11. 2026: ještě před středověkem, jak řekl 1. 11. Větev `design-v2` běží (`docs/archiv/plany/design-v2.md`) a celek 11 začne po ní.
   Odpověď: design před celkem 11.

9. **Spory celků:** Augustin × Epiktétos, Boëthius × Aristotelés, Anselm × Tomáš, Averroes × al-Ghazálí, Abelárd × Tomáš? Doporučuji ano; podklady každého celku Spor ověří a můžou navrhnout jiný.
   Odpověď:

## Kontrola podle `references/kontrola-planu.md`

| Oblast | Jak to plán splňuje |
| --- | --- |
| Lidé | Každý z Kostry má hloubku a celek (oddíl 2); noví lidé jsou bod 2; protihlasy se střídají a dva celky mají protihlas z jiné tradice; každá strana Sporu a hlas mají v datech aspoň medailonek; tři ženy jako plné hlasy |
| Otázky a cesty | Etika jedna cesta z pěti; otázka 1 nic nedostává; každá cesta má příběh z období a současný případ; cesty 10 a 12 mají jinou stavbu a bloky v K před nimi; úvody, závěry, názvy kroků a scény v oddílu 8; cesty pro zkoušku vybrané; jeden pokus na stránce a osel jako prvek |
| Interaktivita | Každý celek má pohyblivou myšlenku (jedna nová kresba, ostatní hotové prvky); hlasy spočítané, osa se kontroluje na 390 px; hlavičky Augustina a Tomáše se fotí |
| Mapa, čas a data | Výřez spočítaný, bod 6; kotvy s celkem; místa s časem u všech portrétů a profilů; vztahy s typem a zdrojem |
| Náboženství a jinde | Křesťanství a islám mají stránku a P6N; Šankara dvěma větami bez odkazu |
| Šablony a deník | Stránka období v prvním celku, otázky 9 a 10, dva směry, pokus, dvě tradice a Tvoje středověk mají krok nejpozději v celku, který je potřebuje |
| Pořadí a tvar | Bloky a šablony před texty; na konci P11, P13 a hodina; tvar ze skillu |

## Po auditu (12. 11. 2026)

Audit atlasu a recenze obsahu antiky (`docs/revize/audit-2026-11-12.md`, `docs/revize/recenze-obsahu-2026-11-12.md`) vedly k plánu `docs/plany/po-auditu.md`, který autor 12. 11. 2026 přijal. Pro středověk z něj plyne:

- **Před celkem 11** proběhnou `design-v2` (dokončení designu), `herna-v1`, `denik-v2` a `film-0` (knihovna nových aktivit a film; zvuk je odložený) a `uklid-v1` (skilly a plány, pravidla pestrosti do skillů). Krok Z začne po nich.
- **Antika se nepřepisuje.** Postřehy k ní jsou v `docs/navraty.md` pro revizi obsahu ve fázi 5. Kde se v celku středověku ukáže slabé místo hotové stránky, zapíše se tam.
- **Každý celek má rozpis aktivit** (tabulka níž) a drží pravidla pestrosti. Podklady celku (P6) rozpis smějí změnit, ne zrušit; kontrola pravidel je součástí revize celku (P10).
- **Po souhrnné revizi středověku** se změří, co období stálo, a rozhodne se hloubka období 4 až 8 (audit, nález 3).

### Rozpis aktivit

Návrh; podklady každého celku ho můžou změnit. Kostra říká, co nese cestu, aby dvě cesty po sobě neměly stejnou (pravidlo 2).

**Film v každém celku** (rozhodnutí 28. 11. 2026 po `film-0`): blok Video o dvou částech s prostorem na zamyšlení. Scény níž jsou jen návrhy: autor vybere scénu, scénář píše s Claudem a teprve pak se video zadá (pravidlo filmů osobností, 26. 11. 2026). Film stojí podklady, scénář, video, nahrání (pokračování jako neveřejné), dva náhledy a jeden YAML bloku; kód ne. Krok na video patří do plánu celku mezi P6 a P8.

| Celek | Kostra | Aktivity |
| --- | --- | --- |
| 11 Augustin | čtení | Úryvek s otázkou, Parta, Přehrát život, Kdo by to řekl? (Augustin, nebo Epiktétos), blok Video Augustinovy hrušky (hotový, `film-0`; první krok cesty 10) |
| 12 Boëthius | rozhovor | Dialog přes celou cestu, Kolo Štěstěny, blok Video (návrh scény: Boëthius v cele v Pavii, k lůžku přijde Filozofie; zvrat „Co ti vlastně vzali?“, rozuzlení její odpovědí); Poslechni si (báseň z Útěchy, Hildegardin zpěv na otázce 10) jen tehdy, když bude zvuk do té doby vyřešený (odložený 12. 11. 2026) |
| 13 Anselm | argument | Slož argument dvakrát (Bůh a ostrov), Najdi slabé místo, Ockhamova břitva, Tipni si, blok Video (návrh scény: mnich, kterého jeden argument nenechá spát, a Gaunilova odpověď ostrovem; zvrat „Je to důkaz?“) |
| 14 Averroes | mapa | Cesta knihy, Dva životy, tři čtení jedné věty (Roztřiď), Létající člověk s časovačem, blok Video (návrh scény: chalífa se Averroa zeptá, jestli je nebe věčné, a Averroes se bojí odpovědět; zvrat „Co bys řekl ty?“) |
| 15 Hus | soud | Porota v Kostnici, Páry (Abelárdovo Ano a ne), Pravý, nebo podvržený?, osa hlasů, blok Video (návrh scény: Hus před koncilem, „Odvoláš?“; film otevře Porotu, ne ji nahradí) |
| Medailonky | z dat | střídání malých aktivit podle člověka, Buridanův osel |
| Konec období | deník | Co ti zůstalo?, kartičky s rozestupem, Tvoje středověk |

Portréty mají formu podle života (pravidlo 11): Augustin jako zpověď, Abelárd a Héloïsa jako dopisy, Tomáš jako námitka a odpověď, Boëthius jako rozhovor, Hildegarda obrazem a zvukem.

### Pravidla pestrosti

Platí od celku 11. Čtrnáct pravidel má jediný domov v `skills/atlas-cesta/references/aktivity.md` › Pravidla pestrosti (`uklid-v1`, 29. 11. 2026); čísla v rozpisu výš na ně odkazují.

Každá aktivita navíc projde čtyřmi otázkami (autor, 12. 11. 2026): odnese si student něco, přemýšlí sám, zůstává otevřená, chtěl by ji udělat, i kdyby nemusel.

## Po odpovědích (29. 11. 2026)

Odpovědi 1 a 3 až 9 zůstaly v repozitáři i v Projektu prázdné, to znamená souhlas s doporučením. Na bod 2 autor odpověděl na dotaz v kroku Z: ano, všech 21 (zápis v `docs/rozhodnuti.md`, 29. 11. 2026).

- **Platí jako v plánu:** dluh antiky souběžně (1), cesta 36 jako celek 14 (3), stránka otázky 10 v celku 12 (4), pořadí celků 11 až 15 (5), výřez se schválí v K2 celku 11 a telefon pro východ v celku 14 (6), stránku dostanou islámská filozofie a scholastika (7), spory podle bodu 9. Tabulka kroků, oddíl Obsah období (`docs/plany/stredovek-obsah.md`) ani pořadí se proto nemění.
- **Architektura:** cesta 36 přibyla do `docs/architektura.md` (Shrnutí, Katalog cest, Mapa otázek a období, Rozsah); Kostra osobností se nemění, al-Ghazálí a al-Fárábí v ní jsou jako medailonky.
- **Nové osoby (2):** 21 lidí z Kostry přichází do dat po celcích podle oddílu 2 obsahu; Augustin v celku 11. Na hlavičky, `otazka.spec.ts` a katalog hodin myslí oddíl 8 (celé `npm test` po přidání).
- **Celek 11** má větev `celek-11` a plán `docs/archiv/plany/celek-11.md` (29. 11. 2026); další krok je jeho P6.

## Zadání Z: odpovědi, větev a plán celku 11

Opus 5.5 · medium. Pusť v novém chatu v Projektu Atlas filozofie, až vyplníš odpovědi.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas). Terminál máš přes Desktop Commander: pracuj přímo v repozitáři, ne v kopii. Úkol: krok Z plánu středověku, tedy zápis mých odpovědí, větev a plán celku 11. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti, kromě místa jmenovaného v kroku 2.

0. git switch main, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md (část z docs/pouceni/ jen ke kroku bez skillu), v plánu období docs/plany/stredovek.md tabulku kroků, rozpis aktivit (oddíl Po auditu), z docs/plany/stredovek-obsah.md oddíly 2, 3 a 5 až 8, Co rozhodnout před prvním krokem s mými odpověďmi a toto zadání. Když odpovědi v repozitáři nejsou, vezmi je z Projektu Claude (docs/plany/stredovek.md). U bodu 2 (nové osoby) prázdná odpověď souhlas není: když chybí, zapiš ostatní odpovědi, zastav se a zeptej se.

1. Odpovědi: zapiš rozhodnutí do docs/rozhodnuti.md (nový záznam nahoru, datum, krátce, co platí a co se mění proti architektuře). Do plánu období přidej oddíl Po odpovědích a podle odpovědí uprav tabulku kroků, obsah a pořadí. Když odpověď mění katalog cest nebo kostru osobností (bod 3), uprav docs/architektura.md jen v dotčených řádcích. V docs/plan.md uprav řádek plánu středověku v Plánech větví, řádek P12 v katalogu promptů a odstavec Další větve v pořadí. Commit v main.

2. git switch -c celek-11. Založ docs/plany/celek-11.md v tvaru plánu větve (skill atlas-obdobi › Tvar plánu). Jako vzor stačí z docs/archiv/plany/celek-10.md tabulka kroků a zadání P6. Obsah z plánu období › celek 11: portrét Augustina, cesta 10 „Proč dělám, co nechci?“, stránka období Středověk s kotvami a Kam dál z Helenismu a Říma, křesťanství, blok Úryvek s otázkou, Přehrát život Augustina, blok Video Augustinovy hrušky z film-0 v prvním kroku cesty 10 (<Video id="augustin-hrusky" />, hotový), hlasy Augustina na otázkách 4 a 8 (na otázce 10 až s její stránkou v celku 12). Kroky: P6 podklady, P6N křesťanství, K1 blok Úryvek s otázkou, K2 šablona stránky období 3 a schválení výřezu, P7 portrét, P8 cesta 10 a texty stránky období, R, O, Uzavření; u každého model, úsilí a skilly. Dál Proč v tomhle pořadí, Co už atlas má, Obsah větve, Nad čím jsem váhal, Co zůstává na později, Co rozhodnout před prvním krokem (prázdná odpověď znamená souhlas; u stahování obrázků a nových osob ne) a zadání P6 v plném znění se skillem atlas-overeni (podkladový list docs/podklady/celek-11.md; Opus 5.5 · high s vyhledáváním). Zadání P6 ať jmenuje, co ověřit: převzetí podkladů docs/podklady/film-0-hrusky.md (citát bloku Video Vyznání II, 9, 17 přejde do zdroje.yaml jako citat s osobou augustin); data, místa s rolí a časem a vztahy Augustina (Cicero, Plótínos); příběhy a citáty s českým překladem a místem v díle; úryvky z Vyznání pro Úryvek s otázkou; Spor Augustin × Epiktétos a jeho oporu (Boží obec IX, 4 a Gellius XIX, 1); současný případ; scénu a kotvy stránky období se zdroji; a co z oddílu 8 plánu období platí pro celek 11.

3. Commit v celek-11, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/stredovek.md (a docs/plany/stredovek-obsah.md, jestli se měnil) a docs/plan.md, přidej docs/plany/celek-11.md (a docs/architektura.md, jestli se měnila). Nic dalšího do projektu nepřidávej.

4. Pak se zastav a napiš mi krátce, co se podle odpovědí změnilo, nad čím jsi váhal a co je v plánu celku 11 k rozhodnutí. Další krok je P6 celku 11 v novém chatu.
```

## Po celku 11 (5. 12. 2026)

Celek 11 je hotový, schválený, sloučený do hlavní větve a na GitHubu. Plán, obě části podkladů plánu a záznam revize jsou v `docs/archiv/plany/celek-11*.md` a `docs/archiv/revize/celek-11.md`. Celek 11 přinesl bloky a prvky, které celek 12 může použít: Úryvek s otázkou, Volbu bez ukládání (`ukladat: false`), Mapu při čtení a náladu stránky u portrétů a profilů, pole `zaver` v přehledu cesty (věta na odchod místo pravidla) a šablonu stránky období 3. Vedle celku 12 je na řadě designový průchod (polish, ne přestavba) se skilly `awwwards`, `motionsites-web-builder` a `landing-page-design` ve vlastní větvi; plán mu založí autor zvlášť.

## Zadání Z12: větev a plán celku 12

Opus 5.5 · medium.

```text
Krok Z12 plánu středověku: větev a plán celku 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti, kromě míst jmenovaných v kroku 1.

0. git switch main, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu období docs/plany/stredovek.md tabulku kroků, rozpis aktivit a pravidla pestrosti (oddíl Po auditu) a oddíl Po celku 11, z docs/plany/stredovek-obsah.md oddíly 2 (řádky Boëthius a Hildegarda), 3 (celek 12), 4 (otázky 3 a 10), 5, 7 a 8.

1. git switch -c celek-12. Založ docs/plany/celek-12.md v tvaru plánu větve (skill atlas-obdobi › Tvar plánu). Jako vzor stačí z docs/archiv/plany/celek-11.md tabulka kroků a Proč v tomhle pořadí; zadání P6 piš nové. Obsah z plánu období › celek 12: profily Boëthia a Hildegardy z Bingenu (obě nové osoby z Kostry, souhlas autora 29. 11. 2026), cesta 12 „Kde je štěstí, když o všechno přijdu?“ na otázce 3 jako rozhovor s Filozofií (nový blok Dialog, scénář psaný předem, bez AI), kresba Kolo Štěstěny, Spor Boëthius × Aristotelés, stránka otázky 10 „Proč nás něco dojímá?“ s hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy, blok Video (krok V mezi P6 a P8, scénu vybírá autor), kotvy a místa s časem pro Mapu při čtení. Kroky: P6 podklady, V film, K1 blok Dialog, K2 kresba Kolo Štěstěny a šablona stránky otázky 10, P7 profily, P8 cesta 12, stránka otázky 10 a hlasy, R, O, Uzavření; u každého model, úsilí a skilly. Dál Co už atlas má (bloky z celku 11: Úryvek s otázkou, Volba s ukladat: false, Mapa při čtení, nálada stránky, pole zaver), Obsah větve, Nad čím jsem váhal, Co zůstává na později, Co rozhodnout před prvním krokem (prázdná odpověď znamená souhlas; u stahování obrázků a nových osob ne) a kontrola kurikula (skills/atlas-obdobi/references/kontrola-kurikula.md). Zadání P6 v plném znění se skillem atlas-overeni (docs/podklady/celek-12.md; Opus 5.5 · high s vyhledáváním): Boëthiova data, místa (Řím, Ravenna, Pavia) a vztahy (Augustin → Boëthius, vliv textem); scéna ve vězení a Útěcha filozofií I až IV s českým překladem a místem (kolo Štěstěny II, soustředné kruhy IV, 6); Aristotelés EN I, 10 (Priamos) a VII, 13 pro Spor; Hildegarda (data, místa, hudba a vize) pro profil a hlas na otázce 10; současný případ (zhroucení toho, na čem člověk stavěl) s ohledem na studenta, který o někoho přišel; náměty scény pro film.

2. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude přidej docs/plany/celek-12.md a aktualizuj docs/plany/stredovek.md.

3. Pak se zastav a napiš mi krátce, co je v plánu celku 12 k rozhodnutí; přilož hotový prompt kroku P6.
```

## Uzavření plánu období

Po větvi `revize-stredoveku` (P11 a P13): otázka na schválení celého období, kterou zodpoví jen autor. Po ní plán do `docs/archiv/plany/stredovek.md`, řádek v `docs/plan.md` a plán dalšího období se skillem `atlas-obdobi`.
