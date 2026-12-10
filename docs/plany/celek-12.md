# Plán větve celek-12: „Kde je štěstí, když o všechno přijdu?“

Celek 12 staví cestu 12 z katalogu (`docs/architektura.md`): Boëthius, nejvyšší úředník krále Theodoricha, sedí ve vězení v Pavii a čeká na popravu. Píše žalozpěvy a k lůžku mu přijde Filozofie. Hlavní otázka je 3 „Má život smysl?“. K cestě patří profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 „Proč nás něco dojímá?“, nový blok Dialog a kresba Kolo Štěstěny. Boëthius i Hildegarda jsou noví v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 12. Větev založena z hlavní větve 7. 12. 2026 v kroku Z12 plánu středověku, po sloučení redesignu (`redesign-v4`, `design-pruchod`).

**Proč teď.** Boëthius stojí v čase hned po Augustinovi (Pavia 524) a Augustina četl. Celek 12 je druhá cesta středověku s jinou stavbou než antika: Útěcha filozofií je sama rozhovor, a proto se tu staví Dialog.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Boëthiova data, místa a vztahy, scéna ve vězení, Útěcha filozofií I až IV s překladem a místem, Aristotelés pro Spor, Hildegarda, hlasy otázky 10, současný případ, náměty scény filmu, scénář Dialogu v osnově, návrh cesty a profilů | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 7. 12. 2026 (`docs/podklady/celek-12.md`) |
| V | Film: Claude navrhne dvě až tři scény z podkladů, autor vybere, scénář napíšou spolu, video vyrobí a nahraje autor; pak YAML bloku Video a dva náhledy | Opus 5.5 · medium se skillem `atlas-psani`; video autor | zrušeno 9. 12. 2026: autor filmy zrušil (Po V) |
| K1 | Blok Dialog: rozhovor, který se větví, scénář psaný předem (bez AI); student odpovídá volbou, Filozofie reaguje podle volby a rozhovor se vrací do jedné linie; ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 7. 12. 2026 (dílna, Po K1) |
| K2 | Kresba Kolo Štěstěny (student posouvá člověka od obvodu ke středu a výkyvy se zmenšují; jde zastavit a ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová) a šablona stránky otázky 10 se stránkou jen s hlasy | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 8. 12. 2026 (dílna, otázka 10, Po K2) |
| P7 | Boëthius a Hildegarda do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi`), profil Boëthia jako rozhovor, profil Hildegardy obrazem a zvukem, Mapa při čtení s místy kapitol, bez nálady stránky (jen Augustin) | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 8. 12. 2026 (data, dva profily, Po P7) |
| P8 | Cesta 12 jako Dialog s Filozofií, Kolem Štěstěny, Sporem a Návratem; stránka otázky 10 a hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy; hlas Boëthia na otázce 3; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | hotovo 9. 12. 2026 (cesta 12, otázka 10, list pro učitele, Po P8) |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px | Opus 5.5 · high se skillem `atlas-revize` | hotovo 9. 12. 2026 (`docs/revize/celek-12.md`) |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | hotovo 10. 12. 2026 |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů nástrojem `propose_skills`, plán a zadání do archivu | Opus 5.5 · medium | čeká (zadání níže) |

**Proč v tomhle pořadí**

- **Podklady před vším**, i před blokem: K1 potřebuje skutečný rozhovor z Útěchy (kdo se ptá, co vězeň odpovídá, kde se Filozofie vrací), aby se Dialog nestavěl na vymyšleném scénáři. Stejně tak K2 potřebuje přesné místo kola (II) a kruhů (IV, 6).
- **Film hned po podkladech:** autor ho vyrábí sám a souběžně s K1 a K2, takže do P8 bývá hotový. Když nebude, vloží ho krátký krok před R (Tvar plánu, bod 9).
- **Bloky a šablony před texty:** Dialog v K1, kresba a šablona otázky 10 v K2, pak teprve profily a cesta. Dialog je větší než Úryvek s otázkou, proto má krok sám.
- **Data v P7 spolu s profily:** místa s časem a vztahy vycházejí ze stejných podkladů jako kapitoly. Hlasy na otázce 10 potřebují Boëthia a Hildegardu v datech, proto stránka otázky 10 až v P8.
- **Stránka otázky 10 v P8 s cestou**, ne samostatně: hlas Boëthia na otázce 10 (hudba) a na otázce 3 (štěstí) se píší z téhož čtení a mají se nepřekrývat.

## Co už atlas má (7. 12. 2026)

Přesunuto do `docs/plany/celek-12-zaklad.md`.

## Obsah větve

### Cesta 12 „Kde je štěstí, když o všechno přijdu?“ (P6, K1, K2, P8)

- **Stavba je rozhovor:** celá cesta je Dialog. Student je vězeň a Filozofie se ho ptá; jeho volby mění, co odpoví, a rozhovor se vrací do jedné linie (scénář předem, bez AI). Do rozhovoru jsou vložené Kolo Štěstěny, Spor a Návrat.
- **Vstup:** krátký úvod textem ve vězení u Pavie (film odpadl, Po V). Žalozpěv a příchod Filozofie (Útěcha I). Doporučená scéna filmu: „Návštěva“ (podklady, oddíl h).
- **Kolo Štěstěny** (Útěcha II): Štěstěna mluví sama za sebe: bohatství a pocty patří jí, kdyby byly tvoje, nemohl bys o ně přijít (II, p2). Blízcí lidé k jejímu majetku nepatří: „kotvy pevně drží“ (II, p4). Pak soustředné kruhy (IV, 6): kdo je blíž středu, toho kolo méně hází.
- **Spor:** Boëthius × Aristotelés. Aristotelés: bez vnějších dober štěstí není, Priamos (EN I, 10), a kdo říká, že člověk na mučidle je šťastný, jen když je dobrý, mluví nesmysl (EN VII, 13). Boëthius: co ti může vzít Štěstěna, nebylo nikdy štěstí. Každý dostane svůj nejlepší argument.
- **Odlišit od cesty 33** (otázka 3, stoici a to nejhorší) a cesty 8 (Epikúros a strach ze smrti): tam se člověk připravuje na ztrátu předem, tady už o všechno přišel a ptá se, co mu zůstalo. Názvy kroků a první bloky se s nimi neopakují.
- **Současný případ** (P6, oddíl g): sedmnáctiletá útočnice, které přetržený vaz ukončí kariéru (krok 6); nový případ je napadený účet se sledujícími (Změň jednu věc nebo Návrat).
- **Student, kterého se téma bolestně týká:** první obrazovka se čte očima studenta, který o něco nebo někoho přišel, i toho, komu je zle. Otázka na vlastní ztrátu je Volba bez pole na psaní (`ukladat: false`); Filozofie nikdy neříká, že ztracený člověk „nebyl tvůj“.
- **Úvod a závěr** se píšou naposledy a porovnají se s cestami 8 a 33 a s cestou 10; závěr se ptá na první tah cesty.

### Profil Boëthia (P6, P7)

Forma podle života (pravidlo pestrosti 11): **rozhovor**. Kapitoly vedou otázky Filozofie, odpovědi nesou citáty z Útěchy; vymyšlené výroky ani myšlenky ne. Řím a učenec, který chtěl přeložit celého Platóna a Aristotela; konzul a magister officiorum v Ravenně; obžaloba a vězení v Pavii; Útěcha. Kořen hudby: De institutione musica, učebnice hudby celého středověku (most k otázce 10). **Mapa při čtení:** Řím, Ravenna, Pavia. Vztah Augustin → Boëthius (vliv textem); scéna ve vězení patří cestě, profil ji vypráví kratší s odkazem (plán období, oddíl 8).

### Profil Hildegardy z Bingenu (P6, P7)

Forma podle života: **obrazem a zvukem**. Vize (Scivias a její iluminace), hudba (Ordo virtutum, antifony), lékařství a přírodověda, dopis prelátům z Mohuče o zpěvu (1178), kázání. Hildegarda je plný hlas, ne kuriozita. **Mapa při čtení:** Bermersheim, Disibodenberg, Rupertsberg u Bingenu. Zvuk je odložený (12. 11. 2026): profil zatím drží hudbu slovy a notovým zápisem nebo iluminací, když je k ní ověřená licence.

### Stránka otázky 10 „Proč nás něco dojímá?“ (P6, K2, P8)

- Stránka jen s hlasy lidí se stránkou; otevře otázkou, ne „Představ si…“ (plán období, oddíl 4). Každá možnost úvodního případu má zastánce.
- **Hlasy:** Platón (krása, která táhne výš; hudba vychovává i kazí), Aristotelés (katarze, Poetika), Augustin (zpěv v kostele, který ho dojímá víc, než chce, Vyznání X), Boëthius (hudba jako řád, De institutione musica), Hildegarda (zpěv jako ozvěna ráje, dopis z Mohuče). Místa v díle ověří P6.
- Šablona v K2, texty v P8. Pět nových hlasů roztáhne osu přes 1800 let: krok vypíše rozvržení (`npx vite-node scripts/osa-hlasu-rady.ts`) a R zkontroluje osu na 390 px.

### Hlasy na otázce 3 a vztahy (P7, P8)

- **Otázka 3 Má život smysl?:** Boëthius jako šestý hlas (štěstí, které nejde vzít).
- **Vztahy:** Augustin → Boëthius (vliv textem), Platón a Aristotelés → Boëthius (vliv textem, překlady a komentáře), další jen se zdrojem z P6.
- Nový hlas a nové osoby mění testy (`otazka.spec.ts`, hlavičky, katalog hodin): celé `npm test` hned po přidání.

### Mapa, čas a data (P6, P7)

Místa s rolí a časem pro Mapu při čtení: Boëthius (Řím, Ravenna, Pavia), Hildegarda (Bermersheim, Disibodenberg, Rupertsberg). Události ze životů (`druh: zivot`): Boëthiova poprava, založení Rupertsbergu. Nové kotvy celek nemá (plán období, oddíl 5); P6 jen ověří, že Mapa a čas stránky období snese Pavii a Porýní ve výřezu.

### Rozpis aktivit (plán období › Rozpis aktivit, kostra rozhovor)

Dialog přes celou cestu (nový, K1), Kolo Štěstěny (nová kresba, K2), Spor s Aristotelem. Poslechni si (báseň z Útěchy, Hildegardin zpěv) jen tehdy, když bude zvuk vyřešený; zatím ne. Kostra rozhovor se liší od kostry čtení celku 11 (pravidlo 2). P6 rozpis smí změnit, ne zrušit; R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (`skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** k učení a k řešení problémů (Dialog: obhájit odpověď před Filozofií a změnit ji, když narazí), sociální a personální (co mi zůstane, když přijdu o to, na čem stavím; ohled na druhého, který o něco přišel), komunikativní (Spor: nejsilnější verze Aristotela proti Boëthiovi).
- **Společná aktivita:** Do hodiny ve trojici: jeden je vězeň, druhý Filozofie, třetí Aristotelés; nad současným případem „Co mu zůstalo?“.
- **Jádro** (stačí na hodinu): video, první část Dialogu, Kolo Štěstěny. **Rozšíření:** Spor s Aristotelem, profily, stránka otázky 10.
- **List pro učitele** s Otázkami do hodiny vznikne v P8 (`ucitel/celek-12.md`), s poznámkou k studentovi, který o někoho přišel.
- **Sedm otázek (návrh, P8 a R je doplní):** 1. „Když přijdu o něco, na čem jsem stavěl, nepřijdu tím o sebe.“ 2. viz Kompetence. 3. Do hodiny ve trojici. 4. Úvod řekne, o čem cesta je; na konci se Filozofie zeptá, jestli by vězeň dnes odpověděl jinak než na začátku. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (úvod do filozofie, etika a smysl života; přesné znění P6 dohledá v `docs/plany/kurikulum.md`); stránka otázky 10 slouží estetice. 7. Útěcha je pramen: kdo to píše, kde a v jaké situaci (odsouzený bez soudu, bez knih, které jinak cituje).

## Nad čím jsem váhal

- **Dialog jako celá cesta, nebo jen jeden krok.** Plán období říká celá cesta. Je to dražší blok i scénář, ale bez toho by cesta měla zase kostru antiky. Volím celou cestu s vloženými bloky (Kolo, Spor, Návrat), aby rozhovor nebyl jen klikání dál.
- **Hildegarda bez zvuku.** Zvuk je odložený, a profil, jehož forma je „obrazem a zvukem“, bez zvuku přijde o půlku. Volím profil s obrazem a hudbou slovy; zvuk přibude, až bude vyřešený pro celý atlas. Druhá možnost je odložit Hildegardin profil do vlny medailonků, ale pak by otázka 10 měla hlas bez stránky.
- **Dva profily, ne portrét.** Boëthius by unesl portrét, plán období mu dává profil. Nechávám profil: cesta 12 už vypráví jeho hlavní scénu a portrét by ji opakoval.
- **Stránka otázky 10 v tomto celku.** Je to práce navíc k cestě, ale bez ní nemá Hildegarda kde mluvit a Augustinův hlas na otázce 10 čeká od celku 11.

## Co zůstává na později

- Zvuk: báseň z Útěchy a Hildegardin zpěv (Poslechni si), až bude zvuk vyřešený pro celý atlas.
- Cesta na otázce 10 (v architektuře až v renesanci a osvícenství, cesty 15 a 19).
- Vztah Boëthius → Anselm a Tomáš (celky 13 a 15), Boëthius v rodokmenu scholastiky (celek 15).
- Theodorich, Cassiodorus, Symmachus a Volmar zůstávají jen v textu, do dat nepřijdou.

## Co rozhodnout před prvním krokem

Přesunuto do `docs/plany/celek-12-zaklad.md` (odpovědi autora ze 7. 12. 2026).

## Po P6, K1, K2 a P7 a co rozhodnout po nich

Přesunuto do `docs/plany/celek-12-zaklad.md` (Po P6 a K1 8. 12. 2026 v P7, Po K2 a P7 9. 12. 2026 v P8: plán přerostl 35 kB pro Projekt).

## Po P8 (9. 12. 2026)

**Hotovo.** Atributy: ikony `wheel` a `flames` v `docs/design/atributy-ikony.json` (`npm run ikony`), Boëthius = kolo Štěstěny, Hildegarda = plameny vidění v `lide.yaml`, `cekajiciAtributy` prázdné (souhlas s Co rozhodnout po P7 podle doporučení).

Cesta 12 (`src/content/cesty/kde-je-stesti-kdyz-o-vsechno-prijdu.mdx`, sedm kroků, 2 041 slov, asi 22 minut): 1 Žena v roztrženém rouchu (Dialog `cesta12-navsteva`), 2 Ukaž ránu (`cesta12-rana`), 3 Co je člověk? (`cesta12-clovek`, ukládá jen uzel „Co je člověk?“; dovětek zkrácený podle kroku V), 4 Kolo, které nestojí (Dialog se Štěstěnou `cesta12-stestena`, kresba `cesta12-kolo`, citát II, 1, Dialog `cesta12-v-sobe`), 5 Priamův osud (Spor `cesta12-spor` Boëthius × Aristotelés), 6 Poslední zápas (útočnice s přetrženým vazem, Volba `cesta12-utocnice`, citlivá Volba `cesta12-ty` bez psaní a bez ukládání, řádek pomoci), 7 Co ti zůstalo (Dialog `cesta12-znovu` připomene uloženou odpověď, zastánci k útočnici i ke Sporu, závěr „Odpověz Filozofii podruhé“, Do hodiny). Návrat `cesta12-navrat` (Ukradený účet). Nový druh závěru `zaver: odpoved` (`src/lib/zaver.ts`): Návrat, deník a sebehodnocení mluví o odpovědi. `zacatek` přehledu smí být Dialog s uloženým uzlem (`src/lib/cesty.ts`, kontrola v `ZaverCesty.astro`). Kresba: nové `POPISY_KOLA` a `VYKYVY` (`src/lib/kolo-stesteny.ts`), náhled pro hry v `public/kresby/nahled/KoloStesteny-*.webp`. Vstupy: odkaz v kapitole 04 profilu Boëthia, cesta v Kam dál obou profilů; cesta se sama objeví u otázky 3, v Lidech a na Domů (zbývá 11 cest).

Blok Video: krok 1 má krátký úvod textem; film odpadl (Po V) a značka `{/* V: … */}` je z MDX pryč.

Otázka 10: pět hlasů (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), pět možností (struna drží Boëthius s Platónem, vzpomínka Hildegarda), každý hlas s jedním citátem a prameny, nový úvod a druhý odstavec o filmu a skutečnosti. Otázka 3: šestý hlas Boëthius (`utecha-ii-4-v-sobe`). Citáty v celku: `utecha-ii-4-v-sobe` cesta a otázka 3, `utecha-ii-4-byval-stastny` profil a cesta, `de-musica-i-1` a `hildegarda-dopis-221c` profil a hlas, vše nejvýš dvakrát. Osa hlasů: když úzká osa nemá značku př. n. l., dostane nejstarší stovku př. n. l. o patro výš (`patro: 1` v `src/lib/osa-hlasu.ts`); otázka 10 na 390 px „200 př. n. l. | 1 n. l. | 1000“. Hry: Platónův hlas na otázce 10 má uvozovací větu (`zustalo-data.ts`), Theofrastova karta Kdo to řekl? teď vybírá větu z Poetiky.

List pro učitele `ucitel/celek-12.md` (jádro kroky 1–4, rozšíření, Do hodiny a trojice, citlivé místo s doporučením neprobírat celek bez přípravy se studentem, komu někdo zemřel, co je naše a co z pramene, Návraty navíc, sedm otázek kurikula).

Testy: nový `tests/e2e/cesta12.spec.ts`, cesta 12 v `pruchod.spec.ts` a `navrat.spec.ts`, upravené `otazka.spec.ts` (otázka 3 se šesti hlasy a třemi cestami), `otazka10.spec.ts`, `celek12-profily.spec.ts`, `domu.spec.ts`, `herna-k4.spec.ts`, `tests/data/zustalo.test.ts` a `osa-hlasu.test.ts`; snímek `video-390-den.png` přefocený (o pixel nižší, jinak stejný). `scripts/snimky-cesta.mjs` a `scripts/slova-cesta.mjs` poznají závěr podle oddílu, ne podle slova „pravidlo“. Celé `npm test` (po čtvrtinách) prošlo. Snímky v `Claude outputs/snimky/p8/`.

**Nad čím jsem váhal**

- **Dialog šestkrát v jedné cestě** (kroky 1, 2, 3, dvakrát 4 a 7) proti pravidlu pestrosti „žádný formát víc než dvakrát“. Útěcha je sama rozhovor a plán celku s tím počítal; mezi Dialogy stojí kresba, Spor, dvě Volby a závěr. Šlo by krok 2 udělat jako Úryvek s otázkou.
- **Krok 6 se sportovkyní místo pěti falešných cest ke štěstí:** ty nese myšlenka 2 profilu Boëthia a v cestě by se opakovaly.
- **Odpověď Štěstěny o dobrém jménu** je převyprávěná z II, 2; místo II, 7 (sláva) jsem neověřoval, proto bez citátu.
- **Závěr jako odpověď podruhé**, ne pravidlo: student odpovídá na tutéž otázku jako ve třetím kroku a vidí obě odpovědi vedle sebe. Proto nový druh `odpoved`.
- **Osa hlasů s dvoupatrovými popisky** jen tehdy, když chybí značka př. n. l.; šlo by i zúžit rozsah let, ale pak by Platón stál na kraji.

## Po V (9. 12. 2026)

**Film zrušený.** Návštěva vznikla celá: scénář s volbou mezi částmi (`docs/podklady/film-12-navsteva.md`), návrh bloku Video (`docs/podklady/film-12-navsteva.yaml`), dřevoryt jako `film-0`, dvě části (58,5 a 57 s) namluvené vypravěčem a vlastními hlasy Filozofie a Boëthia (Gemini TTS), titulky. Výroba leží mimo git v `Claude outputs/film-12-video/`. Autor po zhlédnutí rozhodl, že filmy atlas dál nedostává: zůstává jen Augustinovy hrušky v cestě 10 (`docs/rozhodnuti.md`, 9. 12. 2026). Blok `boethius-navsteva` proto nevznikl a z kroku 1 cesty 12 zmizela značka `{/* V: … */}`; krok 1 začíná úvodem textem a Dialogem.

**Co se změnilo mimo plán:** list pro učitele bez filmu, skill `atlas-obdobi` (krok V a film v rozpisu pryč, kontrola plánu hlídá, že plán film nemá), katalog aktivit v `atlas-cesta`, rozpis aktivit středověku (návrhy scén pro celky 12 až 15 pryč), katalog větví (`filmy-osobnosti` zrušená).

**Nad čím jsem váhal:** podklady filmu jsem nesmazal, jen je hlavička označuje jako nepoužité; mazání by bylo nevratné a jsou dobré jako doklad, co film stál. Hlasy postav (pokyn autora 8. 12. 2026) zůstávají v rozhodnutí pro případ, že by se film někdy vrátil.

## Co rozhodnout po P8

Prázdná odpověď znamená souhlas s doporučením.

1. **Dialog šestkrát v cestě 12** jako výjimka z pravidla pestrosti, protože Útěcha je rozhovor. Doporučuji ano; R to posoudí očima studenta.
   Odpověď:

2. **Video do kroku 1** odpadá: autor filmy zrušil 9. 12. 2026 (Po V).

3. **Závěr „Odpověz Filozofii podruhé“** s novým druhem `odpoved` místo pravidla. Doporučuji ano.
   Odpověď:

4. **Na otázce 10 drží možnost „struna“ Boëthius s Platónem** (Platón přes Ústavu III v pramenech hlasu). Doporučuji ano.
   Odpověď:

## Po R (9. 12. 2026)

**Verdikt: po opravách** (`docs/revize/celek-12.md`). Cesta drží historicky i argumentačně, citlivá místa jsou ošetřená, klávesnice a osa hlasů na 390 px bez nálezu, celé `npm test` prošlo.

**Opraveno rovnou:** citát II, 1 v kroku 4 připsaný Štěstěně místo Filozofii; chybějící citát `utecha-ii-2-krivda` doplněn do `zdroje.yaml`; Aristotelés ve Sporu „nebo aspoň ne snadno“ podle EN I, 8; „víc než osm set let“; zpětné vazby v krocích 3, 4 a 7 bez úvodního hodnocení a bez věty, která by po ztrátě blízkého popírala ztrátu; Boëthiův hlas na otázce 10 („středověké školy“) a na otázce 3 („jim nic nebere“).

**Nálezy pro O:** (1) důležité: v kroku 7 nemá možnost „Šance začít něco jiného“ zastánce a dostává protiargument; návrh Aristotelés s EN I, 10, 1101a1–6 (vojevůdce a švec), citát ověřit. (2) důležité: Dialog šestkrát, doporučená výjimka zapsaná do rozhodnutí a pravidla 1. (3)–(5) drobné: návrat po kroku 3 („si myslíš, že tě okradli“), opakování `etika-1153b` v profilu Boëthia a ve Sporu, místo plánu přeložit Aristotela do podkladů.

**Nad čím jsem váhal:** zda Aristotelovu „šanci začít jinak“ opravit hned. Mění zastánce a potřebuje nový citát s ověřeným překladem, proto je to návrh pro O. Šest Dialogů jsem nechal: každý dělá jinou práci a mezi nimi stojí Kolo, Spor a Volba.

## Co rozhodnout po R

Prázdná odpověď znamená souhlas s doporučením.

1. **Aristotelés jako zastánce nového začátku v kroku 7** (EN I, 10, 1101a1–6), protiargument „Jen to nové bude zase stát…“ pryč. Doporučuji ano.
   Odpověď:

2. **Dialog šestkrát jako výjimka** zapsaná do `docs/rozhodnuti.md` a do pravidla 1 v `skills/atlas-cesta/references/aktivity.md` (rozhovor z pramene, mezi Dialogy aspoň dva jiné bloky). Doporučuji ano.
   Odpověď:

3. **Návrat po kroku 3:** „…Proto si myslíš, že ti se vším vzali i tebe.“ místo „…že tě okradli a vyhnali.“ Doporučuji ano.
   Odpověď:

## Po O (10. 12. 2026)

Odpovědi po R zůstaly prázdné, platí doporučení. Celé `npm test` prošlo (kontrola typů 0 chyb, 1 900 jednotkových, 1 024 v prohlížeči; test Přehrát období v `herna-k4` jednou neprošel o rok kvůli časování, samostatně třikrát prošel). Opraveno všech pět nálezů revize (`docs/revize/celek-12.md`):

1. **Nový začátek má zastánce.** EN I, 10, 1101a1–6 ověřeno řecky (PerseusDL, Bywater) a anglicky (W. D. Ross), zapsáno do podkladů › d a jako `etika-1101a` (vlastní převod: vojevůdce s vojskem, které má, švec s kůží, kterou dostal). Krok 7: možnost D má Aristotela a jeho citát místo protiargumentu; zpětná vazba Volby `cesta12-utocnice` dává Aristotelovi za pravdu a Boëthius se jen ptá dál.
2. **Dialog šestkrát** jako výjimka: `docs/rozhodnuti.md` (10. 12. 2026), pravidlo 1 v `skills/atlas-cesta/references/aktivity.md`, poučení v `docs/pouceni/bloky-a-data.md`.
3. **Návrat po kroku 3:** „…Proto si myslíš, že ti se vším vzali i tebe.“
4. **Profil Boëthia, Myšlenka 1:** Aristotelés jednou větou (přátelé a prostředky) a odkaz na krok Poslední zápas; obraz lámání kolem zůstává jen ve Sporu.
5. **Ohlášení překladů:** místo In Peri hermeneias II, Meiser s. 79–80, v podkladech › a i › k; položka v `k-overeni.md` uzavřená s tím, že celé latinské znění Aristotelovy části jsem neviděl, takže text dál jen převypráví.

**Poučení do skillů:** citát v Dialogu dostane ten, kdo ho v prameni říká, a má id v `zdroje.yaml` (`bloky-uvazovani.md`); odpověď bez zastánce nedostane protiargument a zastánce se hledá i u filozofů, kteří v cestě mluví (`soubory.md`). Obojí jednou větou v `docs/pouceni/bloky-a-data.md`.

**Nad čím jsem váhal:** Aristotelés je teď zastáncem dvou možností (A i D). Je to poctivé, protože obojí říká v téže kapitole (ztráta bolí, a přece z toho, co zbylo, dělá dobrý člověk to nejlepší), ale student může zaváhat, kde Aristotelés stojí. Proto u D citát, aby viděl jeho vlastní slova. Celou latinskou větu Boëthiova ohlášení jsem nečetl, jen její konec v citaci; protože text ho jen převypráví, stačí to.

## Co rozhodnout po O

Prázdná odpověď znamená souhlas s doporučením.

1. **Celek 12 je připravený ke schválení.** Doporučuji schválit a v Uzavření sloučit `celek-12` do `main` a poslat na GitHub.
   Odpověď:

2. **Aristotelés u dvou možností kroku 7** (A i D). Doporučuji nechat.
   Odpověď:

## Zadání Uzavření

Opus 5.5 · medium. Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po O (prázdná odpověď = souhlas). Sloučení a push jdou jen s tvým výslovným souhlasem v bodě 1.

```text
Uzavření větve celek-12 (celek 12 „Kde je štěstí, když o všechno přijdu?“). Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po O a Co rozhodnout po O (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude).
1. Když jsem celek schválil: celé npm test po čtvrtinách (awk 'NR%4==k'), pak git switch main, git merge --no-ff celek-12 s českou zprávou, npm run build a git push origin main. Ověř, že workflow Pages doběhl (gh run list --workflow pages.yml) a že https://czempi123.github.io/cesta/kde-je-stesti-kdyz-o-vsechno-prijdu/ se načte. Když jsem neschválil, nic neslučuj a napiš mi, co chybí.
2. Navrhni do účtu změny skillů z větve (skills/atlas-cesta, skills/atlas-obdobi a další, které větev změnila; git diff main...celek-12 --stat -- skills/) nástrojem propose_skills.
3. Plán docs/plany/celek-12.md a docs/plany/celek-12-zaklad.md přesuň do docs/archiv/plany/, zadání Uzavření do docs/archiv/zadani/celek-12.md, v docs/plan-vetve.md označ celek-12 jako hotový a doplň další větev podle pořadí (celek 13 podle docs/plany/stredovek.md). Commit v main, push.
4. V Projektu Claude odeber docs/plany/celek-12.md, nahraj aktualizovaný docs/plan-vetve.md a plán další větve, pokud už existuje.
5. Pak se zastav a napiš mi krátce, co je sloučené a nasazené, a přilož hotový prompt prvního kroku další větve s modelem a úsilím.
```
