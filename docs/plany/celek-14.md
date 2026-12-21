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
| Sloučení | Hlavní větev do `celek-14` po uzavření celku 13 (Tomáš v datech, stránka otázky 9, Článek, Břitva; v ní už celek 12) | Opus 5.5 · medium | hotovo 15. 12. 2026 (oddíl Po Sloučení) |
| P7a | Pět lidí do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [islam]` a `[judaismus]`), medailonky al-Ghazálího a al-Fárábího, profil Avicenny, pokus Létající člověk, odkazy z islámu a judaismu; celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 18. 12. 2026 (oddíl Po P7a) |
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

## Po Sloučení (15. 12. 2026)

**Hotovo.** Hlavní větev po uzavření celku 13 (`0dacf10`, v ní celky 12 a 13) sloučena do `celek-14`. Tomáš je v datech, stránka otázky 9, Článek, Dialog, Břitva i Kolo Štěstěny jsou v dílně vedle Cesty knihy a Minuty. Po P6, Po P6N a Po K1 přesunuty do `docs/plany/celek-14-po-krocich.md`, aby plán zůstal pod 35 kB.

**Konflikty a jak jsem je vyřešil.**
- `src/components/bloky/index.ts` (komentář s importy) a `src/pages/dilna/bloky/index.mdx` (import): seznam z hlavní větve a k němu `CestaKnihy, Minuta`.
- `src/lib/bloky-schema.ts`: schémata `BlokClanek` a `BlokDialog` z hlavní větve, v unionu `Blok` navíc `BlokCestaKnihy`. `tests/data/bloky.test.ts`: seznam druhů s `cesta-knihy`, `clanek` i `dialog`.
- `src/data/mista.yaml` se sloučil bez konfliktu, ale s dvojí `pariz` (K1 i celek 13 P7a, řádky shodné). Nechal jsem řádek celku 14 u Cesty knihy, řádek celku 13 smazal; id je stejné, odkazy přepisovat netřeba. `bagdad` a `cordoba` celek 13 nepřidal.
- `src/data/zdroje.yaml`: `sep-anselm` z hlavní větve (novější ověření 13. 12.), za ním prameny Cesty knihy z K1. `udalosti.yaml` se sloučil sám, dvojí id žádné.
- `tests/e2e/nove-stranky.spec.ts`: kotev středověku je 14 (8 + 2 celek 12 + 3 celek 13 + hidžra).
- `docs/rozhodnuti.md`: záznamy obou stran podle data (Tomáš 14. 12., pak K2 a K1 celku 14, pak Břitva celku 13). `docs/plany/stredovek.md`: řádek celku 13 z hlavní větve, u celku 14 stav po Sloučení.

**Testy.** `npm run build` čisté, `astro check` 0 chyb, vitest 2000 z 2000. Playwright po třetinách na portu 4371 (souběžně běželo Sloučení 1 celku 15): 1088 z 1093. Pět pádů bylo jen časování pod zátěží a samotné prošly: `sloz-argument.spec.ts:329` (animace karty v okně 200 ms), `cesta.spec.ts:49` cesta2 1440 px (hydratace nestihla 15 s) a tři testy `minuta.spec.ts` (odpočet o pár sekund napřed, oblouk 74 místo 75). Sloučení žádný z nich nemění. Referenční snímek `video-390-den`, který od K1 padal, teď prošel.

## Po P7a (18. 12. 2026)

**Hotovo.**
- **Data.** Pět lidí v `lide.yaml`: Avicenna, Averroes a Maimonides jako profily, al-Fárábí a al-Ghazálí s `medailonek: true`; všichni s tradicí, náboženstvím (islám, judaismus) a linií víra a rozum. Devět nových míst v `mista.yaml` (Afšana, Hamadán, Isfahán, Tús, Damašek, Sevilla, Lucena, Marrákeš, Fez). Deset vztahů se zdrojem ve `vztahy.yaml`, mezi nimi Avicenna → Tomáš (vliv textem: rozum nejdřív pozná jsoucí) a Tomáš → Maimonides (polemika, Summa I, q. 13, a. 2). Sedm nových pramenů a čtrnáct citátů v `zdroje.yaml` (převody vlastní z anglických překladů, u každého o čem), čtyři události v `udalosti.yaml` (odchod al-Ghazálího z Bagdádu 1095, chalífova otázka asi 1169, Průvodce zbloudilých asi 1190, vyhnanství Averroa 1195 až 1197).
- **Stránky.** Profil Avicenny (`osobnosti/avicenna.mdx`): kapitoly Za čtyři dirhamy (Buchara, al-Fárábího knížka) a Od dvora ke dvoru (Hamadán, Kánon), Kdo žil dřív? Avicenna × Anselm, myšlenky Člověk, který nic necítí (odkaz na pokus) a Něco, co nepotřebuje žádné proč (nutně jsoucí, al-Ghazálí jen „je podle něj nevěřící a odpadlík“), Zkus to žít Jeden večer. Medailonky al-Ghazálího a al-Fárábího z dat. Pokus `/pokus/letajici-clovek/`: Příběh v Hamadánu, citát Kniha duše I, 1, Minuta ve vzduchu a hned Volba `pokus-letajici-co-jsi-vedel` s otázkou z Po K2, hlas Avicenny.
- **Islám a judaismus.** Islám: Bagdád a Córdoba v místech, v oddílu Odchod do Medíny věta o židovských kmenech (bod 8; zdroj Britannica Hijrah, ověřeno 15. 12.). Judaismus: Córdoba v místech. S ní se mapka zmenší a Javne se na 390 px dotkne shluku Jeruzalém a Alexandrie (čitelné, test teď počítá překryv až přes 1 px); Fustát by tam byl čtvrtý popisek, a tak zůstává jen v textu.
- **Napojení.** Cesta knihy: `osoba` místo `kdo` u Avicenny, al-Ghazálího, Averroa a Maimonida. `vyrez-obdobi.test.ts` bere souřadnice jen z `mista.yaml`. `tvaryJmena` (`src/lib/pojmy.ts`) skloňuje jména na -ího (al-Fárábího, al-Fárábímu, al-Fárábím). Test mini mapy hlídá i Avicennu, al-Ghazálího a al-Fárábího.

**Testy.** Po datech (bez stránek): build, kontrola typů 0 chyb, vitest 2008 z 2008, Playwright 1042 z 1042. S novými stránkami: build, kontrola typů 0 chyb, vitest 2011 z 2011, Playwright po třetinách na portu 4374 1112 z 1115. Samotné: `spor-reflexe.spec.ts:77` (pole o pár px pod lištou, známé časování) po novém buildu 6× prošel, `celek13-profily.spec.ts:93` 4× prošel; referenční snímek `video-390-den` je na Macu o 1 px vyšší (jako po K1), P7a se ho netýká. Snímky čtyř stránek a obou tradic na 390 a 1440 px ve světlém i tmavém režimu (`Claude outputs/c14-p7a/snimky/`, mimo git).

**Nad čím jsem váhal.**
- **Afšana a Buchara** (bod 6) se v mini mapě Avicenny nepřekrývají, zůstávají zvlášť.
- **Jeruzalém u al-Ghazálího.** Na 390 px se jeho popisek tloukl s Bagdádem. Pobyt asi 1096 je v SEP jen zastávka na cestě; odchod nese Damašek, a tak jsem Jeruzalém z jeho míst vypustil. U Maimonida Jeruzalém zůstává (P7b ho ohlídá testem mini mapy).
- **Atributy.** Avicenna lampa (četl a psal v noci, autobiografie), Averroes váhy (soudce), Maimonides loď (Průvodce I, 60: k pravdě o lodi se blížíš tím, co popřeš), al-Fárábí klíč (k Metafyzice). Lampa, váhy a loď jsou ikony, které už nesou Diogenés, Aristotelés a Aristippos; autor 18. 12. 2026: nechat. al-Ghazálí atribut nemá: pohár by mluvil o pití, ne o sklenici z Vysvobození.
- **al-Fárábí** má jako proč ctnostnou obec a hudbu; vazbu na Avicennu nese atribut a vztah, aby se věta neopakovala.
- **Descartes** v pokusu není: srovnání s cogito podklady neověřily.
- **Odkaz z judaismu na Maimonida** až v P7b, jeho stránka zatím není. Minuta zůstává i v dílně jako ukázka bloku.

**Obrázky** (bod 1, autor 21. 12. 2026 na kartičce: ano, všechny tři): v `public/obrazky/` zmenšené na 1280 px a v `zdroje.yaml` › obrazky. Avicenna má v hlavičce první stranu Kánonu z roku 1632 (Wellcome, CC BY 4.0); Averroes z Knihy o bylinách Monfreda de Monte Imperiali (Commons, volné dílo) a autograf Maimonidova Výkladu Mišny (Wellcome, CC BY 4.0) čekají na profily v P7b. Že je rukopis Kánonu z Isfahánu, katalog Wellcome neříká, v popisku proto není.

**Co šlo jinak.** Kdo žil dřív? mohl stavět Avicennu proti al-Ghazálímu; Anselm víc překvapí: žil na druhém konci světa a jejich životy se o pár let potkaly.

## Zadání P7b: profily Averroa a Maimonida

Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 15 v jeho worktree.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: krok P7b celku 14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-osobnost a atlas-psani s referencemi, v docs/plany/celek-14.md tabulku kroků, Obsah větve (Profily, Mapa, čas a data), Nad čím jsem váhal a Po P7a. Z podkladů docs/podklady/celek-14.md a -navrh.md jen oddíly o Averroovi, Maimonidovi a profilech (nejdřív grep -n '^## '). Data obou už jsou v src/data (lide.yaml, zdroje.yaml s citáty averroes-*, pruvodce-*, udalosti.yaml). Vzor: src/content/osobnosti/avicenna.mdx (P7a) a jeden profil s Mapou při čtení (grep -l MapaPriCteni src/content/osobnosti).
1. Profil Averroa (src/content/osobnosti/averroes.mdx): Córdoba, soudce v Seville a Córdobě, chalífův lékař v Marrákeši, Komentátor, spálené knihy a vyhnanství v Luceně 1195, návrat a smrt 1198. Chalífova otázka jen krátce (patří cestě 36 v P8; „Averroes sám později vyprávěl…“). Mapa při čtení a Dva životy s Maimonidem; bez nálady stránky; malá aktivita z dat podle pravidla 4, jiná než Kdo žil dřív? u Avicenny. Velké myšlenky z Rozhodného pojednání a Nesoudržnosti Nesoudržnosti (bavlna a oheň jen tak, aby nepředběhly Spor v cestě).
2. Profil Maimonida (src/content/osobnosti/maimonides.mdx): Córdoba, útěk před Almohady, Fez, plavba do Akka a Egypta, Fustát, lékař, Průvodce zbloudilých jako dopis žákovi (citát pruvodce-dopis), o Bohu jen to, čím není (I, 59 a loď z I, 60, kterou nese atribut), věčnost světa nedokázaná (II, 25). Dva životy s Averroem bez opakování profilu Averroa; že Maimonides četl Averroa až ve stáří, jen se zdrojem. Na stránce judaismus odkaz na Maimonida v textu a v Kam dál.
3. Obrázky už stáhl P7a (Po P7a › Obrázky): v lide.yaml dej averroes obrazek averroes-liber-de-herbis a maimonides obrazek maimonides-autograf-wellcome a prohlédni výřez hlavičky na 390 a 1440 px (vyrez, vyrezNaSirku).
4. Testy: averroes a maimonides do PROFILY v tests/e2e/mini-mapa.spec.ts (u Maimonida hlídej Jeruzalém × Fez; při překryvu postupuj jako P7a u al-Ghazálího a napiš to) a do STRANKY v tests/e2e/prohlidka.spec.ts; VYPIS=1 npx vitest run tests/data/dvojice.test.ts a tests/e2e/dva-zivoty.spec.ts. Pak npm run build a celé npm test po třetinách (awk 'NR%3==k' na seznam e2e souborů, v zsh pole F=($(...)), PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav hlas po každé třetině; pády jen z časování pusť samotné.
5. Snímky obou profilů a stránky judaismus na 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs; ZAKLAD na node scripts/staticky-server.mjs <volný port>, astro preview drží jiná kopie), prohlédni je sám. Do plánu oddíl Po P7b (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka: P7b hotovo s datem; zadání P7b přesuň do docs/archiv/zadani/celek-14.md; Po Sloučení přesuň do docs/plany/celek-14-po-krocich.md. Plán drž pod 35 kB. Commit česky. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, otázky jako kartičky s možnostmi a doporučením, a hotové zadání P8 s modelem a úsilím.
```
