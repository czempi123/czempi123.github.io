# Plán větve celek-13: „Může rozum dokázat Boha?“

Celek 13 staví cestu 9 z katalogu (`docs/architektura.md`, Katalog cest): Anselm hledá jediný argument, který by sám stačil, a najde ho v Proslogionu (1077–1078). Mnich Gaunilo mu odpoví dokonalým ostrovem. Hlavní otázka je 9 „Je Bůh?“, která dostane stránku. K cestě patří profily Anselma z Canterbury a Viléma Ockhama a portrét Tomáše Akvinského. Všichni tři jsou v datech noví (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 13. Větev založena z hlavní větve 10. 12. 2026, souběžně s krokem O celku 12, který běží ve větvi `celek-12`.

**Proč teď.** Anselm (1078) stojí v pořadí podle doby příběhu hned po Boëthiovi (524) a Augustina četl. Celek 13 je třetí cesta středověku a nese kostru argument: po čtení (celek 11) a rozhovoru (celek 12) tu student sám skládá a boří důkaz.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Anselm (scéna v Becu, Proslogion 2 až 4, Gaunilo a Anselmova odpověď), Tomáš (Summa I, q. 2, pět cest, odmítnutí důkazu z pojmu, vězení v Roccasecce, „sláma“ 1273), Ockham (břitva v jeho vlastních slovech, co rozum o Bohu dokázat neumí, univerzálie, útěk z Avignonu 1328), Avicenna jako třetí cesta, hlasy otázky 9 a hlas Ockhama na otázce 6, data, místa a vztahy, současný případ, zastánci, návrh cesty, profilů a portrétu, kontrola kurikula | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | čeká (zadání níže) |
| K1 | Blok Článek (námitka a odpověď): student nejdřív sám odpoví na námitku, pak odkryje Tomášovo „Naproti tomu“ a „Odpovídám“ a nakonec jeho odpověď na svou námitku; pro portrét Tomáše a jeden krok cesty; dílna, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká |
| K2 | Hračka Břitva (Ockham: student škrtá z vysvětlení předpoklady navíc a vidí, co z něj zbude; jde zastavit, autor ji vidí dřív, než je hotová), Slož argument podruhé s ostrovem (totéž znovu, vyměněná slova zvýrazněná; buď druhá instance, nebo volba v bloku, rozhodne K2), šablona stránky otázky 9 s cestou | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká |
| Sloučení | Hlavní větev do `celek-13` po uzavření celku 12 (Boëthius, Dialog, Kolo Štěstěny a otázka 10 v datech a kódu) | Opus 5.5 · medium | čeká na uzavření celku 12 |
| P7a | Anselm, Tomáš a Ockham do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi: [krestanstvi]`), profil Anselma, profil Ockhama, Mapa při čtení | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | čeká |
| P7b | Portrét Tomáše Akvinského ve formě námitky a odpovědi (blok Článek z K1), s hračkou a bez nálady stránky | Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani` | čeká |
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

## Zadání P6

Opus 5.5 · high s vyhledáváním. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až vyplníš odpovědi; může běžet souběžně s krokem O celku 12.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-13 (větev celek-13). Hlavní kopie /Users/vojtechczempka/Atlas je na větvi celek-12: na tu nesahej. Úkol: krok P6 celku 13, podklady se skillem atlas-overeni. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-overeni a jeho reference, z docs/plany/celek-13.md body 1 až 5 s mými odpověďmi a toto zadání, z docs/plany/stredovek-obsah.md oddíly 2 (řádky Anselm, Tomáš, Ockham, Avicenna, Maimonides), 3 (celek 13), 4 (otázka 9 a 6) a 8. Když odpovědi v repozitáři nejsou, vezmi je z projektu (celek-13.md). Vzor podkladového listu: jen tabulka obsahu a jeden oddíl z docs/podklady/celek-11.md v hlavní větvi.

1. Podkladový list docs/podklady/celek-13.md (když přeroste 35 kB, rozděl ho podle oddílů). Ověř se zdroji, s českým překladem a místem v díle (český překlad dohledej; kde není, přelož sám a napiš to):
   a) Anselm: data, místa s rolí a časem (Aosta, Bec, Canterbury, exil v Lyonu a Římě), scéna hledání jediného argumentu v Becu (Eadmer, Vita Anselmi, a předmluva Proslogionu), Proslogion 2 až 4, „víra hledající porozumění“, vyhnanství; vztahy Augustin → Anselm a Boëthius → Anselm.
   b) Gaunilo, Za pošetilce 6 (dokonalý ostrov), a Anselmova odpověď Gaunilovi: co přesně říká, abychom ostrov nepostavili slabší, než je.
   c) Tomáš: data, místa s rolí a časem, rodina a Roccasecca (kolik a jak dlouho), „němý vůl“, „sláma“ 6. 12. 1273 (kdo to vypráví, Reginald, Bartoloměj z Capuy), Summa I, q. 2, a. 1 (odmítnutí důkazu z pojmu, ad 2) a a. 3 (pět cest), celý jeden článek pro blok Článek v původním pořadí (námitky, Naproti tomu, Odpovídám, odpovědi); vztahy Aristotelés, Anselm (polemika), Boëthius a Avicenna → Tomáš.
   d) Ockham: data, místa (Ockham, Oxford, Avignon, Mnichov), obžaloba a útěk z Avignonu 1328, břitva v jeho vlastních slovech s místem v díle (ne zlidovělá věta), co rozum o Bohu dokázat neumí (Quodlibeta), univerzálie jako jména pro hlas na otázce 6.
   e) Avicenna jako třetí cesta (nutně jsoucí, místo v díle) pro text cesty; Avicenna a Maimonides na otázce 9 jen podle mé odpovědi 2.
   f) Hlasy otázky 9 (Xenofanés, Epikúros, Anselm, Tomáš, Ockham, Augustin podle odpovědi 3) a hlas Ockhama na otázce 6: citát s místem a věta kdo a proč; každá možnost úvodního případu stránky má zastánce.
   g) Současný případ (důkaz z definice, „nejlepší možný…“) a nový případ pro Návrat; zastánci odpovědí ze všech Voleb.
   h) Návrh cesty 9 krok po kroku podle plánu (kostra argument, Slož argument dvakrát, Najdi slabé místo, Břitva, Spor Anselm × Tomáš, závěr jako otázka, kterou si odnáším), kontrola pravidel pestrosti 1, 5, 6 a 7; YAML obou Slož argument v osnově.
   i) Návrh portrétu Tomáše (námitka a odpověď, kapitoly jako články, hračka, bez nálady) a profilů Anselma a Ockhama (malé aktivity z dat podle pravidla 4).
   j) Obrázky Anselma, Tomáše a Ockhama: návrh se zdrojem a licencí. Nic nestahuj.
   k) Odpovědi na sedm otázek kontroly kurikula (skills/atlas-obdobi/references/kontrola-kurikula.md); výstup RVP G dohledej v docs/plany/kurikulum.md.
   l) Čtení očima věřícího i nevěřícího: které obrazovky to potřebují a jak.
   m) Co z oddílu 8 plánu období platí pro celek 13.

2. Do plánu celku 13 přidej oddíl Po P6 (co je hotové, nad čím jsi váhal, co šlo jinak) a Co rozhodnout po P6 (obrázky, sporné prameny, změny rozpisu). Tabulka kroků: P6 hotovo s datem. Commit v celek-13, česky a stručně. Na GitHub nic neposílej.

3. Pak se zastav a napiš mi krátce, co jsi ověřil, co se nedalo ověřit, co je k rozhodnutí a hotové zadání K1 s modelem a úsilím.
```
