# Podklady: celek 11 „Proč dělám, co nechci?“

Ověřeno 29. 11. 2026 (P6 větve `celek-11`). Celek: cesta 10, portrét Augustina (zpověď), hlasy na otázkách 4 a 8, stránka období Středověk. Plán: `docs/archiv/plany/celek-11.md`. Krok přežije přerušení: každý oddíl má v nadpisu stav; pokračuje se prvním, který není hotový.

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

## c) Příběhy a citáty pro portrét · hotovo

Vyznání jsou vlastní vzpomínka sepsaná o deset až třicet let později a oslovená Bohu. Vše, co z nich bereme, je **doložený text**: portrét vypráví „Augustin vzpomíná“, „píše“, ne „vypráví se“. Tradované jsou jen zprávy jiných (Possidius, Monika přes Augustina) a ty jsou u příběhu označené. Převody jsou vlastní z latiny (O'Donnell, The Latin Library) s Pilkingtonovým anglickým překladem po ruce; Boží obec podle latinského textu na The Latin Library (vyd. Dombart a Kalb), Retractationes podle augustinus.it.

### Nejsilnější příběhy

1. **Kniha, která změnila, co cítil.** V devatenácti narazí student rétoriky v Kartágu na Ciceronův Hortensius, výzvu k filozofii. Nezaujme ho styl, ale to, co kniha říká, a chce najednou moudrost víc než kariéru. — doložený text — Vyznání III, 4, 7–8.
2. **Lež matce v přístavu.** Monika ho nechce pustit do Říma. Předstírá, že jen nechce opustit přítele, dokud nezačne foukat vítr; matku přemluví, aby přenocovala v kapli svatého Cypriána u lodi, a v noci odpluje. — doložený text — V, 8, 15.
3. **Biskup, který četl potichu.** Augustin chodí za Ambrožem v Miláně a vídá ho číst: oči jdou po stránkách, hlas mlčí. Sedí a nechtějí ho rušit. — doložený text — VI, 3, 3.
4. **Opilý žebrák.** Cestou na proslov, ve kterém má chválit císaře a hodně lhát (*quibus plura mentirer*), potká v milánské ulici žebráka, který se směje. Ten je šťastný za pár drobných, Augustin je plný úzkosti. — doložený text — VI, 6, 9.
5. **Zahrada a „Vezmi, čti“.** V zahradě domu v Miláně se Augustin přetahuje sám se sebou, pláče pod fíkovníkem a ptá se „Proč ne hned?“. Ze sousedního domu slyší dětský hlas zpívat „Vezmi, čti“, otevře Pavlovy listy a přečte první místo, na které padne oko. — doložený text — VIII, 8, 19 až VIII, 12, 29. Scéna patří portrétu; cesta ji vypráví krátce s odkazem (plán období, oddíl 8).
6. **Okno v Ostii.** Matka a syn stojí sami u okna nad zahradou, mluví o tom, co je víc než všechno, co vidí, a na chvíli se toho „dotknou celým úderem srdce“. Do pěti dní Monika onemocní horečkou a devátý den nemoci zemře. — doložený text — IX, 10, 23 až IX, 11, 28.
7. **Pád Říma.** Roku 410 vtrhnou do Říma Gótové. Pohané viní křesťanského Boha a Augustin začne psát Boží obec. — doložený text — Retractationes II, 43, 1; Britannica.
8. **Konec v obleženém Hippu.** Když Vandalové pustoší Afriku, utěšuje se podle Possidia větou jednoho mudrce, že velký není ten, kdo má za velkou věc, že padá dřevo a kamení a umírají smrtelní. Umírá ve třetím měsíci obléhání. — tradovaný (zpráva přítele a životopisce) — Possidius 28 a 29; SEP větu určuje jako Plótínovu (Enneady I, 4, 7). Possidius Plótína nejmenuje (*cuiusdam sapientis sententia*); SEP píše, že prý zemřel „s Plótínovým slovem na rtech“, Possidius tu větu ale klade do doby pustošení, ne do chvíle smrti. Doporučená formulace: „Possidius, jeho přítel, vypráví, že se v těch dnech utěšoval větou jednoho mudrce: …“

### Citáty

| # | Id (návrh) | Znění v atlasu (vlastní převod) | Místo | Latinsky | Kapitola |
| --- | --- | --- | --- | --- | --- |
| 1 | `vyznani-ii-3-7` | „Předstíral jsem, že jsem udělal, co jsem neudělal, abych nevypadal tím ubožejší, čím jsem byl nevinnější.“ | II, 3, 7 | fingebam me fecisse quod non feceram, ne viderer abiectior quo eram innocentior | 1 |
| 2 | `vyznani-ii-9-17` | „Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“ | II, 9, 17 | (oddíl a) | 1 (druhé a poslední užití v celku) |
| 3 | `vyznani-iii-4-7` | „Ta kniha změnila, co jsem cítil.“ | III, 4, 7 | ille vero liber mutavit affectum meum | 2 |
| 4 | `vyznani-iii-4-8` | „Láska k moudrosti má řecké jméno: filozofie.“ | III, 4, 8 | amor autem sapientiae nomen graecum habet philosophiam | 2 |
| 5 | `vyznani-iii-6-10` | „Říkali ‚pravda, pravda‘, pořád mi ji říkali, a nikde v nich nebyla.“ | III, 6, 10 | et dicebant, ‚veritas et veritas‘, et multum eam dicebant mihi, et nusquam erat in eis | 3 |
| 6 | `vyznani-v-8-15` | „A lhal jsem matce, a jaké matce!“ | V, 8, 15 | et mentitus sum matri, et illi matri | 3 |
| 7 | `vyznani-v-14-24` | „Když jsem otvíral srdce tomu, jak krásně mluví, vcházelo do něj spolu s tím i to, jak pravdivě mluví, pomalu, krok za krokem.“ | V, 14, 24 | dum cor aperirem ad excipiendum quam diserte diceret, pariter intrabat et quam vere diceret, gradatim quidem | 4 |
| 8 | `vyznani-vi-6-9` | „On se radoval a já byl plný úzkosti, on byl bez starosti a já se třásl.“ | VI, 6, 9 | et certe ille laetabatur, ego anxius eram, securus ille, ego trepidus | 4 |
| 9 | `vyznani-viii-11-27` | „Ten spor v mém srdci byl jen spor mě samého proti mně samému.“ | VIII, 11, 27 | ista controversia in corde meo non nisi de me ipso adversus me ipsum | 5 |
| 10 | `vyznani-viii-12-28` | „Jak dlouho ještě? Zítra a zase zítra? Proč ne hned?“ | VIII, 12, 28 | quamdiu, quamdiu, ‚cras et cras‘? quare non modo? | 5 |
| 11 | `vyznani-viii-12-29` | „Vezmi, čti! Vezmi, čti!“ | VIII, 12, 29 | tolle lege, tolle lege | 5 |
| 12 | `vyznani-ix-10-24` | „A zatímco jsme o ní mluvili a toužili po ní, dotkli jsme se jí na okamžik celým úderem srdce.“ | IX, 10, 24 | et dum loquimur et inhiamus illi, attingimus eam modice toto ictu cordis | 6 |
| 13 | `vyznani-ix-11-28` | „Nic není daleko od Boha.“ | IX, 11, 28 | nihil longe est deo | 6 (slova Moniky; věta před citátem to řekne) |
| 14 | `vyznani-xi-14-17` | „Co je tedy čas? Když se mě nikdo neptá, vím to. Když to chci vysvětlit tomu, kdo se ptá, nevím.“ | XI, 14, 17 | quid est ergo tempus? si nemo ex me quaerat, scio; si quaerenti explicare velim, nescio. | 7 |
| 15 | `vyznani-x-27-38` | „Pozdě jsem tě miloval, kráso tak dávná a tak nová, pozdě jsem tě miloval!“ | X, 27, 38 | sero te amavi, pulchritudo tam antiqua et tam nova, sero te amavi! | 5 nebo 8 (záloha) |
| 16 | `bozi-obec-xiv-28` | „Dvě lásky tedy vytvořily dvě obce: pozemskou láska k sobě až k pohrdání Bohem, nebeskou láska k Bohu až k pohrdání sebou.“ | Boží obec XIV, 28 | Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui. | 8 a hlas na otázce 8 (dvě užití) |
| 17 | `vyznani-i-1-1` | „Stvořil jsi nás pro sebe a naše srdce je nepokojné, dokud nespočine v tobě.“ | I, 1, 1 | fecisti nos ad te et inquietum est cor nostrum donec requiescat in te | úvod portrétu nebo atribut (oddíl b) |

Poznámky k převodům:

- **3:** *affectus* není „názor“, ale to, co člověk cítí a kam ho to táhne; Pilkington „altered my affection“. Hned za tím III, 4, 7: nepřesvědčil ho způsob řeči, ale co kniha říká (*neque mihi locutio sed quod loquebatur persuaserat*); portrét to může podat parafrází.
- **5:** manichejci, kterým Augustin patřil devět let (IV, 1, 1: od devatenáctého do osmadvacátého roku života). Do textu stačí „sekta, která o sobě tvrdila, že zná pravdu o světle a tmě“: SEP ji popisuje jako dualistické náboženství perského původu, v severní Africe varianta křesťanství, stát ji stíhal jako herezi.
- **7:** *diserte* je „výmluvně“; „krásně“ zní studentovi přirozeněji a neztrácí protiklad s „pravdivě“.
- **8:** žebrák byl „už, myslím, opilý“ (*iam, credo, saturum*); Augustin šel přednést chvalořeč na císaře, ve které „měl lhát víc“ (*quibus plura mentirer*). Obojí patří do scény, ne do citátu.
- **10:** *modo* je „hned, teď“; „zítra a zase zítra“ drží zdvojené *cras et cras*. Navazuje na VIII, 5, 12 („Hned. Už hned. Ještě chvilku.“), které bere cesta (oddíl d).
- **11:** v dobovém českém překladu „Vezmi, čti! Vezmi, čti!“ (výstava augustiniánů); podle VIII, 12, 29 hlas „jako hocha nebo dívky, nevím“ ze sousedního domu. Místo z Pavla (Římanům 13, 13–14) portrét necituje: mluví o obžerství, opilství, smilstvu a sváru; stačí „jedna věta o tom, jak přestat žít pro to, co chce tělo“.
- **12:** mluví se o moudrosti, ze které je všechno, co bylo i bude. Portrét to nevykládá teologicky; scéna stojí na oknu, na rozhovoru a na tom, že to trvalo jen chvíli.
- **13:** slova Moniky přátelům, když se jí ptali, jestli se nebojí zemřít tak daleko od domova; Augustin u toho nebyl, „slyšel to potom“. Věta před citátem: „Přátelům, kteří se jí ptali, jestli se nebojí zemřít daleko od domova, prý odpověděla:“ Tvar v datech: `osoba: augustin` jako u slov Helvidia Priska v Epiktétovi (věta před citátem řekne, kdo mluví).
- **16:** *civitas* je „obec“ i „město“; český název díla „O Boží obci“ (J. Nováková, Vyšehrad 1950) drží „obec“. Druhá polovina XIV, 28 dává hlasu na otázce 8 konkrétní věc (oddíl f).
- **17:** „pro sebe“, nebo „k sobě“ (*ad te*): starší český překlad má „pro sebe“ (výstava augustiniánů); „k sobě“ víc drží směr pohybu. Doporučuji „pro sebe“, zní přirozeně.

### Návrh kapitol portrétu (zpověď)

Forma podle života (pravidlo pestrosti 11): každou kapitolu otevře otázka, kterou si Augustin ve Vyznáních klade sám, a odpověď nesou jeho věty. Portrét neříká „Augustin si myslel“, ale „Augustin píše“. Rámec: biskup kolem čtyřiceti pěti let (396–400) se ohlíží za vlastním mládím; tak to dělá i video, takže portrét a cesta mají stejný úhel.

| Kapitola | Otázka (pracovní nadpis) | Místo a rok | Příběh | Citáty | Hračka nebo čin |
| --- | --- | --- | --- | --- | --- |
| úvod | Kdo píše o vlastních hříších? | Hippo, asi 397 | Biskup diktuje knihu, ve které se přizná ke všemu, za co se stydí | 17 | — |
| 1 | Proč jsem to udělal? | Thagaste, kolem 370 | Hrušky krátce (odkaz na video v cestě), chlubení se před vrstevníky | 1, 2 | Kdo žil dřív? nebo Přehrát život (hlavička) |
| 2 | Co mi ta kniha udělala? | Kartágo, 373 | Hortensius | 3, 4 | — |
| 3 | Kde je pravda? | Kartágo, Řím, 373–384 | Devět let u manichejců; Monika pláče a biskup jí řekne, ať nechá syna být; lež v přístavu | 5, 6 | Volba: „Komu bys v tu chvíli věřil?“ (pracovní) |
| 4 | Jak to ten biskup dělá? | Milán, 384–386 | Ambrož mluví a čte potichu; opilý žebrák; žena, kterou poslal zpět do Afriky | 7, 8 | — |
| 5 | Proč ne hned? | zahrada v Miláně, léto 386 | Celá scéna „Vezmi, čti“ | 9, 10, 11 | **hračka** (oddíl i, otázka k) |
| 6 | Co je víc než tohle všechno? | Ostia, 387 | Okno, rozhovor, smrt Moniky | 12, 13 | — |
| 7 | Co je čas? | Hippo, kniha XI | Otázka, kterou zná každý, a nikdo ji neumí vysvětlit | 14 | odkaz na cestu 34 |
| 8 | Co zbude, když padne Řím? | Hippo, 410–430 | Gótové v Římě, Boží obec, obléhání Hippa, Possidiova zpráva | 16 | Zkus to žít |

- **Ke kapitole 3:** Monika se podle III, 12, 21 obrátila na jednoho biskupa, ať se synem promluví. Odmítl: „Nech ho tam. Jen se za něj modli. Sám čtením přijde na to, jaký je to blud.“ A když nepřestávala plakat: „Jdi, ať žiješ: není možné, aby syn těchto slz zahynul.“ To vypráví Augustin podle toho, co mu matka „často připomínala“; je to přímá řeč z pramene, ne vymyšlená. Kdo byl ten biskup, Augustin neříká.
- **Ke kapitole 4:** ženu, se kterou žil asi čtrnáct let a měl syna Adeodata (SEP; Vyznání IV, 2, 2 a VI, 15, 25), poslal v Miláně zpět do Afriky, aby se mohl výhodně oženit. Ona slíbila, že jiného muže mít nebude; on si za dva roky čekání našel jinou. Píše, že srdce, které k ní přilnulo, měl „rozseknuté a zraněné, krvácelo“ (*cor … concisum et vulneratum mihi erat et trahebat sanguinem*). Patří to k poctivosti zpovědi a k otázce celku (chci a nechci), proto doporučuji dvě věty v kapitole 4; jméno ženy Augustin neuvádí, my také ne (otázka k).
- **Ke kapitole 6:** smrt matky je citlivé místo pro studenta, který někoho ztratil (celek 12 to řeší na první obrazovce). Kapitola zůstává u okna a u Moničiných slov; Augustinův pláč po pohřbu (IX, 12, 29–33) nepotřebuje.
- **Rozsah:** portrét má osm kapitol a úvod; P7 smí 3 a 4 spojit, když text přeroste. Kapitola 5 je nejdelší a nese hračku.
- **Tentýž citát nejvýš dvakrát v celku:** 2 (video a kapitola 1), 16 (kapitola 8 a hlas na otázce 8), 10 a VIII, 5, 10 (portrét a cesta, oddíl d). Přehled je v oddílu i.

### Nové prameny (`zdroje.yaml`, P7)

```yaml
  - { id: augustin-bozi-obec, druh: pramen, nazev: "Boží obec IX, 4; XIV, 9 a 28; XIX, 4", autor: Augustin, dilo: "De civitate Dei, latinsky (The Latin Library)", url: "https://www.thelatinlibrary.com/augustine/civ14.shtml", overeno: 2026-11-29, poznamka: "IX, 4: Gelliův příběh o stoikovi v bouři a Epiktétova kniha; dojmy nejsou v naší moci, souhlas ano; spor stoiků s platoniky je spíš o slovech. XIV, 9: apatheia patří až k životu bez hříchu. XIV, 28: dvě lásky vytvořily dvě obce; v nebeské si lidé slouží v lásce, ti, kdo vedou, radou, ti, kdo jsou vedeni, poslušností. XIX, 4: stoikové chtějí být blažení sami ze sebe (místo o sebevraždě moudrého do studentského textu ne)." }
  - { id: augustin-retractationes, druh: pramen, nazev: "Revize II, 43", autor: Augustin, dilo: "Retractationes, latinsky (augustinus.it)", url: "https://www.augustinus.it/latino/ritrattazioni/index2.htm", overeno: 2026-11-29, poznamka: "II, 43, 1: Řím vyvrácen vpádem Gótů pod králem Alarichem; ctitelé mnoha bohů to přičítali křesťanství, proto začal psát Boží obec; dílo ho drželo několik let a má 22 knih." }
  - { id: possidius-vita, druh: pramen, nazev: "Život Augustinův 28–29", autor: Possidius, dilo: "Sancti Augustini vita, lat. a angl. H. T. Weiskotten (Princeton 1919), Internet Archive", url: "https://archive.org/details/sanctiaugustiniv00possrich", overeno: 2026-11-29, poznamka: "Čten latinský text v OCR. 28: Vandalové pustoší Afriku, utěšoval se větou jednoho mudrce: nebude velký, kdo má za velkou věc, že padá dřevo a kamení a umírají smrtelní (Plótína Possidius nejmenuje); Hippo obléháno skoro čtrnáct měsíců. 29: ve třetím měsíci obléhání onemocněl horečkou." }
```

## d) Úryvky pro blok Úryvek s otázkou · hotovo

Tři úryvky, všechny vlastní převod z latiny (O'Donnell, The Latin Library) s Pilkingtonem po ruce. Věty jsou očíslované tak, jak je blok nabídne k označení; „…“ značí vynechané místo. Nad úryvkem stojí, kdo píše, kdy a komu (otázka 7 kontroly kurikula). **Do cesty jdou úryvky 1 a 2**; úryvek 3 nese Augustinovu stranu Sporu (oddíl e) a v cestě je jako text, ne jako třetí Úryvek s otázkou (pravidlo pestrosti 1: formát nejvýš dvakrát).

### Úryvek 1: Kde se Augustin opraví (Vyznání II, 8, 16 – II, 9, 17)

*Nad úryvkem:* Píše biskup Augustin kolem roku 397, asi třicet let po té noci s hruškami. Mluví k Bohu.

1. Na té krádeži jsem miloval krádež samu, nic jiného.
2. A přece sám bych to neudělal, tak si pamatuji svou tehdejší mysl, sám bych to vůbec neudělal.
3. Miloval jsem tedy i společnost těch, s nimiž jsem to udělal. …
4. Kdybych tehdy miloval ty hrušky, které jsem ukradl, a chtěl si je užít, mohl jsem je vzít i sám. …
5. Radost ale nebyla v hruškách, byla v činu samém, a dělala ji parta, která to dělala se mnou. …
6. Smáli jsme se, jako by nás lechtalo u srdce, že jsme napálili ty, kdo by to od nás nečekali.
7. Proč mě tedy těšilo něco, co bych sám nedělal? Snad proto, že se nikdo nesměje rád sám?
8. Smích člověka občas přepadne i o samotě; ale já bych to sám neudělal, vůbec ne sám.

| Věta | Latinsky (začátek) | Místo |
| --- | --- | --- |
| 1 | in illo furto in quo ipsum furtum amavi, nihil aliud | II, 8, 16 |
| 2 | et tamen solus id non fecissem (sic recordor animum tunc meum) | II, 8, 16 |
| 3 | ergo amavi ibi etiam consortium eorum cum quibus id feci | II, 8, 16 |
| 4 | quia si tunc amarem poma illa quae furatus sum et eis frui cuperem, possem etiam solus | II, 8, 16 |
| 5 | sed quoniam in illis pomis voluptas mihi non erat, ea erat in ipso facinore quam faciebat consortium simul peccantium | II, 8, 16 |
| 6 | risus erat quasi titillato corde, quod fallebamus eos qui haec a nobis fieri non putabant | II, 9, 17 |
| 7 | cur ergo eo me delectabat quo id non faciebam solus? an quia etiam nemo facile solus ridet? | II, 9, 17 |
| 8 | sed tamen etiam solos … vincit risus aliquando … at ego illud solus non facerem, non facerem omnino solus | II, 9, 17 |

**Otázka (pracovní):** Augustin nejdřív napíše, že na krádeži miloval jen krádež samu. Ve které větě zjistí, že to nebyla celá pravda?

**Odpovídají věty 3 a 5** (3 je oprava sama, „tedy“; 5 řekne, kde ta radost byla). Věta 8 odpovídá taky: vyřadí smích jako vysvětlení. Zpětná vazba (pracovní, P8 dopíše skillem `atlas-psani`):

- **1:** Tohle je právě to tvrzení, které Augustin o dvě věty dál opraví. Najdeš místo, kde to udělá?
- **2:** Tady se to láme: sám by to neudělal. Jaký závěr z toho vyvodí hned v další větě?
- **3:** Ano. „Tedy“ je oprava: nemiloval jen krádež, ale i ty, s nimiž kradl. Co by se změnilo, kdyby u toho nebyli?
- **4:** Tahle věta vyřadí hrušky: kdyby šlo o ně, stačil by sám. Ještě ale neříká, co tedy bylo místo nich.
- **5:** Ano. Radost nebyla v hruškách, ale v činu, a ten dělala parta. Jen parta jsou zase jednotliví kluci; Augustin se o kus dál přizná, že ten uzel nerozplete (II, 10, 18).
- **6:** Smích u toho byl a Augustin ho zkouší jako vysvětlení. Hned ho ale sám vyvrátí. Kde?
- **7:** Tady se Augustin ptá, neodpovídá. Odpověď přijde v další větě.
- **8:** I tohle sedí: smát se umí člověk i sám, krást by sám nešel. Smích tedy vysvětlením není; zbývá parta.

### Úryvek 2: Řetěz (Vyznání VIII, 5, 10–12)

*Nad úryvkem:* Milán, léto 386. Augustinovi je jednatřicet a ví, jak chce žít. Píše o tom asi o deset let později a mluví k Bohu.

1. Toužil jsem po tom, ale byl jsem spoutaný, ne cizím železem, ale vlastní železnou vůlí.
2. Ze zvrácené vůle vznikla touha; když se touze slouží, vznikne zvyk; a když se zvyku nikdo nebrání, vznikne nutnost.
3. Tak spolu bojovaly dvě mé vůle, jedna stará a druhá nová, a jak se svářily, trhaly mi duši. …
4. Už jsem neměl ani tu výmluvu, že pravdu neznám: tu už jsem znal jistě. …
5. Věděl jsem jistě, že je lepší vydat se tvé lásce než podlehnout vlastní touze; jenže to první se mi líbilo a přesvědčovalo mě, to druhé mě lákalo a drželo.
6. Neměl jsem co odpovědět, jen líná a ospalá slova: „Hned. Už hned. Ještě chvilku.“
7. Jenže „hned a hned“ nemělo konce a „ještě chvilku“ se táhlo dlouho.

| Věta | Latinsky (začátek) | Místo |
| --- | --- | --- |
| 1 | cui rei ego suspirabam, ligatus non ferro alieno sed mea ferrea voluntate | VIII, 5, 10 |
| 2 | quippe ex voluntate perversa facta est libido, et dum servitur libidini, facta est consuetudo, et dum consuetudini non resistitur, facta est necessitas | VIII, 5, 10 |
| 3 | ita duae voluntates meae, una vetus, alia nova … confligebant inter se atque discordando dissipabant animam meam | VIII, 5, 10 |
| 4 | et non erat iam illa excusatio … quia incerta mihi esset perceptio veritatis: iam enim et ipsa certa erat | VIII, 5, 11 |
| 5 | ita certum habebam esse melius tuae caritati me dedere quam meae cupiditati cedere, sed illud placebat et vincebat, hoc libebat et vinciebat | VIII, 5, 12 |
| 6 | nisi tantum verba lenta et somnolenta: ‚modo‘, ‚ecce modo‘, ‚sine paululum‘ | VIII, 5, 12 |
| 7 | sed ‚modo et modo‘ non habebat modum et ‚sine paululum‘ in longum ibat | VIII, 5, 12 |

Ve větě 3 je vynechané „illa carnalis, illa spiritalis“ (jedna tělesná, druhá duchovní); věta 2 vynechává předchozí „velle meum tenebat inimicus“ (mé chtění držel nepřítel, tj. ďábel), které by v úryvku potřebovalo vysvětlení. Ve větě 5 „tvé lásce“ (*tuae caritati*): Vyznání mluví k Bohu, nadpis úryvku to řekne.

**Otázka (pracovní):** Augustin už ví, co chce, a přesto to odkládá. Kterou větou vysvětluje proč?

**Odpovídá věta 2** (řetěz: chtění, touha, zvyk, nutnost), **věta 1** taky (řetěz je jeho vlastní vůle). Zpětná vazba:

- **1:** Ano, a je to zvláštní obraz: pouta nejsou cizí, je to jeho vlastní vůle. Jak se ale z vůle stane řetěz? To vysvětlí věta hned za ní.
- **2:** Ano. Každý článek drží ten další: co člověk chce, z toho je touha, ze služby touze zvyk, a zvyk, kterému se nikdo nebrání, už jen táhne. Proto jedno rozhodnutí nestačí.
- **3:** Tahle věta popisuje boj, ne jeho příčinu. Proč stará vůle vyhrává, když nová ví víc?
- **4:** Tady Augustin vyřadí jednu odpověď: nevědomost. Sókratés učil, že kdo ví, co je dobré, ten to udělá. Augustin ví, a neudělá. Co tedy chybí, když ne vědění?
- **5:** Blízko: to horší ho drží, protože ho láká. Proč ale láká víc než to, co uznává za lepší? Hledej v první polovině úryvku.
- **6 a 7:** Takhle zní odkládání zevnitř a znáš ho i z vlastního večera. Popisuje ho ale, nevysvětluje.

### Úryvek 3: Ruka poslechne, vůle ne (Vyznání VIII, 8, 20 – VIII, 9, 21)

Pro Augustinovu stranu Sporu (oddíl e) a pro kapitolu 5 portrétu. Kdyby autor chtěl Úryvek s otázkou místo Úryvku 1 nebo 2, otázka zní „Proč mysl neposlechne sama sebe, když ruka poslechne hned?“ a odpovídá věta 6.

1. Když jsem si rval vlasy, bil se do čela nebo sepjal prsty kolem kolena, udělal jsem to, protože jsem chtěl.
2. A nedělal jsem to, co jsem chtěl nesrovnatelně víc a co bych mohl udělat hned, jakmile bych to chtěl.
3. Tady totiž chtít už znamenalo udělat; a přece se to nestalo. …
4. Odkud ta podivnost? Mysl rozkáže tělu, a to hned poslechne; mysl rozkáže sama sobě, a vzpírá se.
5. Rozkáže, aby chtěla, není to nikdo jiný než ona sama, a přece to neudělá. …
6. Nechce však celá, a proto celá nerozkazuje.
7. Chtít zčásti a zčásti nechtít tedy není nic podivného, je to nemoc mysli.

Latinsky: 1 „si vulsi capillum, si percussi frontem, si consertis digitis amplexatus sum genu, quia volui, feci“ (VIII, 8, 20); 2 „et non faciebam quod et incomparabili affectu amplius mihi placebat, et mox ut vellem possem“ (VIII, 8, 20); 3 „ibi enim facultas ea, quae voluntas, et ipsum velle iam facere erat; et tamen non fiebat“ (VIII, 8, 20); 4 „unde hoc monstrum? … imperat animus corpori, et paretur statim; imperat animus sibi, et resistitur“ (VIII, 9, 21); 5 „imperat animus ut velit animus, nec alter est nec facit tamen“; 6 „sed non ex toto vult: non ergo ex toto imperat“; 7 „non igitur monstrum partim velle, partim nolle, sed aegritudo animi est“ (vše VIII, 9, 21). *Monstrum* je „zázrak, zrůdnost, podivná věc“; „podivnost“ drží, že se Augustin diví, ne děsí.

### Co musí blok umět, aby šel postavit v K1

- **Text složený z vět**, každá je tlačítko v toku odstavce (ne seznam); na 390 px se zalamuje jako text, na klávesnici Tab jde po větách a Enter nebo mezerník větu označí. Výpustka „…“ stojí mezi větami jako text, nedá se označit.
- **Nad úryvkem řádek „kdo, kdy, komu“** (malým písmem) a pod ním místo v díle; po odkrytí se u každé věty ukáže její místo (II, 8, 16).
- **Jedna i víc správných vět:** u každé věty vlastní zpětná vazba s důvodem, i u nesprávných (žádné „špatně“). Odpovídající věty jsou dvě nebo tři; student může označit kteroukoli a zkusit znovu, žádné body.
- **Po první volbě** blok nabídne „Proč zrovna tahle?“ jako volbu ze dvou až tří důvodů (ne pole na psaní; pravidlo pestrosti 8). Důvody jsou volitelné; když je student přeskočí, zpětná vazba se ukáže stejně.
- **Na konci** se zvýrazní všechny odpovídající věty a jedna věta „Co z toho plyne“ (pracovně „Augustin ten uzel nerozplete“, P8).
- **Data v YAML** (`src/content/bloky/<id>.yaml`): `uvod` (kdo, kdy, komu), `otazka`, `vety[]` s `text`, `misto`, `odpovida: true|false`, `zpetna`; `duvody[]` volitelně; `zdroj` (id pramene) a `preklad` (vlastní převod, podle čeho). V MDX jeden řádek `<Uryvek id="…" />`.
- **Deník:** zapíše se, kterou větu student označil první (pro Návrat a „dřív a teď“), ne text zpětné vazby.
- Blok neukazuje latinu; je jen v podkladech a v YAML jako `original` pro učitele (P8 rozhodne, jestli ji ukázat v listu pro učitele).

## e) Spor Augustin × Epiktétos · hotovo

### Opora

| # | Tvrzení | Typ | Zdroj a místo | Co z toho plyne |
| --- | --- | --- | --- | --- |
| 1 | Augustin převypráví Gelliův příběh: stoik na lodi v bouři zbledne, bohatý cestující se mu vysmívá, Gellius se ptá proč a stoik vytáhne z mošny Epiktétovu knihu: dojmy, které na mysl dopadnou, nejsou v naší moci, souhlas s nimi ano | doložený text | Boží obec IX, 4 (latinsky celé); Gellius, Attické noci XIX, 1 (`gellius-epiktetos`, ověřeno 2. 10. 2026, XIX, 1, 14–21) | Augustin Epiktétovo učení zná, ale jen z druhé ruky |
| 2 | Augustin v IX, 4 se stoikem v jádru **souhlasí**: spor stoiků s platoniky o vášních je podle něj spíš o slovech; mysl moudrého vášním nepřitaká a tím nad nimi vládne | doložený text | Boží obec IX, 4 („de verbis eos potius quam de rebus facere controversiam“) | IX, 4 není polemika s Epiktétem. Spor se na ni opřít nedá jako na „Augustin proti Epiktétovi“ |
| 3 | Augustin sám psal po epiktétovsku (kniha III, tedy 391–395, už jako kněz; ne „mladý“, oprava v O po revizi): „nic není tolik v naší moci jako vůle sama“ | doložený text | O svobodné vůli III, 3, 7 („quapropter nihil tam in nostra potestate, quam ipsa voluntas est“), spis začatý 388 a dokončený snad až 395 (SEP) | Epiktétova pozice je i Augustinova vlastní, starší |
| 4 | Ideál mudrce nezávislého na všem, co lze ztratit, převzal Augustin ze stoické etiky, později ho odmítl jako iluzi: stoikové chtějí být blažení „sami ze sebe“ | výklad | SEP oddíl 4 (De beata vita 11; De trinitate 13, 10; Boží obec XIX, 4; Retractationes I, 2); Boží obec XIX, 4 („a se ipsis fieri beatos putantibus“) | obrat proti stoikům je doložený |
| 5 | Vyznání VIII, 5 a VIII, 8–9: vůle je řetěz ze zvyku; ruka poslechne hned, mysl sama sebe ne, protože nechce celá | doložený text | úryvky 2 a 3 (oddíl d) | Augustinova strana Sporu |
| 6 | Epiktétova odpověď na „vím, a přesto nedělám“: nikdo si nemůže myslet, že je mu něco k užitku, a nezvolit to; ukaž člověku jasně, že se mýlí, a neudělá to | doložený text | Rozpravy I, 28, 6–8 (řecky Schenkl, anglicky Long, PerseusDL) | Epiktétova nejsilnější námitka proti „rozdělené vůli“ |
| 7 | Augustinův přítel ze studií se v Římě nechá od kamarádů dotáhnout do arény a prohlásí, že tělo tam dotáhnout mohou, ale mysl a oči ne. Zavře oči, při výkřiku davu je otevře, a odchází jako jeden z davu. **Augustinův vlastní výklad:** mysl byla „audax adhuc potius quam fortis … et eo infirmior quo de se praesumserat, qui debuit de te“ (spíš troufalá než silná, a tím slabší, čím víc spoléhala na sebe, a ne na tebe, Bože); Bůh ho pak naučil „non sui habere sed tui fiduciam“ | doložený text | Vyznání VI, 8, 13 (latinsky celé, The Latin Library, `thelatinlibrary.com/augustine/conf6.shtml`, čteno 5. 12. 2026; převod vlastní). Revize citovala „audacior quam valentior … praesumpserat de se“: tak text nezní | epiktétovské předsevzetí, které nevydrží. Výklad míří přímo na Epiktétovu sázku: přítel spoléhal na vlastní souhlas. Studentský text: „přítel byl spíš troufalý než silný. A tím slabší, čím víc spoléhal sám na sebe, a ne na Boha.“ |

**Verdikt: opora obstojí, ale jinak, než plán čekal.** Boží obec IX, 4 dokládá, že Augustin Epiktétovo učení znal (přes Gellia); nedokládá, že s ním polemizoval. Spor proto netvrdí, že se ti dva přeli. Je to spor dvou odpovědí na tutéž otázku a Augustin sám prošel oběma: v O svobodné vůli psal jako Epiktétos, ve Vyznáních zjistil, že vůle neposlouchá ani sama sebe. Blok Spor lidi, kteří spolu žít nemohli, sám označí jako spor na dálku. **Doporučuji Spor Augustin × Epiktétos ponechat** a ve vztazích ho nezapisovat (oddíl b).

Formulace pro úvod Sporu (pracovní): „Epiktéta Augustin znal jen z jedné knihy, kde o něm vyprávěl jiný autor. Sám ale jako mladý psal skoro jako on: nic prý není tolik v naší moci jako vlastní vůle. Pak přišla zahrada v Miláně.“

### Nejsilnější verze každé strany

- **Epiktétos:** Vůli ti nikdo nevezme: k čemu přitakáš, je jen na tobě, a kdo jedná proti svému dobru, ten se jen mýlí v tom, co mu prospívá.
- **Augustin:** Vůle neposlouchá ani sama sebe: rozkáže ruce a ta poslechne, rozkáže sobě a vzpírá se, protože nechce celá a zvyk ji drží jako řetěz.

Citáty Sporu:

| Strana | Id | Znění | Místo | Poznámka |
| --- | --- | --- | --- | --- |
| Epiktétos | `rozpravy-i-1-23` (je v datech) | „Nohu mi spoutáš. Mou vůli nepřemůže ani Zeus.“ | Rozpravy I, 1, 23 | v portrétu Epiktéta; v celku 11 první užití; v cestě 5 ne |
| Epiktétos | `rozpravy-i-28-6` (nový) | „Může si někdo myslet, že je mu něco k užitku, a přitom to nezvolit? Nemůže.“ | Rozpravy I, 28, 6 | odpověď na Augustina; Médeia (I, 28, 7) zůstává mimo, je to zabití dětí |
| Augustin | `vyznani-viii-9-21` (nový) | „Mysl rozkáže tělu, a to hned poslechne; mysl rozkáže sama sobě, a vzpírá se.“ | Vyznání VIII, 9, 21 | úryvek 3, věta 4 |
| Augustin (dřív) | `o-svobodne-vuli-iii-3-7` (nový) | „Nic není tolik v naší moci jako vůle sama. Je tu hned, jakmile chceme.“ | O svobodné vůli III, 3, 7 | obrat Sporu; mluví Augustin v dialogu s Evodiem |

Obrazy obou stran se potkávají: Epiktétovi mohou spoutat nohu, ne vůli; Augustin je spoutaný „ne cizím železem, ale vlastní železnou vůlí“ (VIII, 5, 10, úryvek 2, věta 1). Spor to může ukázat vedle sebe; VIII, 5, 10 je pak v celku podruhé (úryvek a Spor), na otázce 4 tedy hlas Augustina dostane jinou větu (oddíl f).

```yaml
  - id: rozpravy-i-28-6
    osoba: epiktetos
    autor: Epiktétos
    dilo: Rozpravy
    misto: "I, 28, 6"
    cesky: "Může si někdo myslet, že je mu něco k užitku, a přitom to nezvolit? Nemůže."
    original: "οὐ δύναται οὖν τις δοκεῖν μέν, ὅτι συμφέρει αὐτῷ, μὴ αἱρεῖσθαι δʼ αὐτό; οὐ δύναται."
    preklad:
      druh: vlastni
      podle: "řecký text (H. Schenkl, PerseusDL) a anglický překlad G. Longa"
    zdroj: epiktetos-rozpravy
  - id: vyznani-viii-9-21
    osoba: augustin
    autor: Augustin
    dilo: Vyznání
    misto: "VIII, 9, 21"
    cesky: "Mysl rozkáže tělu, a to hned poslechne; mysl rozkáže sama sobě, a vzpírá se."
    original: "imperat animus corpori, et paretur statim; imperat animus sibi, et resistitur."
    preklad:
      druh: vlastni
      podle: "latinský text (J. J. O'Donnell, The Latin Library) a anglický překlad J. G. Pilkingtona"
    zdroj: augustin-vyznani
  - id: o-svobodne-vuli-iii-3-7
    osoba: augustin
    autor: Augustin
    dilo: O svobodné vůli
    misto: "III, 3, 7"
    cesky: "Nic není tolik v naší moci jako vůle sama. Je tu hned, jakmile chceme."
    original: "quapropter nihil tam in nostra potestate, quam ipsa voluntas est. ea enim prorsus nullo intervallo, mox ut volumus praesto est."
    preklad:
      druh: vlastni
      podle: "latinský text (augustinus.it)"
    zdroj: augustin-o-svobodne-vuli
```

Nový pramen: `{ id: augustin-o-svobodne-vuli, druh: pramen, nazev: "O svobodné vůli III, 3, 7", autor: Augustin, dilo: "De libero arbitrio, latinsky (augustinus.it)", url: "https://www.augustinus.it/latino/libero_arbitrio/index2.htm", overeno: 2026-11-29, poznamka: "Dialog s Evodiem. III, 3, 7: nic není tolik v naší moci jako vůle sama, je tu hned, jakmile chceme; nestárneme ani neumíráme z vůle, ale z nutnosti." }`. U pramene `epiktetos-rozpravy` P7 doplní do poznámky Rozpravy I, 28, 6–8.

### Odlišení od cesty 5

Cesta 5 „Co mám ve svých rukou?“ (`src/content/cesty/co-mam-ve-svych-rukou/`, četl jsem jen názvy kroků a bloky): Epiktétos a Marcus Aurelius třídí, co je v mé moci a co ne (Noha, Tři koše, Dvě půlky, Otrok a císař, Spor s Aristotelem o vnější dobra, Snímek z chatu, Kamenná tvář, Tvoje pravidlo). Končí tím, že v mé moci je úsudek a vůle.

Cesta 10 začíná tam, kde cesta 5 skončila: **co když neposlouchá ani to, co mám ve svých rukou?** Epiktétos v ní nemluví o tom, co je venku, ale brání svou poslední jistotu, vůli. Spor má jiného protivníka (Augustin, ne Aristotelés) a jinou otázku (je vůle v mé moci, ne jsou vnější věci dobra). Cesta 10 nepoužije příběh o Epiktétově noze, citáty `rukojet-1` a `rukojet-9` ani třídění do košů; na cestu 5 odkáže jednou větou u Sporu („Epiktéta znáš z cesty Co mám ve svých rukou?“).

### Kdyby autor Spor nechtěl

Nejbližší náhrada z lidí v datech je **Sókratés**: kdo ví, co je dobré, ten to udělá (stránka období 1 to už vypráví); úryvek 2, věta 4 na něj míří. Místo v Prótagorovi by P8 ověřil znovu. **Pelagius** zůstává jen v textu: mnich, který za Augustinova života tvrdil, že člověk dobro zvládne vlastní vůlí (SEP oddíl 1, polemiky s pelagiány); portrét ho může zmínit v kapitole 8 jednou větou bez jména nebo se jménem, do dat nepřijde.

## f) Hlasy Augustina na otázkách 4 a 8 · hotovo

Formát podle stránek otázek (`src/content/otazky/*.md(x)`, pole `hlasy`: `osoba`, `odpoved` na případ stránky, `myslenka`, `citat`, `zdroje`). Texty jsou pracovní; P8 je dopíše skillem `atlas-psani` a vyfotí osu hlasů na 390 px (Augustin osu roztáhne o pět set let doprava; `npx vite-node scripts/osa-hlasu-rady.ts`).

### Otázka 4 „Jsem svobodný?“, případ „Může za to?“

Kamarád v hádce řekne něco ošklivého a druhý den se omluví: „Jsem prostě výbušný, mám to po tátovi. Nemůžu za to.“ Hlasy, které stránka má: Aristotelés (takovým ses udělal sám, čin po činu), Epikúros (něco je na nás), Chrýsippos (válec: jak se rozjel, je už on), Epiktétos (nikdo ho nenutil, uvěřil dojmu).

- **Odpověď (pracovní):** „Může, i když to teď sám nezastaví. Každý výbuch, kterému nebránil, z něj udělal zvyk. Chtít přestat ale nestačí: vím, jak to je, chtěl jsem a nemohl.“
- **Myšlenka (pracovní):** Augustin výmluvu „jsem prostě takový“ znal zevnitř. Léta věděl, jak chce žít, a nedokázal to. Podle něj si člověk řetěz ukove sám, článek po článku: z chtění touha, z touhy zvyk, ze zvyku nutnost. Přetrhnout ho ale samotným chtěním nedokáže; vysvobodila ho podle jeho víry až Boží milost. Tak to popsal ve Vyznáních:
- **Citát:** `vyznani-viii-11-25` „Víc ve mně zmohlo horší, na které jsem byl zvyklý, než lepší, na které zvyklý nebyl.“ (Vyznání VIII, 11, 25; *plusque in me valebat deterius inolitum quam melius insolitum*.) Řetěz z VIII, 5, 10 tu nebere: v celku je už dvakrát (úryvek 2 a Spor).
- **Zdroje:** `augustin-vyznani`, `sep-augustine`.
- **Jak zapadne:** s Aristotelem souhlasí, že za zvyk může ten, kdo si ho udělal; proti Epiktétovi tvrdí, že vůle sama sebe neposlechne. Je to jediný hlas stránky, který říká „může za to, a přesto to sám nezmění“. Na ose stojí poslední; stránka tím dostane hlas z jiného období, jak chce plán (osa hlasů přes tisíc let).

### Otázka 8 „Jak spolu máme žít?“, případ „Kdo má rozhodnout?“

Třída vybírá cíl výletu: jedni chtějí hlasovat, druzí ať rozhodne, kdo ví, kolik co stojí, třetím je to jedno. Hlasy: Prótagorás (hlasujte všichni), Platón (ať rozhodne, kdo se vyzná), Aristotelés (rozhodněte spolu), Diogenés (proč vůbec jedete?), Epikúros (hlavně klid mezi přáteli), Marcus Aurelius (co pomůže celé třídě).

- **Odpověď (pracovní):** „Než začnete hlasovat, zeptej se, co v tom sporu miluješ: aby bylo po tvém, nebo ty druhé? Kde mají lidi rádi hlavně sebe, vyhraje silnější. Kde se mají rádi navzájem, ten, kdo vede, radí, a ostatní ho rádi poslechnou.“
- **Myšlenka (pracovní):** Roku 410 vyplenili Řím Gótové. Pohané tvrdili, že to je trest za to, že Římané opustili staré bohy a přijali křesťanství. Augustin odpověděl knihou Boží obec. Lidi podle něj nedělí to, jestli jsou Římané, nebo barbaři, ale co milují nejvíc:
- **Citát:** `bozi-obec-xiv-28` „Dvě lásky tedy vytvořily dvě obce: pozemskou láska k sobě až k pohrdání Bohem, nebeskou láska k Bohu až k pohrdání sebou.“ (Boží obec XIV, 28.) Druhé užití v celku (portrét, kapitola 8).
- **Opora odpovědi:** XIV, 28 dál: v pozemské obci vládne touha vládnout (*dominandi libido*), v nebeské „si lidé slouží navzájem v lásce: ti, kdo vedou, tím, že radí, a ti, kdo jsou vedeni, tím, že poslouchají“ (*in hac serviunt invicem in caritate et praepositi consulendo et subditi obtemperando*). Odpověď to bere skoro doslova; P8 může dát tu větu jako citát místo první, kdyby chtěl hlas blíž k případu (pak je XIV, 28 v celku jen jednou v podobě dvou lásek).
- **Zdroje:** `augustin-bozi-obec`, `augustin-retractationes`, `sep-augustine`.
- **Jak zapadne:** jako jediný hlas se neptá kdo, ale proč lidé rozhodují: podle toho, co milují. S Marcem souhlasí, že nejde jen o mě; od Platóna se liší tím, že nevede ten, kdo se vyzná, ale ten, kdo slouží. Vyvažuje ho Prótagorás (hlasujte všichni). Plánovaná výhrada (dvě obce jsou spíš o dějinách) tím padá: druhá věta XIV, 28 mluví přímo o tom, kdo má vést.

### Nové citáty (`zdroje.yaml › citaty`, P7)

```yaml
  - id: vyznani-viii-11-25
    osoba: augustin
    autor: Augustin
    dilo: Vyznání
    misto: "VIII, 11, 25"
    cesky: "Víc ve mně zmohlo horší, na které jsem byl zvyklý, než lepší, na které zvyklý nebyl."
    original: "plusque in me valebat deterius inolitum quam melius insolitum"
    preklad:
      druh: vlastni
      podle: "latinský text (J. J. O'Donnell, The Latin Library) a anglický překlad J. G. Pilkingtona"
    zdroj: augustin-vyznani
  - id: bozi-obec-xiv-28
    osoba: augustin
    autor: Augustin
    dilo: Boží obec
    misto: "XIV, 28"
    cesky: "Dvě lásky tedy vytvořily dvě obce: pozemskou láska k sobě až k pohrdání Bohem, nebeskou láska k Bohu až k pohrdání sebou."
    original: "Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui."
    preklad:
      druh: vlastni
      podle: "latinský text (vyd. B. Dombart a A. Kalb, The Latin Library)"
    zdroj: augustin-bozi-obec
```

Testy: nový hlas mění `otazka.spec.ts`, hlavičky profilů (Augustin: cesta a tři otázky; otázka 10 až v celku 12) a katalog hodin; celé `npm test` hned po přidání (plán období, oddíl 8).

## g) Současné případy · hotovo

Všechny jsou vymyšlené, uvedené „Představ si…“, bez jmen a bez skutečných osob. Pracovní znění; P8 je dopíše skillem `atlas-psani`. Co v nich hlídat:

- **Neopakovat cestu 5:** její krok 6 „Snímek z chatu“ je o urážce ve skupinovém chatu, kterou dostaneš ty. Tady jde o to, co děláš s ostatními, ne co ti někdo udělá; urážka ani snímek obrazovky se neobjeví.
- **Neopakovat cestu 7:** její krok 6 „Třetí čára“ vypráví Aschův pokus o úsudku pod tlakem skupiny (`asch-1951`, `asch-1956`, `franzen-mader-2023`). Cesta 10 ho znovu nevypráví; jde o čin, ne o úsudek. Odkaz jednou větou smí (zastánci v kroku 8), pokus ne.
- **Krádež nesmí vypadat jako legrace ani jako zločin s poučkou.** Augustin svou krádež soudí přísněji, než by kdo čekal; zpětná vazba ji neomlouvá ani nemoralizuje (podklady filmu, oddíl g).

### Parta (krok 3): totéž znovu po hruškách

> Představ si: pátek, devět večer. Jdete v pěti z tréninku kolem benzinky. Jeden se zastaví: „Kdo si troufne? Jedno pití, nikdo si toho nevšimne.“ Peníze máte všichni a pít se ti vlastně nechce. Ostatní se smějí a dívají se na tebe.

**Volba:** Co by tě v tu chvíli táhlo nejvíc? Čtyři možnosti jsou záměrně tytéž jako u videa (hlad → „Chci to pití“, zábava → „Bude legrace“, parta → „Nechci, aby si mysleli, že jsem srab“, zákaz → „Láká mě, že se to nesmí“). Zpětná vazba porovná odpověď s tou, kterou student dal u hrušek (deník, první tah cesty), a s Augustinovým rozborem z úryvku 1: „Augustin by tu partu poznal. Pití nikdo nechce, peníze máte; zbývá to, co on našel u sebe…“ Tím je splněné pravidlo pestrosti 12 (totéž znovu po výkladu).

**Zastánci** této Volby (pro krok 8, pravidlo plánu období): „Nechci vypadat jako srab“: Augustin (II, 9, 17, stud nebýt nestoudný); „Bude legrace“: Augustin taky, s výhradou, že smát se dá i sám (II, 9, 17); „Láká, že se to nesmí“: Augustin to zkouší a sám omezí (II, 6, 14 a II, 9, 17); „Chci to pití“: nikdo z filozofů celku, a právě to je na tom zajímavé.

### Citlivé místo: otázka na vlastní selhání (krok 3, Volba bez pole na psaní)

**Otázka:** Stalo se ti někdy, že jsi s partou udělal něco, co bys sám neudělal?

| Možnost | Zpětná vazba (pracovní) |
| --- | --- |
| Ano, a dodnes mě to mrzí. | Augustin o svých hruškách psal ještě po třiceti letech. To, že tě to mrzí, je ta část tebe, která by sama nešla. Ta se ti bude hodit příště. |
| Ano, ale nic vážného. | Hrušky taky nebyly nic vážného, a Augustin se k nim přesto vracel. Nešlo mu o hrušky, ale o to, co v něm ta noc otevřela. |
| Ne, nebo si na nic nevzpomínám. | Možná ti to jde líp než Augustinovi. Až příště někdo řekne „Pojďme!“, zkus si všimnout, co se v tobě v tu chvíli děje. |
| Tohle si nechám pro sebe. | V pořádku. Na tuhle otázku nemusíš odpovídat nikomu, ani sobě nahlas. |

- **Bez pole na psaní** (plán celku, pravidlo pro citlivé místo). P8 ověří, jestli Volba umí odpověď **neukládat do deníku**; pokud ne, doporučuji tuhle jednu Volbu z deníku vyjmout (K1 to přidá jako volbu bloku). Odpověď se nikde nesčítá a nezobrazuje dalším (učitel ji v hodině nevidí).
- Zpětná vazba nehodnotí; nikde „to je špatně“. Kontakt na pomoc ani poznámku k citlivosti nepřidávám (rozhodnutí autora z celků 6 a 7: kontakt jen jako okrajová informace a ne u každého citlivého místa). Student, na kterém si parta „zábavu“ vybila, otázku nedostane jako výčitku: ptá se na to, co dělal, ne co se mu stalo.

### Nový případ (krok 7, Změň jednu věc)

> Představ si: tvou třídu tenhle týden supluje mladá učitelka, na škole je první týden. Ve třídní skupině se objeví zpráva: „V 10:15 všichni zároveň upustíme propisku. Když se přidají všichni, nikdo nic nedostane.“ Pod ní během minuty přibude dvacet palců nahoru.

**Volba:** Co uděláš v 10:15? „Upustím ji taky.“ / „Neupustím, ale nic neřeknu.“ / „Napíšu do skupiny, že do toho nejdu.“ / „Řeknu jí předem, co se chystá.“

**Změň jednu věc** (tlačítka, každé mění jednu okolnost a student zkusí, jestli se jeho odpověď změní):

1. *Napsal to jen jeden a nikdo další se nepřidal.* (Je to pořád totéž, když chybí parta? Augustin: sám by to neudělal.)
2. *Ta učitelka ti minulý týden pomohla s přihláškou na soutěž.* (Mění se to, když škodu dostane někdo, koho znáš?)
3. *Nikdo by nepoznal, kdo propisku upustil a kdo ne.* (Jde o strach z poznámky, nebo o to, co si o tom myslíš? Epiktétos.)
4. *Ten, kdo to navrhl, ti před měsícem pomohl, když ses nemohl bránit.* (Věrnost partě proti tomu, co chceš sám.)

Změň jednu věc už v cestě 5 je (krok 6); tady je v sedmém kroku, ne první blok, a s jinou otázkou. Pravidlo „první bloky se neopakují“ se ho netýká; „žádný formát víc než dvakrát“ drží (oddíl i).

### Zastánci (krok 8, samostatný krok)

Lidé v datech, kteří by stáli u odpovědí nového případu (Kdo je na tvé straně, pracovně; P8 vybere tři až čtyři a dopíše věty):

| Odpověď | Kdo by stál s tebou | Proč (pracovně, se zdrojem) |
| --- | --- | --- |
| Upustím ji taky. | Augustin, jako šestnáctiletý | „Když se řekne ‚Pojďme!‘, stydíme se nebýt nestoudní.“ (II, 9, 17; video) |
| Neupustím, ale nic neřeknu. | Epiktétos | k čemu přitakáš, je tvoje; co si myslí skupina, ne (Rukojeť 1, Rozpravy I, 1, 23) |
| Napíšu, že do toho nejdu. | Kratés a Hipparchia | žít podle toho, co uznáš sám, ne podle zvyku (cesta 7) |
| Řeknu jí předem. | Augustin, jako biskup | sám se za takovou „hru“ styděl po třiceti letech (II, 9, 17: „lačnost po cizí škodě“) |
| (k Volbě kroku 3) | Aristotelés | kdo jednou ustoupí, ustupuje snáz (Etika III, 5, 1114a; `etika-1114a` je v datech) |

Nejsilnější věta celku pro tenhle krok (pracovně): ten, kdo první napíše „já ne“, dává ostatním větu, se kterou se dá odejít a neztratit tvář. To je přímá odpověď na otázku z filmu (věta za kluka, který nechtěl jít).

### Tři případy pro Návrat (za tři dny v deníku)

1. **Ještě jedno video.** Slíbil sis, že dnes konečně začneš s prací do semináře. Je půl jedenácté a říkáš si: ještě jedno video a jdu na to. (Rozdělená vůle bez party, VIII, 5, 12: „Hned. Už hned. Ještě chvilku.“)
2. **Komentáře.** Spolužačka dá na síť video ze svého tanečního vystoupení. Kamarádi pod ním začnou psát posměšné komentáře; každý přidá jen jeden smajlík. (Parta na síti; komentář tu píšeš ty, nedostáváš ho.)
3. **Výmluva doma.** Kamarádi jedou na koncert do jiného města. Rodiče by tě nepustili, a tak navrhnou, ať doma řekneš, že spíš u jednoho z nich. (Augustin a lež matce v přístavu, V, 8, 15; portrét, kapitola 3.)

Každý případ má jinou stránku otázky: 1 je vůle sama se sebou, 2 je parta a škoda někomu jinému, 3 je parta a lež někomu blízkému. Případ 2 se dotýká studenta, kterému se něco takového stalo; zpětná vazba Návratu proto mluví o tom, kdo píše, ne o tom, jak se cítí ona.

## h) Stránka období Středověk · hotovo

### Scéna: překladatelé v Bagdádu (oprava proti plánu)

**Plán chtěl „překladatele v bagdádském Domě moudrosti“. To neobstojí.** SEP „Greek Sources in Arabic and Islamic Philosophy“ (C. D'Ancona, rev. 23. 3. 2026, četl nástroj WebFetch) píše, že dvorní knihovnu nelze pokládat za instituční středisko překladů z řečtiny do arabštiny; mezi první skupinou překladatelů a dvorem byl ale úzký vztah. Britannica „Bayt al-Hikmah“ (WebFetch) mluví o královské knihovně abbásovských chalífů v Bagdádu, kde pracovali opisovači a knihaři; vrchol měla za al-Ma'múna (813–833). Že v ní sídlila překladatelská akademie, je obraz z populárních knih (D. Gutas, *Greek Thought, Arabic Culture*, 1998, ho vyvrací; Gutase znám jen z citací, např. historyofinformation.com).

**Doporučená scéna (doložená, bez jmen):** V Bagdádu 9. století pracuje otec se synem, křesťanský lékař a jeho syn. Nad Aristotelovou knihou O vyjadřování se dělí o práci: otec ji převádí z řečtiny do syrštiny, syn ze syrštiny do arabštiny. Za překlady platí chalífové a velmoži; jejich knihovna, Dům moudrosti, má vlastní opisovače a knihaře.

| # | Tvrzení | Typ | Zdroj | Formulace |
| --- | --- | --- | --- | --- |
| 1 | Hunajn ibn Isháq (zemř. 873), nestoriánský křesťan, lékař a učenec; jeho syn Isháq ibn Hunajn (zemř. 911) s ním spolupracoval na lékařství i překladech | doložený fakt | SEP D'Ancona („the Nestorian Christian physician and scientist Hunayn ibn Ishaq (d. 873)“) | „křesťanský lékař a jeho syn“ (bez jmen) |
| 2 | Hunajn přeložil O vyjadřování do syrštiny, Isháq pořídil arabský překlad | doložený fakt | SEP D'Ancona | jak výš |
| 3 | Syrské překlady vznikaly hlavně v abbásovském Bagdádu | doložený fakt | SEP D'Ancona („mostly in the ʿAbbasid capital of Baghdad“) | „v Bagdádu“ |
| 4 | Dům moudrosti je královská knihovna chalífů, s opisovači a knihaři; vrchol za al-Ma'múna 813–833 | doložený fakt | Britannica „Bayt al-Hikmah“ | „jejich knihovna, Dům moudrosti“ |
| 5 | Kontext překladů vytvořil al-Ma'mún svým výkladem islámu a role chalífy | výklad | SEP D'Ancona | jen pro perex, ne pro scénu |

Scéna neopakuje žádný portrét (Avicenna a Averroes přijdou s celkem 14 a Aristotelova „Cesta knihy“ je hra celku 14, ne scéna). Obraz: oddíl j.

### Kotvy (`udalosti.yaml`, `druh: kotva`, K2)

```yaml
# Období 3 (celek 11, P6: docs/podklady/celek-11.md › h)
- { id: vypleneni-rima, nazev: Gótové vyplení Řím, od: 410, obdobi: [2, 3], misto: rim, druh: kotva, zdroj: britannica-sack-of-rome }
- { id: korunovace-karla, nazev: Korunovace Karla Velikého císařem, od: 800, obdobi: [3], misto: rim, druh: kotva, zdroj: britannica-leo-iii }
- { id: dum-moudrosti, nazev: Dům moudrosti v Bagdádu, od: 813, do: 833, obdobi: [3], druh: kotva, zdroj: britannica-bayt-al-hikmah }
- { id: velke-schizma, nazev: Rozkol mezi západní a východní církví, od: 1054, obdobi: [3], druh: kotva, zdroj: britannica-schism-1054 }
- { id: krizove-vypravy, nazev: Křížové výpravy, od: 1095, do: 1291, obdobi: [3], druh: kotva, zdroj: britannica-crusades }
- { id: prvni-univerzity, nazev: "První univerzity: Bologna, Paříž, Oxford", od: 1088, do: 1200, obdobi: [3], druh: kotva, zdroj: britannica-university }
- { id: cerna-smrt, nazev: Černá smrt v Evropě, od: 1347, do: 1351, obdobi: [3], druh: kotva, zdroj: britannica-black-death }
```

| Kotva | Co pramen říká | Poznámka |
| --- | --- | --- |
| 410 | Vizigóti Alaricha vstoupili do Říma 24. 8. 410 a tři dny plenili; Boží obec, započatá 413, dala události velkou část jejího symbolického významu (Britannica „Sack of Rome 410“) | Augustin sám: Retractationes II, 43, 1. Okno období 2 sahá do roku 550 a období 3 začíná rokem 400 (`obdobi.yaml`), proto `[2, 3]` jako u sesazení posledního západořímského císaře |
| 800 | Lev III. korunoval Karla císařem 25. 12. 800 v bazilice svatého Petra v Římě (Britannica „Saint Leo III“) | |
| 813–833 | vrchol knihovny za al-Ma'múna (Britannica „Bayt al-Hikmah“) | plán měl „9. století“; kotva potřebuje rok, rozpětí vlády al-Ma'múna je doložené. Název „Dům moudrosti v Bagdádu“, ne „překladatelská akademie“ |
| 1054 | papež Lev IX. a patriarcha Michael Kerullarios se vzájemně exkomunikovali; událost uspíšila konečné rozdělení (Britannica „Schism of 1054“) | Podle běžného výkladu (neověřeno, Britannica to v textu, který WebFetch vrátil, neuvádí) vyhlásili exkomunikaci papežovi legáti v Konstantinopoli. Do názvu kotvy stačí „Rozkol“; podrobnost patří stránce křesťanství (P6N ověří) |
| 1095–1291 | „between 1095, when the First Crusade was launched, and 1291“; koncil v Clermontu svolal Urban II. 18. 11. 1095; 1291 vyhnání latinských křesťanů ze Sýrie (Britannica „Crusades“) | plán měl 1096 (odchod vojsk); pramen dává 1095. Doporučuji 1095, drží se zdroje. Pád Akkonu Britannica v textu nejmenuje |
| 1088–1200 | Bologna „late in the 11th century“, Paříž 1150–1170, Oxford „well established by the end of the 12th century“ (Britannica „University“) | 1088 je tradiční rok Boloně, Britannica ho v textu nedává: doporučuji `od: 1088` jen s poznámkou v YAML, nebo `od: 1100` (konec 11. století). Rozhodnutí v oddílu k |
| 1347–1351 | „between 1347 and 1351“ (Britannica „Black Death“) | podíl mrtvých Britannica v tom textu neuvádí; do názvu ne |

### Věty k otázkám doby (pracovní; P8 je dopíše)

Ověřené pro tento celek jsou jen věty o Augustinovi. Ostatní stojí na hesle, které jsem otevřel dnes (zdroj v závorce); P6 celků 12 až 15 je mohou zpřesnit, P8 je smí použít v tomhle znění.

- **4 Jsem svobodný?** V zahradě v Miláně zjistil Augustin, že vůle neposlouchá ani sama sebe: chtěl, a nemohl. Středověk se pak přel, kolik člověk zmůže sám a kolik mu musí dát Bůh. (Vyznání VIII; SEP Augustine. Odkaz na cestu 10.)
- **3 Má život smysl?** Boëthius čekal ve vězení na popravu a napsal rozhovor s Filozofií o tom, co člověku zůstane, když přijde o všechno. Středověk tu knihu četl ve školách a překládal do skoro všech svých jazyků. (SEP „Boethius“, J. Marenbon, rev. 14. 10. 2026: vězení, poprava asi 526, překlady skoro do všech středověkých jazyků, školní četba od 9. do 12. století.)
- **10 Proč nás něco dojímá?** Hildegarda z Bingenu měla vidění od dětství a ke svým básním skládala hudbu. (Britannica „Saint Hildegard“: vidění od dětství, hudba ke všem 77 básním sbírky Symphonia.) Druhá věta (Boëthius a hudba) až s celkem 12: SEP Boethius o De institutione musica nic neříká.
- **9 Je Bůh?** Anselm z Canterbury hledal jediný důkaz, který by k ničemu dalšímu nepotřeboval a přesvědčil i blázna, který „v srdci říká: Bůh není“. (SEP „Saint Anselm“, T. Williams, rev. 16. 7. 2023.) Tomáš a jeho pět cest až s celkem 13.
- **7 Jak poznám, co je pravda?** Když se Aristotelés vrátil do Evropy přes arabské překlady, musel středověk odpovědět, co dělat, když rozum říká něco jiného než víra. Averroes z Córdoby tvrdil, že pravda pravdě neodporuje. (SEP „Ibn Rushd“, R. Pasnau, rev. 20. 8. 2025: „truth does not oppose truth“, Rozhodující pojednání.) Pozor na rozšířenou „dvojí pravdu“: SEP Averroovi takovou nauku nepřipisuje, mluví o latinských averroistech.
- **2 Co je správné a co dlužím druhým?** Jan Hus byl v Kostnici odsouzen za kacířství a 6. 7. 1415 upálen. (Britannica „Jan Hus“.) Že odmítl odvolat, Britannica v textu, který jsem měl, neříká; ověří P6 celku 15, do té doby věta jen s tím, co je výš.

### Mezitím jinde: Šankara

V Indii učil v 8. století Šankara, že naše nejhlubší já, átman, je totéž co brahman, jediná skutečnost všeho. Svět, který vidíme, podle něj není přelud, ale ani druhá skutečnost vedle ní: je tím, jak se ta jediná jeví.

Zdroj: SEP „Śaṅkara“ (N. Dalal, 4. 10. 2021, WebFetch): „flourished during the eighth century CE“ (jiné návrhy 788–820, 700–750); átman je čisté vědomí, numericky totožné s brahmanem; svět je „objective but less-than-real appearance“, ne druhá skutečnost. Plán chce dvě věty bez odkazu; Šankara v datech není a nepřibude.

### Mapa a čas na stránce

`mapa: { rok: 386, osoba: augustin }` (Milán v roce zahrady; Augustin je jediný člověk období v datech). Po celku 14 zvážit Córdobu s Averroem (plán celku, Co zůstává na později).

### Nové prameny (`zdroje.yaml`, K2)

```yaml
  - { id: britannica-sack-of-rome, druh: encyklopedie, nazev: "Sack of Rome (410)", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/event/Sack-of-Rome-410", overeno: 2026-11-29, poznamka: "Přes WebFetch. Alarichovi Vizigóti vstoupili do Říma 24. 8. 410, tři dny plenili; Augustinova Boží obec (od 413) dala události symbolický význam." }
  - { id: britannica-leo-iii, druh: encyklopedie, nazev: "Saint Leo III", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/biography/Saint-Leo-III", overeno: 2026-11-29, poznamka: "Přes WebFetch. Korunoval Karla Velikého císařem 25. 12. 800 v bazilice svatého Petra." }
  - { id: britannica-bayt-al-hikmah, druh: encyklopedie, nazev: "Bayt al-Hikmah", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/place/Bayt-al-Hikmah", overeno: 2026-11-29, poznamka: "Přes WebFetch. Královská knihovna abbásovských chalífů v Bagdádu, opisovači a knihaři; vrchol za al-Ma'múna (813–833), s knihovnou spojen al-Chwárizmí." }
  - { id: britannica-schism-1054, druh: encyklopedie, nazev: "Schism of 1054", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/event/Schism-of-1054", overeno: 2026-11-29, poznamka: "Přes WebFetch. Vzájemná exkomunikace papeže Lva IX. a patriarchy Michaela Kerullaria, uspíšila konečné rozdělení; den neuvádí." }
  - { id: britannica-crusades, druh: encyklopedie, nazev: "Crusades", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/event/Crusades", overeno: 2026-11-29, poznamka: "Přes WebFetch. Koncil v Clermontu 18. 11. 1095; mezi 1095 a 1291 mnoho výprav; 1291 vyhnání latinských křesťanů ze Sýrie; Jeruzalém dobyt v červenci 1099." }
  - { id: britannica-university, druh: encyklopedie, nazev: "University", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/topic/university", overeno: 2026-11-29, poznamka: "Přes WebFetch. Bologna koncem 11. století, první pravá univerzita na Západě; Paříž 1150–1170; Oxford ustálený do konce 12. století." }
  - { id: britannica-black-death, druh: encyklopedie, nazev: "Black Death", dilo: Encyclopaedia Britannica, url: "https://www.britannica.com/event/Black-Death", overeno: 2026-11-29, poznamka: "Přes WebFetch. Pandemie v Evropě 1347–1351, poměrně víc obětí než kterákoli známá epidemie nebo válka do té doby." }
  - { id: sep-arabic-greek, druh: encyklopedie, nazev: "Greek Sources in Arabic and Islamic Philosophy", autor: "Cristina D'Ancona", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/arabic-islamic-greek/", overeno: 2026-11-29, poznamka: "Rev. 23. 3. 2026, přes WebFetch. Dvorní knihovna nebyla institučním střediskem překladů; Hunajn ibn Isháq (zemř. 873), nestoriánský křesťan a lékař, se synem Isháqem (zemř. 911); O vyjadřování: otec do syrštiny, syn do arabštiny; syrské překlady hlavně v Bagdádu." }
  - { id: sep-shankara, druh: encyklopedie, nazev: "Śaṅkara", autor: "Neil Dalal", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/shankara/", overeno: 2026-11-29, poznamka: "4. 10. 2021, přes WebFetch. Působil v 8. století; átman je čisté vědomí, totožné s brahmanem; svět je skutečný jev, ale méně než skutečnost, ne druhá skutečnost." }
```

Prameny k otázkám doby (SEP Boethius, Anselm, Ibn Rushd; Britannica Hildegard a Hus) zapíše P8 až s textem, který je opravdu použije.

## i) Návrh cesty 10 · hotovo

**Pointa (pracovní):** Když dělám, co nechci, nemusí to být slabost ani hloupost: vůle se umí rozdělit, parta jí pomáhá a zvyk ji drží. Kdo tomu rozumí, má větu, se kterou se dá odejít.

**Úvod a závěr se píšou naposledy** (P8) a porovnají se s cestou 5 (stejná otázka 4) a s hotovými cestami antiky. Závěr se ptá na první tah cesty: odhad „Proč to udělali?“ z videa.

### Osnova: osm kroků

| Krok | Název (pracovní) | Co student dělá | Bloky | Pramen |
| --- | --- | --- | --- | --- |
| 1 | Hrušky, které nikdo nechtěl | Pustí si první část videa, tipne si, proč to udělali (nebo vlastními slovy), pustí si druhou část | `<Video id="augustin-hrusky" />` | film-0, oddíl a |
| 2 | Kde se opraví | Čte, co Augustin napsal o třicet let později, a najde větu, kde opraví sám sebe | Úryvek s otázkou (úryvek 1) | II, 8, 16 – II, 9, 17 |
| 3 | Kdo si troufne? | Případ u benzinky: co by ho táhlo nejvíc (tytéž čtyři důvody jako u videa); pak otázka na vlastní selhání bez pole na psaní | Volba; Volba (citlivá, bez deníku) | oddíl g |
| 4 | Ještě chvilku | Augustin v Miláně ví, co chce, a odkládá; student najde větu, která vysvětlí proč; **hračka Řetěz** (otázka k) | Úryvek s otázkou (úryvek 2); kresba Řetěz | VIII, 5, 10–12 |
| 5 | Ruka poslechne, vůle ne | Spor Augustin × Epiktétos; krátce zahrada a „Vezmi, čti“ s odkazem do portrétu | Spor | VIII, 8–9 a 12; Rozpravy I, 1, 23 a I, 28, 6; O svobodné vůli III, 3, 7 |
| 6 | V aréně | Zkouška Sporu na příběhu: Augustinova přítele kamarádi dotáhnou na gladiátory: „tělo tam dotáhnout můžete, mysl ne“. Než se dozví konec, tipne, kdo by kterou dnešní větu podepsal; pak konec příběhu | Příběh; Kdo by to řekl? (Augustin, nebo Epiktétos); Odkryj | VI, 8, 13; oddíl e |
| 7 | Sám, nebo s nimi? | Nový případ (propiska v 10:15) a čtyři změny jedné okolnosti | Změň jednu věc | oddíl g |
| 8 | Věta na odchod | Kdo stál s ním u odpovědí kroků 3 a 7; napíše větu, kterou řekne partě, když nechce jít; Zkus to žít; Do hodiny | Kdo je na tvé straně; Závěr cesty; Do hodiny | oddíl g |

Návrat: tři případy z oddílu g (Ještě jedno video, Komentáře, Výmluva doma), za tři dny v deníku.

- **První čin do 120 slov** (pravidlo 7): krok 1 je video; úvod nad ním nejvýš dvě věty.
- **Názvy kroků** se neopakují s cestou 5 (Noha, Tři koše, Dvě půlky, Otrok a císař, Záleží na tom, co mě potká?, Snímek z chatu, Kamenná tvář, Tvoje pravidlo). **První blok** cesty 5 je Příběh s citátem, cesty 10 Video.
- **Scéna „Vezmi, čti“ patří portrétu:** krok 5 ji vypráví dvěma až třemi větami a odkáže na kapitolu 5 portrétu.
- **Anekdoty v `src/content`:** Augustin se zatím objevuje jen v bloku videa (`grep -rl augustin src/content`); Alypius v aréně, lež v přístavu ani žebrák nikde nejsou.
- **Nový případ a zastánci jsou dva kroky** (7 a 8); zastánci i pro Volbu kroku 3.
- **Citlivé místo:** krok 3, Volba bez pole na psaní (oddíl g).
- **Testy po novém hlasu:** P8 pustí celé `npm test` hned po přidání hlasů na otázky 4 a 8.

### Citáty celku: nejvýš dvakrát

| Citát | Kde |
| --- | --- |
| II, 9, 17 „Pojďme, udělejme to!“ | video; portrét, kapitola 1 |
| VIII, 5, 10 řetěz („ne cizím železem“) | úryvek 2 (krok 4); Spor (krok 5) |
| VIII, 9, 21 „Mysl rozkáže tělu…“ | Spor; portrét, kapitola 5 |
| VIII, 12, 28 „Proč ne hned?“ | portrét, kapitola 5; krok 5 (zkratka scény), nebo jen portrét |
| VIII, 11, 25 „Víc ve mně zmohlo horší…“ | hlas na otázce 4 |
| XIV, 28 dvě lásky | portrét, kapitola 8; hlas na otázce 8 |
| Rozpravy I, 1, 23 | Spor (v portrétu Epiktéta je, ale ten není v celku) |
| Rozpravy I, 28, 6 | Spor |
| O svobodné vůli III, 3, 7 | Spor; portrét, kapitola 5 (volitelně) |

### Rozpis aktivit a pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`)

Rozpis z plánu celku (Úryvek s otázkou, Parta, Přehrát život, Kdo by to řekl?, Video) zůstává; P6 přidává Spor, Změň jednu věc, Kdo je na tvé straně a hračku Řetěz. Přehrát život patří portrétu (hlavička), ne cestě.

| Pravidlo | Jak ho cesta drží |
| --- | --- |
| 1 Aspoň čtyři druhy aktivit, aspoň jedna hračka, formát nejvýš dvakrát | čtení pramene (Úryvek ×2), rozhodnutí (Volba ×2, Spor, Změň jednu věc), vybavení (Kdo by to řekl?), obraz a pohyb (Video), zkušenost (Návrat, Zkus to žít), tvorba (věta na odchod). **Hračka:** Řetěz; bez ní pravidlo neplatí (otázka k) |
| 2 Jiná kostra než předchozí cesta | cesta 33 (celek 10) má v krocích 6 až 8 Spor, Změň jednu věc a Kdo je na tvé straně. Proto je Spor v cestě 10 už v kroku 5 a mezi něj a nový případ vstupuje aréna s Kdo by to řekl?; poslední krok s Kdo je na tvé straně mají všechny cesty od celku 9 (pravidlo 10). Začátek (Video, Úryvek) cesta 33 nemá |
| 3 Období přinese aspoň dva nové formáty | Úryvek s otázkou a Video v cestě (dosud jen v dílně) |
| 5 Čte, rozhoduje, hýbe, vybavuje si | úryvky; Volby a Spor; Řetěz a Změň jednu věc; Kdo by to řekl? |
| 6 Vytvoř, spočítej o sobě, zažij, hádej a zjisti | věta na odchod; Zkus to žít (počítá svá „ještě chvilku“); Zeptej se tří lidí; tip mezi částmi videa |
| 7 První čin do 120 slov, první obrazovka scéna nebo otázka | video |
| 8 Hra před polem na psaní | jediné pole na psaní je věta na odchod (tvorba s formou); citlivá otázka pole nemá |
| 9 Závěr pokaždé jiný | věta na odchod (dopis kamarádovi, pravidlo, rada už byly; věta pro partu ne) |
| 10 Poslední krok jedna obrazovka | krok 8: odpovědi, kdo stál s ním, věta na odchod jako lístek do deníku |
| 12 Totéž znovu po výkladu | krok 3 vrací čtyři důvody z videa; závěr se ptá znovu „Proč to udělali?“ |

Každá aktivita projde čtyřmi otázkami autora (odnese si něco, přemýšlí sám, zůstává otevřená, chtěl by ji udělat). Nejslabší je krok 2: hledání věty může působit jako školní úkol. Drží ho to, že student hledá místo, kde se autor sám opraví, a zpětná vazba u každé věty říká proč.

### Závěrečné pravidlo, Zkus to žít, Do hodiny

- **Věta na odchod** (závěr): „Napiš jednu větu, kterou řekneš, až parta řekne ‚Pojďme!‘ a ty nechceš.“ Zpětná vazba: dobrá věta na odchod nikoho neurazí, nic nevysvětluje a nechá dveře otevřené i ostatním (navazuje na otázku z filmu). Pod tím znovu „Proč to udělali?“ a studentova první odpověď z kroku 1 vedle sebe (dřív a teď).
- **Zkus to žít:** jeden den si všímej každého „ještě chvilku“ a „hned“: kolikrát to řekneš a co pak uděláš. (Vlastní čísla; VIII, 5, 12.)
- **Zeptej se tří lidí** (doma nebo ve třídě): „Udělal jsi někdy s partou něco, co bys sám neudělal?“ Nejde o přiznání, ale o to, jestli to znají i ostatní. (Kurikulum: „S někým“.)
- **Do hodiny:** ve dvojici nad případem z kroku 7: „Udělal bys to sám?“; jeden obhajuje „upustím ji taky“, druhý „napíšu, že do toho nejdu“, pak se prohodí. Otázka pro třídu po videu: „Proč to udělali?“ hlasováním, bez jmen.

### Sedm otázek kontroly kurikula (`docs/plany/kurikulum.md` › Kontrola kurikula)

1. **Co si student odnese do života?** „Když jdu s partou, můžu chtít, co bych sám nechtěl. Když to vím a mám připravenou větu, dá se odejít.“
2. **Kompetence:** sociální a personální (vlastní úsudek proti tlaku party: kroky 3, 7, 8); komunikativní (najít v textu větu, která odpovídá, a obhájit volbu: kroky 2 a 4); k řešení problémů (je vůle v mé moci? Spor, krok 5, a jeho zkouška v aréně, krok 6).
3. **S někým:** Do hodiny ve dvojici; Zeptej se tří lidí; otázka pro třídu po videu.
4. **Ví na začátku, k čemu to je, a na konci posoudí, kam došel?** Úvod řekne, o čem cesta je (P8). Na konci stojí jeho první odhad z videa vedle věty na odchod.
5. **Jádro (hodina):** video, úryvek 1, Parta (kroky 1 až 3). **Rozšíření:** Řetěz, aréna, Spor, nový případ, portrét.
6. **Výstup RVP G** (tabulka v `docs/architektura.md`, kurikulum › Středověk): „posuzuje lidské jednání z hlediska etických norem a svědomí jednotlivce“ (celá cesta); „rozliší hlavní filozofické směry … porovná řešení základních filozofických otázek v jednotlivých etapách“ (Spor stoika s Augustinem přes tři sta let); stránka křesťanství slouží výstupu „rozlišuje významné náboženské systémy“.
7. **Práce se zdrojem:** úryvky mají nad sebou, kdo píše, kdy a komu: biskup o třicet let později, v řeči k Bohu. Krok 2 učí všimnout si, že autor sám sebe opravuje; Spor ukazuje, že Augustin Epiktéta znal jen z cizí knihy.

## j) Obrázky · hotovo

Nic jsem nestáhl. Údaje z API Wikimedia Commons (`imageinfo`, `extmetadata`, 29. 11. 2026). Stahuje se až s výslovným souhlasem autora (otázka k).

| Soubor (Commons) | Co zobrazuje | Autor / instituce | Licence | Velikost | Odkaz | Pro |
| --- | --- | --- | --- | --- | --- | --- |
| Rome, Lateran, Capella Sancta Sanctorum, Fresco of Augustine.jpg | **nejstarší dochované zobrazení Augustina**: muž v tóze sedí nad otevřenou knihou, freska asi 550–600 | neznámý autor; Lateránský palác v Římě (podle popisu na Commons kaple Sancta Sanctorum) | public domain | 777 × 1143, 457 kB | https://commons.wikimedia.org/wiki/File:Rome,_Lateran,_Capella_Sancta_Sanctorum,_Fresco_of_Augustine.jpg | **portrét (doporučuji)** |
| … (cropped).jpg | výřez téže fresky | totéž; výřez Karmakolle | public domain | 625 × 780, 443 kB | https://commons.wikimedia.org/wiki/File:Rome,_Lateran,_Capella_Sancta_Sanctorum,_Fresco_of_Augustine_(cropped).jpg | záloha (menší) |
| Sandro Botticelli - St Augustine - WGA02709.jpg | Botticelli, Svatý Augustin ve studovně, asi 1480, freska v kostele Ognissanti ve Florencii | Sandro Botticelli; Web Gallery of Art | public domain (PD-Art) | 725 × 1165, 166 kB | https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_St_Augustine_-_WGA02709.jpg | portrét, druhá volba |
| Sandro botticelli, sant'agostino nello studio, 1480 circa, … 01.jpg | totéž, nová fotografie ve vysokém rozlišení | fotografie Sailko | **CC BY 3.0** (fotografie; dílo PD) | 2562 × 3918, 6,0 MB | https://commons.wikimedia.org/wiki/File:Sandro_botticelli,_sant%27agostino_nello_studio,_1480_circa,_dall%27ex-coro_dei_frati_umiliati,_01.jpg | jen kdyby WGA nestačila; nutné uvést autora fotografie |
| Vittore carpaccio, visione di sant'agostino 01.jpg | Carpaccio, Vidění svatého Augustina, 1502 (Benátky, Scuola di San Giorgio degli Schiavoni) | Vittore Carpaccio; Web Gallery of Art | public domain | 1059 × 700, 209 kB | https://commons.wikimedia.org/wiki/File:Vittore_carpaccio,_visione_di_sant%27agostino_01.jpg | ne: na obraze je pes a studovna humanisty, scéna z legendy, ne z Vyznání |
| Maqamat hariri.jpg | knihovna se čtenáři, iluminace al-Wásitího z Hariríových Maqám, 1237 (BnF, Arabe 5847) | Jahjá al-Wásití; Bibliothèque nationale de France | public domain | 974 × 989, 446 kB | https://commons.wikimedia.org/wiki/File:Maqamat_hariri.jpg | **stránka období, scéna z Bagdádu** (Britannica obrázek u hesla Bayt al-Hikmah používá jako „učenci v abbásovské knihovně“) |

- **Proč freska z Lateránu:** je nejstarší, Augustin na ní čte (otevřená kniha, „Vezmi, čti“) a nemá svatozář ani biskupskou nádheru, která by z portrétu „zpovědi“ udělala oslavu. Nevýhoda: malé rozlišení (777 px na výšku 1143) a hrubší kvalita; na desce portrétu (hlavička na šířku na telefonu) bude potřeba `vyrez`. Botticelli je ostřejší a slavnější, ale je to renesanční obraz světce, o tisíc let mladší.
- **Popisek fresky (návrh):** „Nejstarší známý obraz Augustina, freska z Lateránu v Římě, 6. století.“ Nápis na fresce jsem nečetl (obrázek jsem si neotevřel, jen údaje z API). Že jde o Augustina, říká popis na Commons; P7 to před napsáním popisku ověří ještě v jednom pramenu (muzeum, monografie).
- **Iluminace z Maqám** je z roku 1237 a z jiného místa, než je scéna (Bagdád 9. století). Popisek to musí říct: „Knihovna v arabské knize ze 13. století.“ Neukazuje Dům moudrosti.
- **Křesťanství:** obraz navrhne P6N podle podkladů stránky (šablona judaismu má vlastní volbu obrazu).

## k) Otevřené otázky pro autora · hotovo

Prázdná odpověď znamená souhlas s doporučením. **U bodu 12 (stahování obrázků) ne.** Nové osoby nenavrhuji: Monika, Alypius, Ambrož, Pelagius a Porfyrios zůstávají jen v textu.

1. **Spor Augustin × Epiktétos jako spor dvou odpovědí, ne jako jejich polemika** (oddíl e). Boží obec IX, 4 dokládá, že Augustin Epiktétovo učení znal, ale v tom místě s ním souhlasí; obrat přinesou až Vyznání VIII proti jeho vlastní starší větě z O svobodné vůli III, 3, 7. Ve vztazích nic. Doporučuji ano.
   Odpověď:
2. **Scéna stránky Středověk:** otec a syn, křesťanský lékař a jeho syn, překládají v Bagdádu Aristotela přes syrštinu do arabštiny; Dům moudrosti jen jako knihovna chalífů (oddíl h). Plánované „překladatelé v Domě moudrosti“ podle SEP neobstojí. Doporučuji ano.
   Odpověď:
3. **Cassiciacum do dat nedávat** (poloha nejistá, na mapě splyne s Milánem); v portrétu „venkovský statek nedaleko Milána“. Doporučuji ano.
   Odpověď:
4. **Smrt Moniky v Ostii rokem 387** podle Vyznání IX, 11, 28 (SEP má 388). Doporučuji 387.
   Odpověď:
5. **Hračka Řetěz v kroku 4** (kresba s pohybem: chtění, touha, zvyk, nutnost; každé „ještě chvilku“ přidá článek a jedno klepnutí řetěz nepřetrhne; jde zastavit). Bez ní cesta nesplní pravidlo pestrosti 1 (aspoň jedna hračka); plán celku kresbu nechtěl. Doporučuji ano a postavit ji v K1 vedle Úryvku s otázkou (stejný skill `atlas-komponenta`); kresbu uvidíš dřív, než se popíše jako hotová.
   Odpověď:
6. **Žena, kterou Augustin poslal zpět do Afriky** (VI, 15, 25): dvě věty v kapitole 4 portrétu, bez jména (Augustin ho neuvádí). Patří k poctivosti zpovědi i k otázce celku. Doporučuji ano.
   Odpověď:
7. **Chlubení se před vrstevníky** (II, 3, 7, „předstíral jsem, že jsem udělal, co jsem neudělal“) v kapitole 1 obecně, bez sexuální souvislosti, ve které to Augustin píše. Doporučuji ano.
   Odpověď:
8. **Citlivá Volba v kroku 3 se neukládá do deníku** a nikde se nesčítá; K1 přidá Volbě tuto možnost, když ji nemá. Doporučuji ano.
   Odpověď:
9. **Kotva prvních univerzit od roku 1088** (tradiční rok Boloně; Britannica jen „konec 11. století“, K2 rok doloží z webu boloňské univerzity, jinak `od: 1100`). Doporučuji 1088 s dokladem.
   Odpověď:
10. **Křížové výpravy 1095–1291** (od výzvy v Clermontu, jak má Britannica), ne 1096. Doporučuji 1095.
    Odpověď:
11. **Vlastní převody** všech citátů a úryvků, jako ve filmu (publikovaný český překlad jsem neměl v ruce). Doporučuji ano; kdybys chtěl publikovaný, P7 by potřeboval výtisk (Šubrt 2019 nebo vydání 2015).
    Odpověď:
12. **Stáhnout dva obrázky** (oba public domain, Wikimedia Commons): fresku Augustina z Lateránu, 6. století, 777 × 1143 px, 457 kB, pro portrét; iluminaci knihovny z Hariríových Maqám (BnF, 1237), 974 × 989 px, 446 kB, pro stránku období. Druhá volba pro portrét: Botticelli (WGA, 725 × 1165 px, 166 kB). **Prázdná odpověď tady souhlas není.**
    Odpověď:
13. **Atribut Augustina „nepokojné srdce“** (ikona `heart`) podle první stránky Vyznání (I, 1, 1). Doporučuji ano.
    Odpověď:
14. **Hlas na otázce 8 s citátem o dvou láskách** (Boží obec XIV, 28, první věta); druhá věta téhož místa (kdo vede, radí, ostatní poslouchají) nese odpověď na případ. Doporučuji první větu jako citát a druhou v odpovědi.
    Odpověď:

## l) Obrat: co Augustina drželo a co ho pustilo (P9) · hotovo

Podklad pro portrét jako jeden příběh s ústřední myšlenkou „chtěl, a nemohl“ (připomínky autora po P8). Vše z Vyznání (latinsky J. J. O'Donnell, The Latin Library, staženo a čteno celé knihy V až VIII 4. 12. 2026; Pilkingtonův anglický překlad na New Advent po ruce u VIII, 6–7). Typ všech tvrzení: **doložený text** (Augustinova vlastní vzpomínka); kde mluví jiný člověk (Victorinus, úředník v Trevíru), je to zpráva z druhé ruky, kterou Augustin převypráví: portrét ji podá nepřímou řečí („řekl příteli, že…“), ne citátem. Převody vlastní.

### Co ho drželo

| # | Co | Místo | Latinsky (výtah) | Doporučená formulace |
| --- | --- | --- | --- | --- |
| 1 | Odklad od devatenácti: od Hortensia uběhlo skoro dvanáct let, a pořád „zítra najdu“ | VI, 11, 18; VIII, 7, 17 | *ecce iam tricenariam aetatem gerebam, in eodem luto haesitans … dum dico, ‚cras inveniam‘*; *multi mei anni mecum effluxerant (forte duodecim anni)* | „Bylo mu skoro třicet a pořád stál v témže blátě. Zítra, říkal si, zítra to najdu.“ |
| 2 | Modlitba z mládí: dej mi čistotu, ale ještě ne; bál se, že ho Bůh vyslyší hned | VIII, 7, 17 | *da mihi castitatem et continentiam, sed noli modo. timebam enim ne me cito exaudires* | citát `vyznani-viii-7-17`; kontext „jako mladík, na samém začátku mládí“ (po Hortensiovi, Kartágo) |
| 3 | Kariéra: přátelé ve vysokých místech, možná i místo místodržitele, žena s penězi; „ale počkej, i tohle je sladké“ | VI, 11, 19 | *sed expecta: iucunda sunt etiam ista … vel praesidatus dari potest. et ducenda uxor cum aliqua pecunia* | nepřímou řečí: „Hned se ale sám sebe zarazil: počkej, i tohle je přece sladké.“ Praesidatus = místodržitelství provincie; studentovi „místo místodržitele“. |
| 4 | Výhodná svatba: Monika ji domlouvá, dívce chybějí asi dva roky do věku, kdy se smí vdát, čeká se na ni | VI, 13, 23 | *puella petebatur, cuius aetas ferme biennio minus quam nubilis erat … exspectabatur* | „Matka mu domluvila nevěstu z dobré rodiny. Na svatbu byla ještě mladá a čekalo se na ni dva roky.“ Věk nevěsty (asi deset až jedenáct let podle římského práva) do textu nedávat: odvádí od příběhu. |
| 5 | Družka poslaná zpět do Afriky; slíbila, že jiného muže nepozná; on si mezitím našel jinou, „nebyl jsem milovník manželství, ale otrok touhy“ | VI, 15, 25 | *non amator coniugii sed libidinis servus eram, procuravi aliam* | dvě věty jako v P7; nově „Do svatby zbývaly dva roky. Tak dlouho čekat nevydržel a našel si jinou.“ |
| 6 | Řetěz: Alypius ho od ženění zrazuje; Augustin „táhne svůj řetěz a bojí se, že ho někdo vysvobodí“ | VI, 12, 21 | *trahebam catenam meam, solvi timens* | do textu jen obraz („bál se, že mu ho někdo sundá“); citát Řetězu nese cesta (VIII, 5, 10), druhý citát o řetězu by se opakoval |
| 7 | Výmluva manichejců: nehřešíme my, hřeší v nás jiná přirozenost; lichotilo to jeho pýše | V, 10, 18 | *non esse nos qui peccamus, sed nescio quam aliam in nobis peccare naturam, et delectabat superbiam meam extra culpam esse* | „U manichejců se mu líbilo i jejich učení o zlu: nehřeší člověk, ale něco cizího v něm. Byl tak bez viny.“ Výslovně je to Řím 383, „ještě tehdy“, tedy názor, který měl dlouho; do kapitoly Kartágo bez data. Zahrada pak na tu výmluvu odpoví (VIII, 11, 27). |
| 8 | Zvyk mluví v zahradě: staré radosti ho tahají za šaty a šeptají, jestli je pouští; zvyk se ptá, jestli si myslí, že bez nich vydrží | VIII, 11, 26 | *dimittisne nos? … putasne sine istis poteris?* | nepřímou řečí, bez sexuálních narážek („staré radosti“); jsou to Augustinovy zosobněné hlasy, ne slova skutečných lidí |

### Co ho tlačilo

| # | Co | Místo | Latinsky (výtah) | Doporučená formulace |
| --- | --- | --- | --- | --- |
| 9 | Ambrož: poslouchal, jak krásně mluví, a dovnitř vcházelo i to, jak pravdivě; katolická víra se mu přestala zdát neobhajitelná | V, 14, 24–25 | *pariter intrabat et quam vere diceret, gradatim quidem*; *manichaeos quidem relinquendos esse decrevi* | citát `vyznani-v-14-24` (už v portrétu); V, 14, 25: rozhodl se manichejce opustit a zůstat katechumenem, „dokud mu nezazáří něco jistého“ |
| 10 | Ambrožův výklad Písma: „litera zabíjí, duch oživuje“; Augustin zadržoval souhlas, bál se pádu, a „víc ho dusilo, že visí“ | VI, 4, 6 | *tenebam enim cor meum ab omni adsensione timens praecipitium, et suspendio magis necabar* | obraz visení se hodí, ale do portrétu ne (kapitola by měla čtyři obrazy); Myšlenka 1 už jistotu nese |
| 11 | Knihy platoniků v latinském překladu (Victorinus), jaro 386: našel v nich „neměnné světlo“ nad svou myslí, ale chybí mu cesta | VII, 9, 13; VII, 10, 16; VII, 20, 26; VII, 21, 27 | *inter videntes quo eundum sit nec videntes qua*; *aliud est de silvestri cacumine videre patriam pacis et iter ad eam non invenire … et aliud tenere viam illuc ducentem* | citát `vyznani-vii-21-27`. Které knihy: Augustin je nejmenuje, dnes se má za to, že některá pojednání Plótínova a snad Porfyriova (SEP). Začátek Janova evangelia v nich vypráví stránka křesťanství, portrét to neopakuje. |
| 12 | Simplicianus a Marius Victorinus: slavný římský řečník se sochou na Foru, ctitel starých bohů, prý už křesťan „potají“; „Copak dělají křesťany zdi?“; pak náhle „Pojďme do kostela, chci být křesťan“; vyznání víry nahlas před celým kostelem, šepot „Victorinus, Victorinus“; Augustin „zahořel, že ho napodobí“, ale neudělal to | VIII, 2, 3–5; VIII, 5, 10 | *ergo parietes faciunt christianos?*; *eamus in ecclesiam: christianus volo fieri*; *Victorinus, Victorinus*; *exarsi ad imitandum* | nepřímou řečí; Victorinus se bál urazit přátele (*amicos … reverebatur offendere*), to je spojka s Augustinem. Simpliciana jménem nenazývat („starý kněz, učitel Ambrože“: *patrem in accipienda gratia tunc episcopi Ambrosii*). Victorina jménem ano: nese příběh a přeložil knihy platoniků. |
| 13 | Ponticianus u nich doma v Miláně: rodák z Afriky, vysoký úředník u dvora; vidí na herním stolku Pavlovy listy, vypráví o Antoniovi z Egypta a o klášteře za hradbami Milána, o kterém nevěděli | VIII, 6, 14–15 | *Ponticianus quidam, civis noster in quantum Afer, praeclare in palatio militans*; *supra mensam lusoriam … codicem* | „Jednoho dne je doma navštívil krajan z Afriky, který sloužil u císařského dvora.“ Jméno vynechat. Antonius = egyptský mnich, jméno smí zůstat. |
| 14 | Dva úředníci v Trevíru: císař odpoledne u her v cirku, čtyři druhové na procházce v zahradách u hradeb, dva zabloudí do chatrče, najdou knihu o Antoniově životě; jeden čte a řekne druhému: co u dvora můžeme dosáhnout víc, než být přáteli císaře, a i to je plné nebezpečí; „přítelem Božím, když budu chtít, se stanu hned teď“; oba zůstanou, jejich snoubenky také zasvětí život Bohu | VIII, 6, 15 | *maiorne esse poterit spes nostra in palatio quam ut amici imperatoris simus? … amicus autem dei, si voluero, ecce nunc fio* | nepřímou řečí; „hned teď“ odpovídá Augustinově „Proč ne hned?“ (VIII, 12, 28). Byli *agentes in rebus* (císařští kurýři a inspektoři); studentovi „úředníci u dvora“. |
| 15 | Co ten příběh udělal: Bůh ho „bral zpoza jeho zad, kam se schoval, aby se nemusel vidět, a stavěl ho před jeho vlastní tvář“ | VIII, 7, 16 | *auferens me a dorso meo, ubi me posueram dum nollem me attendere, et constituebas me ante faciem meam* | citát `vyznani-viii-7-16` |
| 16 | Výmluva padla: tvrdil, že odkládá, protože pravda není jistá; teď je jistá a břemeno ho tíží dál | VIII, 7, 18 (a VIII, 5, 11) | *ecce iam certum est, et illa te adhuc premit* | nepřímou řečí v kapitole Zahrada; VIII, 5, 11 má cesta v Úryvku |
| 17 | Výbuch k Alypiovi: nevzdělaní vstávají a berou si nebe, a my se svou učeností se válíme v těle a krvi; pak útěk do zahrady | VIII, 8, 19 | *surgunt indocti et caelum rapiunt, et nos cum doctrinis nostris sine corde, ecce ubi volutamur in carne et sanguine!* | nepřímou řečí, zkráceně („lidé bez vzdělání si berou nebe, a my s celou svou učeností nic“) |
| 18 | V zahradě mu Zdrženlivost ukazuje zástupy chlapců a dívek, mladých i starých: „Ty nedokážeš, co oni?“ | VIII, 11, 27 | *tu non poteris quod isti, quod istae?* | nepřímou řečí jako obraz: „Viděl před sebou tolik lidí, kteří to dokázali, kluky i holky, mladé i staré.“ |

### Spor, který kapitoly posunou

- **Úvod:** otázka „Jak můžeš něco chtít, a roky to neudělat?“; citát VIII, 11, 27 jako odpověď, kdo je protivník.
- **Hrušky (Thagaste, 370):** poprvé udělá, co sám nechce (parta).
- **Kartágo (373):** poprvé chce (Hortensius) a hned odkládá (VIII, 7, 17); výmluva manichejců (V, 10, 18), lež matce.
- **Milán (384–386):** co ho drží (kariéra, svatba, zvyk) a co ho tlačí a nestačí (Ambrož, platonici: vidí cíl, nevidí cestu).
- **Zahrada (léto 386):** lidé, kteří už odešli (Victorinus, úředníci v Trevíru) a zlom; spor „mě samého proti mně samému“ odpoví na výmluvu manichejců.
- **Ostia (387), Hippo (391–430):** co z proměny zbylo: chvíle klidu u okna a dvě lásky, které Augustin od té doby vidí v každém člověku.

### Nové citáty (`zdroje.yaml`)

| Id | Znění v atlasu (vlastní převod) | Latinsky | Kapitola |
| --- | --- | --- | --- |
| `vyznani-viii-7-17` | „Dej mi čistotu a zdrženlivost, ale ještě ne.“ | da mihi castitatem et continentiam, sed noli modo | Kartágo |
| `vyznani-vii-21-27` | „Jedna věc je vidět z lesnatého vrcholu zemi pokoje a nenacházet k ní cestu. Jiná věc je jít po cestě, která tam vede.“ | aliud est de silvestri cacumine videre patriam pacis et iter ad eam non invenire … et aliud tenere viam illuc ducentem | Milán |
| `vyznani-viii-7-16` | „Bral jsi mě zpoza mých vlastních zad, kam jsem se schoval, abych se nemusel vidět, a stavěl jsi mě před mou vlastní tvář.“ | auferens me a dorso meo, ubi me posueram dum nollem me attendere, et constituebas me ante faciem meam | Zahrada |

- **`vyznani-viii-7-17`:** *noli modo* doslova „ne hned“, „ne teď“; „ještě ne“ zní česky přirozeně a drží smysl (Pilkington „but not yet“). *castitas et continentia*: „čistota a zdrženlivost“; ve studentském textu bez výkladu, sexuální rozměr nechá text v náznaku (kapitola Milán: družka a „otrok touhy“).
- **`vyznani-vii-21-27`:** *tenere viam* je „držet se cesty“; „jít po cestě“ zní přirozeněji. Druhá půlka v originále pokračuje o cestě chráněné nebeským císařem; ukrojeno na kontrast vidět, a nejít.
- **`vyznani-viii-7-16`:** oslovení Boha (*tu*) zůstává ve druhé osobě jako v I, 1, 1; uvozovací věta řekne, ke komu mluví.
- **Citáty z portrétu P7, které P9 vyřadil:** `vyznani-iii-6-10` („pravda, pravda“) ustoupil výmluvě manichejců, kterou kapitola potřebuje; v datech zůstává.

### Pramen v `zdroje.yaml`

Poznámka `augustin-vyznani` doplněna o V, 10, 18; VI, 11, 18–19; VI, 12, 21; VI, 13, 23; VI, 14, 24; VII, 9, 13; VII, 10, 16; VII, 20, 26; VII, 21, 27; VIII, 2, 3–5; VIII, 5, 10; VIII, 6, 13–15; VIII, 7, 16–18; VIII, 8, 19; VIII, 11, 26–27.

## Pro skill atlas-overeni

- **Číslování Vyznání a Boží obce na The Latin Library:** Vyznání mají odstavce `kniha.kapitola.odstavec` na samostatném řádku (`8.9.21`); Boží obec má kapitoly v hranatých závorkách (`[XXVIII]`) bez odstavců. Na augustinus.it jsou texty ve framech: obsah je v `<dílo>_<kniha>_libro.htm` (kódování windows-1252).
- **Gellius na The Latin Library** pod `gellius/gellius19.shtml` není (stránka „Pagina amissa“); Attické noci jsou v PerseusDL (`phi1254`).
- **„Dům moudrosti“ jako překladatelská akademie** je populární obraz, který SEP (D'Ancona) a Gutas odmítají; ověřovat u každé scény z Bagdádu.
- **SEP Augustine píše „In 383 he moved to Milan“ a „Ostia, 388“:** obojí je zkratka nebo jiná chronologie; Vyznání samy dávají Řím 383–384 a Ostii v Augustinově 33. roce (387). U Augustina kontrolovat SEP proti Vyznáním.
- **Číslo odstavce Vyznání na The Latin Library** stojí na samostatném řádku jako `kniha.kapitola.odstavec` (`8.6.15`); regulární výraz na dvojčíslí (`\d+\.\d+`) ho rozsekne a vrátí prázdno (P9).
- **Possidius 28:** Augustin se utěšoval větou „jednoho mudrce“ za pustošení Afriky, ne „s Plótínovým slovem na rtech“ při smrti, jak to zkracuje SEP.
