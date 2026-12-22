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
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; čtení očima katolíka, evangelíka i nevěřícího a studenta, jehož svědomí jde proti rodičům; kontrola kurikula a pravidel pestrosti, osa hlasů otázky 2 na 390 px, Tvoje středověk se všemi pěti cestami | Opus 5.5 · high se skillem `atlas-revize` | hotovo 22. 12. 2026 (oddíl Po R v `celek-15-po-krocich-2.md`) |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | hotovo 22. 12. 2026 (oddíl Po O) |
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

Starší záznamy kroků (Po P6 až Po K3, Co rozhodnout po P6, po P7a a po P8) jsou v `docs/plany/celek-15-po-krocich.md`, Po R a Co rozhodnout po R v `docs/plany/celek-15-po-krocich-2.md`; provedená zadání (P6, K1, K2, Sloučení 1, P7a, P7b, P8, Sloučení 2, K3, R) v `docs/plany/celek-15-zadani.md`, O v `docs/plany/celek-15-zadani-2.md`.

## Po O (22. 12. 2026)

Všechny čtyři nálezy revize jsou opravené, oba schválené body podle znění v `docs/revize/celek-15-2026-12-22.md`. Autor další připomínky nenapsal.

- **Porota:** čtvrté svědectví žaloby je list neznámého člena koncilu Husovi („Muž z koncilu, kterému Hus říká otče, v listu do vězení“) místo Zikmunda; svědectví je pořád osm. Zikmundova slova zůstala jen v podkladech a v listu pro učitele jako věc navíc.
- **Krok 8:** odpověď „Podepíšu“ má zastánce (týž list, bez pole osoby, takže se v deníku mezi lidmi neukáže). Prohlášení se ptá „Na čem trváš a co by tě přimělo to odvolat?“, v deníku i v Tvoje středověk stojí dál jako „Tvoje prohlášení z cesty“. Cesta má 2 690 slov, 24,1 minuty, štítek 24 sedí.
- **Deník:** u odpovědi ze Sporu stojí kurzívou jeho otázka (Tvoje antika, Tvoje středověk, odpůrce v Moje filozofie). Pole `otazka` u bloku v katalogu, u Stopy a u Odpůrce; Volba a Změň jednu věc ji nemají.
- **Kvíz a kartičky:** vysvětlení hlasu je první důvod z myšlenky a za ním citát. Samotný citát zůstal tam, kde první věta myšlenky bez stránky otázky nedává smysl; Maimonides dostal vlastní uvedení citátu (`VYSVETLENI_HLASU`). Test váhy kartiček proti kvízu teď vysvětlení nepočítá, protože je v obou stejné.
- **Ikony** `tablets`, `straw` a `razor`; seznam čekajících atributů je prázdný.
- **Poučení** v referencích skillů `atlas-cesta`, `atlas-overeni`, `atlas-osobnost`, `atlas-data` a `atlas-komponenta` a v `docs/pouceni/`.

**Testy.** Sestavení prošlo, `astro check` 0 chyb a 0 varování, Vitest 2 102 z 2 102. Celý Playwright na dvě poloviny: 1 178 z 1 179, padl jen `snimky.spec.ts` › `video-390-den` (známý 1 px na Macu; oprava 5d184bd je v main a do větve přijde sloučením). Potom přibyla v deníku mezera mezi otázkou Sporu a odpovědí a k ní dvě ověření v `tvoje-stredovek.spec.ts`; po téhle změně běžel znovu celý Vitest a jen dotčené e2e (deník, obě období, Porota, kvíz; 50 z 50, jedno až po opravě nového ověření), celý Playwright už ne.

**Nad čím jsem váhal.** Vysvětlení v kvízu je delší (nejvýš asi 470 znaků). Kratší by bylo jen s důvodem bez citátu, jenže u řady hlasů odpověď stojí právě v citátu a první odstavec k němu vede.

## Zadání Uzavření

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až celek schválíš. Sloučení a push jdou jen s tvým výslovným souhlasem v bodě 1.

```text
Uzavření větve celek-15 (celek 15 „Smím neposlechnout, když mi to zakazuje svědomí?“, poslední celek středověku). Slučuje se v hlavní kopii /Users/vojtechczempka/Atlas (má být na main); worktree celek-15 jen čti. Jiné worktree neměň, git worktree prune nespouštěj. Git, npm a testy přes Desktop Commander. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. V hlavní kopii git status a git branch --show-current (nesledované soubory a „Claude outputs/“ nech být; když tam pracuje jiné vlákno nebo kopie není na main, zastav se a napiš mi), ve worktree celek-15 git status bez necommitnutých změn. Přečti v docs/plany/celek-15.md tabulku kroků a Po O. Zjisti, co v main od Sloučení 2 přibylo (git log celek-15..main --oneline; čekám rozdělení testů na GitHubu, opravu snímku videa a referenční snímky pro Linux). Bez mého souhlasu v bodě 1 nic neslučuj a nic neposílej na GitHub; jen se mě zeptej kartičkou.
1. Když jsem celek schválil: v hlavní kopii git merge --no-ff celek-15 s českou zprávou (konflikty ve výčtech bloků a dat: ponechat obojí), npm run build a celé npm test: astro check a sestavení nikdy zároveň, Playwright na dvě poloviny souběžně (--shard=1/2 a 2/2, --workers=2, každá svůj volný PW_PORT přes lsof a svůj --output, PW_BEZ_BUILDU=1), spuštěné odpojeně (nohup zsh skript &), průběžně hlas stav; po pádu znovu jen to, co spadlo. Občas kolísají minuta.spec.ts, herna-k4.spec.ts:230 a spor-reflexe.spec.ts:77, při opakování procházejí. Pak git push origin main a ověř přes curl api.github.com/repos/czempi123/czempi123.github.io/actions/runs, že kontroly i Pages doběhly (když na GitHubu padají jen snímky *-linux.png, obnov je workflow snimky-linux.yml), a že se načte https://czempi123.github.io/cesta/smim-neposlechnout-kdyz-mi-to-zakazuje-svedomi/, /osobnost/hus/, /osobnost/abelard-a-heloisa/, /smer/scholastika/ a /denik/stredovek/.
2. Změny ve skills/ z větve (git diff main~1..main --stat -- skills/) předej koordinátorovi k návrhu do účtu nástrojem propose_skills (vlákno ho nemá), každý skill zvlášť.
3. Plán docs/plany/celek-15.md, celek-15-po-krocich.md a celek-15-po-krocich-2.md přesuň do docs/archiv/plany/, celek-15-zadani.md a celek-15-zadani-2.md i s tímhle zadáním do docs/archiv/zadani/ a záznam revize docs/revize/celek-15-2026-12-22.md do docs/archiv/revize/; podklady zůstanou. V docs/plan-vetve.md, docs/plan.md a docs/plany/stredovek.md zapiš celek 15 jako hotový a středověk jako období se všemi pěti cestami; na řadě je větev medailonky-stredovek a třetí část větve revize-atlasu (docs/plany/svety.md na jejím worktree), která na sloučení celku 15 čeká. Odkazy na přesunuté soubory oprav (grep). Commit v main, push jen v rámci souhlasu z bodu 1.
4. V Projektu Claude odeber plán celku 15 a nahraj aktualizovaný docs/plan-vetve.md, docs/plan.md a docs/plany/stredovek.md.
5. Pak se zastav a napiš mi krátce, co je sloučené a nasazené, a hotový prompt dalšího kroku s modelem a úsilím. Co jde první, medailonky, nebo nový vzhled, nabídni jako kartičku s doporučením.
```
