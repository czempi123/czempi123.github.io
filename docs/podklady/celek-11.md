# Podklady: celek 11 „Proč dělám, co nechci?“

Ověřeno 29. 11. 2026 (P6 větve `celek-11`). Celek: cesta 10, portrét Augustina (zpověď), hlasy na otázkách 4 a 8, stránka období Středověk. Plán: `docs/plany/celek-11.md`. Krok přežije přerušení: každý oddíl má v nadpisu stav; pokračuje se prvním, který není hotový.

**Jak se ověřovalo.** Latinský text Vyznání (knihy II až XI), Boží obce (IX, XIV, XIX) a Gelliovy zprávy v Boží obci IX, 4 jsem četl na The Latin Library (`augustine/confN.shtml`, `augustine/civN.shtml`; vydání J. J. O'Donnella, číslování kniha, kapitola, odstavec). O svobodné vůli III a Retractationes II na augustinus.it (latinsky, číslování kniha, kapitola, odstavec). Possidiův Život Augustinův v latinském vydání H. T. Weiskottena (Princeton 1919, Internet Archive, OCR). Epiktétovy Rozpravy I, 28 řecky (PerseusDL, Schenkl) a anglicky (G. Long, PerseusDL). Životopis: SEP „Augustine of Hippo“ (C. Tornau, rev. 26. 4. 2024, četl jsem text hesla), J. J. O'Donnell, *Augustine* (Twayne 1985, web ASU; četl nástroj WebFetch), Britannica „Saint Augustine“ (WebFetch). Místa: Pleiades (JSON, souřadnice). Texty jsem stahoval jen do `/tmp` na Macu, do repozitáře nic.

**Co jsem neotevřel.** Žádné české vydání Vyznání ani Boží obce ve výtisku. Všechny převody v tomto listu jsou proto vlastní (`preklad.druh: vlastni`), z latiny s anglickým překladem J. G. Pilkingtona (New Advent) po ruce, stejně jako ve filmu. Peter Brown (*Augustine of Hippo*) jsem nečetl; jeho tvrzení znám jen z odkazů v hesle SEP a na Wikipedii.

## a) Převzetí podkladů filmu · hotovo

**Co platí z `docs/podklady/film-0-hrusky.md` a znovu se neověřuje:** vlastní převody knihy II (oddíl a, místa v latině), fakta scény (b: „skoro šestnáct“, Thagaste, kolem roku 370, noc, vinice, hrušky nelákají vzhledem ani chutí, lepších má doma dost, pár jich snědí, zbytek prasatům, sám by to neudělal, smích nad oklamanými), datace Vyznání 396–400 a „asi o třicet let později, už jako biskup“ (c), obraz (d), titulky a citát (e), čtyři možnosti volby „Proč to udělali?“ a jejich hranice (f), citlivá místa (g). Blok `src/content/bloky/augustin-hrusky.yaml` je postavený a texty v něm s podklady souhlasí (kontroloval jsem citát, titulky a čtyři zpětné vazby mezi částmi).

**Co je od filmu nové**

| # | Tvrzení | Typ | Zdroj | Co z toho plyne |
| --- | --- | --- | --- | --- |
| 1 | Překlad M. Levého vychází od roku 1926 u L. Kuncíře v Praze | údaj z bibliografie | seznam literatury JAMU „Augustin, výběr myšlenek“ (jen výtah z vyhledávače, PDF se nestáhlo) | doplňuje rok, který film nechal otevřený |
| 2 | Překlad M. Kyralové, P. Mareše a O. Koupila vydalo Karmelitánské nakladatelství, Kostelní Vydří, 2015 | údaj z bibliografie | seznam literatury v PDF na obalkyknih.cz (jen výtah z vyhledávače) | nakladatel vydání 2015 je tím dohledaný |
| 3 | Starší český překlad (patrně Levého, ve výstavě nejmenovaný) zní u II, 4, 9 „hrušeň obalená ovocem, které však nebylo ani pěkné, ani chutné“ a „hodili jsme je prasatům“ | text překladu | výstava augustiniánů 2012, PDF `augustiniani.cz` (četl jsem celé) | potvrzuje smysl vlastního převodu („nelákají vzhledem ani chutí“, „zbytek prasatům“); citovat ho nelze, překladatel ani licence nejsou uvedeny |

Doporučení: v celém celku zůstávají vlastní převody. Starší překlad zní archaicky („odnésti“, „aj“) a nový (2015) jsem neměl v ruce. Kdyby autor chtěl publikovaný překlad, místa by bylo třeba přečíst ve výtisku Šubrtova dvojjazyčného vydání (I–IX) nebo vydání z roku 2015 a zapsat `druh: publikovany` s překladatelem.

**Sjednocení s Augustinem v datech** (oddíl b): narození 13. 11. 354 dává „šestnáctý rok“ od listopadu 369 do listopadu 370, tedy „kolem roku 370“ a „skoro šestnáct“. V datech to drží pobyt v Thagaste v roce 370 (`priblizne`) mezi studiem v Madauře a v Kartágu. „Už jako biskup“ sedí na Hippo od asi 396 a Vyznání 396–400.

**Návrh záznamu citátu filmu** do `src/data/zdroje.yaml › citaty` (P7). V bloku Video pak citát může zůstat, jak je (blok nese vlastní `citat` s `bezOsoby`), nebo ho K1 či P7 přepne na odkaz na tento záznam; doporučuji ponechat v bloku a záznam přidat kvůli Kdo to řekl? z dat a portrétu. Tentýž citát smí být v celku nejvýš dvakrát (video a portrét), cesta ho tedy znovu necituje.

```yaml
  - id: vyznani-ii-9-17
    osoba: augustin
    autor: Augustin
    dilo: Vyznání
    misto: "II, 9, 17"
    cesky: "Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní."
    oCem: Proč šel s partou krást hrušky, které nechtěl.
    original: "sed cum dicitur, ‚eamus, faciamus‘, et pudet non esse impudentem."
    preklad:
      druh: vlastni
      podle: "latinský text (J. J. O'Donnell, The Latin Library) a anglický překlad J. G. Pilkingtona („we are ashamed not to be shameless“)"
    zdroj: augustin-vyznani-ii
```

`oCem` je pracovní; P7 ho dopíše skillem `atlas-psani`.

## b) Augustin v datech · hotovo

### Životní data a místa

| # | Tvrzení | Typ | Zdroj a místo | Pro data |
| --- | --- | --- | --- | --- |
| 1 | Narozen 13. 11. 354 v Thagaste v římské Africe (dnes Souk Ahras, Alžírsko) | doložený fakt | SEP oddíl 1 | `narozen: { rok: 354 }`, Thagaste `narozeni` |
| 2 | Studia v Madauře, odkud se v šestnáctém roce vrátil domů | doložený text | Vyznání II, 3, 5–6; SEP oddíl 1 | Madaura `studium`, `do: 369`, `priblizne` (začátek prameny nedávají) |
| 3 | Rok doma v Thagaste, noc s hruškami | doložený text | Vyznání II, 3, 6; II, 4, 9 | Thagaste `pobyt`, `rok: 370`, `priblizne` |
| 4 | Studia v Kartágu, „asi v sedmnácti“; Hortensius v devatenáctém roce (373) | doložený text | Vyznání III, 1, 1 („veni Carthaginem“); III, 4, 7 („annum aetatis undevicensimum“); O'Donnell („at about the age of seventeen“) | Kartágo `studium`, `od: 371`, `do: 374`, `priblizne` |
| 5 | Učil v rodném městě, „asi ve dvaadvaceti“ | doložený text | Vyznání IV, 4, 7 („in municipio quo natus sum docere coeperam“); O'Donnell („at about age twenty-one“) | Thagaste `pusobeni`, `rok: 375`, `priblizne` |
| 6 | Po smrti přítele odešel z Thagaste do Kartága a učil tam asi sedm let | doložený text | Vyznání IV, 7, 12 („a Thagastensi oppido veni Carthaginem“); O'Donnell („seven years in Carthage“) | Kartágo `pusobeni`, `od: 376`, `do: 383`, `priblizne` |
| 7 | Roku 383 odplul do Říma a učil tam rétoriku | doložený fakt | Vyznání V, 8, 14–15; V, 12, 22; Britannica („left Africa in 383“) | Řím `pusobeni`, `od: 383`, `do: 384` |
| 8 | Na podzim 384 do Milána jako veřejně placený učitel rétoriky | doložený fakt | Vyznání V, 13, 23 (prefekt Symmachus); O'Donnell („late 384“); SEP | Milán `pusobeni`, `od: 384`, `do: 386` |
| 9 | Léto 386 obrácení, vzdal se místa; zima na venkovském statku Cassiciacum | doložený fakt | Vyznání VIII, 12; IX, 4, 7; SEP; O'Donnell („summer of 386“) | Cassiciacum do dat nedávám (rozpory) |
| 10 | Pokřtěn Ambrožem o Velikonocích 387 v Miláně | doložený fakt | Vyznání IX, 6, 14; SEP | Milán `pobyt`, `rok: 387` |
| 11 | Matka zemřela v Ostii, ve svém 56. a v jeho 33. roce | doložený text | Vyznání IX, 10, 23; IX, 11, 28 | Ostia `pobyt`, `rok: 387` (rozpor níž) |
| 12 | Návrat do Afriky, se synem a přáteli v Thagaste | doložený fakt | SEP; O'Donnell („settled in Tagaste in 389“) | Thagaste `pusobeni`, `od: 388`, `do: 391`, `priblizne` |
| 13 | 391 kněz v Hippo Regiu (dnes Annaba), asi 396 biskup | doložený fakt | SEP oddíl 1; Britannica („395 or 396“) | Hippo Regius `pusobeni`, `od: 391`, `do: 430` |
| 14 | Zemřel 28. 8. 430 ve třetím měsíci obléhání Hippa Vandaly | doložený fakt | SEP; Possidius, Život 29 („tertio illius obsidionis mense“) | `zemrel: { rok: 430 }`, Hippo Regius `smrt`, `rok: 430` |

**Rozpory**

- **Ostia 387, nebo 388.** SEP píše „Ostia, 388“. Vyznání IX, 11, 28 ale dávají Augustinův 33. rok života, tedy listopad 386 až listopad 387, a O'Donnell i Christian Classics Ethereal Library kladou smrt Moniky do roku 387, Augustinův další rok v Římě a návrat do Afriky do roku 388. Doporučuji 387: drží se vlastního údaje Vyznání.
- **Řím a Milán.** SEP zkracuje („In 383 he moved to Milan“). Vyznání V, 8 až V, 13 vyprávějí nejdřív rok v Římě a teprve pak Milán; drží se jich O'Donnell i Britannica. Doporučuji Řím 383–384 a Milán od 384.
- **Biskup 395, nebo 396.** Britannica dává obojí, SEP „ca. 396“, O'Donnell 395 (smrt biskupa Valeria). Do dat to nevstupuje (pobyt v Hippo začíná rokem 391); v textu „asi od roku 396“ nebo jen „biskup“.
- **Cassiciacum** neleží s jistotou nikde: tradice ho klade do Cassago Brianza asi 30 km severně od Milána, jiní do Casciaga u Varese (výpis sporu na `cassiciaco.it`, V. J. Bourke 1983; Wikipedia ke Casciagu odkazuje na P. Browna). Na mapě by navíc splynul s Milánem. Doporučuji do `mista.yaml` nepřidávat a v portrétu psát „na venkovském statku nedaleko Milána“ (Vyznání IX, 3, 5 „rus Cassiciacum“). Přehrát život tím o nic nepřijde. Plán období Cassiciacum uvádí; rozhodnutí je v oddílu k.

### Nová místa (`mista.yaml`, oddíl „Afrika a západ“)

```yaml
- { id: thagaste, nazev: Thagaste, kde: "v Thagaste", dnes: "Souk Ahras, Alžírsko", souradnice: [8.005, 36.238], pleiades: "315198" }
- { id: madaura, nazev: Madaura, dobovy: Madauros, kde: "v Madauře", dnes: "M'Daourouch, Alžírsko", souradnice: [7.902, 36.078], pleiades: "315065" }
- { id: kartago, nazev: Kartágo, kde: "v Kartágu", dnes: "Kartágo u Tunisu, Tunisko", souradnice: [10.323, 36.853], pleiades: "314921" }
- { id: milan, nazev: Milán, dobovy: Mediolanum, kde: "v Miláně", dnes: "Milán, Itálie", souradnice: [9.188, 45.464], pleiades: "383706" }
- { id: ostia, nazev: Ostia, kde: "v Ostii", dnes: "Ostia Antica u Říma, Itálie", souradnice: [12.289, 41.754], pleiades: "422995" }
- { id: hippo, nazev: Hippo Regius, kde: "v Hippo Regiu", dnes: "Annaba, Alžírsko", souradnice: [7.750, 36.883], pleiades: "305090" }
```

Souřadnice jsou `reprPoint` z Pleiad (JSON, 29. 11. 2026), zaokrouhlené na tři desetinná místa. Řím už v datech je. Thagaste, Madaura a Hippo leží blízko sebe (do 90 km): P7 musí po přidání pustit `mini-mapa.spec.ts`, popisky se mohou překrýt. „M'Daourouch“ je dnešní název podle Pleiad (BAtlas 32 A4) a Wikipedie; P7 ho ověří.

### Návrh záznamu osoby (`lide.yaml`)

```yaml
- id: augustin
  jmeno: Augustin
  jmeno2: Augustina
  narozen: { rok: 354 }
  zemrel: { rok: 430 }
  obdobi: 3
  hloubka: portret
  otazky: [4, 8, 10]
  linie: [vira-a-rozum]
  mista:
    - { misto: thagaste, role: narozeni, zdroj: sep-augustine }
    - { misto: madaura, role: studium, do: 369, priblizne: true, zdroj: augustin-vyznani-ii }
    - { misto: thagaste, role: pobyt, rok: 370, priblizne: true, zdroj: augustin-vyznani-ii }
    - { misto: kartago, role: studium, od: 371, do: 374, priblizne: true, zdroj: augustin-vyznani }
    - { misto: thagaste, role: pusobeni, rok: 375, priblizne: true, zdroj: augustin-vyznani }
    - { misto: kartago, role: pusobeni, od: 376, do: 383, priblizne: true, zdroj: odonnell-augustine }
    - { misto: rim, role: pusobeni, od: 383, do: 384, zdroj: augustin-vyznani }
    - { misto: milan, role: pusobeni, od: 384, do: 386, zdroj: augustin-vyznani }
    - { misto: milan, role: pobyt, rok: 387, zdroj: sep-augustine }
    - { misto: ostia, role: pobyt, rok: 387, zdroj: augustin-vyznani }
    - { misto: thagaste, role: pusobeni, od: 388, do: 391, priblizne: true, zdroj: odonnell-augustine }
    - { misto: hippo, role: pusobeni, od: 391, do: 430, zdroj: sep-augustine }
    - { misto: hippo, role: smrt, rok: 430, zdroj: sep-augustine }
  kdo: Učitel řečnictví ze severní Afriky, který se v Miláně dal pokřtít a přes třicet let byl biskupem v Hippo Regiu.
  proc: Ve Vyznáních zkoumal vlastní rozdělenou vůli a po vyplenění Říma napsal Boží obec o dvou láskách, které dělí lidi.
  atribut:
    ikona: heart
    nazev: nepokojné srdce
    proc: Vyznání začínají větou, že lidské srdce je nepokojné, dokud nespočine v Bohu.
    zdroj: augustin-vyznani
  zdroje: [sep-augustine, odonnell-augustine, augustin-vyznani, augustin-vyznani-ii]
```

- **Pole `tradice`** zůstává výchozí (`zapadni`): enum v `src/lib/schema.ts` zná civilizační tradice, ne náboženství. Vazbu na stránku křesťanství řeší P6N (plán celku mluví o „poli `tradice`“; P6N rozhodne, jestli stránka tradice bere lidi z jiného pole, nebo ze seznamu v MDX).
- **`smery`** prázdné: Augustin k žádné škole z `src/content/smery/` nepatřil; novoplatonismus četl, ale nebyl jeho žákem.
- **`do: 369` bez `od`** u Madaury: schéma `PobytNaMiste` má `od` volitelné; P7 ověří, že Přehrát život s pobytem bez začátku počítá (jinak `rok: 368`, `priblizne`).
- **Kdo a proč** jsou studentský text: P7 je projde skillem `atlas-psani` (25 slov drží obě). Atribut `heart` v `docs/design/atributy-ikony.json` je; věta I, 1, 1 je ověřená latinsky („fecisti nos ad te et inquietum est cor nostrum donec requiescat in te“). Hořící srdce z pozdějších obrazů Augustina jsem nedokládal, atribut proto stojí na Vyznáních, ne na ikonografii.
- **Testy:** nová osoba a dva nové hlasy mění `otazka.spec.ts`, hlavičky a katalog hodin; po P7 celé `npm test` (plán období, oddíl 8).

### Vztahy (`vztahy.yaml`)

```yaml
- { od: cicero, k: augustin, typ: vliv-textem, poznamka: "Ciceronův Hortensius ho v devatenácti obrátil k filozofii", zdroj: augustin-vyznani }
- { od: plotinos, k: augustin, typ: vliv-textem, poznamka: "knihy platoniků v latinském překladu", zdroj: sep-augustine }
```

- **Cicero → Augustin:** Vyznání III, 4, 7–8 (Hortensius „změnil, co jsem cítil“; nepřesvědčilo ho, jak kniha mluví, ale co říká). SEP navíc: Cicero je Augustinův hlavní pramen helénistické filozofie, hlavně akademického skepticismu a stoicismu. Poznámka sedí na obou stránkách (Cicero je medailonek).
- **Plótínos, nebo Porfyrios.** Vyznání VII, 9, 13 mluví jen o „některých knihách platoniků přeložených z řečtiny do latiny“, VIII, 2, 3 o překladu Maria Victorina. O blaženém životě 4 jmenuje Plótína, O shodě evangelistů I, 23 Porfyria. SEP: spor 20. století o to, kdo z nich vážil víc, dnes většina badatelů řeší kompromisem, že šlo o několik Plótínových pojednání (Enneady I, 6, I, 2, V, 1, VI, 4–5) a výběr z Porfyria; Augustin navíc četl novoplatoniky i po roce 386. **Do dat tedy Plótínos** (je v datech, Porfyrios ne a nepřibude) **s poznámkou „knihy platoniků“, ne „Enneady“**: poznámka je pravdivá pro obě čtení a nevyžaduje novou osobu. Na Plótínově medailonku se objeví jako šipka k Augustinovi.
- **Epiktétos ↔ Augustin vztah nedostane.** Augustin zná Epiktétovu knihu jen z Gelliova vyprávění a v Boží obci IX, 4 s ní v jádru souhlasí (oddíl e); polemika s ním výslovně nevede. Spor v cestě stojí na myšlenkách, ne na vztahu v datech. Rozhodnutí je v oddílu k.
- **Vztahy dopředu** (Augustin → Boëthius, Anselm) přidají celky 12 a 13.

### Nové prameny (`zdroje.yaml › prameny`, P7)

```yaml
  - { id: augustin-vyznani, druh: pramen, nazev: "Vyznání I a III–XI", autor: Augustin, dilo: "Confessiones, latinsky (J. J. O'Donnell, The Latin Library), angl. J. G. Pilkington (New Advent)", url: "https://www.thelatinlibrary.com/augustine/conf.shtml", overeno: 2026-11-29, poznamka: "…" }
  - { id: odonnell-augustine, druh: monografie, nazev: "Augustine", autor: "James J. O'Donnell", dilo: "Twayne 1985, kapitola 1, web Arizona State University", url: "https://www.asu.edu/lib/jod/twayne/aug1.html", overeno: 2026-11-29, poznamka: "Četl nástroj WebFetch. Kartágo asi v sedmnácti, učil v Thagaste asi v jednadvaceti, sedm let v Kartágu, Milán koncem 384, léto 386 vzdal se místa, zima v Cassiciacu, jaro 387 křest o Velikonocích, Monika zemřela v Ostii, 389 usazen v Thagaste, o dva roky později kněz v Hippo, 395 biskup po Valeriovi, 410 Alarich v Římě, léto 430 smrt při obléhání Vandaly." }
```

Poznámku k `augustin-vyznani` sestaví P7 z míst, která portrét a cesta opravdu použijí (seznam je v oddílech c a d). Další nové prameny (Boží obec, O svobodné vůli, Retractationes, Possidius, Epiktétos I, 28, kotvy období) jsou u oddílů, kde je beru.
