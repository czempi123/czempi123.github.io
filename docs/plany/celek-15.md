# Plán větve celek-15: „Smím neposlechnout, když mi to zakazuje svědomí?“

Celek 15 staví cestu 11 (`docs/architektura.md`, Katalog cest): Jan Hus stojí před koncilem v Kostnici a odmítá odvolat, dokud mu z Písma nedokážou omyl (1415). Hlavní otázka je 2 „Co je správné?“. K cestě patří profil Jana Husa, společný portrét Petra Abelárda a Héloïsy, směr scholastika a deník Tvoje středověk, který uzavírá období. Všichni tři lidé jsou v datech noví (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 15. Větev založena z hlavní větve 13. 12. 2026, souběžně s celkem 13 (na řadě P7a) a celkem 14 (na řadě K2 a Sloučení).

**Proč teď.** Autor chce, aby celky šly rychleji, a tak se celek 15 plánuje, dokud 13 a 14 ještě běží, stejně jako se plánoval celek 14. Podklady a nové bloky na nich nestojí; data, stránky a deník ano, proto plán počítá se dvěma sloučeními (oddíl Proč v tomhle pořadí). Celek 15 je pátá a poslední cesta středověku a nese kostru soud: po čtení (11), rozhovoru (12), argumentu (13) a mapě (14) tu student slyší obžalobu a obhajobu a sám rozhoduje.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Hus (Kostnice 1414–1415, glejt, slyšení 5., 7. a 8. 6., odmítnutí odvolat a proč: články, které neučil, by odvolal křivě; ostatní, až mu je vyvrátí Písmo; listy z Kostnice; Petr z Mladoňovic; 6. 7. 1415), Abelárd (Příběh mých útrap, Poznej sám sebe: hřích je v souhlasu, ne v činu; Ano a ne; Soissons 1121 a Sens 1141), Héloïsa (dopisy, její vlastní etika úmyslu, Paraclet), Tomáš (Summa I-II, q. 19, a. 5 a 6: mylné svědomí zavazuje, ale ne vždy omlouvá); data, místa, vztahy, hlasy na otázce 2, současný případ, zastánci, Porota a Pravý, nebo podvržený?, návrh cesty, profilu, portrétu a směru, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 13. 12. 2026 (podklady ve třech částech, oddíl Po P6) |
| K1 | Blok Porota: student vyslechne žalobu a obhajobu po svědectvích, hlasuje a pak uvidí, jak to dopadlo a proč; bez časového tlaku, s možností změnit hlas po každém svědectví a s ukázkou, jak hlasovali jiní (ne skutečné statistiky, jen zastánci z dat). Znovu použitelný (Sókratés, Galilei, Eichmann podle knihovny aktivit). Dílna, ovládání klávesnicí, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 14. 12. 2026 (oddíl Po K1) |
| K2 | Šablona společného portrétu: dvě osoby na jedné stránce (hlavička se dvěma jmény a daty, dva životy na mapě, Kdo žil dřív? a Dva životy s jedním párem, kotvy `#abelard` a `#heloisa`, odkazy z hlasů a z dat obou osob); forma dopisů (pravidlo pestrosti 11). V dílně s ukázkovými daty, bez textu portrétu | Opus 5.5 · high se skillem `atlas-komponenta` | hotovo 14. 12. 2026 (oddíl Po K2; Kdo žil dřív? vynechán, viz tam) |
| Sloučení 1 | Hlavní větev do `celek-15` po uzavření celku 13 (Tomáš, Anselm a Ockham v datech, stránka otázky 9, blok Článek) | Opus 5.5 · medium | hotovo 15. 12. 2026 (oddíl Po Sloučení 1) |
| P7a | Tři lidé do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [krestanstvi]`), kotva Kostnický koncil 1414–1418, události ze životů; profil Jana Husa (Kostnice v něm kratší s odkazem na cestu); odkazy z křesťanství; stažení obrázků z P6 se zdrojem a licencí (odpověď 6); celé `npm test` hned po přidání lidí | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 18. 12. 2026 (oddíl Po P7a) |
| P7b | Společný portrét Abelárda a Héloïsy jako dopisy (šablona z K2); Héloïsa jako plný hlas, ne jako Abelárdova žačka | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | hotovo 18. 12. 2026 (oddíl Po P7b) |
| P8 | Cesta 11 s Porotou v Kostnici, Sporem Abelárd × Tomáš, Páry a Pravý, nebo podvržený?; směr scholastika; hlasy Husa a Héloïsy na otázce 2 (osa hlasů: Sókratés a Hus); odstavec stránky období k otázce 2 a Kam dál; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | hotovo 18. 12. 2026 (oddíl Po P8) |
| Sloučení 2 | Hlavní větev do `celek-15` po uzavření celku 14 (cesta 36, islám, falsafa) | Opus 5.5 · medium | hotovo 22. 12. 2026 (oddíl Po Sloučení 2) |
| K3 | Tvoje středověk `/denik/stredovek/` (`katalogObdobi([3])`, vstup z deníku a z poslední stránky období) s Co ti zůstalo? a kartičkami s rozestupem z pěti cest středověku; texty stránky | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | hotovo 22. 12. 2026 (oddíl Po K3) |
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

### Společný portrét Abelárda a Héloïsy (P6, K2, P7b)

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

Starší záznamy kroků (Po P6 až Po Sloučení 2, Co rozhodnout po P6, po P7a a po P8) jsou v `docs/plany/celek-15-po-krocich.md`, provedená zadání (P6, K1, K2, Sloučení 1, P7a, P7b, P8, Sloučení 2, K3) v `docs/plany/celek-15-zadani.md`.

## Po K3 (22. 12. 2026)

**Hotovo.** Deník Tvoje středověk `/denik/stredovek/` nad stejnou šablonou jako Tvoje antika.
- **Šablona pro víc období:** stránku skládá `src/components/denik/StrankaObdobiDeniku.astro`, texty drží `TVOJE_OBDOBI` v `src/lib/tvoje-obdobi.ts` (`TVOJE_ANTIKA`, `TVOJE_STREDOVEK`). Další období přidá svoje texty a stránku o jednom řádku; vstupy, kartičky a Moje filozofie si ho vezmou samy. Antika vypadá stejně a její testy prošly beze změny. Chybové hlášky katalogu říkají „Deník období …“.
- **Závěry cest** se jmenují podle své formy (`nadpisZaveru`: Tvoje prohlášení z cesty, Tvůj dopis z cesty…), i v Moje filozofie („dopis z cesty …“).
- **Bloky, které nic neukládají** (`cesta11-soupiska`, `cesta36-ty`, `cesta12-ty`, `cesta10-sam-bych-nesel`), přehled nečte, ani kdyby jejich stav v deníku byl.
- **Jen se stopou z období:** otázka se ve středověku ukáže, až když k ní má student závěr nebo odpověď z cesty středověku, nebo zvolil člověka středověku na ose hlasů. Samotný názor ze stránky otázky nestačí.
- **Vstupy:** Můj deník má na konci poslední kapitoly každého období odkaz jen na ten deník, ze kterého student něco má. Kam dál stránky Středověk vede na Tvoje středověk, konec Helenismu a Říma dál na Tvoje antika. Moje filozofie čte cesty všech tří období (dřív jen antiku).
- **Co ti zůstalo?** má ze středověku 12 otázek: 4 pojmy (svědomí, úmysl, souhlas, nevědomost), 5 hlasů k případu Je Bůh? a 3 kresby (Kolo Štěstěny, Řetěz, Břitva). Po všech pěti cestách i se stránkami otázek je kolo plné (8), bez stránky Je Bůh? má 7. Jedna cesta sama dá nejvýš 3 otázky a na kolo jsou potřeba 4, takže místo kvízu stojí pozvánka do další cesty. Nic nebylo vymyšlené navíc. Kartičky berou otázky středověku stejně jako antiky, v barvě období.
- **Tomáš a Maimonides** se v kvízu nepotkají jako dvě možnosti (oba dokazují Boha z pohybu) a u Břitvy se nenabízí otázka 7, ke které by taky patřila.
- **Ikony** `pulpit`, `books` a `letter` jsou dokreslené, atributy Husa, Abelárda a Héloïsy v `lide.yaml`, osoby venku z `src/lib/cekajici.ts`. Věty `proc` Abelárda a Héloïsy jsem přepsal, protože opakovaly atribut.

**Nad čím jsem váhal.**
- **Hlas z Poroty do přehledu nepatří.** Student v ní rozhoduje o Husově věci, ne o sobě, a Porota zastánce schválně nemá; kdo stojí s ním, říká krok 8 z Voleb a Sporu. Hlas zůstává zapsaný v Můj deník. Cesta knihy nic neukládá.
- **Názor ze stránky otázky.** Antika ho ukazuje sama (byla první). Ve středověku by student, který má jen antiku, viděl svoje antické odpovědi pod nadpisem středověku.
- **Úvod** začíná otázkou svědomí z cesty 11, i když k ní student ještě nemusel dojít: je to otázka období, kterou pochopí i bez cesty.

**Co šlo jinak.** Atributy Anselma (tabulky), Tomáše (sláma) a Ockhama (břitva), schválené 13. 12. 2026 v celku 13, ikony pořád nemají a osoby stojí v `src/lib/cekajici.ts`. K3 je v zadání neměl; dal jsem je do Zadání R jako bod pro krok O.

**Testy.** `astro check` 0 chyb, Vitest 2100 prošlo, sestavení prošlo. Celý Playwright (1179 testů) na dvě poloviny souběžně (PW_PORT 4399 a 4401, asi 30 minut, vedle běžely testy jiného vlákna): 1174 prošlo. Čtyři pády v `minuta.spec.ts` (zkušební hodiny pod zátěží) prošly, když běžel soubor sám (7 ze 7). Zůstává `snimky.spec.ts` › `video-390-den`, známý rozdíl jednoho pixelu na výšku jen na Macu (398 místo 397 px). Snímky 390 a 1440 px ve světlém i tmavém režimu (`scripts/snimky-tvoje-stredovek.mjs`) jsou v `Claude outputs/stredovek-k3/` a v souborech projektu `celek-15/snimky-k3/`.

## Zadání R

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok R celku 15, revize celku „Smím neposlechnout, když mi to zakazuje svědomí?“. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-revize a atlas-psani, v docs/plany/celek-15.md tabulku kroků, Obsah větve a Po K3; v docs/plany/celek-15-po-krocich.md Po P8 a Nad čím jsem váhal u Po P7a a Po P7b. Podklady docs/podklady/celek-15*.md čti jen tam, kde ověřuješ konkrétní tvrzení (nejdřív grep -n '^## ').
1. Projdi celek: cesta 11 (8 kroků), profil Jana Husa, společný portrét Abelárda a Héloïsy, směr scholastika, hlasy Husa a Héloïsy na otázce 2, čtyři nové stránky pojmů (svědomí, úmysl, souhlas, nevědomost), odstavec středověku k otázce 2, list ucitel/celek-15.md a deník Tvoje středověk. Pět perspektiv skillu atlas-revize (filozof, historik, student, učitel, uživatel) a Lidský hlas podle atlas-psani.
2. Zvlášť: čtení očima katolíka, evangelíka i nevěřícího (Hus není národní svatý ani kacíř, o kterém je rozhodnuto; koncil nejsou „ti zlí“ a žaloba v Porotě má svůj nejsilnější důvod) a studenta, jehož svědomí jde proti rodičům (kroky 1, 3 a 7, podmínka „někdo, koho máš rád“, zpětné vazby); upálení jen věcně a ne na první obrazovce; Héloïsa jako plný hlas, ne postava Abelárdova příběhu; kontrola kurikula (7 otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) a pravidel pestrosti (skills/atlas-cesta/references/aktivity.md); opakování scén a citátů v celku (nejvýš dvakrát); osa hlasů otázky 2 na 390 px (pět řádků, autor 21. 12. 2026 nechal).
3. Tvoje středověk se všemi pěti cestami (vzorový deník tests/e2e/denik-stredovek.json): čti odstavce Kdo to viděl podobně jako ty tak, jak je student uvidí o týdny později a bez kroku cesty. Věty, které ukazují na něco v kroku (např. „z konce videa“ u Augustina v cestě 10), uprav tak, aby seděly na obou místech. Projdi i Moje filozofie a kvíz Co ti zůstalo? (výpis: npx vite-node scripts/zustalo-vypis.ts stredovek).
4. Prohlídka v prohlížeči: cesta, profil, portrét, scholastika a deník na 390 a 1440 px ve světlém i tmavém režimu, jen klávesnicí a jednou bez odkrytí bloků. Snímky do Claude outputs/c15-r/ (node scripts/staticky-server.mjs na volném portu, ZAKLAD; snimky-cesta.mjs, snimky-tvoje-stredovek.mjs). Playwright s PW_PORT na volném portu (lsof) a PW_BEZ_BUILDU=1 po npm run build; astro check a sestavení nikdy zároveň.
5. Drobnosti oprav rovnou (s dotčenými testy), zásadní nálezy seřaď podle dopadu s návrhem opravy do plánu jako oddíl Po R s „Co rozhodnout po R“ (prázdná odpověď = souhlas s doporučením) a hotové zadání O (Opus 5.5 · high; celé npm test, poučení do referencí skillů). Do zadání O dej i ikony tablets (Anselm), straw (Tomáš) a razor (Ockham), schválené autorem 13. 12. 2026 v celku 13 a dosud nenakreslené (docs/podklady/atributy.md, src/lib/cekajici.ts). Revizi ulož do docs/revize/celek-15-<datum>.md. Tabulka kroků: R hotovo s datem; Zadání R přesuň do docs/plany/celek-15-zadani.md, Po K3 do docs/plany/celek-15-po-krocich.md; plán drž pod 35 kB. Commit v celek-15, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co jsi opravil, nálezy k rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání O s modelem a úsilím.
```
