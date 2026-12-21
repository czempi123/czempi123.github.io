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

Starší záznamy kroků (Po P6 až Po P7b, Co rozhodnout po P6 a po P7a) jsou v `docs/plany/celek-15-po-krocich.md`, provedená zadání (P6, K1, K2, Sloučení 1, P7a, P7b, P8) v `docs/plany/celek-15-zadani.md`.

## Po P8 (18. 12. 2026)

**Hotovo.** Cesta 11 `smim-neposlechnout-kdyz-mi-to-zakazuje-svedomi` (8 kroků, 24 minut podle `scripts/slova-cesta.mjs`, `filozofove: [hus, abelard]`, `zaver: prohlaseni`):
1. **Podepiš, že ses mýlil** (Volba `cesta11-zacatek`): papír k podpisu, pak Kostnice 1415; první čin do 120 slov.
2. **Porota v Kostnici** (`kostnice.yaml` bez `kOvereni`, prameny z P7a: Novotný, Mladoňovic, Workman); upálení jen jednou větou ve výsledku Poroty.
3. **Na brigádě** (Volba `cesta11-brigada`): vedoucí kavárny chce přelepit štítky na dortech po datu; před volbou počítání týdne v duchu (obecné počítadlo atlas nemá).
4. **Co když se mýlíš** (citát `hus-pred-celym-svetem` z prohlášení 1. 7. 1415, Spor `cesta11-spor` Abelárd „Stačí, když ho nezradíš.“ × Tomáš „Nestačí. Svědomí se musí ptát.“).
5. **Ano a ne** (Páry `cesta11-pary`, pojmy svědomí, úmysl, souhlas, nevědomost jako nové stránky pojmů; pasti souhlas s podmínkami aplikace a „mít na svědomí“ bábovku). Sluha s mečem tu není.
6. **Co Hus opravdu napsal** (Pravý, nebo podvržený? `cesta11-pravy`: Pravda vítězí přepsaná, Hledej pravdu a Milujte se pravé, labuť nedoložená; „Svatá prostoto!“ vynechaná, vrátila by hranici).
7. **A kdyby…** (Změň jednu věc `cesta11-soupiska`, trenér a věk v soupisce; podmínka „někdo, koho máš rád“ je citlivá). Blok umí nově `ukladat: false` (`bloky-schema.ts`, `ZmenJednuVec.svelte`): nic neukládá a řekne to.
8. **Co odvolám a co ne**: zastánci všech odpovědí obou Voleb (Augustin, Sókratés s Leóntem, Hus, Tomáš s `tomas-omyl-odlozit`, Abelárd a Héloïsa), Tvoje prohlášení (nová forma závěru v `zaver.ts` a `content.config.ts`), Do hodiny. Návrat `cesta11-navrat` (opsaná práce).

**Dál:** odkazy na cestu z `hus.mdx` (konec kapitoly Glejt, karta u Myšlenky 1, Kam dál), z `abelard-a-heloisa.mdx` (kapitola 04 na Spor, Kam dál) a z `tomas-akvinsky.mdx` (Kam dál). Hlasy Héloïsy (`heloisa-srdce`) a Husa (`hus-ukazte-z-pisma`) na otázce 2, `otazky: [2]` u obou. Směr `scholastika` (Založení, tři myšlenky, Kdo žil dřív? Anselm × Abelárd, rodokmen; `smery: [scholastika]` u Anselma, Abelárda, Tomáše a Ockhama). Odstavec středověku k otázce 2 bez upálení. List `ucitel/celek-15.md`. Čtyři nové citáty a čtyři připsání v `zdroje.yaml`, pramen `citaty-net-hus`.

**Nad čím jsem váhal.**
- **Tomáš ve `filozofove`.** Nechal jsem jen Husa a Abelárda: Tomáš je v cestě strana Sporu a zastánce, jeho cesta je devítka.
- **Citlivý krok 7.** Zadání říká Volba bez psaní; třetí Volba by ale porušila pestrost (Volba už je v krocích 1 a 3). Změň jednu věc s `ukladat: false` nechá studenta měnit podmínky a nic neuloží.
- **Leónt ze Salamíny** u odpovědi B: Obrana 32d říká „možná“ bych zemřel, text to drží.
- **Osa hlasů otázky 2** má s Héloïsou a Husem pět řádků (pět antických hlasů v jednom století, osa do roku 1415). Test `osa-hlasu.test.ts` pro tuhle otázku pouští pět řádků, ostatní drží čtyři; viz Co rozhodnout po P8.
- **Tomášův citát** je převedený z angličtiny (New Advent), latina chybí; zapsáno do `k-overeni.md`.

**Testy.** Vitest 2008 prošlo, `astro check` 0 chyb. Upravené: `data.test.ts` (připsání nejvýš 16), `stranky.test.ts` (scholastika má stránku), `osa-hlasu.test.ts` (pět řádků u otázky 2), `domu.spec.ts` (zbývá 13 cest), `otazka.spec.ts` (otázka 2 má cestu a 8 hlasů). Páry chtěly větu `vazba` o jedné větě. Celé `npm test` po třetinách (PW_PORT 4397, PW_BEZ_BUILDU): 447, 321 z 323 a 324 testů. Padly jen dva známé testy pod zátěží: `celek13-profily.spec.ts:93` sám prošel, `spor-reflexe.spec.ts:77` (cesta 6, pole nad lištou na telefonu, 780 px místo 772) kolísá i sám, 2 ze 4 běhů; P8 jeho stránky nemění. Po snímcích opraven překlep „Abeláda“ na „Abelárda“ všude (i `jmeno2` v `lide.yaml`, takže i „Učila se u Petra Abelárda“) a ve kroku 7 zdvojená věta o neukládání; pak nové sestavení, Vitest 2008 a spolecny-portret, pruchod, stranky-osob, cesta a letopocty-dist (63) prošly. Snímky cesty, otázky 2 s osou a scholastiky na 390 a 1440 px ve světlém i tmavém režimu jsou v `Claude outputs/cesta11-p8/` a v souborech projektu `celek-15/snimky-p8/`.

## Co rozhodnout po P8

Prázdná odpověď znamená souhlas s doporučením.

1. **Osa hlasů otázky 2 s pěti řádky.** S Héloïsou (zemřela 1164) a Husem (1415) sahá osa přes 1 800 let a pět antických mincí (Prótagorás až Epikúros, sto let) se na ní nevejde vedle sebe. Na telefonu je kresba asi 340 px vysoká. Doporučuji nechat (osa říká pravdu, že antika je tu namačkaná) a přerušenou osu zvážit až v revizi období. Jinak: přerušená osa mezi antikou a středověkem jako malá úprava komponenty v K3.
   Odpověď: Nechat pět řádků (21. 12. 2026).

## Zadání Sloučení 2

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až bude celek 14 uzavřený a sloučený do hlavní větve. Dřív K3 nejde.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: Sloučení 2 celku 15, hlavní větev do celek-15 po uzavření celku 14.

0. git status čistý, git log main ukazuje sloučený a uzavřený celek 14 (cesta 36, islám, falsafa, Avicenna, Averroes, Maimonides). Přečti CLAUDE.md, v docs/plany/celek-15.md tabulku kroků, Po P8 a Co rozhodnout po P8; v docs/plany/celek-15-po-krocich.md Po Sloučení 1.
1. git merge main do celek-15. Konflikty čekám v seznamech, kam obě větve přidaly své: src/components/bloky/index.ts a dílna bloků (Cesta knihy, Minuta × Porota), src/lib/bloky-schema.ts (union Blok; ZmenJednuVec má z P8 pole ukladat), src/lib/denik.ts, src/lib/zaver.ts a content.config.ts (druhy závěru: dopis z cesty 36 i prohlaseni z cesty 11), src/data/lide.yaml (smery, otazky), zdroje.yaml (citáty a připsání), mista.yaml, udalosti.yaml, docs/rozhodnuti.md a docs/podklady/k-overeni.md. Spoj obě strany, nic nezahazuj. V testech sečti počty obou větví: tests/data/data.test.ts (počet připsání), tests/data/stranky.test.ts (směry se stránkou: falsafa i scholastika), tests/data/osa-hlasu.test.ts (řádky, když celek 14 přidal hlasy na otázku 2), tests/e2e/domu.spec.ts (zbývá N cest: o jednu méně než v každé větvi zvlášť), otazka.spec, stranky-osob.spec, hodina.spec, nove-stranky.spec (křesťanství, islám, středověk).
2. npm run build a celé npm test po třetinách (awk 'NR%3==k', pole v zsh, volný PW_PORT přes lsof, PW_BEZ_BUILDU=1), stav po každé třetině. Opravy jen toho, co rozbilo sloučení. Co padá jen pod zátěží, pusť samotné.
3. Do plánu Po Sloučení 2, v tabulce hotovo s datem, Zadání K3 (Opus 5.5 · high, skilly atlas-komponenta a atlas-psani); Po P8 a Co rozhodnout po P8 přesuň do celek-15-po-krocich.md, Zadání Sloučení 2 do celek-15-zadani.md. Commit sloučení česky. Na GitHub nic neposílej.
4. Napiš mi krátce, co se sloučilo, co padalo a jak jsi to spravil, a hotové zadání K3 s modelem a úsilím.
```
