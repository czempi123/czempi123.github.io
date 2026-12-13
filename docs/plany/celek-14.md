# Plán větve celek-14: „Co když si víra a rozum odporují?“

Celek 14 staví novou cestu 36 (`docs/architektura.md`, Katalog cest; schválená odpovědí 3 plánu období 29. 11. 2026): chalífa Abú Jakúb Júsuf se mladého Averroa zeptá, jestli je nebe věčné, nebo stvořené, a Averroes se bojí odpovědět (asi 1169). Hlavní otázka je 7 „Jak poznám, co je pravda?“. K cestě patří profily Avicenny, Averroa a Maimonida, medailonky al-Ghazálího a al-Fárábího, tradice islám, směr islámská filozofie (falsafa) a pokus Létající člověk. Všech pět lidí je v datech nových (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 14. Větev založena z hlavní větve 10. 12. 2026, souběžně s krokem O celku 12 (větev `celek-12`) a krokem P6 celku 13 (větev `celek-13`).

**Proč teď.** Autor chce, aby celky šly rychleji, a tak se celek 14 plánuje, dokud 12 a 13 ještě běží. Podklady a nové bloky na nich nestojí; data a stránky ano, proto plán počítá se dvěma sloučeními (oddíl Proč v tomhle pořadí). Celek 14 je čtvrtá cesta středověku a nese kostru mapa: po čtení (11), rozhovoru (12) a argumentu (13) tu student sleduje, kudy putuje kniha a kam se s ní dostane otázka.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Averroes (chalífova otázka, komentáře k Aristotelovi, Rozhodné pojednání, spálené knihy a vyhnanství 1195), al-Ghazálí (Nesoudržnost filozofů, tři body, krize v Bagdádu 1095, Vysvobození z bludu), Averroes (Nesoudržnost Nesoudržnosti), Maimonides (Průvodce zbloudilých II, 25, negativní teologie, Córdoba, Fez, Fustát), Avicenna (létající člověk, nutně jsoucí, al-Fárábího knížka), al-Fárábí; Dva životy Averroa a Maimonida, Cesta knihy (zastávky s roky), data, místa, vztahy, hlasy otázek 5, 7 a 9, současný případ, zastánci, návrh cesty, profilů a pokusu, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 12. 12. 2026 (`docs/podklady/celek-14.md`, `-data.md`, `-navrh.md`) |
| P6N | Islám: podklady a text stránky tradice `/nabozenstvi/islam/` (Korán, pět pilířů, sunnité a šíité, hidžra 622 jako kotva) čtený očima věřícího muslima i nevěřícího; doplnění judaismu o Maimonida (text, odkazy doplní P7a) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani` | hotovo 12. 12. 2026 (`docs/podklady/islam.md`, `/nabozenstvi/islam/`) |
| K1 | Blok Cesta knihy: student táhne Aristotelovy spisy po mapě z Athén přes Bagdád a Córdobu do Paříže; na každé zastávce kdo knihu četl, přeložil nebo spálil a co se s otázkou stalo. Na mapě atlasu (`src/lib/mapa.ts`), s ovládáním klávesnicí a variantou bez tažení; dílna, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 12. 12. 2026 (dílna `/dilna/bloky/#cesta-knihy`, oddíl Po K1) |
| K2 | Minuta s časovačem pro pokus Létající člověk (zavři oči, odečítání jde zastavit, po zastavení ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová); výřez mapy období 3 pro telefon s východem (Bagdád, Hamadán, Isfahán, Tús, Buchara; bod 6 plánu období) | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 12. 12. 2026 (dílna `/dilna/bloky/#minuta-ve-vzduchu`, oddíl Po K2) |
| Sloučení | Hlavní větev do `celek-14` po uzavření celku 13 (Tomáš v datech, stránka otázky 9, Článek, Břitva; v ní už celek 12) | Opus 5.5 · medium | čeká na uzavření celku 13 |
| P7a | Pět lidí do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [islam]` a `[judaismus]`), medailonky al-Ghazálího a al-Fárábího, profil Avicenny, pokus Létající člověk, odkazy z islámu a judaismu; celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | čeká |
| P7b | Profily Averroa a Maimonida s Dvěma životy a Mapou při čtení; chalífova otázka v profilu Averroa kratší s odkazem na cestu | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | čeká |
| P8 | Cesta 36 s Cestou knihy, třemi čteními jedné věty (Roztřiď) a Sporem Averroes × al-Ghazálí; směr islámská filozofie; hlasy Avicenny na otázce 5, Averroa a al-Ghazálího na otázce 7, Avicenny a Maimonida na otázce 9 (bod 2); stránka období (Córdoba s Averroem v Mapě a čase); list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; čtení očima věřícího i nevěřícího všech tří tradic, kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px, mapa na telefonu | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů (navrhuje koordinátor), plán a zadání do archivu | Opus 5.5 · medium | čeká |

Každý krok běží ve vlastním vlákně projektu; drobnosti k právě hotovému kroku zůstávají v jeho vlákně.

**Proč v tomhle pořadí**

- **P6, P6N, K1 a K2 jdou hned, ještě před koncem celků 12 a 13.** Podklady jsou jen dokumenty v `docs/podklady/` a bloky vznikají v dílně. S větvemi `celek-12` a `celek-13` se potkají nejvýš v `src/components/bloky/index.ts` a v testech dílny; to se vyřeší při sloučení. Text stránky islám v P6N je samostatný soubor bez odkazů na osoby.
- **Sloučení před P7a.** Celek 14 v datech stojí na celku 13: vztahy Avicenna → Tomáš a Maimonides → Tomáš potřebují Tomáše, hlasy Avicenny a Maimonida potřebují stránku otázky 9 a Avicenna se v cestě 9 zmiňuje jako třetí cesta. Celek 13 zase stojí na 12, takže jedno sloučení hlavní větve po uzavření celku 13 přinese obojí. Kdyby se celek 13 zdržel, P7a a P7b nečekají na jeho R a O, ale na jeho sloučení do hlavní větve; dřívější sloučení z rozpracované větve nedoporučuji (dvě větve by se potkaly v `lide.yaml`).
- **Bloky před texty**, jako v celcích 11 až 13. Cesta knihy nese kostru mapa, a proto má krok sama.
- **Profily rozdělené na dva kroky:** P7a nese pět lidí v datech, dva medailonky, profil a pokus; Averroes a Maimonides se píšou spolu v P7b, protože je spojují Dva životy a jejich stránky se nemají opakovat.
- **Směr a hlasy v P8 s cestou:** rodokmen falsafy, Spor v cestě a hlasy na otázce 7 se píšou z téhož čtení.

## Co už atlas má (10. 12. 2026)

Z hlavní větve (výpis `src/`):

- **Lidé:** 51; ze středověku jen Augustin. Aristotelés je v datech jako zdroj všech tří profilů. Boëthius a Hildegarda přijdou s celkem 12, Anselm, Tomáš a Ockham s celkem 13.
- **Otázka 7:** stránka s pěti hlasy; cesta 1 „Kdy mám dobrý důvod věřit?“ je na téže otázce a cesta 36 se s ní nesmí opakovat v názvech kroků ani v prvním bloku. Otázka 5 má sedm hlasů. Otázka 9 dostane stránku v celku 13.
- **Bloky:** Roztřiď, Spor, Dva životy (prvek stránek osob), Mapa při čtení, Přehrát život, Kdo žil dřív?, Kde to bylo?, Najdi slabé místo, Tipni si, Úryvek s otázkou, Návrat. Cesta knihy a minuta s časovačem jsou v knihovně aktivit (`skills/atlas-cesta/references/aktivity.md`) jen jako nápad, postavené nejsou.
- **Šablony:** pokus (`src/content/pokusy/gyguv-prsten.mdx`), směr (`src/content/smery/stoicismus.mdx`), tradice (`src/content/nabozenstvi/krestanstvi.mdx`). Judaismus stojí a Maimonida zmiňuje bez odkazu; islám stránku nemá.
- **Mapa období 3:** výřez schválený v celku 11 pro notebook; na telefonu padá východ za okraj (plán období, oddíl 5).
- **Nálada stránky** jen u Augustina (rozhodnutí autora 8. 12. 2026).

## Obsah větve

### Cesta 36 „Co když si víra a rozum odporují?“ (P6, K1, P8)

- **Kostra mapa** (plán období › Rozpis aktivit): kniha putuje a s ní otázka. Liší se od argumentu celku 13 (pravidlo pestrosti 2).
- **Vstup:** chalífa se ptá, Averroes mlčí strachy, chalífa začne mluvit sám a Averroes dostane za úkol vyložit Aristotela (vyprávění Abd al-Wáhida al-Marrákušího podle Averroova žáka, ověří P6). Do 120 slov první čin (pravidlo 7): co bys odpověděl ty? Scéna patří cestě, profil Averroa ji vypráví kratší.
- **Cesta knihy** (K1): Athény, Alexandrie nebo Bagdád (Dům moudrosti), Buchara (Avicenna čte Metafyziku čtyřicetkrát a rozumí jí až z al-Fárábího knížky), Córdoba (Averroovy komentáře), Toledo (překlady do latiny), Paříž (zákazy 1210 a 1277). Zastávky a roky ověří P6.
- **Tři čtení jedné věty** (Roztřiď): věta, kde Písmo nebo Korán a Aristotelés zdánlivě říkají opak (věčnost světa). Student třídí, co by s ní udělal al-Ghazálí, Averroes a Maimonides. Přesná věta a třídění z P6.
- **Spor na dálku:** al-Ghazálí × Averroes (Nesoudržnost filozofů a Nesoudržnost Nesoudržnosti). Maimonides jako třetí hlas v textu: kdyby byla věčnost světa dokázaná, vyložil by Písmo jinak; dokázaná není (Průvodce II, 25). Každý dostane svůj nejlepší argument; al-Ghazálí není „ten proti rozumu“ (sám byl logik).
- **Současný případ** (návrh pro P6): dva zdroje, kterým věříš, si odporují; spolužák, kterému víra doma říká něco jiného než hodina biologie.
- **Student, kterého se téma bolestně týká:** čtení očima věřícího i nevěřícího každé tradice (muslim, žid, křesťan, nevěřící). Žádná obrazovka nenaznačuje, že víra prohrává s rozumem nebo naopak. Otázka na vlastní víru je Volba bez pole na psaní (`ukladat: false`).
- **Odlišit od cesty 1** (otázka 7): tam jde o důkazy a svědectví obecně, tady o to, co dělat, když dvě autority, kterým věřím, mluví proti sobě.
- **Závěr:** jiná forma než v cestách 10, 12 a 9 (věta na odchod, odpovědi podruhé, otázka, kterou si odnáším; pravidlo 9). Návrh: student nakreslí, kam by knihu poslal dál. Úvod a závěr se píšou naposledy.

### Profily Avicenny, Averroa a Maimonida (P6, P7a, P7b)

- **Avicenna:** Afšana u Buchary, dětský zázrak a lékař knížat, Hamadán, vězení a útěk, Isfahán; Kánon medicíny. Létající člověk jako hlavní myšlenka s odkazem na pokus. Malá aktivita z dat podle pravidla 4 (návrh: Kdo žil dřív? Avicenna, nebo Anselm).
- **Averroes:** Córdoba, soudce v Seville a Córdobě, chalífův lékař v Marrákeši, komentátor („Komentátor“ u Tomáše a Danta), spálené knihy a vyhnanství v Lucene 1195, návrat a smrt 1198. Cesta knihy patří cestě; profil nese Dva životy a Mapu při čtení.
- **Maimonides:** Córdoba, útěk před Almohady, Fez, Fustát, lékař Saladinova vezíra, Průvodce zbloudilých pro žáka, který stojí mezi vírou a filozofií; o Bohu jen co není. Dva životy s Averroem (oba z Córdoby, oba vyhnaní; že Maimonides četl Averroa až ve stáří, ověří P6).
- **Nálada stránky ne** (nad čím jsem váhal); interaktivní prvky místo ní: Dva životy, Mapa při čtení, odkaz na pokus.

### Medailonky al-Ghazálího a al-Fárábího (P6, P7a)

Z dat podle šablony medailonku. al-Ghazálí: Tús, Bagdád, krize pochybnosti 1095, deset let na cestách, Vysvobození z bludu; dvě stejné datle (navazuje na Buridanova osla ve vlně medailonků). al-Fárábí: „druhý učitel“, Avicenna mu dluží Metafyziku.

### Tradice islám a doplnění judaismu (P6N, P7a)

Šablona tradice: Korán, pět pilířů, sunnité a šíité, hidžra 622 jako kotva (`udalosti.yaml`, `druh: kotva`); vazby Avicenna, Averroes, al-Ghazálí, al-Fárábí. Judaismus dostane Maimonida (`tradice: [judaismus]`) a Kam dál z jeho stránky.

### Směr islámská filozofie (falsafa) (P6, P8)

Stránka směru: zakladatel (al-Kindí jen v textu, al-Fárábí v datech), rodokmen al-Fárábí → Avicenna → Averroes, spor s al-Ghazálím, cesta do latinského světa (Tomáš). Židovská filozofie zůstává štítkem.

### Pokus Létající člověk (P6, K2, P7a)

Šablona pokusu: člověk stvořený ve vzduchu, se zavřenýma očima, údy od sebe, nic necítí; ví, že je? Minuta s časovačem (K2). Hlas Avicenny na otázce 5. Místo v díle (Kniha duše, Šifá) ověří P6.

### Hlasy na stránkách otázek (P6, P8)

- Otázka 5: Avicenna. Otázka 7: Averroes, al-Ghazálí. Otázka 9: Avicenna a Maimonides (bod 2).
- Každý hlas roztáhne osu: P8 vypíše rozvržení (`npx vite-node scripts/osa-hlasu-rady.ts`), R zkontroluje osu na 390 px. Nové hlasy mění hlavičky a katalog hodin: celé `npm test` po přidání.

### Mapa, čas a data (P6, K2, P7a)

- **Místa s rolí a časem:** Avicenna (Afšana u Buchary, Buchara, Hamadán, Isfahán), Averroes (Córdoba, Sevilla, Marrákeš, Lucena), Maimonides (Córdoba, Fez, Fustát), al-Ghazálí (Tús, Bagdád, Damašek, Jeruzalém), al-Fárábí (podle P6).
- **Kotva:** hidžra 622. **Události ze životů:** chalífova otázka asi 1169, vyhnanství Averroa 1195, krize al-Ghazálího 1095.
- **Vztahy se zdrojem** (ověří P6): Aristotelés → Avicenna a Averroes, al-Fárábí → Avicenna, al-Ghazálí → Avicenna (polemika na dálku), Averroes → al-Ghazálí (polemika na dálku), Averroes → Maimonides (vliv textem), Avicenna a Maimonides → Tomáš (po sloučení celku 13), Avicenna → Anselm jen v textu (žili souběžně, neznali se).
- **Výřez pro telefon** (K2, bod 6 plánu období): návrh je posunout střed podle toho, kdo je na stránce, nebo dovolit posun mapy; rozhodne K2 se snímky.
- **Stránka období:** po celku 14 Córdoba s Averroem v Mapě a čase (P8).

### Rozpis aktivit (plán období › Rozpis aktivit, kostra mapa)

Cesta knihy (nový blok, K1), Dva životy, tři čtení jedné věty (Roztřiď), Létající člověk s časovačem (nový prvek, K2), Spor; Kdo žil dřív? v profilu. Film se netočí (rozhodnutí autora 9. 12. 2026). P6 rozpis smí změnit, ne zrušit, a zkontroluje pravidla 1, 5 a 6. R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (`skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** k učení (rozlišit zdroj, překlad a výklad na Cestě knihy), komunikativní (Spor: nejsilnější verze al-Ghazálího i Averroa), občanská a sociální (mluvit o víře s respektem ke všem třem tradicím a k nevěřícím).
- **Společná aktivita:** Do hodiny ve trojici: každý hájí jedno ze tří čtení téže věty.
- **Jádro** (stačí na hodinu): vstup, Cesta knihy, tři čtení. **Rozšíření:** Spor, profily, pokus, směr, islám.
- **List pro učitele** v P8 (`ucitel/celek-14.md`), s poznámkou ke třídě, kde sedí muslimové, křesťané, židé i nevěřící.
- **Sedm otázek (návrh, P6, P8 a R je doplní):** 1. „Když si dvě autority odporují, můžu se ptát, jestli jednu z nich nečtu špatně.“ 2. viz Kompetence. 3. Do hodiny ve trojici. 4. Úvod řekne, o čem cesta je; závěr se ptá na první tah. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (filozofie náboženství, víra a rozum) a religionistika (islám, judaismus); přesné znění P6 dohledá v `docs/plany/kurikulum.md`. 7. Nesoudržnost filozofů a Nesoudržnost Nesoudržnosti jsou prameny: kdo je píše, komu a proč tak ostře.

## Nad čím jsem váhal

- **Nálada stránky u Averroa.** Spálené knihy a vyhnanství jsou temné místo, ale je to epizoda na konci života, ne nosný příběh jako Augustinova noc v zahradě. Podle autora (8. 12. 2026) proto ne; profil nese Dva životy a Mapu při čtení.
- **Velikost celku.** Pět nových lidí, tři profily, dva medailonky, tradice, směr, pokus, cesta a pět hlasů je víc než celek 13. Zvažoval jsem posunout al-Fárábího do vlny medailonků, ale rodokmen falsafy na stránce směru bez něj začíná až Avicennou. Místo toho jsou profily rozdělené na P7a a P7b a islám jde dopředu v P6N.
- **Nový blok, nebo Kde to bylo?** Cesta knihy by šla přibližně složit z Kde to bylo? a Odkryj. Pak by ale student neviděl pohyb, který je jádrem kostry mapa. Volím vlastní blok, který se dá použít znovu (renesance, osvícenství).
- **Výřez mapy pro telefon** byl podle plánu období na rozhodnutí v celku 14. Je to jediná věc v K2, která sahá do sdílené mapy; po sloučení ji uvidí i stránky celků 11 až 13.

## Co zůstává na později

- al-Kindí a Ibn Tufajl jen v textu, do dat nepřijdou (plán období, oddíl 2).
- Okno do Asie a Šankara ve větvi `jinde-asie`.
- Pařížské zákazy 1277 a latinský averroismus (Siger z Brabantu) jen v Cestě knihy, bez stránky.
- Scholastika jako směr v celku 15.

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 6 ne.

1. **Pořadí: P6, P6N, K1 a K2 hned, souběžně s celky 12 a 13, a P7 až po sloučení celku 13?** Doporučuji ano. Šetří čas a větve se nepotkají v datech.
   Odpověď:

2. **Avicenna a Maimonides na otázce 9 v celku 14?** Plán celku 13 je doporučuje přesunout sem (jeho bod 2). Když na něj odpovíš jinak, přijdou do dat už v celku 13 a celek 14 je jen převezme. Doporučuji ano, podle bodu 2 celku 13.
   Odpověď:

3. **Cesta knihy jako nový blok na mapě** (K1), ne složená z hotových? Doporučuji ano.
   Odpověď:

4. **al-Ghazálí a al-Fárábí jako medailonky v tomto celku**, ne ve vlně medailonků? Doporučuji ano (Spor a rodokmen falsafy je potřebují).
   Odpověď:

5. **Bez nálady stránky v celém celku?** Doporučuji ano; žádný z pěti příběhů nestojí na jedné temné scéně.
   Odpověď:

6. **Obrázky:** P6 navrhne obraz Avicenny, Averroa a Maimonida (a mapu nebo rukopis pro Cestu knihy), každý se zdrojem a licencí. Doporučuji rukopisné iluminace a ilustrace z rukopisů; u Averroa případně Andreu di Bonaiuto (Triumf sv. Tomáše), kde je ovšem zobrazený jako poražený. Pozor na zobrazování proroka v islámu: stránka islám bez obrazů osob. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď:


## Po P6 (12. 12. 2026)

**Hotovo.** Podkladový list ve třech částech pod 35 kB: `docs/podklady/celek-14.md` (pět osob, příběhy, citáty, rozpory), `docs/podklady/celek-14-data.md` (Cesta knihy s deseti zastávkami a daty bloku, rozcestník islámu, hlasy na otázkách 5, 7 a 9, vztahy, patnáct nových míst, záznamy pěti osob, prameny) a `docs/podklady/celek-14-navrh.md` (případy, zastánci, návrh cesty 36 po krocích s kontrolou pravidel pestrosti, profily, medailonky, směr, pokus, obrázky, kurikulum, čtení očima čtyř tradic, oddíl 8). Odpovědi 1 až 5 v plánu zůstaly prázdné, takže platí doporučení; u obrázků nic nestaženo.

**Ověřeno v pramenech** (v překladech, převody vlastní): chalífova otázka u al-Marrákušího (francouzský překlad 1893), Rozhodné pojednání (Hourani), Nesoudržnost Nesoudržnosti s textem al-Ghazálího (Van den Bergh), Vysvobození z bludu (Watt), Průvodce zbloudilých (Friedländer), Avicennova autobiografie (Arberry) a Létající člověk z Knihy duše I, 1 (Adamson a Benevich). Životopisy z hesel SEP čtených celých.

**Nad čím jsem váhal.**
- **Kdo vypráví chalífovu otázku.** Není to anonymní tradice: Averroes ji sám vyprávěl žákovi a ten al-Marrákušímu. Doporučuji „Averroes sám později vyprávěl…“. Rok v prameni není; „kolem roku 1169“ je z EI² přes Wikipedii.
- **Dvě krize al-Ghazálího.** Plán měl „krizi pochybnosti v Bagdádu 1095“. Prameny mají dvě různé: dvouměsíční skepsi dřív a bez místa a krizi 1095, kdy mu „vyschl jazyk“ a odešel z Bagdádu z mravních důvodů. Medailonek je nesmí slít.
- **Spor o příčinách, ne o věčnosti.** Věčnost světa nese Roztřiď (krok 4); Spor jsem dal na bavlnu a oheň, protože vede rovnou k hodině biologie z případu a obě strany mají silnou verzi doslova v pramenu.
- **Závěr jako dopis.** Maimonides psal Průvodce jako dopisy zmatenému žákovi; forma dopis zatím v žádné cestě není.
- **Tomáš a Maimonides** jako `polemika`, ne `vliv-textem`: Summa I, q. 13, a. 2 Maimonidův výklad jmen Boha cituje a odmítá.

**Co šlo jinak.** Al-Fárábí mohl zůstat jen v textu (jediné, co mu Avicenna výslovně dluží, je jedna knížka); nechal jsem ho jako medailonek podle odpovědi 4. Cestu knihy jde zkrátit na osm zastávek vynecháním Alexandrie a druhé Paříže.

## Po P6N (12. 12. 2026)

**Hotovo.** Podklady `docs/podklady/islam.md`; stránka `/nabozenstvi/islam/` (scéna v jeskyni Hirá podle Buchárího 3, Volba `islam-chadidza` o důvěře ke člověku, citát Chadídži, oddíly Korán, Odchod do Medíny, Pět pilířů, Kdo po prorokovi?, Víra a filozofie, Lidé v atlasu prázdné do P7a, mapka Mekka a Medína); Maimonides v judaismu (Córdoba, almohadští vládci, Fez, Fustát, Mišne tora, Průvodce); kotva `hidzra` 622; místa `mekka`, `medina`; prameny a čtyři citáty v `zdroje.yaml` (Korán v překladu I. Hrbka z Tanzil.net). Prameny a citáty se omylem dostaly do commitu K1 (souběžná práce v jednom worktree). Testy: `tests/data` a `nove-stranky.spec.ts` (75) prošly, počet kotev období 3 na stránce středověku je teď 9. Snímky 390 a 1440 px ve světlém i tmavém režimu prohlédnuty: scéna, Volba, citáty i mapka Mekka a Medína sedí; mini-mapa je blízký výřez Hidžázu s pobřežím.

**Na později:** Bagdád a Córdobu do `mista` stránky islám přidá P7a (místa už jsou v datech z K1), stejně jako Córdobu a Fustát u judaismu a odkaz na Maimonida.

**Nad čím jsem váhal.** Britannicu nepustí curl ani WebFetch; četl jsem ji ve vestavěném prohlížeči. Volba po scéně je otázka důvěry, ne víry v anděla. Šaháda je vlastní převod podle Britanniky. Prorok Muhammad (ne Mohamed); Varakova slova jen nepřímo. Medínské židovské kmeny jsem na stránku nedal (dohoda jen „s místními rody“): R by měla posoudit, jestli to není zamlčení.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázky** (`docs/podklady/celek-14-navrh.md`, oddíl m): Averroes z rukopisu Liber de herbis (BnF, vymyšlený rozhovor s Porfyriem) místo poraženého Averroa z Florencie; Avicenna z rukopisu Kánonu medicíny (Wellcome Collection); Maimonides bez podobizny, jen autograf (licence často CC BY-NC, ověřit proti `LICENSE-OBSAH.md`); Cesta knihy bez obrázku. **Licenci potvrdíš na stránce souboru a stahuje se až s tvým výslovným souhlasem.**
   Odpověď: Ano, podle návrhu (autor 13. 12. 2026, výslovný souhlas). P7 stáhne Averroa z Liber de herbis (BnF), Avicennu z rukopisu Kánonu (Wellcome) a autograf Maimonida jen tehdy, když licence sedí s `LICENSE-OBSAH.md`; licenci autor potvrdí na stránce souboru.
2. **Al-Ghazálího výrok o odpadlících.** Podle SEP v závěru Nesoudržnosti prohlásil, že kdo veřejně učí tři nauky filozofů, je nevěřící a odpadlík, „kterého lze zabít“. Doporučuji ve studentském textu „je podle něj nevěřící a odpadlík“ a trest jen v listu pro učitele.
   Odpověď: Platí doporučení (13. 12. 2026): ve studentském textu „je podle něj nevěřící a odpadlík“, trest jen v listu pro učitele.
3. **Spor bavlna a oheň** místo sporu o věčnost světa (věčnost nese Roztřiď)? Doporučuji ano.
   Odpověď: Platí doporučení: ano, Spor bavlna a oheň.
4. **Závěr cesty jako dopis kamarádovi** podle Maimonidova Průvodce? Doporučuji ano.
   Odpověď: Platí doporučení: ano, závěr jako dopis kamarádovi.
5. **Zastánce možnosti „tomu, co sis vždycky myslel“ na otázce 7** v celku 14 není (al-Ghazálí ji výslovně odmítá). Doporučuji nechat ji zatím bez zastánce a doplnit v novověku (Hume, Burke), ne ji připsat někomu nepřesně.
   Odpověď: Platí doporučení: zatím bez zastánce, doplnit v novověku (Hume, Burke).
6. **Afšana na mapě.** Leží 25 km od Buchary a popisky se překryjí. Doporučuji Avicennovo narození zapsat jako Afšana v datech, ale v Přehrát život ji sloučit s Bucharou, pokud test mini-mapy hlásí překryv (rozhodne P7a podle testu).
   Odpověď: Platí doporučení: Afšana v datech, sloučení s Bucharou v Přehrát život rozhodne P7a podle testu mini-mapy.
7. **Místa a sloučení s celkem 13.** Cesta knihy (K1) potřebuje Bagdád, Bucharu, Córdobu, Fustát, Toledo a Paříž v `mista.yaml` už teď; celek 13 přidá Paříž kvůli Tomášovi. Doporučuji, aby K1 místa přidal s id z podkladů (`pariz`, `bagdad` atd.) a celek 13 použil tatáž id; při sloučení se pak sjednotí jen řádky. Koordinátor to vyřídí s vláknem celku 13.
   Odpověď: Vyřízeno: K1 přidal místa s id z podkladů; sjednocení s celkem 13 dělá Sloučení (zadání Sloučení, bod 1).
8. **Medínské židovské kmeny na stránce islám** (Po P6N). Autor 13. 12. 2026: ano, jednou věcnou větou v oddílu Odchod do Medíny (v Medíně žily i židovské kmeny, dohoda platila i pro ně, vztahy se později rozpadly ve spor); podrobnosti do listu pro učitele. Doplní P7a.
9. **Volba `islam-chadidza` o důvěře** (podklady islám, bod 1). Autor 13. 12. 2026: nechat.

## Po K1 (12. 12. 2026)

**Hotovo.** Blok Cesta knihy (`src/components/bloky/CestaKnihy.astro`, ostrov `ostrovy/CestaKnihy.svelte`, logika `src/lib/cesta-knihy.ts`, výřez a texty pro sestavení `src/lib/cesta-knihy-mapa.ts`, schéma `BlokCestaKnihy` v `bloky-schema.ts`). Obsah `src/content/bloky/cesta-knihy.yaml`: deset zastávek z oddílu f podkladů, Fustát jako odbočka z Córdoby, věty prošly skillem `atlas-psani` (do 25 slov hlídá test). Student knihu táhne myší nebo prstem na zakroužkované příští město (puštěná vedle se vrátí), klepne na kroužek, nebo použije tlačítko Další zastávka; na mapě šipky a Enter, čtečka slyší „Zastávka 3 z 10: Bagdád, asi 830…“. Kniha letí obloukem (délka z tokenu `--d-kamera`), Zastavit pohyb ji nechá skákat, při omezeném pohybu skáče vždy. Výřez podle zastávek (`vyrezPodleMist` v `mapa.ts`, 1000 × 480), obrys pobřeží ve sdíleném `/podklad/<klíč>.svg`. Místa `bagdad`, `buchara`, `cordoba`, `fustat`, `toledo`, `pariz`; prameny zastávek v `zdroje.yaml`. Testy `tests/data/cesta-knihy.test.ts` a `tests/e2e/cesta-knihy.spec.ts` (obě šířky a oba režimy, axe, klávesnice, myš, dotyk přes CDP bez posunu stránky, let a jeho zastavení, obnovení, Začít znovu). Celé `npm test`: kontrola typů, vitest i sestavení čisté; v Playwrightu padá jen referenční snímek `video-390-den` (Augustinovy hrušky, blok K1 nemění; posoudí Sloučení).

**Nad čím jsem váhal.**
- **Co se ukládá.** Jen index zastávky, kam student došel (stav bloku bez zápisu do deníku); blok není mezi bloky s odpovědí, krok cesty na něj nečeká. Deset zastávek se nemá v hodině procházet znovu od Athén.
- **Odbočka.** Kniha do Fustátu letí čárkovaně a z něj se vrací přes Córdobu do Toleda; ve Fustátu kniha opravdu byla (Maimonides ji četl), jen odtud nevedla dál na západ.
- **Popisky jen u běžící a příští zastávky,** prošlá místa jsou tečky. Na telefonu by se jména u Córdoby a Toleda nebo Alexandrie a Fustátu přetahovala. Na konci cesty by šlo ukázat všechna jména aspoň na notebooku.
- **Córdoba** má vlastní id `cordoba` vedle antické `corduba` (Seneca) na téže poloze, jak navrhly podklady.
- **Přechod u SVG transformace.** Polohu kroužku a knihy nese atribut `transform`; globální pravidlo omezeného pohybu dává všemu přechod 0,01 ms a kroužek pak chvíli zůstal na staré zastávce pod knihou (klepnutí padlo na knihu). Skupiny `.cil`, `.ted` a `.kniha-obal` mají proto `transition-property: none`.
- **K ověření** (blok proto zatím smí jen do dílny): zákaz 1210 v Paříži (heslo SEP Condemnation ho nemá, jen Wikipedie podle Granta) a Gerard z Cremony v Toledu asi 1175. P8 je ověří, nebo zastávky upraví, než blok dá do cesty.
- **Na telefonu** je mapa asi 350 × 170 px; body, popisky a kniha se tam zvětší (`--mer`). Tažení je tam spíš hračka, hlavní je tlačítko.

**Co šlo jinak.** Zastávky mohly být props v MDX; zvolil jsem YAML se schématem jako u ostatních bloků (kontrola míst, osob, pramenů a délky vět při sestavení). Osoby kromě Aristotela mají zatím jen `kdo`; až P7a přidá Avicennu, al-Ghazálího, Averroa a Maimonida do dat, stačí v YAML `kdo` vyměnit za `osoba`.

## Po K2 (12. 12. 2026)

**Hotovo.** Minuta ve vzduchu (`src/components/bloky/Minuta.astro`, ostrov `ostrovy/Minuta.svelte` na rámu `Kresba.svelte`, logika a texty `src/lib/minuta.ts`, název v `src/lib/kresby.ts`), v MDX `<Minuta id="minuta-ve-vzduchu" />`. Avicennův člověk visí ve vzduchu s rukama a nohama od sebe a páskou přes oči. Začít minutu spustí odpočet, Zastavit a Pokračovat ho drží, Začít znovu vrátí celou minutu. Když minuta běží, člověk se jemně vznáší a kolem něj ubývá oblouk; zastavená minuta, omezený pohyb i sestavená stránka stojí v klidu a čas nese jen číslo (při omezeném pohybu oblouk vůbec není, minuta ale běží). Na konci zazní tichý tón (dodatek níž), člověk sundá pásku, plátno se projasní papírem období a pod kresbou je otázka „Co jsi celou tu dobu věděl jistě, i když jsi nic necítil?“, kterou má převzít Volba dalšího kroku pokusu (P7a). Čtečka slyší začátek, zastavení se zbývajícím časem a konec (text pod kresbou s `aria-live`), číslo má roli `timer` a samo se neohlašuje. Čas se počítá z okamžiku konce, takže sedí i po návratu do uspané záložky. Nic se neukládá.

**Telefonní výřez středověku.** Pole `mapa.telefon` v `obdobi.yaml` (schéma `schema.ts`, použití `vyrezObdobi` v `mapa.ts`): období 3 má na telefonu střed 26° v. d., 38,5° s. š. a měřítko 310 místo odvozených 555. Na 390 px je vidět Córdoba, Marrákeš, Paříž, Canterbury, Bagdád, Hamadán, Isfahán, Tús, Buchara i Mekka. Testy: `tests/data/vyrez-obdobi.test.ts` (souřadnice z oddílu i podkladů pro místa, která ještě nejsou v datech; po P7a se vezmou z `mista.yaml`), `tests/e2e/mapa-telefon-stredovek.spec.ts` (sestavený podklad, Mapa a čas ze stránky období).

**Testy a snímky.** `tests/data/minuta.test.ts`, `tests/e2e/minuta.spec.ts` (hodiny přes `page.clock`; 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí, axe v každé fázi, fokus po konci na Začít znovu, pohyb jen při běžící minutě, zastavená stojí jako při omezeném pohybu, skok hodin o 70 s). Snímky všech fází: `node scripts/snimky-minuta.mjs <šířka> <light|dark>` (`POHYB=1`). Celé `npm test` po krocích na vlastním portu 4356 (dočasný config): kontrola typů čistá, vitest 1892 testů prošlo, Playwright 1009 z 1011. Padá referenční snímek `video-390-den` (od K1, nechán Sloučení) a jednou `spor-reflexe.spec.ts:77` (pole o 8 px pod lištou při plné zátěži třemi procesy); samotný prošel 3× po sobě, s K2 nesouvisí.

**Nad čím jsem váhal.**
- **Kresba, nebo blok.** Zvolil jsem kresbu: minuta nic neukládá a nic nehodnotí. Rám tak nemá vlastní Zastavit pohyb; pohyb zastavuje odpočet, jinak by vedle sebe stála dvě tlačítka na zastavení.
- **Omezený pohyb.** Minuta běží i tam, jen se nic nehýbe. Kdyby při omezeném pohybu stála, student by pokus neudělal.
- **Změna na konci.** Páska a projasnění plátna jsou tiché; silnější změnu (lísteček s otázkou přímo v kresbě) jsem nedělal, otázka je pod kresbou a hned pod ní bude Volba. Barva projasnění je papír období v 30 % (v plné síle splýval člověk s pozadím).
- **Měřítko středověku na telefonu** je skoro poloviční a Itálie a Francie se zhustí; lístečky mapy se shlukují samy. Druhá cesta by byla nechat výřez užší a spoléhat na lístečky u okraje, ale ty plán období na telefonu odmítl.
- **Oblouk mezi tiky** jde lineárně 200 ms (tik hodin), ne tokenem pohybu: je to ručička hodin, ne přechod papíru.

**Dodatek 13. 12. 2026: tón na konci.** Autor upozornil, že se zavřenýma očima student odpočet nevidí. Na konci minuty proto zazní tichý tón: dva měkké údery jako miska, skládané v prohlížeči přes Web Audio (`src/lib/ton.ts`, žádný soubor ani nic zvenku). Zvuk se připraví při klepnutí na Začít minutu, jinak by ho Safari nepustil. Kde to telefon umí, krátce zavibruje. Pokyn teď končí větou „Až uslyšíš tichý tón, otevři oči.“ Ruční zastavení ani načtení stránky nezvoní (test počítá spuštěné tóny). Na iPhonu s přepínačem ztlumení tón neuslyší; vibrace tam prohlížeč nedovolí.

**Co šlo jinak.** Délka minuty je vlastnost bloku (`delka`), takže by šla i půlminuta pro hodinu ve třídě; v pokusu zůstane minuta.

## Zadání Sloučení

Opus 5.5 · medium. Až bude celek 13 uzavřený a sloučený do hlavní větve (v hlavní větvi Tomáš v datech, stránka otázky 9, Článek, Břitva).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Úkol: krok Sloučení celku 14, hlavní větev do celek-14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn (jinak se zastav a napiš mi, čí změny tam jsou). Ověř, že v hlavní větvi je celek 13 (git log main, Tomáš v src/data/lide.yaml). Přečti CLAUDE.md, rozcestník docs/pouceni.md a v docs/plany/celek-14.md tabulku kroků, Proč v tomhle pořadí, Po P6N, Po K1 a Po K2.
1. git merge main do celek-14. Konflikty řeš po souborech: src/data/mista.yaml (dvojí id, hlavně pariz, bagdad, cordoba: nech jedno, id z celku 14, odkazy celku 13 přepiš), src/data/zdroje.yaml a udalosti.yaml (obě strany zachovat, pořadí podle období), src/components/bloky/index.ts a tests/data/bloky.test.ts (obě registrace), tests/e2e/nove-stranky.spec.ts (počty kotev a oddílů sečíst podle dat).
2. npm run build, pak celé npm test (port pro Playwright najdi volný přes lsof a dej ho do PW_PORT). Co spadne kvůli sloučení, oprav; co padá i v hlavní větvi, jen zapiš.
3. Do plánu celku 14 oddíl Po Sloučení (konflikty a jak jsem je vyřešil), tabulka kroků: Sloučení hotovo s datem; zadání Sloučení přesuň do docs/archiv/zadani/celek-14.md. Commit sloučení česky. Na GitHub nic neposílej.
4. Pak se zastav a napiš mi krátce, co se potkalo, a hotové zadání P7a s modelem a úsilím.
```
