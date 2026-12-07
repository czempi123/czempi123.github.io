# Plán větve celek-12: „Kde je štěstí, když o všechno přijdu?“

Celek 12 staví cestu 12 z katalogu (`docs/architektura.md`): Boëthius, nejvyšší úředník krále Theodoricha, sedí ve vězení v Pavii a čeká na popravu. Píše žalozpěvy a k lůžku mu přijde Filozofie. Hlavní otázka je 3 „Má život smysl?“. K cestě patří profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 „Proč nás něco dojímá?“, nový blok Dialog a kresba Kolo Štěstěny. Boëthius i Hildegarda jsou noví v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 12. Větev založena z hlavní větve 7. 12. 2026 v kroku Z12 plánu středověku, po sloučení redesignu (`redesign-v4`, `design-pruchod`).

**Proč teď.** Boëthius stojí v čase hned po Augustinovi (Pavia 524) a Augustina četl. Celek 12 je druhá cesta středověku s jinou stavbou než antika: Útěcha filozofií je sama rozhovor, a proto se tu staví Dialog.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Boëthiova data, místa a vztahy, scéna ve vězení, Útěcha filozofií I až IV s překladem a místem, Aristotelés pro Spor, Hildegarda, hlasy otázky 10, současný případ, náměty scény filmu, scénář Dialogu v osnově, návrh cesty a profilů | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | čeká (zadání níže) |
| V | Film: Claude navrhne dvě až tři scény z podkladů, autor vybere, scénář napíšou spolu, video vyrobí a nahraje autor; pak YAML bloku Video a dva náhledy | Opus 5.5 · medium se skillem `atlas-psani`; video autor | čeká na P6 |
| K1 | Blok Dialog: rozhovor, který se větví, scénář psaný předem (bez AI); student odpovídá volbou, Filozofie reaguje podle volby a rozhovor se vrací do jedné linie; ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká na P6 |
| K2 | Kresba Kolo Štěstěny (student posouvá člověka od obvodu ke středu a výkyvy se zmenšují; jde zastavit a ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová) a šablona stránky otázky 10 se stránkou jen s hlasy | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká na K1 |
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
- **Vstup:** blok Video (scénu vybere autor v kroku V) nebo, když video nebude, krátký Příběh ve vězení v Pavii. Žalozpěv a příchod Filozofie (Útěcha I).
- **Kolo Štěstěny** (Útěcha II): Štěstěna mluví sama za sebe: nic z toho, co ti vzala, nebylo tvoje. Pak soustředné kruhy (IV, 6): kdo je blíž středu, toho kolo méně hází.
- **Spor:** Boëthius × Aristotelés. Aristotelés: bez vnějších dober štěstí není, Priamos (EN I, 10), a kdo říká, že člověk na mučidle je šťastný, jen když je dobrý, mluví nesmysl (EN VII, 13). Boëthius: co ti může vzít Štěstěna, nebylo nikdy štěstí. Každý dostane svůj nejlepší argument.
- **Odlišit od cesty 33** (otázka 3, stoici a to nejhorší) a cesty 8 (Epikúros a strach ze smrti): tam se člověk připravuje na ztrátu předem, tady už o všechno přišel a ptá se, co mu zůstalo. Názvy kroků a první bloky se s nimi neopakují.
- **Současný případ** (návrh pro P6): někdo, komu se přes noc zhroutí to, na čem stavěl (zranění, které ukončí sportovní kariéru; ztracený účet a sledující).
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
   Odpověď:

2. **Spor Boëthius × Aristotelés** (Priamos, EN I, 10, a člověk na mučidle, EN VII, 13)? Doporučuji ano; P6 ověří místa a když nesedí, navrhne jiného protivníka z lidí v datech.
   Odpověď:

3. **Profil Boëthia jako rozhovor** (kapitoly vedené otázkami Filozofie, odpovědi jeho citáty) a **profil Hildegardy obrazem a hudbou slovy, zatím bez zvuku**? Doporučuji ano.
   Odpověď:

4. **Stránka otázky 10 jen s hlasy** (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), bez cesty? Doporučuji ano (bod 4 plánu období).
   Odpověď:

5. **Film:** v kroku V navrhnu dvě až tři scény (návrh z plánu období: Boëthius v cele v Pavii, k lůžku přijde Filozofie, zvrat „Co ti vlastně vzali?“). Doporučuji počkat s výběrem na P6, aby scény stály na ověřených podkladech.
   Odpověď:

6. **Obrázky:** P6 navrhne obraz Boëthia (doporučuji iluminaci z rukopisu Útěchy, třeba Filozofie u vězně nebo kolo Štěstěny) a Hildegardy (iluminace ze Sciviasu nebo Rupertsberský kodex), každý se zdrojem a licencí. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď:

## Zadání P6

Opus 5.5 · high s vyhledáváním. Pusť v novém chatu v Projektu Atlas filozofie.

```text
Krok P6 větve celek-12: podklady celku 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-overeni (a atlas-psani u návrhů textů). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, plán větve docs/plany/celek-12.md (celý, je krátký, i s mými odpověďmi v Co rozhodnout před prvním krokem; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/plany/stredovek-obsah.md oddíly 3 (celek 12), 4 (otázky 3 a 10), 5 a 8, z docs/plany/kurikulum.md výstupy RVP G. Jako vzor tvaru podkladového listu stačí z docs/podklady/celek-11.md nadpisy oddílů (grep -n '^## \|^### ') a jeden oddíl.

1. Založ docs/podklady/celek-12.md a ověř, každé tvrzení se zdrojem a stupněm jistoty, citáty s originálem, českým překladem (vydání, překladatel) a místem v díle:
   a) Boëthius: data narození a smrti, rok a místo popravy (Pavia, ager Calventianus), úřady (konzul 510, magister officiorum), synové konzuly 522, obžaloba (Albinus, dopisy do Konstantinopole), Theodorich; místa s rolí a časem (Řím, Ravenna, Pavia); vztahy s typem a zdrojem: Augustin → Boëthius (vliv textem), Platón a Aristotelés → Boëthius (překlady a komentáře); De institutione musica.
   b) Scéna ve vězení a Útěcha filozofií I až IV: žalozpěv a Múzy, příchod Filozofie a její roztržené roucho (I), Štěstěna a její kolo, „nic z toho nebylo tvoje“ (II), pravé a falešné štěstí (III), soustředné kruhy kolem středu (IV, 6). Ke každému místu český překlad s místem. Navrhni osnovu scénáře Dialogu: kde se Filozofie ptá, co může vězeň odpovědět (tři až čtyři volby na uzel, každá s odpovědí Filozofie a důvodem) a kde se rozhovor vrací do jedné linie. Odvoď z toho požadavky na blok Dialog pro K1 (počet uzlů, větvení, návrat, co se ukládá a co ne).
   c) Kolo Štěstěny pro kresbu K2: přesné obrazy a místa (II, 1–2; IV, 6), co se má hýbat a co student posouvá, text pod kresbou.
   d) Spor Boëthius × Aristotelés: Etika Níkomachova I, 10 (Priamos) a VII, 13 (člověk na mučidle, štěstí potřebuje i vnější dobra), český překlad (Antonín Kříž, případně novější) a místo; nejsilnější verze obou stran. Když místa nesedí, navrhni jiného protivníka z lidí v datech.
   e) Hildegarda z Bingenu: data, místa s rolí a časem (Bermersheim, Disibodenberg, Rupertsberg u Bingenu), vize (Scivias), hudba (Symphonia, Ordo virtutum), dopis prelátům z Mohuče o zpěvu (1178) s překladem a místem, svatořečení a učitelka církve (2012) jen jako fakt. Co z toho nese profil a co hlas na otázce 10.
   f) Hlasy na otázce 10 „Proč nás něco dojímá?“: Platón (Ústava III a X, Symposion), Aristotelés (Poetika 6, katarze; Politika VIII o hudbě), Augustin (Vyznání X, 33, zpěv v kostele), Boëthius (De institutione musica I, 1), Hildegarda (dopis z Mohuče). Každý s citátem, překladem a místem; návrh úvodního případu stránky, kde má každá možnost zastánce.
   g) Současný případ (zhroucení toho, na čem člověk stavěl: zranění, které ukončí sportovní kariéru; ztracený účet a sledující) s ohledem na studenta, který o někoho přišel, a na toho, komu je zle: co na první obrazovce nesmí zaznít a kde Volba bez pole na psaní.
   h) Náměty scény pro film (krok V): dvě až tři scény se zvratem a rozuzlením, ze skutečných faktů, bez vymyšlených výroků.
   i) Návrh kapitol profilu Boëthia jako rozhovoru a profilu Hildegardy obrazem, místo, rok a nálada kapitol pro Mapu při čtení; návrh obrázků Boëthia a Hildegardy se zdrojem a licencí (nic nestahuj).
   j) Události ze životů (druh: zivot) a návrh dat obou osob pro lide.yaml, mista.yaml, vztahy.yaml a zdroje.yaml (jen návrh v podkladech, do dat nic nezapisuj).
   k) Co z oddílu 8 plánu období platí pro celek 12 a co je sporné do docs/podklady/k-overeni.md.

2. Do plánu větve přidej oddíl Po P6 (co je hotové, nad čím jsi váhal, co by šlo jinak), uprav tabulku kroků a případně Obsah větve, přidej Co rozhodnout po P6 (výběr obrázků se souhlasem ke stažení, výběr scény filmu) a zadání dalšího kroku (V, pak K1) v plném znění. Provedené zadání P6 přesuň do docs/archiv/zadani/celek-12.md.

3. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.

4. Pak se zastav a napiš mi krátce, co podklady přinesly, nad čím jsi váhal a co rozhodnout; přilož hotový prompt dalšího kroku s modelem a úsilím.
```
