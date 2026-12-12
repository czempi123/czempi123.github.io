# Podklady: celek 14, část 2: Cesta knihy, hlasy a data

Ověřeno 12. 12. 2026 (P6 větve `celek-14`). Jak se ověřovalo, prameny a vlastní převody: `docs/podklady/celek-14.md` (úvod). Osoby a citáty: tamtéž, oddíly a až e. Návrhy stránek: `docs/podklady/celek-14-navrh.md`.

## f) Cesta knihy · hotovo

Zastávky Aristotelových spisů z Athén do Paříže a co se na každé stalo s otázkou, jestli je svět věčný. Každá zastávka má rok, místo a člověka; studentská věta je do 25 slov.

| # | Zastávka | Místo (mista.yaml) | Rok | Kdo | Co se tu stalo s otázkou věčnosti | Zdroj |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Athény | `athenes` (je) | 335–323 př. n. l. | Aristotelés | „Nikdy nebyl čas, kdy by nebyl pohyb, a nikdy nebude.“ Svět podle něj nemá začátek. | Fyzika VIII, 1 (Hardie a Gaye); data Aristotela v lide.yaml |
| 2 | Alexandrie | `alexandrie` (je) | 529 | Jan Filoponos (jen v textu) | Křesťanský učenec napíše knihu proti věčnosti světa, ve stejném roce, kdy Justinián ukončí pohanskou výuku v Athénách. | SEP „John Philoponus“ 3.1 |
| 3 | Bagdád | `bagdad` (nové) | 9. století (813–873) | překladatelé kolem al-Kindího a Hunajn ibn Isháq (jen v textu) | Aristotelés mluví arabsky: Metafyziku přeloží pro al-Kindího jistý Ustáth, Hunajn se synem překládají další spisy. Spolu s nimi doputují Filoponovy argumenty. | SEP D'Ancona 3–4; SEP al-Ghazali 4 (Filoponos v arabské debatě od 9. století) |
| 4 | Buchara | `buchara` (nové) | asi 997 | Avicenna (a al-Fárábí) | Mladý Avicenna čte Metafyziku čtyřicetkrát; svět mu vyjde věčný a zároveň stvořený. | autobiografie (Arberry); SEP Ibn Sina's Metaphysics 5.3 |
| 5 | Bagdád | `bagdad` | asi 1095 | al-Ghazálí | Nesoudržnost filozofů: věčnost světa nelze dokázat a kdo ji učí, odpadl od víry. | SEP al-Ghazali 2 a 4 (knihy vydané kolem 1095) |
| 6 | Córdoba a Sevilla | `cordoba` (nové) | 1169–1195 | Averroes | Chalífa se ptá, jestli je nebe věčné; Averroes pak vykládá Aristotela a odpovídá al-Ghazálímu. | al-Marrákuší; SEP Ibn Rushd 1 |
| 7 | Fustát | `fustat` (nové) | 1190 | Maimonides | Průvodce zbloudilých: věčnost světa není dokázaná, proto Písmo čte doslova. | Průvodce II, 25; SEP Maimonides 1 |
| 8 | Toledo | `toledo` (nové) | asi 1175, asi 1220 | Gerard z Cremony; Michael Scotus (jen v textu) | Arabský Aristotelés a Averroovy komentáře se překládají do latiny. | Wikipedie (rozcestník) podle E. Granta, *A Source Book in Medieval Science* (1974), s. 35 (Gerard přišel do Toleda „z lásky k Almagestu“); SEP Ibn Rushd 9.3 (Michael Scotus kolem 1220); SEP Medieval Philosophy 1.3.3 (Toledo a Sicílie) |
| 9 | Paříž | `pariz` (nové) | 1210 | synoda v Sens, biskup Paříže | Aristotelovy knihy o přírodě se v Paříži nesmějí číst veřejně ani soukromě. | Wikipedie (rozcestník) podle E. Granta (1974), s. 42; Chartularium Universitatis Parisiensis I, č. 11 (neotevřeno) |
| 10 | Paříž | `pariz` | 1277 | biskup Štěpán Tempier | Zakáže 219 tezí; mezi nimi věčnost světa (čl. 80–89). Averroistou se tu nadává. | SEP „Condemnation of 1277“ 1 a 5; SEP Ibn Rushd 9.3 |

**Co zastávky nesou.** Otázka věčnosti světa jde s knihou: Aristotelés ji položí, Filoponos odpoví „ne“, Avicenna „věčný i stvořený“, al-Ghazálí „rouhání“, Averroes „skoro spor o jména“, Maimonides „nedokázané“, Paříž ji zakáže. Student tak vidí, že táž věta mění smysl podle toho, kdo ji čte a kde, a že zdroj, překlad a výklad jsou tři různé věci (kompetence k učení).

**Doporučení.** Zastávka 5 (al-Ghazálí v Bagdádu) se dá sloučit se 3, kdyby blok měl nejvýš osm zastávek; doporučuji ji nechat, protože bez ní chybí odpověď, na kterou Averroes reaguje. Fustát je odbočka z hlavní cesty (kniha tam nejde dál); blok ji může mít jako boční zastávku. Gerard, Michael Scotus, Filoponos, Ustáth a Hunajn jsou jen v textu bloku, do dat nepřibudou (plán období, oddíl 2).

**Data bloku (návrh pro K1, `src/data/cesta-knihy.yaml` nebo props).**

```yaml
- { misto: athenes, rok: -335, osoba: aristoteles, veta: "Aristotelés učí, že nikdy nebyl čas bez pohybu. Svět podle něj nemá začátek." }
- { misto: alexandrie, rok: 529, veta: "Křesťanský učenec Jan Filoponos napíše knihu proti věčnosti světa." }
- { misto: bagdad, rok: 830, priblizne: true, veta: "Aristotelés se učí arabsky. Překládají ho křesťanští lékaři a učenci za peníze chalífů." }
- { misto: buchara, rok: 997, priblizne: true, osoba: avicenna, veta: "Avicenna čte Metafyziku čtyřicetkrát. Rozumí jí až z knížky al-Fárábího za čtyři dirhamy." }
- { misto: bagdad, rok: 1095, osoba: al-ghazali, veta: "Al-Ghazálí píše, že věčnost světa dokázat nejde a kdo ji učí, odpadl od víry." }
- { misto: cordoba, rok: 1169, priblizne: true, osoba: averroes, veta: "Chalífa se Averroa zeptá, jestli je nebe věčné. Averroes pak vykládá Aristotela celý život." }
- { misto: fustat, rok: 1190, osoba: maimonides, odbocka: true, veta: "Maimonides píše, že věčnost světa není dokázaná. Proto Písmo čte doslova." }
- { misto: toledo, rok: 1175, priblizne: true, veta: "V Toledu se arabský Aristotelés a Averroovy výklady překládají do latiny." }
- { misto: pariz, rok: 1210, veta: "V Paříži se Aristotelovy knihy o přírodě nesmějí číst." }
- { misto: pariz, rok: 1277, veta: "Pařížský biskup zakáže 219 tezí, mezi nimi věčnost světa." }
```

Věty jsou pracovní (P8 je projde skillem `atlas-psani`). Rok Athén: Lykeion od roku 335 př. n. l. (data Aristotela v lide.yaml mají pobyt v Athénách 335–323; P7 ověří proti datům).

## g) Islám: rozcestník pro P6N · hotovo

| Téma | Kde hledat | Stav |
| --- | --- | --- |
| Korán česky | I. Hrbek, *Korán*, Odeon 1972, 2. vyd. 1991 (katalog SNK, gloqur.de), další vydání 2000 s komentářem (jediný zdroj) | P6N ověří vydání a citované súry |
| Hidžra 622 | Muhammad s prvními muslimy odešel z Mekky do Jathribu (Medíny) 622; islámský letopočet počítá od začátku lunárního roku hidžry (1. muharram = 16. 7. 622 juliánsky), samotný odchod byl až v září | rok 622 je jistý (Wikipedie „Hijrah“ a „Hijri year“, History.com); Britannicu jsem nedostal, P6N ji ověří. Kotva: `{ id: hidzra, nazev: "Hidžra: Muhammad odchází z Mekky do Medíny", od: 622, obdobi: [3], druh: kotva }` |
| Pět pilířů, sunnité a šíité | Britannica „Islam“, „Pillars of Islam“, „Sunni“, „Shiʿi“; SEP heslo o islámu jako náboženství nemá | P6N |
| Almohadi (kontext pro Averroa a Maimonida) | SEP Ibn Rushd 1.1 (Averroes a nauka Ibn Túmarta), SEP Maimonides 1 (1148, obrácení, odchod, nebo smrt); al-Marrákuší (Fagnan, s. 265: židé navenek vyznávající islám) | ověřeno tady; P6N jen odkáže |
| Zobrazování proroka | stránka islám bez obrazů osob (plán, bod 6) | rozhodnuto |

## h) Hlasy na stránkách otázek · hotovo

### Otázka 7 „Jak poznám, co je pravda?“, případ „Komu věřit?“ (babička a učitelka biologie o žvýkačce)

- **Averroes.** Odpověď: „Pravda pravdě neodporuje. Když se dva zdroje hádají, zjisti, kdo má důkaz. Toho druhého jsi možná jen četl doslova.“ Myšlenka: Averroes byl soudce a filozof. Psal, že víra filozofii nejen dovoluje, ale k ní vyzývá; a kde Písmo zdánlivě říká něco jiného než důkaz, má se číst obrazně. Citát `averroes-fasl-10`. Zdroje: averroes-fasl, sep-ibn-rushd. Zastává možnost „ověřím si to“ i „tomu, kdo se vyzná“ (důkaz).
- **al-Ghazálí.** Odpověď: „Tomu, co sis myslel odmalička, věřit nestačí. Hledej jistotu, kterou by ti nevzal ani zázrak.“ Myšlenka: jako kluk si všiml, odkud lidé mají víru. Pak hledal vědění, o kterém nejde pochybovat, jako že deset je víc než tři. Citát `ghazali-munqidh-deti`. Zdroje: ghazali-munqidh, sep-al-ghazali. Zastává možnost proti „tomu, co sis vždycky myslel“.
- Případ má po přidání sedm hlasů; možnost „tomu, co sis vždycky myslel“ dosud zastánce neměla (Parmenidés i Epikúros ji odmítají): **zastánce pro ni v celku 14 není**, al-Ghazálí ji výslovně odmítá. Zastánce té možnosti doporučuji hledat až v novověku (Hume a zvyk, Burke a tradice) nebo ji nechat jako možnost, kterou atlas nikomu nepřipisuje. Rozhodnutí v oddílu Otevřené otázky.

### Otázka 5 „Kdo vlastně jsem?“, případ „Kdo tě zná líp?“

- **Avicenna.** Odpověď: „Nikdo z nich, a ani tvoje tělo. Zavři oči a zkus nic necítit: to, co i pak ví, že je, jsi ty.“ Myšlenka: Avicenna byl lékař, znal tělo do posledního orgánu. Přesto tvrdil, že já není žádný z nich, a vymyslel pokus. Citát `avicenna-nafs-i1-ja`. Zdroje: avicenna-nafs, sep-arabic-islamic-mind. Odkaz na pokus Létající člověk.

### Otázka 9 „Je Bůh?“ (stránka vzniká v celku 13; případ určí celek 13)

- **Avicenna.** Myšlenka: všechno, co vidíš, mohlo i nebýt, a proto potřebuje příčinu. I kdyby řada příčin neměla konec, celá potřebuje něco mimo sebe, co je samo ze sebe a nemůže nebýt: nutně jsoucí. Citát z pramene doslova nemám (SEP parafrázuje Ilāhiyyāt); hlas bez citátu jako Epikúros na otázce 7, nebo citát doplní P7 z překladu Metafyziky Šifá (M. Marmura 2005). Zdroje: sep-ibn-sina-metafyzika.
- **Maimonides.** Myšlenka: o Bohu víme spíš, čím není, a lepší je mlčet než říct něco, co se na něj nehodí. A že svět začal, rozum nedokáže, ale ani nevyvrátí. Citát `pruvodce-i-59` (nebo `pruvodce-ii-25`, pokud celek 13 bude chtít víru a rozum). Zdroje: maimonides-pruvodce, sep-maimonides.
- Odpovědi (pole `odpoved`) napíše P8 podle případu, který dá celek 13. Pokud celek 13 Avicennu a Maimonida na otázku 9 už dal (odpověď 2 plánu: ne, přijdou tady), převezme celek 14 jen data.

## i) Vztahy, místa a data osob · hotovo

### Vztahy (`vztahy.yaml`)

```yaml
- { od: aristoteles, k: avicenna, typ: vliv-textem, poznamka: "Metafyziku přečetl přes čtyřicetkrát", zdroj: avicenna-autobiografie }
- { od: al-farabi, k: avicenna, typ: vliv-textem, poznamka: "Metafyzice porozuměl až z jeho knížky", zdroj: avicenna-autobiografie }
- { od: aristoteles, k: averroes, typ: vliv-textem, poznamka: "vyložil skoro všechny jeho spisy", zdroj: sep-ibn-rushd }
- { od: al-ghazali, k: avicenna, typ: polemika, poznamka: "Nesoudržnost filozofů: věčnost světa a příčiny", zdroj: sep-al-ghazali }
- { od: averroes, k: al-ghazali, typ: polemika, poznamka: "Nesoudržnost Nesoudržnosti", zdroj: averroes-tahafut }
- { od: averroes, k: maimonides, typ: vliv-textem, poznamka: "jeho výklady Aristotela četl až v Egyptě", zdroj: sep-ibn-rushd }
- { od: aristoteles, k: maimonides, typ: vliv-textem, poznamka: "spor o věčnost světa", zdroj: maimonides-pruvodce }
# až po sloučení celku 13 (Tomáš v datech):
- { od: avicenna, k: tomas, typ: vliv-textem, poznamka: "pojmy jsoucna a bytnosti", zdroj: sep-ibn-sina-metafyzika }
- { od: tomas, k: maimonides, typ: polemika, poznamka: "Rabbi Mojžíš a jména Boha (Summa I, q. 13, a. 2)", zdroj: tomas-summa-i-13 }
```

- **al-Ghazálí → Avicenna je polemika** (směr podle schématu: od polemizoval s k). SEP 4: tři odsouzené nauky jsou „three teachings from Avicenna's philosophy“, první rozprava míří na argumenty Avicenny a al-Fárábího.
- **Tomáš a Maimonides:** Tomáš ho cituje jako „Rabbi Moses“ a jeho výklad (kladná jména Boha znamenají vlastně zápor) odmítá třemi důvody (Summa I, q. 13, a. 2). Proto `polemika` od Tomáše, ne `vliv-textem`; plán měl „Maimonides → Tomáš“, typ upravuji podle pramene.
- **Avicenna → Anselm** vztah nedostane (plán): žili souběžně a neznali se.
- **Averroes ↔ Maimonides** nemají `znali-se`: SEP ani Friedländer setkání nedokládají; Conforteho „Averroes učitelem“ Friedländer odmítá.

### Nová místa (`mista.yaml`, oddíl Středověk)

```yaml
- { id: cordoba, nazev: Córdoba, kde: "v Córdobě", dnes: "Córdoba, Španělsko", souradnice: [-4.780, 37.890] }
- { id: sevilla, nazev: Sevilla, kde: "v Seville", dnes: "Sevilla, Španělsko", souradnice: [-5.995, 37.389] }
- { id: lucena, nazev: Lucena, kde: "v Luceně", dnes: "Lucena, Španělsko", souradnice: [-4.485, 37.409] }
- { id: marrakes, nazev: Marrákeš, kde: "v Marrákeši", dnes: "Marrákeš, Maroko", souradnice: [-7.981, 31.629] }
- { id: fez, nazev: Fez, kde: "ve Fezu", dnes: "Fes, Maroko", souradnice: [-5.003, 34.043] }
- { id: fustat, nazev: Fustát, kde: "ve Fustátu", dnes: "Káhira, Egypt", souradnice: [31.238, 30.005] }
- { id: bagdad, nazev: Bagdád, kde: "v Bagdádu", dnes: "Bagdád, Irák", souradnice: [44.366, 33.315] }
- { id: damask, nazev: Damašek, kde: "v Damašku", dnes: "Damašek, Sýrie", souradnice: [36.292, 33.513] }
- { id: tus, nazev: Tús, kde: "v Túsu", dnes: "u Mašhadu, Írán", souradnice: [59.51, 36.48] }
- { id: buchara, nazev: Buchara, kde: "v Buchaře", dnes: "Buchara, Uzbekistán", souradnice: [64.429, 39.775] }
- { id: afsana, nazev: Afšana, kde: "v Afšaně", dnes: "Afšona u Buchary, Uzbekistán", souradnice: [64.379, 39.994] }
- { id: hamadan, nazev: Hamadán, kde: "v Hamadánu", dnes: "Hamadán, Írán", souradnice: [48.517, 34.800] }
- { id: isfahan, nazev: Isfahán, kde: "v Isfahánu", dnes: "Isfahán, Írán", souradnice: [51.675, 32.653] }
- { id: toledo, nazev: Toledo, kde: "v Toledu", dnes: "Toledo, Španělsko", souradnice: [-4.033, 39.867] }
- { id: pariz, nazev: Paříž, kde: "v Paříži", dnes: "Paříž, Francie", souradnice: [2.352, 48.857] }
```

Souřadnice z Wikidat (12. 12. 2026; Córdoba Q5818, Fustát Q839456, Afšana Q4072887), zaokrouhlené. **Tús** je odhad podle SEP („15 mil severně od Mašhadu“); P7 ho ověří (Wikidata pro staré město Tús jsem nenašel, hledání narazilo na limit dotazů). Před přidáním P7 zkontroluje `mista.yaml`, jestli některé místo nepřidal celek 12 nebo 13 (Paříž přidá celek 13 kvůli Tomášovi, Bagdád možná K2 celku 11 kvůli kotvě): **při sloučení hrozí dvojí id**. Afšana leží 25 km od Buchary: P7 pustí `mini-mapa.spec.ts`; doporučuji Afšanu do mapy nedávat a narození zapsat jako Buchara s poznámkou, nebo Afšanu ponechat jen v textu (plán ji ale chce). Lucena a Córdoba jsou 60 km od sebe, Sevilla 120 km: tři popisky v Andalusii se mohou překrýt.

### Návrhy záznamů osob (`lide.yaml`, období 3)

```yaml
- id: avicenna
  jmeno: Avicenna
  jmeno2: Avicenny
  narozen: { rok: 980, priblizne: true }
  zemrel: { rok: 1037 }
  obdobi: 3
  hloubka: profil
  tradice: islamska
  nabozenstvi: [islam]
  otazky: [5, 9]
  linie: [vira-a-rozum]
  mista:
    - { misto: afsana, role: narozeni, rok: 980, priblizne: true, zdroj: sep-ibn-sina }
    - { misto: buchara, role: studium, do: 999, zdroj: sep-ibn-sina }
    - { misto: hamadan, role: pusobeni, od: 1015, do: 1024, priblizne: true, zdroj: sep-ibn-sina }
    - { misto: isfahan, role: pusobeni, od: 1024, do: 1037, priblizne: true, zdroj: sep-ibn-sina }
    - { misto: hamadan, role: smrt, rok: 1037, zdroj: sep-ibn-sina }
  kdo: Lékař a filozof z Buchary, který celý život putoval od jednoho perského dvora k druhému.
  proc: Spojil Aristotela s vírou v jediného Boha a vymyslel člověka, který se vznáší ve vzduchu a stejně ví, že je.
  atribut: { ikona: lantern, nazev: lampa, proc: "Podle vlastního vyprávění četl a psal v noci u lampy.", zdroj: avicenna-autobiografie }
  zdroje: [sep-ibn-sina, avicenna-autobiografie]

- id: averroes
  jmeno: Averroes
  jmeno2: Averroa
  narozen: { rok: 1126 }
  zemrel: { rok: 1198 }
  obdobi: 3
  hloubka: profil
  tradice: islamska
  nabozenstvi: [islam]
  otazky: [7]
  linie: [vira-a-rozum]
  mista:
    - { misto: cordoba, role: narozeni, zdroj: sep-ibn-rushd }
    - { misto: sevilla, role: pusobeni, od: 1169, do: 1182, priblizne: true, zdroj: sep-ibn-rushd }
    - { misto: marrakes, role: pusobeni, rok: 1182, priblizne: true, zdroj: sep-ibn-rushd }
    - { misto: cordoba, role: pusobeni, od: 1182, do: 1195, priblizne: true, zdroj: sep-ibn-rushd }
    - { misto: lucena, role: exil, od: 1195, do: 1197, priblizne: true, zdroj: sep-ibn-rushd }
    - { misto: marrakes, role: smrt, rok: 1198, zdroj: sep-ibn-rushd }
  kdo: Lékař a soudce z Córdoby, kterému chalífa svěřil vyložit všechny Aristotelovy knihy.
  proc: Tvrdil, že pravda neodporuje pravdě, a v latinské Evropě mu říkali prostě Komentátor.
  atribut: { ikona: scales, nazev: váhy, proc: "Byl soudcem v Seville a v Córdobě jako jeho otec a dědeček.", zdroj: sep-ibn-rushd }
  zdroje: [sep-ibn-rushd, marrakusi-mudzib]

- id: maimonides
  jmeno: Maimonides
  jmeno2: Maimonida
  narozen: { rok: 1138, priblizne: true }
  zemrel: { rok: 1204 }
  obdobi: 3
  hloubka: profil
  tradice: zidovska
  nabozenstvi: [judaismus]
  otazky: [9]
  linie: [vira-a-rozum]
  mista:
    - { misto: cordoba, role: narozeni, zdroj: sep-maimonides }
    - { misto: fez, role: pobyt, od: 1160, do: 1165, zdroj: sep-maimonides }
    - { misto: fustat, role: pusobeni, od: 1166, do: 1204, zdroj: sep-maimonides }
    - { misto: fustat, role: smrt, rok: 1204, zdroj: sep-maimonides }
  kdo: Rabín a lékař z Córdoby, který před pronásledováním odešel přes Fez do Egypta.
  proc: Napsal Průvodce zbloudilých pro žáka, kterého trápilo, jak spojit víru a filozofii.
  atribut: { ikona: ship, nazev: loď, proc: "Ukázal na lodi, jak se k pravdě blížit tím, co o věci popřeme.", zdroj: maimonides-pruvodce }
  zdroje: [sep-maimonides, maimonides-pruvodce]

- id: al-ghazali
  jmeno: al-Ghazálí
  jmeno2: al-Ghazálího
  narozen: { rok: 1056, priblizne: true }
  zemrel: { rok: 1111 }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  tradice: islamska
  nabozenstvi: [islam]
  otazky: [7]
  linie: [vira-a-rozum]
  mista:
    - { misto: tus, role: narozeni, zdroj: sep-al-ghazali }
    - { misto: bagdad, role: pusobeni, od: 1091, do: 1095, zdroj: sep-al-ghazali }
    - { misto: damask, role: pobyt, od: 1095, do: 1097, priblizne: true, zdroj: ghazali-munqidh }
    - { misto: jeruzalem, role: pobyt, rok: 1096, priblizne: true, zdroj: sep-al-ghazali }
    - { misto: tus, role: pusobeni, od: 1097, do: 1111, priblizne: true, zdroj: sep-al-ghazali }
    - { misto: tus, role: smrt, rok: 1111, zdroj: sep-al-ghazali }
  kdo: Nejslavnější učitel Bagdádu, který na vrcholu kariéry všechno opustil a odešel hledat jistotu.
  proc: V Nesoudržnosti filozofů napadl Avicennu a tvrdil, že oheň nepálí bavlnu sám od sebe.
  atribut: { ikona: cup, nazev: rozbitá sklenice, proc: "Napsal, že zděděná víra je jako sklenice: když praskne, musí se roztavit znovu.", zdroj: ghazali-munqidh }
  zdroje: [sep-al-ghazali, ghazali-munqidh]

- id: al-farabi
  jmeno: al-Fárábí
  jmeno2: al-Fárábího
  narozen: { rok: 870, priblizne: true }
  zemrel: { rok: 950 }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  tradice: islamska
  nabozenstvi: [islam]
  linie: [vira-a-rozum]
  mista:
    - { misto: bagdad, role: pusobeni, do: 943, priblizne: true, zdroj: sep-al-farabi }
    - { misto: damask, role: smrt, rok: 950, zdroj: sep-al-farabi }
  kdo: Filozof a hudebník z Bagdádu, kterému říkali druhý učitel; prvním byl Aristotelés.
  proc: Jeho knížka o Aristotelově Metafyzice otevřela Avicennovi oči, a napsal i největší středověkou knihu o hudbě.
  atribut: { ikona: keys, nazev: klíč, proc: "Avicennovi dal klíč k Metafyzice, které sám nerozuměl.", zdroj: avicenna-autobiografie }
  zdroje: [sep-al-farabi, avicenna-autobiografie]
```

- **`nabozenstvi: [islam]`** předpokládá stránku `src/content/nabozenstvi/islam.mdx` z P6N; bez ní test id neprojde. P7a přidá osoby až po P6N.
- **Rok narození Avicenny 980**: SEP říká „70. léta 10. století, snad už 964“; IEP a tradice 980. Doporučuji 980 s `priblizne` (v textu „kolem roku 980“), rozpor v Otevřených otázkách.
- **al-Fárábí smrt 950** (prosinec 950 nebo leden 951): `rok: 950`; v textu „roku 950“ nepsat, jen „zemřel v Damašku“.
- **Medailonková kritéria** (`tests/data/medailonky.test.ts`) P7a zkontroluje; al-Fárábí má jen dvě místa. Atributy `lantern`, `scales`, `ship`, `cup`, `keys` jsou v `docs/design/atributy-ikony.json`; P7 ověří, že se v období neopakují.
- **Kdo a proč** jsou studentský text, každá věta do 25 slov; P7 je projde skillem `atlas-psani`.

### Nové prameny (`zdroje.yaml › prameny`, P7)

```yaml
  - { id: sep-ibn-rushd, druh: encyklopedie, nazev: "Ibn Rushd [Averroes]", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/ibn-rushd/", overeno: 2026-12-12 }
  - { id: sep-al-ghazali, druh: encyklopedie, nazev: "al-Ghazali", autor: "Frank Griffel", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/al-ghazali/", overeno: 2026-12-12 }
  - { id: sep-maimonides, druh: encyklopedie, nazev: "Maimonides", autor: "Kenneth Seeskin", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/maimonides/", overeno: 2026-12-12 }
  - { id: sep-ibn-sina, druh: encyklopedie, nazev: "Ibn Sina [Avicenna]", autor: "Dimitri Gutas", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/ibn-sina/", overeno: 2026-12-12 }
  - { id: sep-ibn-sina-metafyzika, druh: encyklopedie, nazev: "Ibn Sina's Metaphysics", autor: "Amos Bertolacci a Olga Lizzini", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/ibn-sina-metaphysics/", overeno: 2026-12-12 }
  - { id: sep-al-farabi, druh: encyklopedie, nazev: "al-Farabi", autor: "Thérèse-Anne Druart", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/al-farabi/", overeno: 2026-12-12 }
  - { id: marrakusi-mudzib, druh: pramen, nazev: "Kniha obdivuhodného (al-Mu'džib)", autor: "Abd al-Wáhid al-Marrákuší", dilo: "franc. E. Fagnan, Histoire des Almohades, Alžír 1893, s. 209–211, 265–267", url: "https://archive.org/details/histoiredesalmo00margoog", overeno: 2026-12-12 }
  - { id: averroes-fasl, druh: pramen, nazev: "Rozhodné pojednání", autor: Averroes, dilo: "angl. G. F. Hourani (1961); česky O. Beránek, Academia 2012", url: "https://users.manchester.edu/Facstaff/SSNaragon/Online/texts/316/ibn-Rushd,%20DecisiveTreatise.pdf", overeno: 2026-12-12 }
  - { id: averroes-tahafut, druh: pramen, nazev: "Nesoudržnost Nesoudržnosti", autor: Averroes, dilo: "angl. S. Van den Bergh (1954), s textem al-Ghazálího", url: "https://www.muslimphilosophy.com/ir/tt/index.html", overeno: 2026-12-12 }
  - { id: ghazali-munqidh, druh: pramen, nazev: "Vysvobození z bludu", autor: "al-Ghazálí", dilo: "angl. W. M. Watt, The Faith and Practice of al-Ghazali (1953)", url: "https://www.ghazali.org/works/watt3.htm", overeno: 2026-12-12 }
  - { id: maimonides-pruvodce, druh: pramen, nazev: "Průvodce zbloudilých", autor: Maimonides, dilo: "angl. M. Friedländer (1904); česky Průvodce tápajících, přel. A. Kříž", url: "https://www.gutenberg.org/ebooks/73584", overeno: 2026-12-12 }
  - { id: avicenna-autobiografie, druh: pramen, nazev: "Autobiografie", autor: Avicenna, dilo: "angl. A. J. Arberry, Avicenna on Theology (1951), s. 9–13", url: "https://archive.org/details/in.gov.ignca.7274", overeno: 2026-12-12 }
  - { id: avicenna-nafs, druh: pramen, nazev: "Kniha duše (Šifá) I, 1", autor: Avicenna, dilo: "angl. P. Adamson a F. Benevich, JAPA 4 (2018)", url: "https://epub.ub.uni-muenchen.de/66014/1/66014.pdf", overeno: 2026-12-12 }
  - { id: sep-arabic-islamic-mind, druh: encyklopedie, nazev: "Arabic and Islamic Psychology and Philosophy of Mind", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/arabic-islamic-mind/", overeno: 2026-12-12 }
  - { id: sep-philoponus, druh: encyklopedie, nazev: "John Philoponus", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/philoponus/", overeno: 2026-12-12 }
  - { id: sep-condemnation-1277, druh: encyklopedie, nazev: "Condemnation of 1277", autor: "Hans Thijssen", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/condemnation/", overeno: 2026-12-12 }
  - { id: tomas-summa-i-13, druh: pramen, nazev: "Summa theologiae I, q. 13", autor: "Tomáš Akvinský", dilo: "angl. Fathers of the English Dominican Province (New Advent)", url: "https://www.newadvent.org/summa/1013.htm", overeno: 2026-12-12 }
```

Autory hesel SEP Ibn Rushd a Ibn Sina's Metaphysics P7 ověří na stránce hesla (v textu, který jsem stáhl, záhlaví s autory nebylo celé). Poznámky (`poznamka`) k pramenům sestaví P7 z míst, která texty opravdu použijí.

