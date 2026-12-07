# Plán větve celek-12: „Kde je štěstí, když o všechno přijdu?“

Celek 12 staví cestu 12 z katalogu (`docs/architektura.md`): Boëthius, nejvyšší úředník krále Theodoricha, sedí ve vězení v Pavii a čeká na popravu. Píše žalozpěvy a k lůžku mu přijde Filozofie. Hlavní otázka je 3 „Má život smysl?“. K cestě patří profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 „Proč nás něco dojímá?“, nový blok Dialog a kresba Kolo Štěstěny. Boëthius i Hildegarda jsou noví v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 12. Větev založena z hlavní větve 7. 12. 2026 v kroku Z12 plánu středověku, po sloučení redesignu (`redesign-v4`, `design-pruchod`).

**Proč teď.** Boëthius stojí v čase hned po Augustinovi (Pavia 524) a Augustina četl. Celek 12 je druhá cesta středověku s jinou stavbou než antika: Útěcha filozofií je sama rozhovor, a proto se tu staví Dialog.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Boëthiova data, místa a vztahy, scéna ve vězení, Útěcha filozofií I až IV s překladem a místem, Aristotelés pro Spor, Hildegarda, hlasy otázky 10, současný případ, náměty scény filmu, scénář Dialogu v osnově, návrh cesty a profilů | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 7. 12. 2026 (`docs/podklady/celek-12.md`) |
| V | Film: Claude navrhne dvě až tři scény z podkladů, autor vybere, scénář napíšou spolu, video vyrobí a nahraje autor; pak YAML bloku Video a dva náhledy | Opus 5.5 · medium se skillem `atlas-psani`; video autor | čeká na výběr scény (zadání níže) |
| K1 | Blok Dialog: rozhovor, který se větví, scénář psaný předem (bez AI); student odpovídá volbou, Filozofie reaguje podle volby a rozhovor se vrací do jedné linie; ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 7. 12. 2026 (dílna, Po K1) |
| K2 | Kresba Kolo Štěstěny (student posouvá člověka od obvodu ke středu a výkyvy se zmenšují; jde zastavit a ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová) a šablona stránky otázky 10 se stránkou jen s hlasy | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká (zadání níže) |
| P7 | Boëthius a Hildegarda do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi`), profil Boëthia jako rozhovor, profil Hildegardy obrazem a zvukem, Mapa při čtení s místy kapitol, nálada stránky podle uvážení | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | čeká na K2 |
| P8 | Cesta 12 jako Dialog s Filozofií, Kolem Štěstěny, Sporem a Návratem, blok Video; stránka otázky 10 a hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy; hlas Boëthia na otázce 3; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká na P7 |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů nástrojem `propose_skills`, plán a zadání do archivu | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí**

- **Podklady před vším**, i před blokem: K1 potřebuje skutečný rozhovor z Útěchy (kdo se ptá, co vězeň odpovídá, kde se Filozofie vrací), aby se Dialog nestavěl na vymyšleném scénáři. Stejně tak K2 potřebuje přesné místo kola (II) a kruhů (IV, 6).
- **Film hned po podkladech:** autor ho vyrábí sám a souběžně s K1 a K2, takže do P8 bývá hotový. Když nebude, vloží ho krátký krok před R (Tvar plánu, bod 9).
- **Bloky a šablony před texty:** Dialog v K1, kresba a šablona otázky 10 v K2, pak teprve profily a cesta. Dialog je větší než Úryvek s otázkou, proto má krok sám.
- **Data v P7 spolu s profily:** místa s časem a vztahy vycházejí ze stejných podkladů jako kapitoly. Hlasy na otázce 10 potřebují Boëthia a Hildegardu v datech, proto stránka otázky 10 až v P8.
- **Stránka otázky 10 v P8 s cestou**, ne samostatně: hlas Boëthia na otázce 10 (hudba) a na otázce 3 (štěstí) se píší z téhož čtení a mají se nepřekrývat.

## Co už atlas má (7. 12. 2026)

Výpis z repozitáře:

- **Z celku 11:** Úryvek s otázkou (`src/components/ostrovy/Uryvek.svelte`, `bloky/Uryvek.astro`), Řetěz, Volba bez ukládání do deníku (`ukladat: false`, ukázka `dilna-volba-bez-ukladani.yaml`), Mapa při čtení a nálada stránky u portrétů a profilů (`osobnost/MapaPriCteni.astro`, `osobnost/NaladaStranky.astro`, `src/lib/mapa-pri-cteni.ts`, místo, rok a nálada kapitoly v `src/lib/osobnost-schema.ts`), pole `zaver` v přehledu cesty (věta na odchod). Stránka období Středověk (`src/content/obdobi/stredovek.mdx`) a křesťanství (`src/content/nabozenstvi/krestanstvi.mdx`, pole `nabozenstvi` u osoby, `LideTradice.astro`).
- **Video:** `bloky/Video.astro`, `ostrovy/Video.svelte`, vzor `src/content/bloky/augustin-hrusky.yaml`; náhledy v `zdroje.yaml`.
- **Kresby s pohybem:** společný rám `ostrovy/Kresba.svelte` (zastavení, stav omezeného pohybu, popis pro čtečky, styl koláže z papíru; global.css › Kresba s pohybem). Kolo Štěstěny bude další kresba v tomto rámu.
- **Bloky** (`src/components/bloky/`): mimo jiné Příběh, Volba, Odkryj, Roztřiď, Spor, Slož argument, Kdo by to řekl?, Najdi slabé místo, Tipni si, Páry, Do hodiny, Návrat, Závěr cesty, Úryvek. **Dialog chybí.**
- **Otázky:** `ma-zivot-smysl.mdx` (otázka 3, pět hlasů; cesty 8 „Proč se bát smrti?“ a 33 „Co když přijde to nejhorší?“), `proc-nas-neco-dojima.md` (otázka 10, jen záhlaví: číslo, otázka, disciplína).
- **Lidé:** Platón, Aristotelés (portréty, EN v `zdroje.yaml`: `aristoteles-etika`, `aristoteles-etika-i-6`, `aristoteles-etika-vii` a další), Augustin (portrét). Boëthius ani Hildegarda v datech nejsou.
- **Redesign** (`redesign-v4`, sloučený 7. 12. 2026): nový blok a kresba vznikají rovnou ve stylu redesignu (`docs/design.md`, tokeny v `src/styles/`).

## Obsah větve

### Cesta 12 „Kde je štěstí, když o všechno přijdu?“ (P6, K1, K2, P8)

- **Stavba je rozhovor:** celá cesta je Dialog. Student je vězeň a Filozofie se ho ptá; jeho volby mění, co odpoví, a rozhovor se vrací do jedné linie (scénář předem, bez AI). Do rozhovoru jsou vložené Kolo Štěstěny, Spor a Návrat.
- **Vstup:** blok Video (scénu vybere autor v kroku V) nebo, když video nebude, krátký Příběh ve vězení u Pavie. Žalozpěv a příchod Filozofie (Útěcha I). Doporučená scéna filmu: „Návštěva“ (podklady, oddíl h).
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

Dialog přes celou cestu (nový, K1), Kolo Štěstěny (nová kresba, K2), Spor s Aristotelem, blok Video (krok V). Poslechni si (báseň z Útěchy, Hildegardin zpěv) jen tehdy, když bude zvuk vyřešený; zatím ne. Kostra rozhovor se liší od kostry čtení celku 11 (pravidlo 2). P6 rozpis smí změnit, ne zrušit; R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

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

Prázdná odpověď znamená souhlas s doporučením. U bodu 6 ne.

1. **Celá cesta 12 jako Dialog** s vloženým Kolem Štěstěny, Sporem a Návratem? Doporučuji ano (plán období, kostra rozhovor).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

2. **Spor Boëthius × Aristotelés** (Priamos, EN I, 10, a člověk na mučidle, EN VII, 13)? Doporučuji ano; P6 ověří místa a když nesedí, navrhne jiného protivníka z lidí v datech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

3. **Profil Boëthia jako rozhovor** (kapitoly vedené otázkami Filozofie, odpovědi jeho citáty) a **profil Hildegardy obrazem a hudbou slovy, zatím bez zvuku**? Doporučuji ano.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

4. **Stránka otázky 10 jen s hlasy** (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), bez cesty? Doporučuji ano (bod 4 plánu období).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

5. **Film:** v kroku V navrhnu dvě až tři scény (návrh z plánu období: Boëthius v cele v Pavii, k lůžku přijde Filozofie, zvrat „Co ti vlastně vzali?“). Doporučuji počkat s výběrem na P6, aby scény stály na ověřených podkladech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

6. **Obrázky:** P6 navrhne obraz Boëthia (doporučuji iluminaci z rukopisu Útěchy, třeba Filozofie u vězně nebo kolo Štěstěny) a Hildegardy (iluminace ze Sciviasu nebo Rupertsberský kodex), každý se zdrojem a licencí. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď: (prázdná, 7. 12. 2026; souhlas ke stažení nedán, nic se nestahovalo; návrh v Co rozhodnout po P6)

## Po P6 (7. 12. 2026)

**Hotovo.** Podkladový list `docs/podklady/celek-12.md`, oddíly a až k: Boëthius (data, úřady, obžaloba, vězení a poprava podle kroniky Anonymus Valesianus, místa, vztahy), Útěcha I až IV latinsky s 26 místy a vlastními převody, osnova scénáře Dialogu (sedm kroků, uzly s volbami, odpověďmi a návraty) a z ní devět požadavků na blok pro K1, Kolo Štěstěny pro K2 s textem pod kresbou, Spor s Aristotelem (místa v řečtině sedí, citáty už jsou v datech), Hildegarda a dopis do Mohuče latinsky (PL 197), hlasy otázky 10 s citáty v originále a úvodní případ stránky, současný případ s citlivými místy, tři náměty filmu, kapitoly obou profilů s místem, rokem a náladou, pět obrázků s licencí (nic nestaženo), návrh dat (`lide`, `mista`, `vztahy`, `udalosti`, `zdroje`). Sporné věci v `docs/podklady/k-overeni.md` › Celek 12, poučení v `skills/atlas-overeni/references/pasti-overeni.md`.

**Co podklady změnily proti plánu**

- **Vězení „u Pavie“, ne „v Pavii“:** kronika klade vazbu a popravu na statek ager Calventianus u Pavie; rozsudek vynesl prefekt v Ticinu bez slyšení.
- **Rok smrti je sporný** (524, 525, 526): ve studentském textu „kolem roku 525“.
- **Kruhy ve IV, 6 jsou o osudu a Bohu, ne o Štěstěně.** Kresba je spojí, ale text pod ní řekne, že pro Boëthia je střed Bůh, a zeptá se studenta, co je střed pro něj.
- **„Nic z toho nebylo tvoje“** platí v Útěše pro bohatství a pocty. Filozofie sama řadí rodinu mimo Štěstěnu („kotvy drží“, II, p4) a přátele nazve nejcennějším bohatstvím (II, p8). Tím má scénář pevnou hranici pro studenta, který o někoho přišel.
- **Útěcha I, p6 je hotový výslech** („Co je člověk?“ – „Rozumný a smrtelný živočich.“ – „A nic jiného?“): krok 3 Dialogu stojí na skutečném textu, ne na vymyšleném scénáři.
- **První báseň obsahuje přání smrti** (I, báseň 1, 13–16): do cesty ani filmu nepatří.
- **Hildegardin dopis má větu přímo k otázce 10:** píseň člověka dojme, protože si duše vzpomene na nebeskou harmonii, „duše je totiž souzvučná“ (PL 197, 221C).
- **Kurikulum, otázka 6:** cesta 12 slouží výstupu RVP G 2 (směry a jejich odpovědi na tutéž otázku: Aristotelés × Boëthius), stránka otázky 10 výstupu 1 (filozofie a umění).

**Nad čím jsem váhal**

- **Vlastní převody, ne Bahník.** Český překlad Útěchy jsem neměl v ruce; atlas má převody vlastní i u Aristotela a Augustina. Kdybys chtěl publikovaný překlad, je potřeba výtisk Bahníkova vydání (Vyšehrad 2012).
- **Dialog po krocích, ne jeden velký.** Jeden blok na krok s jedním až třemi uzly a uložením jen jednoho uzlu pro závěr. Jeden rozhovor přes celou cestu by potřeboval stav přes stránky; nestojí to za to.
- **Hlavní případ sportovní, účet jako nový případ.** Sport nese ztrátu role a budoucnosti bez ztráty člověka; účet se sledujícími je doslova Štěstěnina sláva. Šlo by to i obráceně.
- **Hildegardin atribut** (zeleň, viriditas) jsem v přečtených zdrojích nedoložil; P7 ho doloží, nebo vezme souzvučnou duši.

**Co by šlo jinak.** Film ze scény 2 (věta před králem) je dramatičtější, ale nevede do Dialogu a stojí na stranické kronice. Spor mohl mít Epikúra, jenže ten nese cestu 8.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázky ke stažení** (podklady, oddíl i): Boëthius = Filozofie u vězně, Bayerische Staatsbibliothek Clm 2599, f. 106v, asi 1200 (`Boethius-philosophia-bsb-cod-lat-2599-f106v-c1200.jpg`, Wikimedia Commons, volné dílo, 1267 × 1796 px, 751 kB); Hildegarda = vidění a písař z Rupertsberského kodexu Sciviasu (`Hildegard_von_Bingen.jpg`, Commons, volné dílo, 1354 × 1980 px, 1,08 MB). Záloha: Glasgow MS Hunter 374 (1385, 263 kB) a „Vesmírný člověk“ z Liber divinorum operum (490 kB). **Stáhnout smím až s tvým výslovným souhlasem; prázdná odpověď tady souhlas není.**
   Odpověď: ano, obojí stáhnout (autor ve vlákně P6, 7. 12. 2026; staženo v commitu 5710875). (7. 12. 2026) „obrázky můžeš stáhnout“. Staženy oba doporučené, zmenšené na 1280 px: `public/obrazky/boethius-filozofie-bsb.jpg` a `public/obrazky/hildegarda-scivias.jpg`, s licencí v `src/data/zdroje.yaml › obrazky` (`boethius-filozofie-bsb`, `hildegarda-scivias`). Zálohy se nestahovaly.

2. **Scéna filmu:** doporučuji „Návštěvu“ (vězeň píše žalozpěv, přijde Filozofie v roztrženém rouchu, osuší mu oči, „Poznáváš mě? Proč mlčíš?“, zvrat: neví, co je člověk) se třemi záběry ze dne, kdy byli oba synové konzuly. Další dvě scény jsou v podkladech (oddíl h).
   Odpověď:

3. **Hlavní současný případ:** sportovkyně s přetrženým vazem (krok 6), napadený účet jako nový případ. Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

4. **Dialog po krocích** (jeden blok na krok, jeden až tři uzly, ukládá se jen jeden uzel pro závěr). Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

5. **Vlastní převody Útěchy** místo publikovaného překladu. Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

## Po K1 (7. 12. 2026)

**Hotovo.** Blok Dialog (`<Dialog id="…" />`, druh `dialog`, nadtitulek „Rozhovor“): schéma `BlokDialog` v `src/lib/bloky-schema.ts`, logika `src/lib/dialog.ts` (stav, přepis, zápis), ostrov `src/components/ostrovy/Dialog.svelte`, obal `src/components/bloky/Dialog.astro`. Všech devět požadavků z podkladů (oddíl b): uzel s mluvčím jménem, replika nebo citát s místem, 2 až 4 volby; odpověď s nepovinným „Proč:“; návrat do jedné linie; jeden doplněk u volby („A nic jiného?“); 1 až 3 uzly; další uzel až po volbě, přepis zůstává, „Odpovědět jinak“ u každého uzlu; ukládá se jen uzel s `ukladat: true` (nejvýš jeden v bloku) a `pripomen` ukáže uloženou odpověď z dřívějšího bloku; žádné pole na psaní ani animace; skupina tlačítek, fokus na novou repliku, `role="log"` s `aria-live="polite"`, bez pohybu. V dílně dvě ukázky: `dilna-dialog` (kroky 1 a 3 osnovy: Návštěva, řád světa, Co je člověk?) a `dilna-dialog-zaver` (krok 7, připomene odpověď na „Co je člověk?“). Testy `tests/data/dialog.test.ts` a `tests/e2e/dialog.spec.ts` (obě šířky a režimy s axe, volba, návrat, doplněk, Odpovědět jinak, Začít znovu, klávesnice, deník jen z označeného uzlu). Dialog znají i `pruchod.spec.ts`, `scripts/slova-cesta.mjs` a `scripts/snimky-cesta.mjs`. Pravidla psaní v `skills/atlas-cesta/references/bloky-uvazovani.md` › Dialog, rozhodnutí v `docs/rozhodnuti.md`, řádek v `docs/design.md`. Snímky v `Claude outputs/snimky/k1/`.

**Nad čím jsem váhal**

- **Po obnovení stránky začíná rozhovor znovu.** Uložit postup by znamenalo dát do deníku (stav bloku) i neoznačené volby, a ty tam podle požadavku 6 nepatří. Uložený zápis označeného uzlu zůstává a závěr ho najde. Jde to i jinak: stav jen v `sessionStorage`, aby rozhovor vydržel obnovení, ale ne zavření okna.
- **Ukládá se „Co je člověk?“ (3.2), ne „Poznáváš mě?“ (1.1).** Odpověď na 3.2 je obsahová a závěr „Odpověděl bys dnes jinak?“ s ní dává smysl; na 1.1 se dá odpovědět jen „nevím, kdo jsi“.
- **Přepis jako scénář hry**, ne bubliny chatu: chat by sváděl číst Filozofii jako AI. Opakovaný mluvčí stojí na papíře jednou, čtečka ho slyší pokaždé.
- **Místo citátu „Útěcha filozofií I, 2“** bez rozlišení prózy a básně (podklady píšou „I, p2“). Báseň v cestě nebude citovaná; kdyby byla, dopíše se „báseň“.
- **Pracovní repliky ukázky jsou převyprávění** z tabulky míst a osnovy, s citáty č. 7, 8, 12 a 23. Bloky čekají na pramen `boethius-utecha` v datech (P7), proto mají `kOvereni` a smějí být jen v dílně. Do cesty je P8 přepíše skillem `atlas-psani` a rozdělí po krocích.

**Co by šlo jinak.** Kresba mezi uzly jako slot v bloku (požadavek 9): zvolil jsem doporučení P6, dva Dialogy s kresbou mezi nimi. Doplněk se dá zobecnit na víc úrovní, ale osnova ho potřebuje jen jednou.

## Co rozhodnout po K1

Prázdná odpověď znamená souhlas s doporučením.

1. **Rozhovor po obnovení stránky začíná znovu** (nic neoznačeného v deníku). Doporučuji ano.
   Odpověď:

2. **Do deníku jde odpověď na „Co je člověk?“** (uzel 3.2) a závěr cesty ji připomene. Doporučuji ano.
   Odpověď:

## Zadání V

Opus 5.5 · medium se skillem `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až vybereš scénu (Co rozhodnout po P6, bod 2). Video vyrábíš a nahráváš ty; krok jde souběžně s K1.

```text
Krok V větve celek-12: film k cestě 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti, kromě vzoru níže.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly h (náměty filmu), b (místa Útěchy 1–12 a 15–16) a g (co nesmí zaznít). Jako vzor bloku Video stačí src/content/bloky/augustin-hrusky.yaml a nadpisy docs/podklady/film-0-hrusky.md (grep -n '^## ').

1. Podle scény, kterou jsem vybral (bez odpovědi platí doporučená „Návštěva“ se třemi záběry ze dne konzulátu synů), napiš scénář: obrazy po záběrech, titulky a mluvené slovo, místo pro odhad mezi částmi (otázka a tři až čtyři možnosti, každá se zpětnou vazbou s důvodem). Přímá řeč jen z pramene (Útěcha podle podkladů, oddíl b), vše ostatní popis; vyprávěj jako „Boëthius napsal, že…“, kde jde o scénu z jeho knihy. Žádné přání smrti (I, báseň 1, 13–16), žádný způsob popravy. Délka do tří minut.
2. Scénář zapiš do docs/podklady/film-12-navsteva.md (tvar jako film-0-hrusky.md) a pošli mi ho ve vlákně. Počkej, až ho upravím a video vyrobím a nahraju; mezitím připrav YAML bloku Video src/content/bloky/boethius-navsteva.yaml s prázdným id videa a dva náhledy jako návrh (popis obrázku, nic nestahuj).
3. Až pošlu id videa, doplň ho, zkontroluj blok v dílně (npm run dev, restart náhledu podle CLAUDE.md), na 390 a 1440 px ve světlém i tmavém režimu, a pusť dotčené testy.
4. Do plánu větve přidej oddíl Po V, uprav tabulku kroků a zadání V přesuň do docs/archiv/zadani/celek-12.md. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
5. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož hotový prompt dalšího kroku s modelem a úsilím.
```

## Zadání K2

Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`. Pusť v novém chatu v Projektu Atlas filozofie; souběžně smí běžet jen V.

```text
Krok K2 větve celek-12: kresba Kolo Štěstěny a šablona stránky otázky 10 „Proč nás něco dojímá?“ se stránkou jen s hlasy. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-komponenta (a atlas-psani u textů kresby). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Obsah větve (Cesta 12 a Stránka otázky 10), Po K1 a Co rozhodnout po K1 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíl c (Kolo Štěstěny), v oddílu b tabulku míst č. 14, 16, 20 a 26 a odstavec Pozor na kruhy, z oddílu f jen úvodní případ a seznam hlasů, z docs/plany/stredovek-obsah.md řádek Otázka 10 v oddílu 4. Ze skillu atlas-komponenta vzor-komponenty.md › Kresba s pohybem a caste-pasti.md. Jako vzor kresby s posuvníkem stačí src/components/ostrovy/JeskyneVen.svelte a KdeJeStred.svelte, jako vzor stránky otázky src/pages/otazka/ a jedna hotová otázka v src/content/otazky/.

1. Kresba Kolo Štěstěny na rámu Kresba.svelte (ostrov src/components/ostrovy/KoloStesteny.svelte, obal bloky/KoloStesteny.astro, texty a geometrie v src/lib/kolo-stesteny.ts s testem): kolo s paprsky se pomalu otáčí, postavička na obvodu jezdí nahoru a dolů; student ji posouvá po paprsku ke středu posuvníkem (input range s aria-valuetext, šipky po čtvrtinách poloměru) a výkyv se zmenšuje úměrně vzdálenosti, ve středu se jen otáčí. Zastavit kolo / Pustit; stav omezeného pohybu a zastavená kresba: tři nehybné postavičky na jednom paprsku (obvod, půl, střed) se svislou šipkou délky výkyvu. Koláž z tokenů kresby (k-list, k-pp, k-tuzka, tři tóny světla), popisky do tří slov. Text pod kresbou pracovně podle podkladů › c (střed je pro Boëthia Bůh, otázka „Co je střed pro tebe?“); P8 ho dopíše. Než kresbu popíšeš jako hotovou, pošli mi ve vlákně snímek pohybu a stavu omezeného pohybu (autor ji vidí dřív, než je hotová) a pokračuj se šablonou.
2. Šablona stránky otázky 10 se stránkou jen s hlasy (bez cesty): co šablona otázky potřebuje, aby stránka stála jen s hlasy lidí se stránkou a úvodní případ otevřel otázkou, ne „Představ si…“, a každá možnost úvodního případu měla zastánce (kontrola při sestavení). Texty a hlasy napíše P8; kde šablona text vyžaduje, napiš jen pracovní znění podle podkladů › f a v Po K2 ho vyjmenuj. Hlasy Boëthia a Hildegardy čekají na data (P7): stránka v K2 může stát v dílně nebo s hlasy, které v datech už jsou; zvol a napiš proč. Rozvržení osy hlasů vypiš (npx vite-node scripts/osa-hlasu-rady.ts).
3. Ukázka kresby v dílně (src/pages/dilna/), testy v Playwrightu (pohyb běží a jde zastavit, posuvník klávesnicí, omezený pohyb, popisky se nepřekrývají, axe, obě šířky a režimy) a test dat; snímky 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-prvek.mjs, POHYB=1 a POSUVNIK=n), prohlédni je. Po přidání bloku restartuj náhled podle CLAUDE.md.
4. Nová poučení do referencí skillů (atlas-komponenta, atlas-cesta) a jednou větou do docs/pouceni/bloky-a-data.md se značkou domova; řádek do docs/design.md, zásadní volbu do docs/rozhodnuti.md.
5. Do plánu větve přidej oddíl Po K2 (co je hotové, nad čím jsi váhal, co by šlo jinak) a Co rozhodnout po K2, uprav tabulku kroků, přidej zadání P7 v plném znění (Boëthius a Hildegarda do dat podle podkladů › j a Co rozhodnout po P6, profil Boëthia jako rozhovor, profil Hildegardy obrazem, Mapa při čtení; Opus 5.5 · high, skilly atlas-data, atlas-osobnost a atlas-psani) a zadání K2 přesuň do docs/archiv/zadani/celek-12.md. Dotčené testy, pak celé npm test po částech. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
6. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož snímky a hotový prompt dalšího kroku (P7) s modelem a úsilím.
```
