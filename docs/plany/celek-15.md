# Plán větve celek-15: „Smím neposlechnout, když mi to zakazuje svědomí?“

Celek 15 staví cestu 11 (`docs/architektura.md`, Katalog cest): Jan Hus stojí před koncilem v Kostnici a odmítá odvolat, dokud mu z Písma nedokážou omyl (1415). Hlavní otázka je 2 „Co je správné?“. K cestě patří profil Jana Husa, společný portrét Petra Abeláda a Héloïsy, směr scholastika a deník Tvoje středověk, který uzavírá období. Všichni tři lidé jsou v datech noví (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 15. Větev založena z hlavní větve 13. 12. 2026, souběžně s celkem 13 (na řadě P7a) a celkem 14 (na řadě K2 a Sloučení).

**Proč teď.** Autor chce, aby celky šly rychleji, a tak se celek 15 plánuje, dokud 13 a 14 ještě běží, stejně jako se plánoval celek 14. Podklady a nové bloky na nich nestojí; data, stránky a deník ano, proto plán počítá se dvěma sloučeními (oddíl Proč v tomhle pořadí). Celek 15 je pátá a poslední cesta středověku a nese kostru soud: po čtení (11), rozhovoru (12), argumentu (13) a mapě (14) tu student slyší obžalobu a obhajobu a sám rozhoduje.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Hus (Kostnice 1414–1415, glejt, slyšení 5., 7. a 8. 6., odmítnutí odvolat a proč: články, které neučil, by odvolal křivě; ostatní, až mu je vyvrátí Písmo; listy z Kostnice; Petr z Mladoňovic; 6. 7. 1415), Abelárd (Příběh mých útrap, Poznej sám sebe: hřích je v souhlasu, ne v činu; Ano a ne; Soissons 1121 a Sens 1141), Héloïsa (dopisy, její vlastní etika úmyslu, Paraclet), Tomáš (Summa I-II, q. 19, a. 5 a 6: mylné svědomí zavazuje, ale ne vždy omlouvá); data, místa, vztahy, hlasy na otázce 2, současný případ, zastánci, Porota a Pravý, nebo podvržený?, návrh cesty, profilu, portrétu a směru, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 13. 12. 2026 (podklady ve třech částech, oddíl Po P6) |
| K1 | Blok Porota: student vyslechne žalobu a obhajobu po svědectvích, hlasuje a pak uvidí, jak to dopadlo a proč; bez časového tlaku, s možností změnit hlas po každém svědectví a s ukázkou, jak hlasovali jiní (ne skutečné statistiky, jen zastánci z dat). Znovu použitelný (Sókratés, Galilei, Eichmann podle knihovny aktivit). Dílna, ovládání klávesnicí, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 14. 12. 2026 (oddíl Po K1) |
| K2 | Šablona společného portrétu: dvě osoby na jedné stránce (hlavička se dvěma jmény a daty, dva životy na mapě, Kdo žil dřív? a Dva životy s jedním párem, kotvy `#abelard` a `#heloisa`, odkazy z hlasů a z dat obou osob); forma dopisů (pravidlo pestrosti 11). V dílně s ukázkovými daty, bez textu portrétu | Opus 5.5 · high se skillem `atlas-komponenta` | hotovo 14. 12. 2026 (oddíl Po K2; Kdo žil dřív? vynechán, viz tam) |
| Sloučení 1 | Hlavní větev do `celek-15` po uzavření celku 13 (Tomáš, Anselm a Ockham v datech, stránka otázky 9, blok Článek) | Opus 5.5 · medium | hotovo 15. 12. 2026 (oddíl Po Sloučení 1) |
| P7a | Tři lidé do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [krestanstvi]`), kotva Kostnický koncil 1414–1418, události ze životů; profil Jana Husa (Kostnice v něm kratší s odkazem na cestu); odkazy z křesťanství; stažení obrázků z P6 se zdrojem a licencí (odpověď 6); celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | čeká |
| P7b | Společný portrét Abeláda a Héloïsy jako dopisy (šablona z K2); Héloïsa jako plný hlas, ne jako Abelárdova žačka | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | čeká |
| P8 | Cesta 11 s Porotou v Kostnici, Sporem Abelárd × Tomáš, Páry a Pravý, nebo podvržený?; směr scholastika; hlasy Husa a Héloïsy na otázce 2 (osa hlasů: Sókratés a Hus); odstavec stránky období k otázce 2 a Kam dál; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká |
| Sloučení 2 | Hlavní větev do `celek-15` po uzavření celku 14 (cesta 36, islám, falsafa) | Opus 5.5 · medium | čeká na uzavření celku 14 |
| K3 | Tvoje středověk `/denik/stredovek/` (`katalogObdobi([3])`, vstup z deníku a z poslední stránky období) s Co ti zůstalo? a kartičkami s rozestupem z pěti cest středověku; texty stránky | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | čeká |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; čtení očima katolíka, evangelíka i nevěřícího a studenta, jehož svědomí jde proti rodičům; kontrola kurikula a pravidel pestrosti, osa hlasů otázky 2 na 390 px, Tvoje středověk se všemi pěti cestami | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů (navrhuje koordinátor), plán a zadání do archivu; v plánu období celky hotové, na řadě `medailonky-stredovek` | Opus 5.5 · medium | čeká |

Každý krok běží ve vlastním vlákně projektu; drobnosti k právě hotovému kroku zůstávají v jeho vlákně.

**Proč v tomhle pořadí**

- **P6, K1 a K2 jdou hned, souběžně s celky 13 a 14.** Podklady jsou jen dokumenty v `docs/podklady/` a bloky vznikají v dílně. S větvemi `celek-13` a `celek-14` se potkají nejvýš v `src/components/bloky/index.ts` a v testech dílny; to se vyřeší při sloučení.
- **Sloučení 1 před P7a.** Spor Abelárd × Tomáš potřebuje Tomáše v datech a stránka scholastiky Anselma, Tomáše a Ockhama; to všechno přinese celek 13. Celek 14 cesta 11 ani profily nepotřebují.
- **Sloučení 2 před K3.** Tvoje středověk skládá deník ze všech pěti cest období, tedy i z cesty 36 celku 14. Bez druhého sloučení by deník stál nehotový a revize by ho viděla bez jedné cesty. Kdyby se celek 14 zdržel, R a O počkají; P7a až P8 ne.
- **Bloky před texty**, jako v celcích 11 až 14. Porota nese kostru soud, a proto má krok sama; společný portrét je nová šablona, kterou P7b jen vyplní.
- **Profil a portrét ve dvou krocích:** Hus a tři osoby v datech v P7a, portrét dvojice v P7b, protože se píše jako dopisy a nesmí opakovat Spor z cesty.

## Co už atlas má (13. 12. 2026)

Z hlavní větve (výpis `src/`):

- **Lidé:** ze středověku Augustin, Boëthius a Hildegarda. Anselm, Tomáš a Ockham přijdou s celkem 13, Avicenna, Averroes, Maimonides, al-Ghazálí a al-Fárábí s celkem 14. Hus, Abelárd a Héloïsa v datech nejsou; v `zdroje.yaml` je jen `britannica-hus` (výpis vyhledávání) a `sep-abelard` (pro popisek Francie).
- **Otázka 2 „Co je správné a co dlužím druhým?“:** stránka se šesti hlasy (Sókratés, Platón, Prótagorás, Aristotelés, Epikúros, Marcus Aurelius), případ „Vrátíš mu ho?“; žádná cesta. Sókratés u Kritóna (hlas otázky 2) je přirozený protějšek Husa na ose hlasů.
- **Cesty, od kterých se cesta 11 musí lišit:** cesta 4 „Stačí vědět, co je správné?“ (vědění a jednání) a cesta 10 „Proč dělám, co nechci?“ (parta a zakázané, celek 11).
- **Bloky:** Páry, Pravý, nebo podvržený?, Spor, Volba, Odkryj, Článek (celek 13), Dva životy, Kdo žil dřív?, osa hlasů. Porota je v knihovně aktivit (`skills/atlas-cesta/references/aktivity.md`) jen jako nápad, postavená není.
- **Šablony:** profil, portrét jedné osoby, směr (`src/content/smery/stoicismus.mdx`), tradice (`src/content/nabozenstvi/krestanstvi.mdx`), deník období (`src/pages/denik/antika.astro`, `katalogObdobi`). Společný portrét dvou osob není.
- **Směry:** z období 3 žádný se stránkou; islámská filozofie přijde s celkem 14.
- **Nálada stránky** jen u Augustina (rozhodnutí autora 8. 12. 2026). Film jen Augustinův (rozhodnutí 9. 12. 2026).

## Obsah větve

### Cesta 11 „Smím neposlechnout, když mi to zakazuje svědomí?“ (P6, K1, P8)

- **Kostra soud** (plán období › Rozpis aktivit): student slyší strany a rozhoduje. Liší se od mapy celku 14 a argumentu celku 13 (pravidlo pestrosti 2).
- **Vstup:** Kostnice, 1415. Hus přijel s královským glejtem, je ve vězení a koncil po něm chce, aby odvolal. Do 120 slov první čin (pravidlo 7): co bys udělal ty? Scéna patří cestě a kotvě; profil Husa ji vypráví kratší s odkazem.
- **Porota v Kostnici** (K1): žaloba (koncil: jednota církve, autorita, nebezpečí, že si každý vyloží Písmo po svém) a obhajoba (Hus: odvolat, co jsem neučil, je křivá přísaha; ukažte mi omyl z Písma). Student hlasuje před koncem a po něm vidí, jak to dopadlo. Obě strany mají svůj nejsilnější důvod; koncil není „ti zlí“ (týž koncil ukončil schizma tří papežů).
- **Spor Abelárd × Tomáš:** stačí jednat podle svědomí? Abelárd: hřích je v souhlasu, ne v činu (Poznej sám sebe). Tomáš: i mylné svědomí zavazuje, ale ne vždy omlouvá (Summa I-II, q. 19, a. 5 a 6). Spor nese otázku cesty dál než k Husovi: co když se svědomí mýlí?
- **Páry** (Abelárdovo Ano a ne): situace a pojem (úmysl, čin, souhlas, mylné svědomí), ne pojem a definice. Přesné páry z P6.
- **Pravý, nebo podvržený?** Husovy citáty z internetu („Pravda vítězí“, „Hledej pravdu…“): co skutečně napsal, kde a co mu jen připisujeme. Seznam a zdroje z P6.
- **Osa hlasů otázky 2** (hotová): Sókratés a Hus, dva, kteří neodvolali, s odstupem 1800 let.
- **Současný případ** (návrh pro P6): trenér nebo šéf na brigádě chce, abys udělal něco, co považuješ za špatné (zalhat zákazníkovi, zakrýt chybu). Ne parta: tu má cesta 10 (nad čím jsem váhal).
- **Student, kterého se téma bolestně týká:** upálení se nepopisuje do detailu a není první obrazovkou; student, jehož svědomí jde proti rodičům, dostane otázku na sebe jako Volbu bez pole na psaní (`ukladat: false`). Čtení očima katolíka, evangelíka i nevěřícího: Hus není ani národní svatý, ani kacíř, o kterém je rozhodnuto (zmínit, že Jan Pavel II. 1999 vyjádřil lítost nad jeho krutou smrtí, ověří P6).
- **Odlišit od cesty 4** (vědět, co je správné, a jednat podle toho) a **od cesty 10** (vůle a parta): tady jde o svědomí proti autoritě a o to, co když se svědomí mýlí.
- **Závěr:** jiná forma než v cestách 10, 12, 9 a 36 (pravidlo 9). Návrh: student napíše, co by ve svém případě odvolal a co ne. Úvod a závěr se píšou naposledy a porovnávají s hotovými cestami období.

### Profil Jana Husa (P6, P7a)

Husinec, Praha (Betlémská kaple, rektor univerzity), Kozí Hrádek (kázání pod širým nebem po interdiktu), Kostnice. Hlavní myšlenky: autorita a svědomí, Písmo jako měřítko, kázání česky. Malá aktivita z dat podle pravidla 4 (návrh: Kdo žil dřív? Hus, nebo Ockham). Bez nálady stránky; Kostnice kratší s odkazem na cestu.

### Společný portrét Abeláda a Héloïsy (P6, K2, P7b)

Forma dopisů (pravidlo 11): Příběh mých útrap a odpovědi Héloïsy. Le Pallet, Paříž (Notre-Dame, učitel a žák), Argenteuil, Saint-Denis, Paraclet, Cluny. Héloïsa jako plný hlas s vlastní etikou úmyslu (ve dvou ohledech šla dál než Abelárd, ověří P6), ne jako postava jeho příběhu. Scéna dopisů patří portrétu; hlas Héloïsy na otázce 2 ji vypráví kratší. Násilí na Abelárdovi se zmíní věcně, ne jako pointa. Bez nálady stránky.

### Směr scholastika (P6, P8)

Stránka směru: metoda otázky, námitek a odpovědi (navazuje na blok Článek celku 13), Ano a ne jako škola sporu, univerzity; lidé Anselm, Abelárd, Tomáš, Ockham; spor o univerzálie (Abelárd proti Vilémovi z Champeaux jen v textu, Ockham a nominalismus jako štítek). Rodokmen jen ze vztahů v datech.

### Hlasy na stránkách otázek (P6, P8)

- Otázka 2: Hus a Héloïsa (6 → 8 hlasů). Každá možnost úvodního případu „Vrátíš mu ho?“ má zastánce; nový hlas nesmí jen opakovat Sókrata.
- P8 vypíše rozvržení osy (`npx vite-node scripts/osa-hlasu-rady.ts`), R zkontroluje osu na 390 px. Nové hlasy mění hlavičky a katalog hodin: celé `npm test` po přidání.

### Mapa, čas a data (P6, P7a)

- **Místa s rolí a časem:** Hus (Husinec, Praha, Kozí Hrádek, Kostnice), Abelárd (Le Pallet, Paříž, Saint-Denis, Paraclet, Cluny, Saint-Marcel u Chalonu podle P6), Héloïsa (Argenteuil, Paraclet).
- **Kotva:** Kostnický koncil 1414–1418. **Události ze životů:** Husova smrt 6. 7. 1415, Abelárdovo odsouzení v Soissons 1121 a v Sens 1141.
- **Vztahy se zdrojem** (ověří P6): Abelárd a Héloïsa (učitel a žák, znali se), Augustin → Hus (vliv textem), Augustin → Abelárd, Abelárd → Tomáš jen kde je opora; Wyclif jen v textu (není v Kostře).

### Tvoje středověk (K3)

`/denik/stredovek/` podle šablony Tvoje antika: odpovědi po pěti cestách středověku a myslitelé, kteří to viděli podobně, Co ti zůstalo? z období 3, kartičky s rozestupem. Vstup z Můj deník a z Kam dál stránky období. Nese i volby z osy hlasů.

### Rozpis aktivit (plán období › Rozpis aktivit, kostra soud)

Porota v Kostnici (nový blok, K1), Spor, Páry (Abelárdovo Ano a ne), Pravý, nebo podvržený?, osa hlasů; Kdo žil dřív? v profilu Husa; Dva životy nebo Přehrát život dvojice v portrétu. Film se netočí (9. 12. 2026), nálada stránky ne (8. 12. 2026). P6 rozpis smí změnit, ne zrušit, a zkontroluje pravidla 1, 5 a 6. R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (`skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** občanská (svědomí, zákon a autorita; výhled k občanské neposlušnosti v pozdějších obdobích), komunikativní (Porota: vyslechnout obě strany, než rozhodnu), k řešení problémů (co když se moje svědomí mýlí).
- **Společná aktivita:** Do hodiny jako porota celé třídy: polovina žaloba, polovina obhajoba, hlasování před a po.
- **Jádro** (stačí na hodinu): vstup, Porota, Spor. **Rozšíření:** Páry, Pravý, nebo podvržený?, profil, portrét, scholastika.
- **Vazba na dějepis:** husitství, koncil a schizma; list pro učitele v P8 (`ucitel/celek-15.md`) s poznámkou ke třídě, kde sedí věřící i nevěřící, a ke studentovi, jehož svědomí jde proti rodičům.
- **Sedm otázek (návrh, P6, P8 a R je doplní):** 1. „Svědomí můžu poslechnout, i když se může mýlit; mám povinnost se ptát, jestli se nemýlí.“ 2. viz Kompetence. 3. Porota celé třídy. 4. Úvod řekne, o čem cesta je; závěr se ptá na první tah. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (etika, svědomí a odpovědnost) a z Dějepisu (husitství); přesné znění P6 dohledá v `docs/plany/kurikulum.md`. 7. Zpráva Petra z Mladoňovic a Husovy listy jsou prameny: kdo je píše, komu a proč.

## Nad čím jsem váhal

- **Současný případ s partou.** Plán období navrhuje „trenér, šéf nebo parta“, ale partu a zakázané už nese cesta 10 celku 11. Navrhuji jen autoritu (trenér, šéf na brigádě), aby se cesty nepotkaly v prvním tahu.
- **Nálada stránky u Husa.** Upálení je nejtemnější scéna celého období, ale nosná myšlenka cesty je rozhodování, ne smrt. Podle autora (8. 12. 2026) nálada jen u Augustina; místo ní Porota.
- **Dvě sloučení.** Jedno sloučení po celku 14 by stačilo, ale P7a až P8 by čekaly na dva celky. Rozdělení dovolí psát texty hned po celku 13.
- **Společný portrét jako nová šablona.** Dvojice by šla napsat jako dva profily s odkazy, jenže pak by Héloïsa zase stála ve stínu Abelárdovy stránky. Šablona pro dvojici se hodí i později (Sartre a Beauvoirová).
- **Tvoje středověk v tomto celku, nebo po vlně medailonků?** Medailonky nenesou cesty, takže deník je hotový po celku 15. Proto tady.

## Co zůstává na později

- Wyclif, Jeroným Pražský a Vilém z Champeaux jen v textu, do dat nepřijdou.
- Vlna medailonků (`medailonky-stredovek`), dluh antiky (`antika-dluh`), okno do Asie (`jinde-asie`) a souhrnná revize středověku (`revize-stredoveku`) po celku 15.
- Nominalismus a mystika zůstávají štítkem.
- Porota pro Sókrata (cesta antiky) až při revizi obsahu antiky ve fázi 5 (`docs/navraty.md`).

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 6 ne.

1. **Pořadí: P6, K1 a K2 hned, P7a až P8 po sloučení celku 13 a Tvoje středověk, R a O po sloučení celku 14?** Doporučuji ano.
   Odpověď: Ano, dvě sloučení (13. 12. 2026).

2. **Současný případ bez party** (trenér nebo šéf na brigádě), aby se cesta 11 nepotkala s cestou 10? Doporučuji ano.
   Odpověď: Ano, trenér nebo šéf na brigádě, bez party (13. 12. 2026).

3. **Porota jako nový blok** (K1), použitelný i pro další soudy? Doporučuji ano.
   Odpověď: Ano, nový blok (13. 12. 2026).

4. **Abelárd a Héloïsa jako společný portrét s novou šablonou** (K2), ne dva profily? Doporučuji ano (tak to vede plán období).
   Odpověď: Ano, společná stránka s novou šablonou (13. 12. 2026).

5. **Tvoje středověk v tomto celku** (K3 po sloučení celku 14)? Doporučuji ano.
   Odpověď: Ano, v celku 15 (13. 12. 2026).

6. **Obrázky:** P6 navrhne obraz Husa a dvojice, každý se zdrojem a licencí. Doporučuji iluminace: Husovo upálení z Richentalovy kroniky kostnického koncilu (15. století) jen tam, kde nejde o první obrazovku, Hus z Jenského kodexu, Abelárd a Héloïsa z rukopisu Románu o růži (Chantilly, Musée Condé). **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď: Ano, staré iluminace; stáhnout po P6 se zdrojem a licencí (13. 12. 2026). Upálení ne na první obrazovku.

## Po P6 (13. 12. 2026)

**Hotovo.** Podkladový list ve třech částech pod 35 kB: `docs/podklady/celek-15.md` (Hus, koncil, Abelárd, Héloïsa, Tomáš: data, příběhy, citáty, Spor, rozpory), `docs/podklady/celek-15-data.md` (data bloku Porota s osmi svědectvími, Páry, Pravý, nebo podvržený?, hlasy Husa a Héloïsy na otázce 2, vztahy, místa, kotva, záznamy tří osob, prameny) a `docs/podklady/celek-15-navrh.md` (případy a zastánci, cesta 11 po krocích s kontrolou pestrosti, profil, portrét jako dopisy, scholastika, obrázky, kurikulum s výstupy RVP G, čtení očima čtyř čtenářů, oddíl 8). Nic nestaženo.

**Ověřeno v pramenech:** Husovy listy z Kostnice (anglický překlad Workmana a Popea 1904): odmítnutí odvolat, křivá přísaha, „pokud se to nedokáže z Písma“ (27. 6. 1415), prohlášení z 1. 7.; zpráva Mladoňovice o slyšeních 5., 7. a 8. 6. a 6. 7. v překladech u Lützowa (1909); Britannica (Hus, Kostnický koncil) celá; projev Jana Pavla II. 1999; Abelárdova Etika latinsky (souhlas, sluha s mečem, dobrý úmysl, hřích jen proti svědomí); Héloïsiny dopisy 2 a 4 latinsky; Summa I-II q. 19, a. 5 a 6; odsouzení v Sens (Denzinger, Bernardova Capitula); RVP G 2021 v PDF.

**Nad čím jsem váhal.**
- **Abelárd je jemnější, než říká plán.** Hřích je jen proti svědomí, ale dobrý úmysl musí opravdu být dobrý, ne jen se zdát (Etika, Unde bona intentio). Spor s Tomášem proto není „úmysl × čin“, ale „omlouvá poslušnost svědomí vždycky?“. Krásný střed: Tomáš v sed contra a. 6 bere týž verš o pronásledovatelích apoštolů, ze kterého Abelárd vyvozuje opak.
- **Héloïsa šla dál ve dvou věcech:** soudí podle srdce i sebe (chválí ji jako cudnou, ale prý je pokrytec) a úmysl uplatňuje na lásku a manželství (kdo se vdává pro majetek, chce věci, ne člověka). Dopisy psala dřív, než Abelárd sepsal Etiku.
- **Porota hlasuje „Má Hus odvolat?“,** ne „vinen, nebo nevinen“: student soudí rozhodnutí, ne člověka, a otázka sedí s prvním tahem cesty.
- **Zastánce Augustin** (Proti Faustovi XXII, 75: voják smí poslechnout krále, když není jisté, že je rozkaz zlý) je silný pro možnost „poslechnu“ v případu na brigádě, ale v Porotě by soudil Husa slovy o vojácích. Proto v Porotě jen výsledek a proč.
- **Citáty „Pravda vítězí“, „Svatá prostoto“ a labuť** Hus tak neřekl; „Hledej pravdu…“ je pravý, ale zkrácený. Hodí se přesně pro Pravý, nebo podvržený?.
- **Česká znění.** Husovy latinské listy a Mladoňovice mám jen v angličtině; převody jsou vlastní. Staročeské znění Výkladu a listu z 10. 6. ověří P7a v Novotného a Daňhelkově edici (stránka edicee.ucl.cas.cz je chráněná proti robotům).

**Co šlo jinak.** Cesta má osm kroků; osa hlasů je až po výsledku Poroty (most Sókratés a Hus), ne samostatný krok. Citlivá otázka na svědomí proti blízkým je jedna varianta Změň jednu věc, ne třetí Volba (pravidlo 1: žádný formát víc než dvakrát).

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázek do hlavičky profilu Husa.** Kandidáti (`celek-15-navrh.md`, oddíl m): Jenský kodex, Richentalova kronika, Román o růži pro dvojici. Jenský kodex a Richental ukazují Husa hlavně na hranici. Doporučuji do hlavičky kázajícího Husa (iniciála nebo dřevořez 16. století, P7a najde na Commons) a upálení jen v textu o Kostnici; když se kázající Hus nenajde, hlavička bez obrázku. **Licenci potvrdíš na stránce souboru; souhlas se stažením platí z odpovědi 6.**
   Odpověď: Kázající Hus v hlavičce, upálení jen v textu o Kostnici; když se kázající Hus nenajde, hlavička bez obrázku (autor 13. 12. 2026).
2. **Současný případ na brigádě** (přelepit datum na dortech) jako hlavní případ cesty a trenér se soupiskou jako nový případ v kroku 7? Doporučuji ano.
   Odpověď:
3. **Porota hlasuje o otázce „Má Hus odvolat?“** a zastánci jen ve Volbě případu, ne v Porotě? Doporučuji ano.
   Odpověď:
4. **Závěr cesty jako „prohlášení“** (co odvolám a co ne; nová forma v `SLOVA_ZAVERU`)? Doporučuji ano.
   Odpověď:
5. **Sens 1141** v datech (SEP má 1140, novější bádání 1141) a ve studentském textu bez roku? Doporučuji ano.
   Odpověď:

## Po K1 (14. 12. 2026)

**Hotovo.** Blok Porota (`<Porota id="…" />`, druh `porota`): schéma `BlokPorota` v `src/lib/bloky-schema.ts`, logika `src/lib/porota.ts` (stopa, změny hlasu, zápis, věty zpětné vazby) s testy `tests/data/porota.test.ts`, ostrov `src/components/ostrovy/Porota.svelte`, obal `src/components/bloky/Porota.astro`. Student hlasuje předem, pak slyší svědectví po jednom a po každém hlasuje znovu (předchozí hlas je předvybraný); stopa dvou pruhů ukazuje změnu hlasu šikmým tahem, bez známkování a bez časovače. Na konci lístek Rozhodnutí: kudy vedla stopa, po kterých svědectvích se hlas pohnul (s úryvkem), Jak to dopadlo, Proč a nepovinně zastánci z dat („Jako ty by hlasoval…“, „Jinak by hlasoval…“). Do deníku první a poslední hlas (`ukladat: false` nic). V dílně `/dilna/bloky/#h-porota` dvě instance: `kostnice` (data z oddílu f, s `kOvereni`, takže jen v dílně, dokud P7a nedá prameny a P8 texty) a `dilna-porota-sokrates` (Obrana, tři svědectví, zastánce Epiktétos). Klávesnice, oznámení hlasu pro čtečku, fokus na nové svědectví a na lístek, zmenšený pohyb; e2e `tests/e2e/porota.spec.ts` (7 testů, axe v obou šířkách a režimech). Průchod cest (`pruchod.spec.ts`, `slova-cesta.mjs`, `snimky-cesta.mjs`) Porotu umí. `playwright.config.ts` čte `PW_PORT` stejně jako větev celek-13. Snímky: `Claude outputs/porota-k1/`.

**Nad čím jsem váhal.**
- **Zastánci v Kostnici** nejsou (doporučení P6, bod 3 po P6 zatím bez odpovědi). Blok je umí; kdyby autor chtěl Augustina a Sókrata i v Porotě, stačí do `kostnice.yaml` dopsat pole `zastanci`.
- **Všech osm svědectví zůstává na stránce** pod sebou, ne jen poslední: student se může vrátit k tomu, co ho pohnulo. Na telefonu je blok na konci dlouhý (asi 3 000 px); kdyby to vadilo, slyšená svědectví se dají sbalit na řádek.
- **Zpětná vazba nehodnotí**, jen ukazuje stopu a jmenuje svědectví, po kterých se hlas pohnul. Když se nepohnul, ptá se, které svědectví se odbývalo nejhůř. Bez pole „Proč“: zadání ho nechtělo a cesta má Volbu s důvodem jinde.
- **Hlasuje se o rozhodnutí** („Má Hus odvolat?“), štítky stran jsou pevně Žaloba a Obhajoba; pro jiný soud stačí, ne pro spor bez obžaloby.

**Co šlo jinak.** Ověřeno sestavením stránky dílny a dotčenými testy (vitest celý, `astro check` bez chyb, `porota.spec.ts`). Celé sestavení teď padá na rozpracované dílně K2 (`/dilna/spolecny-portret`: osoba „abelard“ není v datech), proto jsem celé `npm test` nepouštěl; patří po dokončení K2.

## Po K2 (14. 12. 2026)

**Hotovo.** Šablona společného portrétu rovnocenné dvojice, v dílně `/dilna/spolecny-portret/` na ukázkových datech Abeláda a Héloïsy (`src/lib/dilna-dvojice.ts`), bez textu portrétu. Snímky 390 a 1440 px ve světlém i tmavém režimu v `Atlas/Claude outputs/spolecny-portret-k2/`.
- **Rovnocennost** (`rovnocenni: true` ve frontmatteru stránky, vedle `osoba` a `dalsi`): hlavička `HlavickaDvojice.astro` má nad titulkem jen období a pod ním dvě stejné karty osob (stejná šířka, písmo, papír, zrcadlové natočení) s kotvou `#<id>`: razítko, jméno, roky a místo, kdo, atribut a štítky dopisů, které osoba napsala. Pořadí karet je časové (`poradiDvojice`), ne podle `osoba` a `dalsi`. Společný obraz (`obrazek` ve frontmatteru) stojí pod kartami, jen když je.
- **Dopisy:** kapitola s `od` a `komu` (osoba stránky) nebo `adresat` (text, „příteli“) dostane hlavičku „Od · Komu“ s razítkem pisatele; jména vedou na karty. Pisatel má stálou stranu (dřív narozený vlevo): Héloïsiny dopisy mají hlavičku, číslo a velké číslo na okraji zrcadlově vpravo a od 1100 px list posunutý doprava, Abelárdovy doleva. Text dopisu zůstává zarovnaný vlevo. Dopis adresátovi mimo dvojici bere stranu z `strana` (výchozí „a“).
- **Doba a lidé** s `rovnocenni`: Dva životy ukážou právě tuhle dvojici bez nabídky a bez hydratace (`DvaZivotyDvojice.astro`; „Žili současně asi 42 let“), mapa obou s rolí „narození Petra Abeláda“, pod ní Kde se potkali (`SpolecnaMista.astro`: Paříž, Paraclet, role a čas obou) a Přehrát život pro každého zvlášť.
- **Odkazy:** `adresaOsoby` dává rovnocenné dvojici adresu s kotvou (`/osobnost/abelard-a-heloisa/#heloisa`); hlasy, Lidé a směry, Doba a lidé i Mapa a čas ji převezmou samy. `bezKotvy` pro porovnání s adresou stránky (medailonek ji už používá).
- **Kontrola:** `chybyDvojice` (právě dvě osoby, pisatel a adresát ze stránky, dopis jen v rovnocenné dvojici) hlídá šablona při sestavení i `tests/data/osobnosti.test.ts`.
- **Testy:** `tests/data/dvojice-portret.test.ts` (13), `tests/e2e/spolecny-portret.spec.ts` (4 kombinace šířky a režimu s axe a bez vodorovného posunu, kotva pod lištou, klávesnice štítek → dopis → karta). Dotčené testy Kratéta a Hipparchie, Dvou životů, mini mapy, stránek osob a medailonků prošly, Vitest celý (1927) a `astro check` bez chyb. Celé `npm test` neběželo: ve worktree je rozpracovaná Porota (K1).

**Pro P7a: jak šablona pozná dvojici.** Z frontmatteru stránky, ne z dat osob: `lide.yaml` nové pole nepotřebuje (adresy stránek dnes skládá jen kolekce `osobnosti`, druhé místo by se mohlo rozejít). P7a zapíše Abeláda a Héloïsu jako obvykle (`hloubka: portret`), vztahy učitel a žák a znali se do `vztahy.yaml` a místa Le Pallet, Paříž (pokud nepřišla se Sloučením 1), Saint-Denis, Paraclet, Cluny, Saint-Marcel, Saint-Gildas a Argenteuil s ověřenými souřadnicemi a tvarem `kde`. Jakmile jsou osoby v datech, dílna vezme skutečné záznamy sama; pak smaž `src/lib/dilna-dvojice.ts` a ukázková data z dílny (`dvojiceDilny` → `osoba()`). Po přidání lidí celé `npm test`: adresa s kotvou je nová, a kde by ji něco porovnávalo s adresou stránky, má použít `bezKotvy`.

**Pro P7b:** `src/content/osobnosti/abelard-a-heloisa.mdx` s `osoba: abelard`, `dalsi: [heloisa]`, `rovnocenni: true`, kapitoly s `od` a `komu` ve frontmatteru i v `<Kapitola … od="heloisa" komu="abelard">` (první dopis `od="abelard" adresat="příteli"`) a `<DobaALide osoba={props.osoba} dalsi={props.dalsi} rovnocenni={props.rovnocenni}>`. Héloïsa i Abelárd mají po třech kapitolách (podklad l).

**Nad čím jsem váhal.**
- **Kdo žil dřív? jsem vynechal.** Řádek tabulky ho jmenuje, zadání K2 ne: u dvou lidí, kteří spolu žili, nemá odhad o čem být. Dva životy se společnými lety a Kde se potkali říkají totéž lépe. Kdyby autor chtěl, hodí se spíš Kdo žil dřív? s Tomášem (ve Sporu v cestě). Autor 14. 12. 2026: souhlas, Kdo žil dřív? v portrétu nebude.
- **Strana podle data narození.** Jiné pravidlo (střídání po kapitolách) by u dvou dopisů Héloïsy za sebou míchalo strany pisatele. Časové pořadí je jediné, které o důležitosti nic neříká.
- **Bez desky s obrazem nahoře.** Jedna velká deska by stála nad oběma kartami a vypadala jako hlavní obraz; razítka na kartách jsou stejně velká. Společný obraz (Román o růži, P7a) jde pod karty.
- **Mapa ukázky** má popisky Le Pallet a Saint-Marcel blízko u sebe; skutečná místa a souřadnice dá P7a, pak snímek mapy znovu na 390 px.

## Po Sloučení 1 (15. 12. 2026)

**Hotovo.** Hlavní větev (celek 13 sloučený v b601fd9, uzavření 0dacf10) je v `celek-15`. Přišli Anselm, Tomáš a Ockham v datech, portrét Tomáše, profily Anselma a Ockhama, cesta 9, otázka 9, bloky Článek a Břitva a Paříž v `mista.yaml` (dílna společného portrétu ji bere z dat, ukázkové místo se samo vypustilo).

**Konflikty** byly jen v seznamech, kam obě větve přidaly svůj blok; vždy zůstaly obě strany:
- `src/components/bloky/index.ts` a `src/pages/dilna/bloky/index.mdx`: import s Článkem, Břitvou i Porotou; oddíly dílny se spojily samy.
- `src/lib/bloky-schema.ts`: `BlokPorota` zůstal, union `Blok` má `BlokClanek` i `BlokPorota`.
- `src/lib/denik.ts`: druhy zápisů i `DruhBloku` mají `clanek` i `porota`.
- `tests/data/bloky.test.ts`: seznam druhů s `clanek` i `porota`.
- `docs/rozhodnuti.md`: záznam K2 (14. 12.) nad záznamy celku 13 (14. 12., 12. 12., 10. 12.).
Šablona společného portrétu se s portrétem Tomáše nepotkala: `src/components/osobnost/`, `osobnost-schema.ts` ani `adresa-osoby.ts` konflikt neměly.

**Testy.** `npm run build`, `astro check` (0 chyb), Vitest celý a Playwright po třetinách na `PW_PORT=4391` (souběžně se Sloučením celku 14): 439, 323 a 324 testů, prošlo vše kromě jednoho. `letopocty-dist.spec.ts` našel v dílně obyčejnou mezeru v „399 př. n. l.“ z ukázky Poroty (`dilna-porota-sokrates.yaml`, chyba K1, ne sloučení; K1 celé `npm test` nepouštěl). Opraveno na nezlomitelné mezery, po novém sestavení prošel i s `porota.spec.ts`. `dvojice-portret.test.ts` a `spolecny-portret.spec.ts` prošly; `video-390-den`, `celek13-profily.spec.ts:93` ani `spor-reflexe.spec.ts:77` tentokrát nepadly.

## Zadání P7a

Opus 5.5 · high, skilly `atlas-data`, `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok P7a celku 15 (tři lidé do dat a profil Jana Husa) se skilly atlas-data, atlas-osobnost a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status čistý. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-data, atlas-osobnost a atlas-psani a reference, které pro data a profil jmenují; v docs/plany/celek-15.md tabulku kroků, Co rozhodnout před prvním krokem (odpověď 6), Co rozhodnout po P6 (prázdná odpověď = souhlas s doporučením), Po K2 (Pro P7a) a Po Sloučení 1. Z podkladů: docs/podklady/celek-15-data.md oddíly h a i, docs/podklady/celek-15.md oddíly a až d a docs/podklady/celek-15-navrh.md oddíly l (Profil Jana Husa) a m (Obrázky). Vzor profilu: src/content/osobnosti/ockham.mdx, jen části, které potřebuješ.
1. Data podle oddílu i: Hus, Abelárd a Héloïsa do src/data/lide.yaml (Abelárd a Héloïsa hloubka portret, nabozenstvi: [krestanstvi]), místa s rolí a časem do mista.yaml (Paříž tam už je; ostatní s ověřenými souřadnicemi a tvarem kde), vztahy do vztahy.yaml, prameny a citáty s dílem, místem a překladem do zdroje.yaml, kotva Kostnický koncil 1414–1418 a události ze životů do udalosti.yaml. Sens v datech 1141 (bod 5 po P6).
2. Hned po přidání lidí npm run build a celé npm test po třetinách (seznam e2e souborů přes awk 'NR%3==k', v zsh rozděl seznam do pole, PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav po každé třetině. Kde něco porovnává adresu osoby s adresou stránky, použij bezKotvy (Po K2). Pak smaž src/lib/dilna-dvojice.ts a ukázková data z dílny společného portrétu (dvojiceDilny → osoba()) a pusť znovu tests/data/dvojice-portret.test.ts a tests/e2e/spolecny-portret.spec.ts. Co padá jen pod zátěží (celek13-profily.spec.ts:93, spor-reflexe.spec.ts:77) nebo jen na Macu (video-390-den), pusť samotné.
3. Obrázky (souhlas z odpovědi 6 a bodu 1 po P6): kázající Hus do hlavičky profilu (když se nenajde, hlavička bez obrázku), upálení z Richentalovy kroniky jen do textu o Kostnici, Abelárd a Héloïsa z Románu o růži pro portrét (P7b). Každý se zdrojem a licencí ověřenou na stránce souboru; nic jiného nestahuj.
4. Profil Jana Husa src/content/osobnosti/hus.mdx podle skillu atlas-osobnost a oddílu l: scéna, velké myšlenky s vlastním pokusem, Zkus to žít; Kostnice kratší s odkazem na cestu 11 (celou ji vypráví P8). Staročeské znění Výkladu a listu z 10. 6. 1415 ověř v Novotného nebo Daňhelkově edici; kde to nejde, citát podle podkladů s údajem o překladu. Odkazy z křesťanství na Husa. Text projdi skillem atlas-psani.
5. Snímky profilu 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs) a mapa dílny společného portrétu na 390 px se skutečnými místy; prohlédni je. Dotčené testy znovu.
6. Do plánu oddíl Po P7a (hotovo, nad čím jsi váhal, co šlo jinak), Co rozhodnout po P7a jen když je co, tabulka kroků P7a hotovo s datem a Zadání P7b. Commit v celek-15 česky, soubory jménem. Na GitHub nic neposílej.
7. Zastav se a napiš mi krátce, co přibylo, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání P7b s modelem a úsilím.
```

## Zadání Sloučení 1

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až bude celek 13 sloučený do hlavní větve a K1 i K2 commitnuté.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: Sloučení 1 celku 15, hlavní větev do celek-15 po uzavření celku 13.

0. git status čistý (K1 i K2 commitnuté), git log main ukazuje sloučený celek 13. Přečti CLAUDE.md, v docs/plany/celek-15.md tabulku kroků a oddíly Po K1 a Po K2.
1. git merge main do celek-15. Konflikty čekám nejvýš v src/components/bloky/index.ts, src/pages/dilna/bloky/index.mdx (importy a oddíly dílny: nech oba bloky, Článek i Porotu), src/lib/bloky-schema.ts (union Blok), src/lib/denik.ts (druhy bloků), tests/data/bloky.test.ts (seznam druhů) a playwright.config.ts (PW_PORT je v obou stejný). Ze šablony společného portrétu (K2) možná v src/components/osobnost/ (Kapitola, DobaALide, StrankaProfilu, MiniMapa), src/lib/osobnost-schema.ts a src/lib/adresa-osoby.ts, když je změnil portrét Tomáše. Spoj obě strany, nic nezahazuj; po sloučení musí projít tests/data/dvojice-portret.test.ts a tests/e2e/spolecny-portret.spec.ts. Když main přinese Paříž do mista.yaml, dílna společného portrétu si ji vezme sama.
2. npm run build a celé npm test po dávkách (awk na seznam e2e souborů, PW_PORT na volném portu přes lsof), se stavem po každé dávce. Opravy jen toho, co rozbilo sloučení.
3. Do plánu oddíl Po Sloučení 1 a v tabulce hotovo s datem. Commit sloučení česky. Na GitHub nic neposílej.
4. Napiš mi krátce, co se sloučilo, co padalo a jak jsi to spravil, a hotové zadání P7a (je v plánu v tabulce kroků) s modelem a úsilím.
```

## Zadání K1

Opus 5.5 · high (xhigh při zaseknutí), skill `atlas-komponenta`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s K2 a s kroky celků 13 a 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a worktree celek-13 a celek-14 patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok K1 celku 15, nový blok Porota, se skillem atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, v docs/plany/celek-15.md tabulku kroků, Po P6 a Co rozhodnout po P6 a z docs/podklady/celek-15-data.md oddíl f (data Poroty). Jako vzor bloku s volbou a deníkem stačí jeden hotový blok (Volba nebo Spor) a jeho test.
1. Blok Porota (Svelte ostrov, data v YAML ze schématu): otázka a dvě možnosti, svědectví žaloby a obhajoby po jednom (kdo, text, pramen v rozbalení), hlas před prvním svědectvím a po každém, změna hlasu vidět jako stopa (bez známkování), bez časovače. Na konci výsledek a proč; volitelně „kdo by hlasoval jako ty“ jen ze zastánců v datech (žádné vymyšlené statistiky). Uložení do deníku (první a poslední hlas). Znovupoužitelný: jiný soud je jen jiný YAML.
2. Dílna s instancí kostnice z oddílu f a s druhou ukázkovou instancí (Sókratés, Obrana, tři svědectví), ať je vidět, že blok není jen pro Husa. Texty jsou pracovní, napíše je P8.
3. Přístupnost: celé ovládání klávesnicí, čtečka oznámí změnu hlasu a výsledek, zmenšený pohyb. Testy v Playwrightu (jen dotčené; PW_PORT na volném portu, lsof), snímky 390 a 1440 px ve světlém i tmavém režimu přes scripts/snimky-prvek.mjs; prohlédni je.
4. Do plánu oddíl Po K1 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků K1 hotovo s datem. Commit v celek-15 česky a stručně, soubory přidávej jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co blok umí, odkaz na snímky a co je k rozhodnutí (jako kartičky), a hotové zadání dalšího kroku s modelem a úsilím.
```

## Zadání K2

Opus 5.5 · high, skill `atlas-komponenta`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s K1; s K1 se potká nejvýš v `src/components/bloky/index.ts` a v testech dílny, commitujte soubory jménem.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a worktree celek-13 a celek-14 patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Souběžně může běžet K1 (blok Porota) ve stejném worktree: necommituj jeho soubory a přidávej jen své jménem. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander. Úkol: krok K2 celku 15, šablona společného portrétu dvou osob, se skillem atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status (cizí necommitnuté soubory K1 nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, v docs/plany/celek-15.md tabulku kroků, Po P6 a Co rozhodnout po P6 a z docs/podklady/celek-15-navrh.md oddíl l (Společný portrét jako dopisy). Vzor: šablona portrétu jedné osoby (jedna hotová stránka portrétu, jen části, které potřebuješ) a skills/atlas-cesta/references/aktivity.md › pravidlo pestrosti 11.
1. Šablona společného portrétu: hlavička se dvěma jmény a daty, dva životy na mapě, Dva životy s jedním párem, kapitoly jako dopisy (hlavička „kdo komu“, střídání hlasů, oba hlasy rovnocenné), kotvy #abelard a #heloisa, odkazy z hlasů a z dat obou osob (stránka osoby jedné z dvojice vede na společnou stránku s kotvou). Héloïsa ani Abelárd nesmějí být v šabloně „hlavní“ a „vedlejší“.
2. Abelárd a Héloïsa v datech ještě nejsou (přijdou v P7a): dílna s ukázkovými daty dvou osob, bez textu portrétu. Navrhni, jak šablona pozná dvojici z dat (např. pole v lide.yaml), a zapiš to do Po K2 pro P7a.
3. Přístupnost, klávesnice, zmenšený pohyb. Testy v Playwrightu (jen dotčené; PW_PORT na volném portu), snímky 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs nebo snimky-prvek.mjs); prohlédni je.
4. Do plánu oddíl Po K2, tabulka kroků K2 hotovo s datem. Commit v celek-15 česky a stručně, soubory jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co šablona umí, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání dalšího kroku s modelem a úsilím (Sloučení 1 čeká na uzavření celku 13).
```

## Zadání P6

Opus 5.5 · high s vyhledáváním. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až vyplníš odpovědi; může běžet souběžně s kroky celků 13 a 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie /Users/vojtechczempka/Atlas je na main a worktree .claude/worktrees/celek-13 a celek-14 patří celkům 13 a 14: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git a commit přes Desktop Commander (zsh na Macu). Webové prameny (SEP, Britannica, ...) stahuj přes curl v Desktop Commanderu do /tmp. Úkol: krok P6 celku 15, podklady se skillem atlas-overeni. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-overeni a jeho reference, z docs/plany/celek-15.md body 1 až 6 s mými odpověďmi a toto zadání, z docs/plany/stredovek-obsah.md oddíly 2 (řádky Hus, Abelárd a Héloïsa), 3 (celek 15), 4 (otázka 2), 5, 7 (Scholastika, Tvoje středověk) a 8. Když odpovědi v repozitáři nejsou, vezmi je z projektu (celek-15/celek-15.md). Vzor podkladového listu: jen tabulka obsahu a jeden oddíl z docs/podklady/celek-11.md.

1. Podkladový list docs/podklady/celek-15.md (když přeroste 35 kB, rozděl ho podle oddílů jako celek 14: -data.md, -navrh.md). Ověř se zdroji, s českým překladem a místem v díle (český překlad dohledej; kde není, přelož sám a napiš to):
   a) Hus: data, místa s rolí a časem (Husinec, Praha, Kozí Hrádek, Kostnice), glejt a uvěznění, slyšení 5., 7. a 8. 6. 1415, proč odmítl odvolat (články, které neučil, by odvolal křivě; ostatní, až mu je vyvrátí Písmo), listy z Kostnice a zpráva Petra z Mladoňovic (přesná místa a český text), 6. 7. 1415; citáty k Pravý, nebo podvržený? („Pravda vítězí“, „Hledej pravdu, slyš pravdu…“: odkud, co je doložené, co připisované); vyjádření Jana Pavla II. 1999.
   b) Koncil: proč žaloba (jednota církve, schizma tří papežů, Wyclif), její nejsilnější verze; jen ověřené.
   c) Abelárd: data a místa (Le Pallet, Paříž, Saint-Denis, Paraclet, Cluny), Příběh mých útrap, Poznej sám sebe (hřích je v souhlasu, ne v činu; příklad s přesným místem), Ano a ne (předmluva), odsouzení v Soissons 1121 a Sens 1141.
   d) Héloïsa: data, místa (Argenteuil, Paraclet), dopisy a její vlastní etika úmyslu, v čem šla jinam než Abelárd; spor o pravost dopisů (jen kde to má dopad na text).
   e) Tomáš: Summa I-II, q. 19, a. 5 a 6 (mylné svědomí zavazuje, ale ne vždy omlouvá), přesné znění a český překlad; nejsilnější verze Sporu Abelárd × Tomáš.
   f) Porota v Kostnici: návrh dat bloku (svědectví žaloby a obhajoby, každé s pramenem, výsledek a proč).
   g) Páry z Ano a ne a etiky úmyslu: situace a pojem, ne pojem a definice.
   h) Hlasy Husa a Héloïsy na otázce 2 (případ „Vrátíš mu ho?“): citát s místem a věta kdo a proč; každá možnost případu má zastánce.
   i) Vztahy se zdrojem a typem (Abelárd a Héloïsa, Augustin → Hus, Augustin → Abelárd, Abelárd → Tomáš jen s oporou); kotva Kostnický koncil 1414–1418 a události ze životů se zdroji.
   j) Současný případ (trenér nebo šéf na brigádě, podle mé odpovědi 2) a nový případ pro Návrat; zastánci odpovědí ze všech Voleb.
   k) Návrh cesty 11 krok po kroku (kostra soud: vstup v Kostnici, Porota, Spor Abelárd × Tomáš, Páry, Pravý, nebo podvržený?, osa hlasů, závěr jinou formou než cesty 10, 12, 9 a 36), kontrola pravidel pestrosti 1, 5, 6 a 7; odlišení od cest 4 a 10.
   l) Návrh profilu Husa (malá aktivita z dat podle pravidla 4), společného portrétu jako dopisů a stránky směru scholastika (lidé, metoda, spor o univerzálie).
   m) Obrázky Husa a dvojice: návrh se zdrojem a licencí (iluminace: Jenský kodex, Richentalova kronika, Román o růži). V P6 nic nestahuj; souhlas se stažením po P6 jsem dal 13. 12. 2026 (odpověď 6), stáhne je P7a.
   n) Odpovědi na sedm otázek kontroly kurikula (skills/atlas-obdobi/references/kontrola-kurikula.md); výstupy RVP G (ZSV i dějepis) dohledej v docs/plany/kurikulum.md.
   o) Čtení očima katolíka, evangelíka i nevěřícího a studenta, jehož svědomí jde proti rodičům: které obrazovky to potřebují a jak; jak mluvit o upálení.
   p) Co z oddílu 8 plánu období platí pro celek 15.

2. Do plánu celku 15 přidej oddíl Po P6 (co je hotové, nad čím jsi váhal, co šlo jinak) a Co rozhodnout po P6 (obrázky, sporné prameny, změny rozpisu). Tabulka kroků: P6 hotovo s datem. Commit v celek-15, česky a stručně. Na GitHub nic neposílej.

3. Pak se zastav a napiš mi krátce, co jsi ověřil, co se nedalo ověřit, co je k rozhodnutí a hotová zadání K1 a K2 s modelem a úsilím.
```
