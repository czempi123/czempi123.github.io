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
| P7a | Tři lidé do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [krestanstvi]`), kotva Kostnický koncil 1414–1418, události ze životů; profil Jana Husa (Kostnice v něm kratší s odkazem na cestu); odkazy z křesťanství; stažení obrázků z P6 se zdrojem a licencí (odpověď 6); celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 18. 12. 2026 (oddíl Po P7a) |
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

Starší záznamy kroků (Po P6 až Po Sloučení 1, Co rozhodnout po P6) jsou v `docs/plany/celek-15-po-krocich.md`, provedená zadání (P6, K1, K2, Sloučení 1, P7a) v `docs/plany/celek-15-zadani.md`.

## Po P7a (18. 12. 2026)

**Hotovo.** Jan Hus (profil), Petr Abelárd a Héloïsa (portrét, stránku dostanou v P7b) jsou v `lide.yaml` s místy, rolí a časem, větami kdo a proč a prameny; `nabozenstvi: [krestanstvi]` u všech tří. V `mista.yaml` 11 nových míst se souřadnicemi z Wikidat (Husinec, Praha, Kozí Hrádek, Kostnice, Le Pallet, Saint-Denis, Paraclet, Saint-Gildas, Cluny, Saint-Marcel, Argenteuil). Vztahy Abelárd → Héloïsa (učitel), Augustin → Hus a Augustin → Abelárd (vliv textem). V `udalosti.yaml` kotva Kostnický koncil 1414–1418 a události Husova smrt 1415, Soissons 1121, Sens 1141. V `zdroje.yaml` 17 nových pramenů a pět Husových citátů s místem v edici a vlastním převodem. Profil `src/content/osobnosti/hus.mdx`: úvod Betlém a vězení, kapitoly Betlém, Mezi dvěma (Odkryj „Zůstat, nebo odejít?“), Glejt (Příběh s Richentalovou kresbou), Kdo žil dřív? Hus × Ockham, myšlenky „Vyvrať mě, nenuť mě.“ a „Pravda pro každého.“, Zkus to žít. Odkazy na Husa z křesťanství a z Kam dál Ockhama. Dílna společného portrétu bere Abeláda a Héloïsu z dat; `src/lib/dilna-dvojice.ts` smazán.

**Obrázky** (souhlas z odpovědi 6 a bodu 1 po P6), v `public/obrazky/` se zdrojem a licencí v `zdroje.yaml`:
- `hus-jensky-kodex`: kázající Hus, Jenský kodex f. 38v (Commons, volné dílo), v hlavičce.
- `hus-richental`: Husovi svlékají kněžské roucho a vedou ho z města, Richentalova kronika (Rosgartenmuseum Hs. 1, f. 57v, kolem 1464), jen v kapitole Glejt.
- `abelard-heloisa-ruze`: Abelárd a Héloïsa z Románu o růži (Musée Condé ms. 482, 14. století), pro P7b; jen 324 × 431 px (Co rozhodnout po P7a).

**Nad čím jsem váhal.**
- **Hlavička.** Martinická bible ukazuje upálení, proto ne; kázající Hus z Jenského kodexu má výřez na kazatelnu.
- **Staročeské znění** listu z 10. 6. 1415 a Výkladu víry ověřeno v Novotného Korespondenci (1920, č. 129) a Erbenových Spisech (1865) z archive.org; ve studentském textu převod do dnešní češtiny, originál v `zdroje.yaml`. Podklady uváděly list z 27. 6. 1415 jako č. 154, správně je **č. 155**.
- **Kostnice** je v profilu jen tři odstavce a jedna věta o smrti; celé slyšení a Porotu vypráví cesta 11. Odkaz na cestu 11 z profilu zatím chybí, protože cesta není; přidá ho P8 (kapitola Glejt a Kam dál), stejně jako `otazky: [2]` u Husa a Héloïsy s hlasy.
- **Atributy** tří osob potřebují nové ikony; zatím jsou v `cekajiciAtributy` a návrh je v `docs/podklady/atributy.md` (Co rozhodnout po P7a).
- **Kozí Hrádek** 1412–1414 je přibližně (Lützow); Héloïsa narozena asi 1100 (rozmezí 1090–1101, Britannica a SEP se rozcházejí).

**Co šlo jinak.** Celé `npm test` po třetinách (PW_PORT 4395) běželo bez stránky Husa v sestavení a pod zátěží: 51 selhání, skoro všechna timeouty. Po novém sestavení prošlo opakování všech 17 dotčených souborů a testů dat, stránek a mapy (485 testů) až na dva zastaralé počty v `nove-stranky.spec.ts` (lidé křesťanství 6 → 7, události středověku 13 → 17, poslední událost je teď Husova smrt); opraveno a prošlo. Vitest celý 1987, `astro check` 0 chyb, `doba-odkazy-vypis` Chyb: 0. Snímky profilu 390 a 1440 px ve světlém i tmavém režimu a mapy dílny na 390 px: `Claude outputs/hus-p7a/` ve worktree. Na mapě dílny stojí Argenteuil, Saint-Denis a Paříž těsně nad sebou, ale čitelně.

## Co rozhodnout po P7a

Prázdná odpověď znamená souhlas s doporučením.

1. **Atributy** Husa (kazatelna), Abeláda (dvě knihy proti sobě) a Héloïsy (dopis), důvody v `docs/podklady/atributy.md`. Doporučuji ano; ikony nakreslí K3 nebo O.
   Odpověď: Ano, kazatelna, knihy a dopis (autor 18. 12. 2026).
2. **Obraz Abeláda a Héloïsy** z Románu o růži má jen 324 × 431 px. Doporučuji ho v P7b dát malý pod karty dvojice (do šířky asi 320 px), ne přes celou šířku.
   Odpověď: Malý pod kartami dvojice (autor 18. 12. 2026).

## Zadání P7b

Opus 5.5 · high, skilly `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok P7b celku 15 (společný portrét Petra Abeláda a Héloïsy jako dopisy) se skilly atlas-osobnost a atlas-psani. Čti jen to, co krok potřebuje.

0. git status čistý. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md, skilly atlas-osobnost a atlas-psani a reference pro portrét. V docs/plany/celek-15.md tabulku kroků, Po P7a a Co rozhodnout po P7a (prázdná odpověď = souhlas); v docs/plany/celek-15-po-krocich.md Po K2 (Pro P7b). Z podkladů docs/podklady/celek-15.md oddíly c (Abelárd) a d (Héloïsa) a docs/podklady/celek-15-navrh.md oddíl l (Společný portrét jako dopisy). Vzor: src/content/osobnosti/krates-a-hipparchia.mdx a dílna /dilna/spolecny-portret/.
1. Portrét src/content/osobnosti/abelard-a-heloisa.mdx: osoba abelard, dalsi [heloisa], rovnocenni true; šest kapitol jako dopisy, po třech od každého (první od Abeláda s adresat „příteli“: Příběh mých útrap). Héloïsa jako plný hlas se svou etikou úmyslu (soudí podle srdce i sebe; kdo se vdává pro majetek, chce věci, ne člověka), ne jako Abelárdova žačka. Bloky v kapitolách podle pravidla pestrosti 11. Kdo žil dřív? ne. Spor Abelárd × Tomáš a Kostnici nech cestě 11 (P8). Obraz abelard-heloisa-ruze podle Co rozhodnout po P7a bod 2. Citáty jen ze zdroje.yaml; chybějící přidej s dílem, místem a vlastním převodem z latiny podle podkladů. Odkazy na portrét: Kam dál Husa, křesťanství, Tomáš.
2. Do STRANKY v tests/e2e/prohlidka.spec.ts přidej portrét; v nove-stranky.spec.ts u křesťanství počet odkazů 7 → 9 s kotvami #abelard a #heloisa. npm run build, pak dotčené testy (spolecny-portret, dvojice-portret, prohlidka, nove-stranky, doba-odkazy, mini-mapa, stranky-osob, medailonky, osobnosti.test) a celé npm test po třetinách (awk 'NR%3==k', pole v zsh, volný PW_PORT přes lsof, PW_BEZ_BUILDU=1) se stavem po každé třetině. Co padá jen pod zátěží, pusť samotné.
3. Snímky portrétu 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs, náhled npx astro preview na volném portu) a mapa Kde žili na 390 px; prohlédni je.
4. Do plánu Po P7b, Co rozhodnout po P7b jen když je co, tabulka P7b hotovo s datem a Zadání P8; Po P7a a Co rozhodnout po P7a přesuň do celek-15-po-krocich.md, Zadání P7b do celek-15-zadani.md. Zápis do docs/rozhodnuti.md. Commit v celek-15 česky, soubory jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co přibylo, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání P8 s modelem a úsilím.
```
