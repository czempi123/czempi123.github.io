# Plán větve celek-13: „Může rozum dokázat Boha?“

Celek 13 staví cestu 9 z katalogu (`docs/architektura.md`, Katalog cest): Anselm hledá jediný argument, který by sám stačil, a najde ho v Proslogionu (1077–1078). Mnich Gaunilo mu odpoví dokonalým ostrovem. Hlavní otázka je 9 „Je Bůh?“, která dostane stránku. K cestě patří profily Anselma z Canterbury a Viléma Ockhama a portrét Tomáše Akvinského. Všichni tři jsou v datech noví (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 13. Větev založena z hlavní větve 10. 12. 2026, souběžně s krokem O celku 12, který běží ve větvi `celek-12`.

**Proč teď.** Anselm (1078) stojí v pořadí podle doby příběhu hned po Boëthiovi (524) a Augustina četl. Celek 13 je třetí cesta středověku a nese kostru argument: po čtení (celek 11) a rozhovoru (celek 12) tu student sám skládá a boří důkaz.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Anselm (scéna v Becu, Proslogion 2 až 4, Gaunilo a Anselmova odpověď), Tomáš (Summa I, q. 2, pět cest, odmítnutí důkazu z pojmu, vězení v Roccasecce, „sláma“ 1273), Ockham (břitva v jeho vlastních slovech, co rozum o Bohu dokázat neumí, univerzálie, útěk z Avignonu 1328), Avicenna jako třetí cesta, hlasy otázky 9 a hlas Ockhama na otázce 6, data, místa a vztahy, současný případ, zastánci, návrh cesty, profilů a portrétu, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 10. 12. 2026 (`docs/podklady/celek-13.md` a dvě části) |
| K1 | Blok Článek (námitka a odpověď): student nejdřív sám odpoví na námitku, pak odkryje Tomášovo „Naproti tomu“ a „Odpovídám“ a nakonec jeho odpověď na svou námitku; pro portrét Tomáše a jeden krok cesty; dílna, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 10. 12. 2026 (Po K1) |
| K2 | Hračka Břitva (Ockham: student škrtá z vysvětlení předpoklady navíc a vidí, co z něj zbude; jde zastavit, autor ji vidí dřív, než je hotová), Slož argument podruhé s ostrovem (totéž znovu, vyměněná slova zvýrazněná; buď druhá instance, nebo volba v bloku, rozhodne K2), šablona stránky otázky 9 s cestou | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 12. 12. 2026 (Po K2) |
| Sloučení | Hlavní větev do `celek-13` po uzavření celku 12 (Boëthius, Dialog, Kolo Štěstěny a otázka 10 v datech a kódu) | Opus 5.5 · medium | hotovo 12. 12. 2026 (Po Sloučení) |
| P7a | Anselm, Tomáš a Ockham do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [krestanstvi]`), profil Anselma, profil Ockhama, Mapa při čtení | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 13. 12. 2026 (Po P7a) |
| P7b | Portrét Tomáše Akvinského ve formě námitky a odpovědi (blok Článek z K1), s hračkou a bez nálady stránky | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | na řadě (zadání níže) |
| P8 | Cesta 9 se dvěma Slož argument, Najdi slabé místo, Břitvou a Sporem Anselm × Tomáš; stránka otázky 9 s hlasy; hlas Ockhama na otázce 6; odkaz z Co je náboženství? zpět; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; čtení očima věřícího i nevěřícího, kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů nástrojem `propose_skills`, plán a zadání do archivu | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí**

- **Podklady před vším:** blok Článek potřebuje skutečný tvar Tomášova článku (námitky, Naproti tomu, Odpovídám, odpovědi na námitky) z ověřeného místa Summy, Břitva skutečnou Ockhamovu formulaci, ne zlidovělou větu.
- **P6, K1 a K2 jdou hned, ještě před koncem celku 12.** Podklady jsou jen dokument v `docs/podklady/` a bloky vznikají v dílně, takže se s větví `celek-12` nepotkají. Data osob a stránky ale navazují na Boëthia (vztahy Boëthius → Anselm a Tomáš) a na šablony z celku 12, proto před P7a přijde sloučení hlavní větve.
- **Bloky a šablony před texty**, jako v celcích 11 a 12. Článek má krok sám, protože nese celý portrét.
- **Portrét zvlášť od profilů:** Tomáš je jediný portrét celku a nejdelší stránka; v jednom kroku se dvěma profily by se zkrátil.
- **Stránka otázky 9 v P8 s cestou:** hlasy Anselma a Tomáše na otázce 9 a jejich kroky v cestě se píšou z téhož čtení a nemají se opakovat.

## Co už atlas má (10. 12. 2026)

Z hlavní větve (výpis `src/`):

- **Lidé:** 51; ze středověku jen Augustin. Na otázku 9 už jsou v datech Xenofanés a Epikúros, Aristotelés jako zdroj Tomáše. Boëthius a Hildegarda přibudou sloučením celku 12.
- **Otázka 9:** `src/content/otazky/je-buh.md` je jen záhlaví bez stránky; Co je náboženství? na ni čeká. Stránku otázky jen s hlasy přináší celek 12 (otázka 10); otázka 9 dostane stránku s cestou.
- **Bloky:** Slož argument (`SlozArgument.astro`, YAML `druh: argument`, vzor `src/content/bloky/cesta8-argument.yaml`; výměnu slova zatím neumí), Najdi slabé místo, Tipni si, Úryvek s otázkou, Spor, Kdo je na tvé straně, Návrat. Dialog a Kolo Štěstěny přijdou sloučením celku 12.
- **Prvky stránek osob:** Mapa při čtení, Přehrát život, Dva životy, Kdo žil dřív?, osa hlasů. Nálada stránky jen u Augustina (rozhodnutí autora 8. 12. 2026: jen tam, kde nese příběh osoby).
- **Tradice:** křesťanství `/nabozenstvi/krestanstvi/` (celek 11), judaismus.
- **Závěry cest:** jedenáct cest končí pravidlem, cesta 10 větou na odchod (`grep -rho '<ZaverCesty[^>]*' src/content/cesty`).

## Obsah větve

### Cesta 9 „Může rozum dokázat Boha?“ (P6, K2, P8)

- **Kostra argument** (plán období › Rozpis aktivit): student skládá důkaz, pak tentýž důkaz s ostrovem, a hledá, kde se oba liší. Kostra se liší od rozhovoru celku 12 (pravidlo pestrosti 2).
- **Vstup:** Anselm v klášteře v Becu hledá jediný argument, který by sám stačil. Myšlenka ho pronásleduje, chce ji zahnat jako pokušení, a pak ji najde (Eadmerův životopis, ověří P6). Do 120 slov první čin (pravidlo 7).
- **Slož argument dvakrát:** Anselmův důkaz z Proslogionu 2 a pak tytéž premisy s dokonalým ostrovem (Gaunilo, Za pošetilce 6). Totéž znovu po výkladu (pravidlo 12). Najdi slabé místo: klepni na premisu, kterou odmítáš, a uvidíš, kdo ji odmítl taky (Gaunilo, Tomáš, později Kant, až bude v datech).
- **Spor:** Anselm × Tomáš. Tomáš důkaz z pojmu odmítl (Summa I, q. 2, a. 1) a dal pět cest ze světa (a. 3). Avicenna jako třetí hlas v textu: důkaz nutně jsoucího. Každý dostane svůj nejlepší argument.
- **Břitva:** Ockham a co rozum o Bohu dokázat neumí. Hračka K2; student škrtá předpoklady navíc z vysvětlení a vidí, že břitva řeže oběma směry.
- **Současný případ** (návrh pro P6): důkaz z definice, jak ho známe z reklamy a sítí („nejlepší možný…“).
- **Student, kterého se téma bolestně týká:** čtení očima věřícího i nevěřícího. O pravdivosti rozhoduje otázka, ne stránka; žádná obrazovka nenaznačuje, že věřit je hloupé, ani že pochybovat je špatné. Otázka na vlastní víru je Volba bez pole na psaní (`ukladat: false`).
- **Odlišit od cesty 1** (Kdy mám dobrý důvod věřit?): tam jde o důkazy a svědectví obecně, tady o to, jestli rozum sám dojde k Bohu. Názvy kroků a první bloky se neopakují.
- **Závěr:** jiná forma než pravidlo a věta na odchod; návrh „otázka, kterou si odnáším“ (pravidlo 9, nové slovo v `src/lib/zaver.ts › SLOVA_ZAVERU`). Úvod a závěr se píšou naposledy.

### Portrét Tomáše Akvinského (P6, K1, P7b)

Forma podle života (pravidlo pestrosti 11): **námitka a odpověď**. Kapitoly jsou články: „Zdá se, že…“, student odpoví sám, pak Tomášovo Naproti tomu a Odpovídám. Život jako příběh: rodina ho rok drží v Roccasecce, aby nevstoupil k dominikánům; spolužáci mu říkají němý vůl; Paříž a Summa; v prosinci 1273 přestane psát, protože všechno, co napsal, je mu jako sláma (ověří P6). Poslední scéna nese otázku cesty: kde rozum končí. **Interaktivní prvek místo nálady:** blok Článek a Mapa při čtení (Roccasecca, Monte Cassino, Neapol, Kolín, Paříž, Orvieto, Fossanova). Scéna pěti cest patří cestě, portrét ji vypráví kratší s odkazem.

### Profil Anselma z Canterbury (P6, P7a)

Aosta, útěk z domova, Bec, arcibiskup v Canterbury, dvakrát ve vyhnanství kvůli sporu s králem. „Víra hledající porozumění.“ Scéna v Becu patří cestě, profil ji vypráví kratší. Malá aktivita z dat podle pravidla 4 (návrh: Kdo žil dřív? Anselm, nebo Avicenna).

### Profil Viléma Ockhama (P6, P7a)

Oxford, obžaloba z bludů a čtyři roky v Avignonu, noční útěk k císaři do Mnichova (1328). Břitva v jeho vlastních slovech, jména bez univerzálií (hlas na otázce 6), a co rozum o Bohu dokázat neumí (hlas na otázce 9). Malá aktivita jiná než u Anselma.

### Stránka otázky 9 „Je Bůh?“ (P6, K2, P8)

- Stránka s cestou 9; otevře otázkou, ne „Představ si…“ (plán období, oddíl 4). Odkaz z Co je náboženství? se vrátí.
- **Hlasy:** Xenofanés, Epikúros, Anselm, Tomáš, Ockham; Avicenna a Maimonides podle bodu 2 k rozhodnutí; Augustin podle bodu 3. Místa v díle ověří P6.
- Každý hlas roztáhne osu přes 1800 let: P8 vypíše rozvržení (`npx vite-node scripts/osa-hlasu-rady.ts`), R zkontroluje osu na 390 px.

### Mapa, čas a data (P6, P7a)

- **Místa s rolí a časem:** Anselm (Aosta, Bec, Canterbury, exil v Lyonu a Římě), Tomáš (viz portrét), Ockham (Ockham, Oxford, Avignon, Mnichov).
- **Události ze životů** (`druh: zivot`): Proslogion v Becu, Tomášova „sláma“ 1273, útěk z Avignonu 1328. Nové kotvy celek nemá.
- **Vztahy se zdrojem** (ověří P6): Augustin → Anselm (vliv textem), Boëthius → Anselm a Tomáš (po sloučení celku 12), Aristotelés → Tomáš, Anselm → Tomáš (polemika), Avicenna → Tomáš (podle bodu 2).
- Nové osoby mění testy (`otazka.spec.ts`, hlavičky, katalog hodin): celé `npm test` hned po přidání.

### Rozpis aktivit (plán období › Rozpis aktivit, kostra argument)

Slož argument dvakrát (Bůh a ostrov), Najdi slabé místo, Břitva (nová hračka, K2), Tipni si, Spor; v portrétu Článek (nový formát, K1). P6 rozpis smí změnit, ne zrušit, a zkontroluje pravidla 1, 5 a 6 (čte, rozhoduje, hýbe, vybavuje; vytvoř, spočítej o sobě, zažij, hádej a zjisti). R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (`skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** k řešení problémů (Slož argument a Najdi slabé místo: rozlišit, jestli je argument dobře složený, a jestli jsou pravdivé premisy), komunikativní (Spor: nejsilnější verze Anselma proti Tomášovi), občanská a sociální (mluvit o víře s respektem k věřícímu i nevěřícímu).
- **Společná aktivita:** Do hodiny ve dvojici: jeden vymyslí vlastní „ostrov“ podle Gaunila, druhý hledá, proč na Boha nepasuje.
- **Jádro** (stačí na hodinu): vstup, Slož argument dvakrát, Najdi slabé místo. **Rozšíření:** Spor s Tomášem, Břitva, portrét a profily, stránka otázky 9.
- **List pro učitele** s Otázkami do hodiny vznikne v P8 (`ucitel/celek-13.md`), s poznámkou ke třídě, kde sedí věřící i nevěřící.
- **Sedm otázek (návrh, P6, P8 a R je doplní):** 1. „Dobře složený argument ještě nemusí mít pravdivé premisy.“ 2. viz Kompetence. 3. Do hodiny ve dvojici. 4. Úvod řekne, o čem cesta je; na konci student zapíše otázku, kterou si odnáší. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (filozofie náboženství, víra a rozum; přesné znění P6 dohledá v `docs/plany/kurikulum.md`); religionistika navazuje přes křesťanství. 7. Proslogion je pramen: kdo ho píše (mnich pro mnichy, modlitba, ne učebnice), a proč na něj odpovídá jiný mnich.

## Nad čím jsem váhal

- **Nálada stránky.** Tomášův život má temné místo (vězení v Roccasecce), ale nenese celý příběh tak, jako Augustinova noc v zahradě. Podle autora (8. 12. 2026) proto ne; místo ní nese portrét blok Článek.
- **Nový blok, nebo hotové Odkryj.** Článek by šel přibližně složit z Volby a Odkryj. Pak by ale student neviděl tvar, kterým Tomáš myslel: nejdřív dát slovo protivníkovi. Volím vlastní blok, který se dá použít znovu (Abelárdovo Ano a ne, celek 15).
- **Avicenna a Maimonides už v celku 13.** Plán období je dává do dat v celku 13 kvůli hlasům na otázce 9. Celek 13 je ale i bez nich velký (tři stránky osob, stránka otázky, dva bloky). Doporučuji je přesunout do celku 14 (bod 2).
- **Dluh antiky před celkem 13.** Plán období ho staví mezi celky 12 a 13. Celek 13 ale na něm nestojí a autor chce navázat hned (bod 1).

## Co zůstává na později

- Kant a jeho „bytí není predikát“ (až osvícenství); v Najdi slabé místo zatím jen ti, kdo jsou v datech.
- Albert Veliký, Gaunilo a Eadmer jen v textu, do dat nepřijdou.
- Ockham × Duns Scotus a Ockham → Buridan až s vlnou medailonků; scholastika jako směr v celku 15.
- Tomášova etika a svědomí (cesta 11, celek 15).

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 5 ne.

1. **Pořadí: celek 13 hned, dluh antiky (`antika-dluh`) až po něm?** Plán období ho staví mezi celky 12 a 13, ale celek 13 na něm nestojí. Doporučuji celek 13 hned (P6, K1 a K2 souběžně s O celku 12) a `antika-dluh` po celku 13, aby se dvě větve nepotkaly v `lide.yaml`.
   Odpověď:

2. **Avicenna a Maimonides až v celku 14?** Do dat přijdou s profily v celku 14 a hlasy na otázce 9 dostanou tam; v celku 13 je Avicenna jen v textu cesty (třetí cesta, nutně jsoucí). Doporučuji ano: menší celek a hlas na otázce 9 hned se stránkou.
   Odpověď:

3. **Augustin na otázce 9?** Architektura ho k otázce 9 řadí a v datech už je (víra hledá porozumění před Anselmem). Doporučuji ano, jako šestý hlas, aby osa nezačínala až v 11. století.
   Odpověď:

4. **Portrét Tomáše jako námitka a odpověď s novým blokem Článek**, bez nálady stránky? Doporučuji ano.
   Odpověď:

5. **Obrázky:** P6 navrhne obraz Anselma, Tomáše a Ockhama, každý se zdrojem a licencí (doporučuji rukopisné iluminace a u Tomáše oltářní obraz). **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď:

## Hotová zadání

Zadání P6, K1, K2, Sloučení a P7a jsou v `docs/plany/celek-13-zadani.md` (plán se tak vejde pod 35 kB pro Projekt).

## Po P6

**Hotovo (10. 12. 2026).** Podkladový list ve třech souborech pod 35 kB: `docs/podklady/celek-13.md` (zdroje, nejsilnější příběhy, a Anselm, b Gaunilo a Anselmova odpověď), `celek-13-tomas-ockham.md` (c Tomáš, d Ockham, e Avicenna) a `celek-13-cesta.md` (f hlasy, g případy a zastánci, h návrh cesty 9 se dvěma Slož argument v YAML, i portrét a profily, j obrázky, k kurikulum, l čtení očima věřícího i nevěřícího, m oddíl 8, otevřené otázky). Latinsky čteno: Proslogion (předmluva, 1–9), Gaunilo 6 a Anselmova odpověď 1, 3, 5 (PL 158), Eadmer, Vita Anselmi I, 19, Summa I, q. 2, a. 1–3 celé, Ockham, Summa logicae I, 12, 14, 15, Augustin, Vyznání X, 6, 9. Svědectví z kanonizace 1319 v anglickém překladu K. Fostera. Převody všude vlastní: český Proslogion (Karfíková, Kalich 1990) ani olomoucký překlad Summy jsem neměl v ruce.

**Co šlo jinak než plán**

- **Ockham v Avignonu nebyl ve vězení a nebyl odsouzen** (SEP); utekl 26. 5. 1328 nejdřív do Pisy, do Mnichova až kolem 1329.
- **Zlidovělá břitva** („Entia non sunt multiplicanda…“) u Ockhama není (SEP, Thorburn 1918). Atlas použije jeho vlastní větu ze Summy logiky I, 12 („Zbytečně se dělá víc věcmi, co jde udělat méně.“), podobu s podmínkami (rozum, zkušenost, Písmo) až po ověření latiny v P8.
- **Tomáš sám formuluje břitvu proti Bohu** (Summa I, q. 2, a. 3, námitka 2) a odpovídá na ni: krok Břitva tak má oba hlasy z pramene.
- **Zajetí Tomáše „víc než rok“**, ne „rok“: Bartoloměj z Capuy a SEP; „skoro dva roky“ a lano z okna jen u Petra Calo; kdo ho věznil (otec, matka, bratři) se v pramenech liší, proto „rodina“.
- **„Sláma“**: řetěz Reginald → Jan z Giudice → Bartoloměj z Capuy (proces 1319, odst. 79); „kolem svátku svatého Mikuláše“, rok 1273 z chronologie. Datum 6. 12. do studentského textu ne.
- **Gaunilův ostrov je v originále „lepší než všechny země“**, ne „nad který nelze myslet lepší“; Anselm v odpovědi 5 staví právě na rozdílu. Slož argument 2 přesto vymění slova přesně (síla parodie), zpětná vazba řekne obojí.
- **Současný případ** navrhuji „Dokonalý partner existuje“ místo „nejlepší možný…“ z reklamy; „nejlepší pizzerie“ zůstala pro Návrat.
- **Spor** jako blok cesta nemá: Anselm × Tomáš stojí v Článku (a. 1, kde Tomáš dává Anselmovi slovo jako námitce). Portrét dostane druhý článek (a. 3).
- `sep-anselm` už v `zdroje.yaml` je (popisek Anglie); stránka období říká o Anselmovi „blázna“, list „pošetilce“: P8 sjednotí.

**Nad čím jsem váhal**

- **Ockhamův citát na otázce 9.** Quodlibeta jsem v originále nesehnal (OTh IX); IEP cituje Freddosův překlad bez čísla otázky a mluví o „fideismu“ silněji než SEP. Hlas je v listu s větou označenou jako neověřená; bez ověření v P8 nevznikne.
- **„Němý vůl“** stojí jen na Vilémovi z Tocca, jehož text jsem neotevřel (znění přes R. Maritainovou). V portrétu jen s „vypráví se“ a Albertova věta volně, nebo vůbec.
- **Boëthius → Anselm** je slabý vztah (IEP). Nechal jsem ho v návrhu s opatrnou poznámkou.
- **Malé aktivity z dat** (pravidlo 4): Anselm Přehrát život, Ockham Kdo to řekl? s podvrženou břitvou, Tomáš Dva životy s Anselmem. Kdo žil dřív? Anselm, nebo Avicenna (čtyři roky zároveň) by byl lepší, ale Avicenna je v datech až v celku 14.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázky.** Tomáš: Bartolomeo degli Erri, panel oltářního obrazu, Met 435617, CC0 (ověřeno v API). Anselm: iniciála v Bodleian MS. Auct. D. 2. 6 (licence nejspíš CC BY-NC, neověřena). Ockham: kresba „frater Occham iste“ v rukopisu Gonville and Caius 464/571 (Commons, neověřeno). Doporučuji stáhnout Tomáše z Met hned (K1 nebo P7b) a Anselma s Ockhamem až po tvém ověření licence. **Stahuje se jen s tvým výslovným souhlasem.**
   Odpověď:
2. **Článek v cestě místo Sporu** (krok 5: Summa I, q. 2, a. 1) a v portrétu a. 3. Doporučuji ano.
   Odpověď:
3. **Současný případ „Dokonalý partner existuje“** místo reklamy „nejlepší možný…“. Doporučuji ano.
   Odpověď:
4. **Ockham na otázce 9 jen s ověřeným citátem**: když P8 latinu z Quodlibet nesežene, hlas na otázce 9 nevznikne a Ockham zůstane jen na otázce 6. Doporučuji ano.
   Odpověď:
5. **Vztah Boëthius → Anselm** do dat (slabý, s opatrnou poznámkou)? Doporučuji ano; Boëthius → Tomáš je pevný.
   Odpověď:

Oddíly Po K1 a Po K2 (blok Článek, Břitva, Slož argument s výměnou, šablona otázky 9 a co z nich zůstává pro P7b a P8) jsou v `docs/plany/celek-13-po-krocich.md`.

## Po Sloučení

**Hotovo (12. 12. 2026).** Hlavní větev (celek 12 sloučený v 790eeb5 a jeho Uzavření) je v `celek-13`, bez rebase a bez force. Konflikt měly všechny soubory, kde K1 a K2 přidaly blok nebo kresbu na stejné místo jako celek 12, celkem 14: `bloky/index.ts`, dílna bloků, `Kresba.svelte`, `bloky-schema.ts`, `denik.ts`, `nadtitulky.ts`, `skladatel.ts`, `slova-cesta.mjs`, `snimky-cesta.mjs`, `bloky.test.ts`, `ctverec.spec.ts`, `pruchod.spec.ts`, `design.md` a `rozhodnuti.md`. Všude zůstalo obojí:

- **Bloky Článek a Dialog** vedle sebe: oba exporty, oba druhy ve schématu (`Blok` zná `BlokClanek` i `BlokDialog`), v deníku, nadtitulcích, skladateli a v seznamu druhů v `bloky.test.ts`; v dílně oddíl Článek před oddílem Dialog. Průchod cestou (`pruchod.spec.ts`, oba skripty snímků) umí oba bloky.
- **Kresby Břitva a Kolo Štěstěny**: `kresby.ts` a `zdroje.yaml` se sloučily samy. Rám `Kresba.svelte` má pole `platno` (K2) i `tlacitkoPohybu` (Kolo Štěstěny). `ctverec.spec.ts` počítá 16 kreseb: 15 na plátně z SVG, Břitva z HTML, Kolo Štěstěny poslední.
- **`design.md`**: v řádku Bloky do MDX přibyl `<Dialog id="…" />` k Článku a Břitvě. **`rozhodnuti.md`**: záznamy celku 13 (12. a 10. 12.) nad záznamy celku 12 (10., 9. a 8. 12.). `plan-vetve.md` se nepotkal, platí znění z hlavní větve.

**Testy:** `npm run build`, celý vitest (1938) a `astro check` (0 chyb) prošly; Playwright po dvou dávkách (seznam přes awk) s `PW_PORT=4360` a `PW_BEZ_BUILDU=1`: 498 a 549, celkem 1047, nic nespadlo ani pod zátěží. Snímky Břitvy, obou Slož argument z cesty 9 a Kola Štěstěny z dílny na 390 a 1440 px ve světlém i tmavém režimu: `Claude outputs/slouceni-13/` (`vedle-sebe-390.jpg`, `vedle-sebe-1440-light.jpg`, `vedle-sebe-1440-dark.jpg`). Všechny čtyři se kreslí jako před sloučením.

**Nad čím jsem váhal:** nic sporného. Řádek Bloky do MDX v `design.md` nezná Kolo Štěstěny ani v hlavní větvi; kresby tam stojí jen výběrem, nechal jsem to tak.

**Co zůstává:** Body 1 až 5 v Co rozhodnout po P6 nemají odpověď; prázdná znamená souhlas, u bodu 1 (obrázky) ne. P7a proto profily staví bez obrázků Anselma a Ockhama, dokud autor licence neověří a stahování nepovolí. Větev `celek-14` přidává lidi do `lide.yaml` souběžně: při jejím sloučení se potká s P7a.

## Po P7a

**Hotovo (13. 12. 2026).**

- **Data:** Anselm z Canterbury (profil), Tomáš Akvinský (portrét, stránka v P7b) a Vilém Ockham (profil) v `lide.yaml` s `nabozenstvi: [krestanstvi]`, linií víra a rozum a místy s rolí a časem; 17 nových míst v `mista.yaml` se souřadnicemi z Wikidat (Aosta, Bec, Canterbury, Lyon; Roccasecca, Monte Cassino, Neapol, Paříž, Kolín, Orvieto, Fossanova; Ockham, Oxford, Londýn, Avignon, Pisa, Mnichov). Události ze životů `proslogion`, `tomas-slama`, `ockham-utek`. Vztahy: Augustin → Anselm, Boëthius → Anselm (slabý, poznámka „znal jeho logiku a občas ho cituje“), Aristotelés → Tomáš, Boëthius → Tomáš, **Tomáš → Anselm polemika** (směr podle schématu: `od` je kritik), Aristotelés → Ockham (navíc, viz Nad čím jsem váhal). Prameny `iep-anselm`, `eadmer-rule`, `sep-aquinas`, `iep-aquinas`, `proces-1319`, `sep-ockham`, `iep-ockham`, `thorburn-1918`; `sep-anselm` a `ockham-summa-logicae` doplněné. Citáty `proslogion-predmluva`, `proslogion-1-credo`, `proslogion-1-utec`, `tomas-slama`, `ockham-sl-i-12`, `ockham-sl-i-14`, všechny s `oCem`; připsání `britva-entia` (zlidovělá věta, John Ponce 1639) a `britva-frustra` (Summa logiky I, 12).
- **Profil Anselma** (`src/content/osobnosti/anselm.mdx`), forma cesty: úvod rozbité tabulky (Eadmer, „vypráví se“), velký citát z předmluvy Proslogionu, kapitoly Přes Alpy (Aosta), Modlitba (Bec), Ostrov (Bec, Gaunilo, Odkryj `anselm-namitka`), Proti své vůli (Canterbury, dvě vyhnanství). Malá aktivita z dat **Kde to bylo?** (`anselm-kde-bec`). Myšlenky Věřím, abych porozuměl (Proslogion 1) a Na chvíli utéct (Proslogion 1, výzva čtenáři), Zkus to žít Nejlepší námitka.
- **Profil Ockhama** (`src/content/osobnosti/ockham.mdx`): úvod noc 26. 5. 1328, velký citát Summa logiky I, 14, kapitoly Ctihodný začátečník (Oxford), Udání (Avignon, Odkryj `ockham-papez`, bez vězení a bez odsouzení), U císaře (Mnichov). Malá aktivita z dat **Pravý, nebo podvržený?** (`ockham-britva-pravy`: zlidovělá břitva × jeho věta). Myšlenky Nic navíc (břitva v jeho slovech, v Boha věřil, rozum Boha nedokáže) a Obecné je jen znamení, Zkus to žít Škrtej.
- **Atributy** čekají na schválení (`src/lib/cekajici.ts`, `docs/podklady/atributy.md` › Celek 13): rozbité tabulky, sláma, břitva; ikony jsou nové.
- **Testy:** `tests/e2e/celek13-profily.spec.ts` (3: obsah, mapa, odkrývání, Pravý, nebo podvržený? jen klávesnicí s obnovením), oba profily v `prohlidka.spec.ts` (390 a 1440 px, světlý a tmavý, axe), `osobnosti.test.ts` (místo a rok kapitol, bez nálady), `data.test.ts` připouští až 12 připsání. Celé npm test po npm run build (PW_PORT=4361, PW_BEZ_BUILDU=1): astro check 0 chyb, vitest 1947/1947, Playwright 1056 prošlo, 2 spadly. Spor-reflexe (klávesnice, telefon) při opakování prošel, byl to jen náhodný výpadek. Referenční snímek video-390-den (Augustinovo video) se liší o 1 px na výšku. Stejně padá i v celek-14 po sloučení s hlavní větví a P7a se ho netýká, takže referenci jsem neměnil. Dotčené testy: celek13-profily, prohlidka (anselm, ockham na 390 a 1440, světlý i tmavý, axe), nove-stranky, mini-mapa, mapa-pri-cteni, dva-zivoty a medailonky prošly 79/79.

**Nad čím jsem váhal**

- **Aristotelés → Ockham.** Zadání vztah Ockhamovi nedává a profil bez vztahu by měl prázdnou Dobu a lidi. SEP uvádí jeho výklady Aristotelovy logiky a Fyziky; přidal jsem `vliv-textem`. Kdyby vadil, Ockham půjde do `BEZ_VZTAHU` v `doba-odkazy.spec.ts`.
- **Směr polemiky.** Zadání píše „Anselm → Tomáš polemika“, schéma má u polemiky `od` = kritik. Zapsal jsem `od: tomas-akvinsky, k: anselm`; stránka Anselma ho tak ukáže pod „Kdo se s ním přel později“.
- **Místo smrti.** Anselmovo místo smrti SEP ani IEP neuvádí, proto bez role `smrt` (poslední pobyt Canterbury 1107–1109). Ockham má smrt v Mnichově podle IEP („zbytek života v Mnichově“), rok 1347 podle SEP (IEP 1347–1349).
- **Malé aktivity.** Anselm Kde to bylo? s Becem (daleká cesta, pravidlo 4), Ockham Pravý, nebo podvržený? se slavnou větou; Tomáš (P7b) má jinou. Přehrát život nabízí Doba a lidé u všech sama.
- **Druhá myšlenka Anselma.** Důkaz sám patří cestě, Gaunilova námitka stojí v kapitole s blokem. Druhou myšlenkou je proto výzva z Proslogionu 1 utéct na chvíli od starostí (citát nově ověřený v latině), kterou student pozná ze svého telefonu.
- **Velký citát Ockhama** je věta o obecném (I, 14), ne břitva: jinak by profil prozradil odpověď hry Pravý, nebo podvržený? dřív, než ji student hraje. Hlas Ockhama na otázce 6 (P8) použije tentýž citát; v celku tak stojí dvakrát.
- **Proslogion jako modlitba** a Gaunilův ostrov jsou i v cestě 9 (P8). Profil je vypráví krátce a odkazuje na cestu jen slovy, protože cesta ještě není: **P8 přidá odkaz do Kam dál obou profilů** (`/cesta/<slug cesty 9>/`) a ohlídá, aby scéna tabulek a Gaunilův citát nestály v celku víc než dvakrát.
- **Obrázky** se nestahovaly (Co rozhodnout po P6, bod 1). Bez obrázku má deska minci; bez atributu je zatím prázdná. Nápadné to není víc než u Hildegardy před schválením atributu.
- **Tomášův citát „sláma“** je převod z anglického překladu svědectví (Foster 1959), protože latinský text procesu P6 neotevřel. P7b může latinu dohledat (Fontes vitae S. Thomae), jinak ho nechat s tímto údajem.

**Co zůstává:** portrét Tomáše (P7b); odkazy na cestu 9 z obou profilů a hlasy otázek 9 a 6 (P8); ikony `tablets`, `straw`, `razor` po schválení atributů; obrázky po souhlasu a ověření licencí. Při sloučení `celek-14` se potká `lide.yaml`, `mista.yaml`, `vztahy.yaml`, `zdroje.yaml` a `cekajici.ts`.

## Co rozhodnout po P7a

Prázdná odpověď znamená souhlas s doporučením.

1. **Atributy** rozbité tabulky (Anselm), sláma (Tomáš), břitva (Ockham), `docs/podklady/atributy.md` › Celek 13. Doporučuji ano; ikony dokreslí krok se skillem `atlas-komponenta` (navrhuji spolu s P8).
   Odpověď (13. 12. 2026): ano, všechny tři.
2. **Vztah Aristotelés → Ockham** navíc oproti zadání. Doporučuji ponechat.
   Odpověď (13. 12. 2026): ponechat.

## Zadání P7b

Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-13 (větev celek-13). Hlavní kopii /Users/vojtechczempka/Atlas ani worktree celek-14 neměň, git worktree prune nespouštěj. Úkol: krok P7b celku 13: portrét Tomáše Akvinského ve formě námitky a odpovědi s blokem Článek, bez nálady stránky. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-osobnost a atlas-psani s referencemi, které jmenují pro portrét, v docs/plany/celek-13.md tabulku kroků, oddíly Obsah větve › Portrét Tomáše Akvinského, Nad čím jsem váhal, Po P6, Co rozhodnout po P6, Po P7a, Co rozhodnout po P7a a toto zadání; v docs/plany/celek-13-po-krocich.md oddíl Po K1 (blok Článek, instance tomas-clanek). Z podkladů: docs/podklady/celek-13-tomas-ockham.md › c (Tomáš celý), docs/podklady/celek-13-cesta.md › i (portrét), › j (obrázky) a › l (čtení očima věřícího i nevěřícího). Vzor: portrét Augustina (src/content/osobnosti/augustin.mdx), jen kostru a jednu kapitolu; profily Anselma a Ockhama z P7a kvůli tomu, co už je řečené.
1. Portrét src/content/osobnosti/tomas-akvinsky.mdx podle podkladů › i: kapitoly jako články „Zdá se, že…“ (rodina a Roccasecca, Kolín a němý vůl jen s „vypráví se“ nebo bez Albertovy přímé řeči, Paříž a Summa s blokem Článek tomas-clanek přesunutým z dílny do kapitoly, sláma 1273 s citátem tomas-slama, Fossanova 1274). Články o životě jsou tvar, ne citát: žádné „Tomáš by řekl“. Kapitoly mají misto a rok pro Mapu při čtení (Roccasecca, Monte Cassino, Neapol, Paříž, Kolín, Orvieto, Řím, Fossanova), pole nalada ne. Pět cest vypráví cesta 9 (P8): portrét je jmenuje jednou větou a odkáže na ni slovy. Anselm × Tomáš (a. 1) nese cesta: portrét ho neopakuje.
2. Malá aktivita z dat jiná než u Anselma (Kde to bylo?) a Ockhama (Pravý, nebo podvržený?): podklady doporučují Dva životy Tomáš × Anselm. Výchozí dvojici Dvou životů vybírá vychoziDvojice (polemika se nepočítá, vybere Boëthia): rozhodni, jestli stačí student výběrem, nebo dát Kdo žil dřív? Tomáš, nebo Ockham. Velké myšlenky dvě, každá s vlastním pokusem, Zkus to žít podle velke-myslenky.md; nic, co nese cesta 9 nebo Článek.
3. Data: Tomáš je v datech od P7a (lide.yaml, místa, vztahy, citát tomas-slama, atribut sláma čeká). Kdyby portrét potřeboval nový citát nebo pramen, přidej ho s dílem, místem a překladem a s oCem. Obrázek z Met (Bartolomeo degli Erri, CC0) stáhni jen tehdy, když autor v Co rozhodnout po P6 bod 1 výslovně souhlasí; jinak profil bez obrázku a do Po P7b, jak to vypadá.
4. Testy: tomas-akvinsky do STRANKY v tests/e2e/prohlidka.spec.ts, obsah a Článek na stránce do tests/e2e/celek13-profily.spec.ts, kapitoly do tests/data/osobnosti.test.ts; instance tomas-clanek už nesmí být v dílně, uprav tests/e2e/clanek.spec.ts. Dotčené vitest a Playwright (portrét na 390 a 1440 px ve světlém i tmavém režimu s axe, Článek a Mapa při čtení klávesnicí), pak po npm run build celé e2e po dvou dávkách (seznam přes awk) s PW_PORT na volném portu (lsof) a PW_BEZ_BUILDU=1, s průběžným stavem. Snímky node scripts/snimky-listy.mjs do Claude outputs/celek13-p7b/.
5. Do plánu celku 13 oddíl Po P7b, tabulka kroků: P7b hotovo s datem, a hotové zadání P8 (zadání P7b přesuň do docs/plany/celek-13-zadani.md, plán drž pod 35 kB). Commit v celek-13, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co je hotové, odkaz na snímky, nad čím jsi váhal a hotové zadání P8 s modelem a úsilím.
```
