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
