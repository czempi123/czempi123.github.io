# Plán větve celek-14: „Co když si víra a rozum odporují?“

Celek 14 staví novou cestu 36 (`docs/architektura.md`, Katalog cest; schválená odpovědí 3 plánu období 29. 11. 2026): chalífa Abú Jakúb Júsuf se mladého Averroa zeptá, jestli je nebe věčné, nebo stvořené, a Averroes se bojí odpovědět (asi 1169). Hlavní otázka je 7 „Jak poznám, co je pravda?“. K cestě patří profily Avicenny, Averroa a Maimonida, medailonky al-Ghazálího a al-Fárábího, tradice islám, směr islámská filozofie (falsafa) a pokus Létající člověk. Všech pět lidí je v datech nových (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 14. Větev založena z hlavní větve 10. 12. 2026, souběžně s krokem O celku 12 (větev `celek-12`) a krokem P6 celku 13 (větev `celek-13`).

**Proč teď.** Autor chce, aby celky šly rychleji, a tak se celek 14 plánuje, dokud 12 a 13 ještě běží. Podklady a nové bloky na nich nestojí; data a stránky ano, proto plán počítá se dvěma sloučeními (oddíl Proč v tomhle pořadí). Celek 14 je čtvrtá cesta středověku a nese kostru mapa: po čtení (11), rozhovoru (12) a argumentu (13) tu student sleduje, kudy putuje kniha a kam se s ní dostane otázka.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Averroes (chalífova otázka, komentáře k Aristotelovi, Rozhodné pojednání, spálené knihy a vyhnanství 1195), al-Ghazálí (Nesoudržnost filozofů, tři body, krize v Bagdádu 1095, Vysvobození z bludu), Averroes (Nesoudržnost Nesoudržnosti), Maimonides (Průvodce zbloudilých II, 25, negativní teologie, Córdoba, Fez, Fustát), Avicenna (létající člověk, nutně jsoucí, al-Fárábího knížka), al-Fárábí; Dva životy Averroa a Maimonida, Cesta knihy (zastávky s roky), data, místa, vztahy, hlasy otázek 5, 7 a 9, současný případ, zastánci, návrh cesty, profilů a pokusu, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 12. 12. 2026 (`docs/podklady/celek-14.md`, `-data.md`, `-navrh.md`) |
| P6N | Islám: podklady a text stránky tradice `/nabozenstvi/islam/` (Korán, pět pilířů, sunnité a šíité, hidžra 622 jako kotva) čtený očima věřícího muslima i nevěřícího; doplnění judaismu o Maimonida (text, odkazy doplní P7a) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani` | hotovo 12. 12. 2026 bez snímků (`docs/podklady/islam.md`, oddíl Po P6N) |
| K1 | Blok Cesta knihy: student táhne Aristotelovy spisy po mapě z Athén přes Bagdád a Córdobu do Paříže; na každé zastávce kdo knihu četl, přeložil nebo spálil a co se s otázkou stalo. Na mapě atlasu (`src/lib/mapa.ts`), s ovládáním klávesnicí a variantou bez tažení; dílna, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká (zadání níže) |
| K2 | Minuta s časovačem pro pokus Létající člověk (zavři oči, odečítání jde zastavit, po zastavení ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová); výřez mapy období 3 pro telefon s východem (Bagdád, Hamadán, Isfahán, Tús, Buchara; bod 6 plánu období) | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká |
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

**Hotovo.** Podklady `docs/podklady/islam.md`; stránka `/nabozenstvi/islam/` (scéna v jeskyni Hirá podle Buchárího 3, Volba `islam-chadidza` o důvěře ke člověku, citát Chadídži, oddíly Korán, Odchod do Medíny, Pět pilířů, Kdo po prorokovi?, Víra a filozofie, Lidé v atlasu prázdné do P7a, mapka Mekka a Medína); Maimonides v judaismu (Córdoba, almohadští vládci, Fez, Fustát, Mišne tora, Průvodce); kotva `hidzra` 622; místa `mekka`, `medina`; prameny a čtyři citáty v `zdroje.yaml` (Korán v překladu I. Hrbka z Tanzil.net). Prameny a citáty se omylem dostaly do commitu K1 (souběžná práce v jednom worktree). Testy: `tests/data` prošly, `nove-stranky.spec.ts` prošel až na počet kotev období 3, opravený na 9 (po opravě znovu nespuštěno).

**Nezbylo:** snímky stránky islám na 390 a 1440 px ve světlém i tmavém režimu (`node scripts/snimky-listy.mjs`) a druhý běh `nove-stranky.spec.ts`; došel limit sezení. Bagdád a Córdobu do `mista` stránky islám přidá P7a (místa už jsou v datech z K1).

**Nad čím jsem váhal.** Britannicu nepustí curl ani WebFetch; četl jsem ji ve vestavěném prohlížeči. Volba po scéně je otázka důvěry, ne víry v anděla. Šaháda je vlastní převod podle Britanniky. Prorok Muhammad (ne Mohamed); Varakova slova jen nepřímo. Medínské židovské kmeny jsem na stránku nedal (dohoda jen „s místními rody“): R by měla posoudit, jestli to není zamlčení.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázky** (`docs/podklady/celek-14-navrh.md`, oddíl m): Averroes z rukopisu Liber de herbis (BnF, vymyšlený rozhovor s Porfyriem) místo poraženého Averroa z Florencie; Avicenna z rukopisu Kánonu medicíny (Wellcome Collection); Maimonides bez podobizny, jen autograf (licence často CC BY-NC, ověřit proti `LICENSE-OBSAH.md`); Cesta knihy bez obrázku. **Licenci potvrdíš na stránce souboru a stahuje se až s tvým výslovným souhlasem.**
   Odpověď:
2. **Al-Ghazálího výrok o odpadlících.** Podle SEP v závěru Nesoudržnosti prohlásil, že kdo veřejně učí tři nauky filozofů, je nevěřící a odpadlík, „kterého lze zabít“. Doporučuji ve studentském textu „je podle něj nevěřící a odpadlík“ a trest jen v listu pro učitele.
   Odpověď:
3. **Spor bavlna a oheň** místo sporu o věčnost světa (věčnost nese Roztřiď)? Doporučuji ano.
   Odpověď:
4. **Závěr cesty jako dopis kamarádovi** podle Maimonidova Průvodce? Doporučuji ano.
   Odpověď:
5. **Zastánce možnosti „tomu, co sis vždycky myslel“ na otázce 7** v celku 14 není (al-Ghazálí ji výslovně odmítá). Doporučuji nechat ji zatím bez zastánce a doplnit v novověku (Hume, Burke), ne ji připsat někomu nepřesně.
   Odpověď:
6. **Afšana na mapě.** Leží 25 km od Buchary a popisky se překryjí. Doporučuji Avicennovo narození zapsat jako Afšana v datech, ale v Přehrát život ji sloučit s Bucharou, pokud test mini-mapy hlásí překryv (rozhodne P7a podle testu).
   Odpověď:
7. **Místa a sloučení s celkem 13.** Cesta knihy (K1) potřebuje Bagdád, Bucharu, Córdobu, Fustát, Toledo a Paříž v `mista.yaml` už teď; celek 13 přidá Paříž kvůli Tomášovi. Doporučuji, aby K1 místa přidal s id z podkladů (`pariz`, `bagdad` atd.) a celek 13 použil tatáž id; při sloučení se pak sjednotí jen řádky. Koordinátor to vyřídí s vláknem celku 13.
   Odpověď:

## Zadání P6N

Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani`. Může běžet hned, souběžně s K1 a s kroky celku 13.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas a worktree .claude/worktrees/celek-13 neměň; nikdy nespouštěj git worktree prune. Úkol: krok P6N celku 14, stránka tradice islám a doplnění judaismu o Maimonida. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-overeni a atlas-psani a jejich reference, z docs/plany/celek-14.md oddíly Tradice islám a doplnění judaismu, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z projektu, celek-14.md), z docs/podklady/celek-14-data.md oddíl g (rozcestník islámu, hidžra) a z docs/podklady/celek-14-navrh.md oddíl o (čtení očima čtyř tradic). Vzor stránky tradice: src/content/nabozenstvi/krestanstvi.mdx a jeho podklady docs/podklady/krestanstvi.md (jen tabulku obsahu a jeden oddíl). Šablona stránky tradice je v skills/atlas-cesta/references/stranky.md.

1. Podklady docs/podklady/islam.md (pod 35 kB): Korán (vznik, súry, jak ho muslimové čtou; český překlad I. Hrbka, vydání ověř), Muhammad a hidžra 622 (kotva do udalosti.yaml se zdrojem; Britannica nebo odborné heslo, ne jen Wikipedie), pět pilířů, sunnité a šíité (proč se rozdělili, bez hodnocení), islám ve středověku jako civilizace, kde se překládal Aristotelés (navázat na stránku období a Cestu knihy, neopakovat je). Každé tvrzení se zdrojem, citáty Koránu s místem a překladem.
2. Text stránky src/content/nabozenstvi/islam.mdx podle šablony tradice, bez odkazů na osoby, které ještě nejsou v datech (Avicenna, Averroes, al-Ghazálí, al-Fárábí přijdou v P7a; připrav pro ně místo, LideTradice je doplní z pole nabozenstvi). Bez obrazů osob, žádné zobrazení proroka. Prorok Muhammad (ne Mohamed). Čti každou obrazovku očima věřícího muslima i nevěřícího spolužáka: popis, ne obhajoba ani kritika; víra se neznámkuje.
3. Judaismus: do src/content/nabozenstvi/judaismus.mdx doplň krátký text o Maimonidovi (Córdoba, útěk před almohadskými vládci, Fustát, Mišne tora, Průvodce zbloudilých) z docs/podklady/celek-14.md oddíl c; odkaz na jeho stránku doplní P7a. Do almohadských vládců nepiš „muslimové“.
4. Kotva hidžra do src/data/udalosti.yaml (druh: kotva, obdobi: [3], zdroj do zdroje.yaml). Spusť dotčené testy (npx vitest run, po npm run build PW_BEZ_BUILDU=1 npx playwright test pro stránky náboženství) a vyfoť stránku islám na 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs); prohlédni listy.
5. Do plánu celku 14 přidej oddíl Po P6N (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků: P6N hotovo s datem. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, a hotové zadání dalšího kroku s modelem a úsilím.
```

## Zadání K1

Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`. Může běžet hned, souběžně s P6N; obě větve se potkají nejvýš v `src/data/zdroje.yaml`.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas a worktree .claude/worktrees/celek-13 neměň; nikdy nespouštěj git worktree prune. Úkol: krok K1 celku 14, nový blok Cesta knihy. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, z docs/plany/celek-14.md řádek K1, oddíl Cesta 36, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z projektu, celek-14.md), z docs/podklady/celek-14-data.md oddíl f (zastávky, data bloku) a oddíl i (nová místa), z docs/podklady/celek-14-navrh.md oddíl k (krok 2 cesty) a p (výřez mapy). Mapu atlasu najdeš v src/lib/mapa.ts a v hotových blocích, které ji používají (Kde to bylo?, Přehrát život); vezmi jeden jako vzor.

1. Blok src/components/bloky/CestaKnihy.astro (Svelte ostrov, pokud je třeba tažení): student táhne Aristotelovu knihu po mapě ze zastávky na zastávku v pořadí (Athény, Alexandrie, Bagdád, Buchara, Bagdád, Córdoba, Toledo, Paříž 1210, Paříž 1277; Fustát jako boční zastávka). Na každé zastávce se ukáže rok, kdo a jedna věta, co se tam stalo s otázkou, jestli je svět věčný. Varianta bez tažení: tlačítko Další zastávka a ovládání klávesnicí (šipky, Enter); čtečka obrazovky slyší zastávku a větu. Výřez mapy podle zastávek, ne podle období, aby na 390 px byl vidět Bagdád, Buchara i Paříž (bod 7 v Co rozhodnout po P6 a oddíl p podkladů). Pohyb knihy jde zastavit a s prefers-reduced-motion skočí rovnou na zastávku. Nic se neukládá, nebo jen to, kam student došel (rozhodni podle vzoru a napiš proč).
2. Data: zastávky v YAML se schématem (src/data/ nebo props bloku, podle toho, co je v atlasu zvykem), místa z mista.yaml. Nová místa (bagdad, buchara, cordoba, fustat, toledo, pariz) přidej s id a souřadnicemi z podkladů, oddíl i; do commitu napiš, že celek 13 má pro Paříž použít id pariz. Postavy jen v textu (Filoponos, Hunajn, Gerard z Cremony) do dat nepřidávej. Věty zastávek projdi skillem atlas-psani (do 25 slov, bez strojových obratů).
3. Ukázka v dílně, registrace v src/components/bloky/index.ts, testy v Playwrightu (tažení, klávesnice, varianta bez tažení, reduced motion, 390 a 1440 px), snímky ve světlém i tmavém režimu (node scripts/snimky-prvek.mjs); prohlédni je sám a oprav, co nesedí. Dotčené testy během práce, celé npm test jednou před posledním commitem.
4. Do plánu celku 14 přidej oddíl Po K1 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků: K1 hotovo s datem. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
5. Pak se zastav a napiš mi krátce, co je hotové, co mám vidět v dílně (adresa), nad čím jsi váhal, a hotové zadání K2 s modelem a úsilím.
```
