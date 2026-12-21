# Plán větve celek-14: „Co když si víra a rozum odporují?“

Celek 14 staví novou cestu 36 (`docs/architektura.md`, Katalog cest; schválená odpovědí 3 plánu období 29. 11. 2026): chalífa Abú Jakúb Júsuf se mladého Averroa zeptá, jestli je nebe věčné, nebo stvořené, a Averroes se bojí odpovědět (asi 1169). Hlavní otázka je 7 „Jak poznám, co je pravda?“. K cestě patří profily Avicenny, Averroa a Maimonida, medailonky al-Ghazálího a al-Fárábího, tradice islám, směr islámská filozofie (falsafa) a pokus Létající člověk. Všech pět lidí je v datech nových (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 14. Větev založena z hlavní větve 10. 12. 2026, souběžně s krokem O celku 12 (větev `celek-12`) a krokem P6 celku 13 (větev `celek-13`).

**Proč teď.** Autor chce, aby celky šly rychleji, a tak se celek 14 plánuje, dokud 12 a 13 ještě běží. Podklady a nové bloky na nich nestojí; data a stránky ano, proto plán počítá se dvěma sloučeními (oddíl Proč v tomhle pořadí). Celek 14 je čtvrtá cesta středověku a nese kostru mapa: po čtení (11), rozhovoru (12) a argumentu (13) tu student sleduje, kudy putuje kniha a kam se s ní dostane otázka.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Averroes (chalífova otázka, komentáře k Aristotelovi, Rozhodné pojednání, spálené knihy a vyhnanství 1195), al-Ghazálí (Nesoudržnost filozofů, tři body, krize v Bagdádu 1095, Vysvobození z bludu), Averroes (Nesoudržnost Nesoudržnosti), Maimonides (Průvodce zbloudilých II, 25, negativní teologie, Córdoba, Fez, Fustát), Avicenna (létající člověk, nutně jsoucí, al-Fárábího knížka), al-Fárábí; Dva životy Averroa a Maimonida, Cesta knihy (zastávky s roky), data, místa, vztahy, hlasy otázek 5, 7 a 9, současný případ, zastánci, návrh cesty, profilů a pokusu, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 12. 12. 2026 (`docs/podklady/celek-14.md`, `-data.md`, `-navrh.md`) |
| P6N | Islám: podklady a text stránky tradice `/nabozenstvi/islam/` (Korán, pět pilířů, sunnité a šíité, hidžra 622 jako kotva) čtený očima věřícího muslima i nevěřícího; doplnění judaismu o Maimonida (text, odkazy doplní P7a) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani` | hotovo 12. 12. 2026 (`docs/podklady/islam.md`, `/nabozenstvi/islam/`) |
| K1 | Blok Cesta knihy: student táhne Aristotelovy spisy po mapě z Athén přes Bagdád a Córdobu do Paříže; na každé zastávce kdo knihu četl, přeložil nebo spálil a co se s otázkou stalo. Na mapě atlasu (`src/lib/mapa.ts`), s ovládáním klávesnicí a variantou bez tažení; dílna, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 12. 12. 2026 (dílna `/dilna/bloky/#cesta-knihy`, Po K1 v `celek-14-po-krocich.md`) |
| K2 | Minuta s časovačem pro pokus Létající člověk (zavři oči, odečítání jde zastavit, po zastavení ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová); výřez mapy období 3 pro telefon s východem (Bagdád, Hamadán, Isfahán, Tús, Buchara; bod 6 plánu období) | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 12. 12. 2026 (dílna `/dilna/bloky/#minuta-ve-vzduchu`, oddíl Po K2) |
| Sloučení | Hlavní větev do `celek-14` po uzavření celku 13 (Tomáš v datech, stránka otázky 9, Článek, Břitva; v ní už celek 12) | Opus 5.5 · medium | hotovo 15. 12. 2026 (Po Sloučení v `celek-14-po-krocich.md`) |
| P7a | Pět lidí do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [islam]` a `[judaismus]`), medailonky al-Ghazálího a al-Fárábího, profil Avicenny, pokus Létající člověk, odkazy z islámu a judaismu; celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 18. 12. 2026 (Po P7a v `celek-14-po-krocich.md`) |
| P7b | Profily Averroa a Maimonida s Dvěma životy a Mapou při čtení; chalífova otázka v profilu Averroa kratší s odkazem na cestu | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | hotovo 21. 12. 2026 (oddíl Po P7b) |
| P8 | Cesta 36 s Cestou knihy, třemi čteními jedné věty (Roztřiď) a Sporem Averroes × al-Ghazálí; směr islámská filozofie; hlasy Avicenny na otázce 5, Averroa a al-Ghazálího na otázce 7, Avicenny a Maimonida na otázce 9 (bod 2); stránka období (Córdoba s Averroem v Mapě a čase); list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | hotovo 21. 12. 2026 (Po P8) |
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

## Po P8 (21. 12. 2026)

**Hotovo.**
- **Cesta 36** `co-kdyz-si-vira-a-rozum-odporuji` (8 kroků, 26 minut podle `scripts/slova-cesta.mjs`, mapa 1169 s Averroem): 1 Otázka u chalífy (Změň jednu věc `cesta36-chalifa`, citát `marrakusi-nebe`), 2 Kniha na cestách (Cesta knihy), 3 Dvě věty, které se hádají (Fyzika VIII, 1 a Gn 1, 1, spočítej o sobě, biologie a večer doma, Volba `cesta36-zacatek` jako první tah), 4 Tři čtení jedné věty (Roztřiď `cesta36-tri-cteni`, citát `averroes-fasl-10`), 5 Bavlna a oheň (Spor `cesta36-bavlna`, Volba Jen pro tebe `cesta36-ty` s `ukladat: false`), 6 Když nejde o víru (Změň `cesta36-video`, sirup na kašel), 7 Kdo stojí s tebou (Strany ke třem rozhodnutím, Kdo to řekl? `cesta36-kdo-rekl`), 8 Dopis do knihy (závěr nového druhu `dopis`, Návrat `cesta36-navrat`, Do hodiny ve trojici).
- **Závěr `dopis`:** `content.config.ts` a `SLOVA_ZAVERU` v `src/lib/zaver.ts`. Spojuje bod 4 Co rozhodnout po P6 (dopis kamarádovi) se zadáním (komu bys knihu poslal dál).
- **Cesta knihy:** obě zastávky ověřené, `kOvereni` pryč. Paříž 1210 je synoda biskupů (Chartularium I, č. 11, zakazuje i výklady). V Toledu Gerard z Cremony přeložil O nebi; Averroovy výklady se v Toledu nepřekládaly (SEP Hasse), věta je opravená. Na poslední zastávce padal fokus na začátek stránky; teď jde na Konec cesty (test v `cesta-knihy.spec.ts`).
- **Směr** `islamska-filozofie` (pořadí 14, zakladatel al-Fárábí): Založení s al-Kindím a citátem `kindi-pravda` (SEP Adamson), myšlenky dvojí poznání (al-Fárábí, SEP Germann), svět stvořený a bez začátku (Avicenna), Létající člověk; Spor tři nauky al-Ghazálího; oddíl Na západ (Toledo, Komentátor, Tomáš; Averroes v perských školách 17. století); Zkus to žít Pravda odkudkoli. `smery` u al-Fárábího, Avicenny a Averroa; nový vztah avicenna → averroes (vliv-textem, SEP Ibn Rushd: vyložil lékařskou báseň a přel se s ním).
- **Hlasy:** Avicenna na otázce 5, al-Ghazálí a Averroes na otázce 7, Avicenna (možnost 1, čistým přemýšlením) a Maimonides (možnost 2, ze světa) na otázce 9.
- **Napojení:** cesta 36 v Kam dál Avicenny, Averroa, Maimonida, pokusu a islámu; směr u Avicenny, Averroa a islámu. Stránka období: Mapa a čas v roce 1190 s Averroem v Córdobě (dřív 410 s Augustinem). `ucitel/celek-14.md` s medínskými kmeny (Wikipedie Banu Qurayza a Banu Qaynuqa) a s al-Ghazálího trestem pro odpadlíky (SEP 4).
- **Prameny a citáty:** `chartularium-1210`, `sep-arabic-islamic-influence`, `wikipedia-gerard-cremona`, `aristoteles-fyzika-viii`, `sep-al-kindi`, `sep-al-farabi-soc-rel`; citáty `marrakusi-nebe`, `gn-1-1`, `fyzika-viii-1`, `kindi-pravda`. Skripty `slova-cesta.mjs` a `snimky-cesta.mjs` umí Cestu knihy.

**Testy.** Kontrola typů 0 chyb, vitest bez chyb. Playwright po třetinách na portu 4383: 1124 z 1133; všech 9 pádů byly staré počty (hlasy otázek 5 a 7, „zbývá 13 cest“, rok mapy období). Po úpravě prošlo všech pět souborů znovu, Cesta knihy a průchod po opravě fokusu taky. Snímky cesty, směru a otázek 5, 7 a 9 na 390 a 1440 px ve světlém i tmavém režimu v `Claude outputs/c14-p8/snimky/` (mimo git).

**Nad čím jsem váhal.**
- **Kdo to řekl? bez `averroes-fasl-10`.** Averroova věta pod razítkem („Tvrdil, že pravda neodporuje pravdě“) citát opisuje a `herna/citaty.ts` to nedovolí. Citát stojí v textu kroku 4 a v hlasu na otázce 7, Kdo to řekl? nese `averroes-tt-pricina` (v celku dvakrát: profil a cesta).
- **Osa hlasů:** otázky 5 a 7 mají na telefonu pět řádků, protože se antika stlačí, když osa sahá za rok 1000. Výjimka v `osa-hlasu.test.ts` má stejný tvar jako v celku 15 pro otázku 2; při Sloučení 2 se seznamy `NEJVYS_RAD` spojí. O zlomené ose rozhodne karta z celku 15.
- **Avicenna na otázce 9** u možnosti „čistým přemýšlením“: podle SEP (Lizzini 4.2) metafyzika dokazuje Boha bez smyslů a Averroes mu právě to vyčítal. Tomášův třetí důkaz by ho mohl řadit i ke „světu kolem nás“.
- **Avicenna říká „já“** na otázce 5, kde test zakazuje „já“ jako podstatné jméno u antických hlasů. Je to jeho slovo z Knihy duše; test ho nezachytí („jeho já“) a komentář v `cesta2.spec.ts` to říká.
- **al-Ghazálí u lékaře z videa** (krok 7) byl natažený; možnost zůstala bez zastánce jako doktorka.
- **Pokus** má Kam dál nejvýš čtyři položky; směr se nevešel, cesta ano.
- **Medínské kmeny** ověřené jen přes Wikipedii (Britannica z Macu přes curl nejde); R je může ověřit v Britannice ve vestavěném prohlížeči.
- **Při Sloučení 2** se střetnou i druhy závěru (`dopis` tady, `prohlaseni` v celku 15) v `content.config.ts` a `zaver.ts`: ponechat oba.

**Co šlo jinak.** Kdo to řekl? měl nést `averroes-fasl-10` (podklady › p); kontrola herny to nedovolila. Rok mapy období mohl zůstat 410; Córdoba 1190 ukáže Averroa i Maimonida a celek 14 na mapě.

## Zadání R: revize celku

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň, git worktree prune nikdy nespouštěj. Git, npm a testy přes Desktop Commander. Úkol: krok R celku 14, revize celku „Co když si víra a rozum odporují?“. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-revize a atlas-psani, v docs/plany/celek-14.md tabulku kroků, Obsah větve, Co rozhodnout po P6 a Po P8; v docs/plany/celek-14-po-krocich.md jen Nad čím jsem váhal u Po P7a a Po P7b. Podklady docs/podklady/celek-14*.md čti jen tam, kde ověřuješ konkrétní tvrzení (nejdřív grep -n '^## ').
1. Projdi celek: cesta 36 (8 kroků), směr islámská filozofie, profily Avicenny, Averroa a Maimonida, medailonky al-Ghazálího a al-Fárábího, stránka islámu a doplněk judaismu, pokus Létající člověk, hlasy na otázkách 5, 7 a 9, stránka období (Mapa a čas 1190), list ucitel/celek-14.md. Pět perspektiv skillu atlas-revize (filozof, historik, student, učitel, uživatel) a Lidský hlas podle atlas-psani.
2. Zvlášť: čtení očima věřícího muslima, žida, křesťana i nevěřícího (podklady celek-14-navrh.md › o; nikdo nemá dojít k tomu, že jeho víra nebo nevíra je hloupost; al-Ghazálí není „ten proti rozumu“; almohadští vládci, ne muslimové); medínské kmeny a al-Ghazálího trest pro odpadlíky jen v listu pro učitele (ověř medínské kmeny v Britannice ve vestavěném prohlížeči, P8 měl jen Wikipedii); kontrola kurikula (7 otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) a pravidel pestrosti (skills/atlas-cesta/references/aktivity.md); opakování scén a citátů v celku (nejvýš dvakrát; averroes-fasl-10 a averroes-tt-pricina jsou na hraně); osa hlasů na 390 px (npx vite-node scripts/osa-hlasu-rady.ts; otázky 5 a 7 mají pět řádků, viz Po P8).
3. Prohlídka v prohlížeči: cesta na 390 a 1440 px ve světlém i tmavém režimu, jen klávesnicí a jednou bez odkrytí bloků; Cesta knihy, Roztřiď, Spor, Změň jednu věc a Kdo to řekl? i na telefonu. Snímky do Claude outputs/c14-r/ (node scripts/staticky-server.mjs na volném portu, ZAKLAD; snimky-cesta.mjs). Playwright s PW_PORT na volném portu (lsof) a PW_BEZ_BUILDU=1 po npm run build.
4. Drobnosti oprav rovnou (s dotčenými testy), zásadní nálezy seřaď podle dopadu s návrhem opravy do plánu jako oddíl Po R s „Co rozhodnout po R“ (prázdná odpověď = souhlas s doporučením) a hotové zadání O. Revizi ulož do docs/revize/celek-14-<datum>.md. Tabulka kroků: R hotovo s datem; zadání R přesuň do docs/archiv/zadani/celek-14.md, Po P8 do docs/plany/celek-14-po-krocich.md; plán drž pod 35 kB. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
5. Pak se zastav a napiš mi krátce, co jsi opravil, nálezy k rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání O s modelem a úsilím.
```
