# Medailonky středověku: podklady

Větev `medailonky-stredovek`, krok P6, 22. 12. 2026. Osoby: Jan Scotus Eriugena, Roger Bacon, Jan Duns Scotus, Mistr Eckhart, Jan Buridan, Christine de Pizan. Souhlas s osobami: `docs/rozhodnuti.md`, 29. 11. 2026 (bod 2, „Ano, všech 21“).

Každé tvrzení jsem četl v otevřeném textu 22. 12. 2026: hesla SEP a IEP celá, prameny v edicích uvedených u citátů. Co se otevřít nepodařilo, stojí v oddílu Neověřené. Překlady citátů jsou vlastní, není-li řečeno jinak. YAML je návrh: do `src/data/` ho přenese další krok.

## Přehled

| Osoba | Nejsilnější příběh | Citát | Co si z něj student odnese |
| --- | --- | --- | --- |
| Eriugena | Kniha o svobodě, kterou odsoudily dva sněmy, a král ho dál chránil | Autorita a rozum (O rozdělení přírody I) | Ptej se na důvod, ne na to, kdo to řekl |
| Roger Bacon | Diamant a kozlí krev: všichni to opisují, on se podíval | Bez zkušenosti (Větší dílo VI, 1) | Co všichni opakují, se dá zkusit |
| Duns Scotus | Tři dny na opuštění Francie, protože nepřešel na stranu krále | Mučení a náhoda (Ordinatio I, 39) | Nejsi kus z řady a mohlo to být i jinak |
| Eckhart | Polévka pro nemocného je víc než vytržení | Jací jsme (Poučné rozhovory 4) | Nejdřív jaký jsem, pak co dělám |
| Buridan | Osel, kterého nikdy nenapsal | žádný (důvod v oddílu 5) | Odklad je taky volba: má smysl, jen když ještě něco zjišťuješ |
| Christine de Pizan | Čte o ženách tak dlouho, až věří knihám víc než sobě | Dívky a škola (Kniha o městě dam I, 27) | Než řekneš „nerozumí tomu“, zeptej se, jestli ho to někdo učil |

**Co krok D v datech změnil** (22. 12. 2026; YAML níž je původní návrh, platí `src/data/`):

- **Roger Bacon:** narození 1220 patří ke druhé chronologii SEP (Oxford asi 1234–42, Paříž 1242–47, Oxford 1248–51, Paříž 1251–79, Oxford od 1280), návrh měl roky z první. „Rychle a tajně“ a zákaz řádu psát papeži jsou v IEP, ne v SEP.
- **Eckhart:** bez Tambachu (kryl se s Erfurtem), Erfurt bez roků (řádek se překryl s Kolínem), Avignon 1327–1328, jinak ho mapa posílala „zpátky domů“.
- **Christine:** bez Poissy (krylo se s Paříží), Paříž bez konce.
- **Buridan:** Paříž do roku 1360, **Duns Scotus:** Kolín už od roku 1307, ze stejného důvodu jako Eckhart.
- **Eriugena:** větu o autoritě má Wikisource, De divisione naturae.

**Co změnila revize** (krok R + O, 23. 12. 2026):

- **Christine:** Paříž je pobyt 1368–1389 a působení od 1390; do Paříže přišla ve čtyřech letech, „působila 1368“ nebyla pravda.
- **Ockham a Duns Scotus:** setkání není doložené, vztah má `naDalku: true` („přel se s jeho učením“).
- **Věta proč u Rogera Bacona a Christine** je upřesněná podle tabulek níž.

## 1. Jan Scotus Eriugena

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Žil asi 800 až asi 877 | přibližný | SEP | „kolem roku 800“, „kolem roku 877“ |
| Pocházel z Irska; místo narození neznáme. Podpis Eriugena znamená „narozený v Irsku“ | doložený (původ), místo ne | SEP | „učenec z Irska“, na mapu narození nedávat |
| Od roku 850 nebo 851 u dvora Karla Holého (Remeš, Laon, Soissons, Compiègne) | doložený | SEP | „na dvoře krále Karla Holého“ |
| Biskupové Hincmar a Pardulus z Laonu ho kolem roku 851 požádali, aby vyvrátil Gottschalka, podle kterého Bůh předem určil jedny ke spáse a druhé k zatracení | doložený | SEP | přímo |
| Odpověděl, že Bůh nikoho předem nezatratil: člověk má svobodnou vůli, ne zajatou (O předurčení 4, 6) | výklad | SEP | přímo |
| Knihu odsoudily sněmy ve Valence (855) a v Langres (859) | doložený | SEP | přímo |
| Král ho chránil dál; kolem roku 860 přeložil z řečtiny Dionýsia Areopagitu | doložený | SEP | přímo |
| Král se ho u stolu zeptal: „Co dělí hlupáka od Skota?“ (sottus, Scottus; Skot tehdy znamenalo Ir). „Jenom stůl.“ | tradovaný, o víc než 200 let mladší | Vilém z Malmesbury, Činy anglických biskupů V, § 240 (Rolls Series 52, s. 392): „Quid distat inter sottum et Scottum?“ „Tabula tantum.“ | „Vilém z Malmesbury vypráví, že…“ |
| Žáci ho ubodali pisátky | legenda | tamtéž | nepoužít |

**Citát** `eriugena-periphyseon-i`: O rozdělení přírody (Periphyseon) I, PL 122, sl. 513. „Auctoritas siquidem ex vera ratione processit, ratio vero nequaquam ex auctoritate. Omnis enim auctoritas, quae vera ratione non approbatur, infirma videtur esse.“ Překlad: „Autorita vzešla z pravého rozumu, ale rozum z autority nikdy. Každá autorita, kterou pravý rozum neschválí, se zdá slabá.“ Říká to v dialogu Žák (Discipulus) a Učitel s ním souhlasí („Nullo modo. Ideoque prius ratione utendum est“), takže názor je Eriugenův.

**Proč:** nejslavnější je anekdota u stolu, ale je pozdní. Do věty `proc` patří doložený spor o svobodu; anekdota se hodí nanejvýš do budoucího profilu.

```yaml
- id: eriugena
  jmeno: Jan Scotus Eriugena
  jmeno2: Jana Scota Eriugeny
  narozen: { rok: 800, priblizne: true }
  zemrel: { rok: 877, priblizne: true }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  nabozenstvi: [krestanstvi]
  linie: [vira-a-rozum]
  mista:
    - { misto: laon, role: pusobeni, od: 851, do: 877, priblizne: true, zdroj: sep-eriugena }
  kdo: Učenec z Irska, který žil na dvoře krále Karla Holého a překládal z řečtiny do latiny.
  proc: Hájil, že Bůh nikoho předem nezatratil a člověk se rozhoduje svobodně, a dva církevní sněmy jeho knihu odsoudily.
  zdroje: [sep-eriugena, eriugena-periphyseon]
```

Laon: SEP ho jmenuje jako jedno z míst dvora a biskup Pardulus, který si knihu vyžádal, byl z Laonu. Je to jediné místo, proto `priblizne`.

## 2. Roger Bacon

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Narozen asi 1214, nebo asi 1220 | sporné | SEP, IEP (1210–1220) | „kolem roku 1220“; do dat rozmezí 1214–1220 |
| Zemřel kolem roku 1292 | přibližný | SEP | „kolem roku 1292“, Oxford |
| Oxford (studium asi 1228–1236), Paříž (mistr umění asi 1237–1247), Oxford, Paříž (do 1279), Oxford od roku 1280 | přibližný | SEP | přímo |
| Františkánem kolem roku 1256 | přibližný | SEP | „vstoupil k františkánům“ |
| Papež Klement IV. ho roku 1266 požádal o spisy rychle a tajně, i proti pravidlům řádu | doložený | SEP | přímo |
| Poslal Větší dílo, Menší dílo a skleněnou čočku; papež roku 1268 zemřel a nevíme, jestli je četl | doložený | SEP | přímo |
| Řád ho v letech 1277–1279 věznil | jen údajné | SEP („purported“) | nepoužít |
| Zakladatel moderní experimentální metody | zkreslené | SEP to odmítá | nepoužít; stačí „chtěl věci vidět“ |

**Příběh (doložený, vlastní slova):** Větší dílo VI, 1 (Bridges II, s. 168). Všichni píšou, že diamant rozbije jen kozlí krev. Bacon píše, že se rozbije snadno i bez ní a jeho úlomky se brousí drahokamy: „Hoc enim vidi oculis meis“ (Viděl jsem to na vlastní oči).

**Citát** `bacon-opus-maius-vi-1`: Větší dílo (Opus maius) VI, 1, Bridges II, s. 167. „sine experientia nihil sufficienter sciri potest.“ Překlad: „Bez zkušenosti nelze nic dostatečně poznat.“

```yaml
- id: roger-bacon
  jmeno: Roger Bacon
  jmeno2: Rogera Bacona
  narozen: { rok: 1220, nejdrive: 1214, nejpozdeji: 1220, priblizne: true }   # tvar rozmezí podle schématu
  zemrel: { rok: 1292, priblizne: true }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  smery: [scholastika]
  nabozenstvi: [krestanstvi]
  mista:
    - { misto: oxford, role: studium, od: 1228, do: 1236, priblizne: true, zdroj: sep-roger-bacon }
    - { misto: pariz, role: pusobeni, od: 1237, do: 1247, priblizne: true, zdroj: sep-roger-bacon }
    - { misto: oxford, role: pusobeni, od: 1280, do: 1292, priblizne: true, zdroj: sep-roger-bacon }
    - { misto: oxford, role: smrt, rok: 1292, priblizne: true, zdroj: sep-roger-bacon }
  kdo: Anglický františkán, který učil v Paříži a v Oxfordu a poslal papeži tajně vyžádanou knihu i skleněnou čočku.
  proc: Tvrdil, že bez zkušenosti nejde nic dostatečně poznat, a na vlastní oči viděl, že diamant se rozbije i bez kozlí krve.
  atribut: { ikona: lens, nazev: čočka, proc: "Papeži poslal s knihou i skleněnou čočku.", zdroj: sep-roger-bacon }
  zdroje: [sep-roger-bacon, iep-roger-bacon, bacon-opus-maius]
```

V textu nikdy jen „Bacon“: v období 4 přijde Francis Bacon.

## 3. Jan Duns Scotus

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Narozen ve skotském Duns, nejspíš 1263/64 (starší literatura 1265/66) | přibližný | SEP (rev. 15. 12. 2025) | „kolem roku 1264“ |
| Knězem 17. 3. 1291; přednášel v Cambridgi, v Oxfordu (1298–99) a od října 1302 v Paříži | doložený | SEP | přímo |
| V červnu 1303 zůstal ve sporu krále Filipa IV. s papežem Bonifácem VIII. na straně papeže; kdo se ke králi nepřidal, měl tři dny na odchod z Francie. Vyhnanství v Oxfordu, v letech 1304–05 zpět v Paříži | doložený | SEP | přímo |
| Roku 1307 do Kolína, tam 8. 11. 1308 zemřel | doložený | SEP | přímo |
| Říkali mu Doctor subtilis, Jemný doktor; blahořečen roku 1993 | doložený | SEP, IEP | přímo |
| Haecceitas, „tohle-tost“: každá věc a každý člověk má něco, čím je právě tímhle | výklad | SEP (Ordinatio II, 3) | přímo, bez latinského slova ve větě `proc` |
| Anglické „dunce“ (hlupák) je z jeho jména | neověřeno | — | nepoužít |

**Citát** `duns-scotus-nahoda`: Ordinatio I, 39 (číslo podle Woltera, Philosophical Writings, s. 8–9). „isti, qui negant aliquod ens contingens, exponendi sunt tormentis, quousque concedant quod possibile est eos non torqueri.“ Překlad: „Kdo popírá, že něco mohlo být i jinak, toho je třeba mučit, dokud neuzná, že mučený být nemusel.“ Je to nadsázka v argumentu; těsně předtím Scotus uvádí obdobu od Avicenny. `oCem` to musí říct, aby věta nezněla jako návod: „Přehnaný příklad, kterým Duns Scotus dokazoval, že se věci mohly stát i jinak.“

```yaml
- id: duns-scotus
  jmeno: Jan Duns Scotus
  jmeno2: Jana Dunse Scota
  narozen: { rok: 1264, priblizne: true }
  zemrel: { rok: 1308 }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  smery: [scholastika]
  nabozenstvi: [krestanstvi]
  mista:
    - { misto: duns, role: narozeni, rok: 1264, priblizne: true, zdroj: sep-duns-scotus }
    - { misto: oxford, role: pusobeni, od: 1291, do: 1302, priblizne: true, zdroj: sep-duns-scotus }
    - { misto: pariz, role: pusobeni, od: 1302, do: 1303, zdroj: sep-duns-scotus }
    - { misto: oxford, role: exil, od: 1303, do: 1304, zdroj: sep-duns-scotus }
    - { misto: pariz, role: pusobeni, od: 1304, do: 1307, zdroj: sep-duns-scotus }
    - { misto: kolin, role: smrt, rok: 1308, zdroj: sep-duns-scotus }
  kdo: Skotský františkán, který dostal tři dny na odchod z Francie, protože se nepřidal ke králi proti papeži.
  proc: Tvrdil, že v každém člověku je něco, čím je právě tímhle člověkem a co nikdo jiný mít nemůže.
  zdroje: [sep-duns-scotus, iep-duns-scotus, duns-scotus-ordinatio]
```

Cambridge nedávám do míst: SEP ji zná, ale bez let.

## 4. Mistr Eckhart

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Narozen asi 1260 v Tambachu u Erfurtu nebo poblíž | přibližný | SEP | „kolem roku 1260 v Durynsku“ |
| Dominikán v Erfurtu; v Paříži učil 1293–94, jako mistr 1302–03 a znovu 1311–13 | doložený | SEP | přímo |
| Provinciál Saska 1303–1311, k tomu generální vikář pro Čechy | doložený | SEP | česká stopa, zatím jen v podkladech |
| Štrasburk 1313 až 1323/24, německá kázání i pro jeptišky a bekyně | doložený | SEP | přímo |
| Kolín 1323/24; od roku 1326 soud pro kacířství. Bránil se, že omyl je věc rozumu, kacířství věc vůle | doložený | SEP | přímo |
| 1327 do Avignonu k papeži; zemřel nejspíš 28. 1. 1328, dřív než padl rozsudek | datum pravděpodobné, místo jen odvozené | SEP | „zemřel dřív, než soud skončil“ |
| Bula z 27. 3. 1329 odsoudila 28 vět; jeho samotného za kacíře neprohlásila | doložený | SEP | přímo |
| S Dunsem Scotem se v Paříži 1302–03 potkali | nedoložené | — | nepsat |

**Citáty, oba pravé.** Poučné rozhovory (Reden der Unterscheidung, DW V), četl jsem edici E. Diederichse (1913).

- `eckhart-rdu-4` (kap. 4, **do dat**): „Die lut dörften nymer vil gedencken, was sie tätten; sie solten aber gedencken was sie wären.“ Překlad: „Lidé by neměli tolik přemýšlet o tom, co mají dělat. Měli by přemýšlet o tom, jací jsou.“
- Kap. 10 (**jako příběh** ve větě `proc`): kdyby byl člověk ve vytržení jako svatý Pavel a věděl o nemocném, který od něj potřebuje polévku, bylo by mnohem lepší vytržení nechat a posloužit mu.

**Podvržený:** „Kdyby tvoje jediná modlitba v životě byla ‚děkuji‘, stačilo by to.“ Wikiquote ji vede jako spornou; v téhle podobě ji má až sbírka J. Johna a M. Stibbeho A Bucket of Surprises (2002). Podobná myšlenka v jednom kázání je, tahle věta ne. Zapsáno do `skills/atlas-overeni/references/podvrzene-citaty.md`.

```yaml
- id: eckhart
  jmeno: Mistr Eckhart
  jmeno2: Mistra Eckharta
  narozen: { rok: 1260, priblizne: true }
  zemrel: { rok: 1328, priblizne: true }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  nabozenstvi: [krestanstvi]
  mista:
    - { misto: tambach, role: narozeni, rok: 1260, priblizne: true, zdroj: sep-eckhart }
    - { misto: erfurt, role: pusobeni, od: 1303, do: 1311, zdroj: sep-eckhart }
    - { misto: pariz, role: pusobeni, od: 1311, do: 1313, zdroj: sep-eckhart }
    - { misto: strasburk, role: pusobeni, od: 1313, do: 1323, priblizne: true, zdroj: sep-eckhart }
    - { misto: kolin, role: pusobeni, od: 1323, do: 1327, priblizne: true, zdroj: sep-eckhart }
    - { misto: avignon, role: pobyt, rok: 1327, zdroj: sep-eckhart }
  kdo: Dominikán z Durynska, který učil v Paříži, německy kázal i jeptiškám a zemřel dřív, než skončil soud pro kacířství.
  proc: Učil, že kdo ví o nemocném, který potřebuje polévku, má nechat i vytržení a jít mu ji donést.
  zdroje: [sep-eckhart, eckhart-rdu]
```

Smrt na mapu nedávám: SEP místo neříká. Směr nedávám: mystika je jen štítek a mezi scholastiky by student jeho kázání nečekal.

## 5. Jan Buridan a osel

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Narozen asi 1300 v Béthune nebo poblíž | přibližný | SEP | „kolem roku 1300“ |
| V Paříži studoval z podpory pro chudé studenty (kolej kardinála Lemoina) | doložený | SEP | přímo |
| Celý život učil na fakultě umění, rektorem 1328 a 1340, na teologii nepřešel | doložený | SEP | přímo |
| Naposledy doložen 1358, roku 1361 už nežil | doložený | SEP | „kolem roku 1360“ |
| Impetus: hozený kámen letí dál, protože v něm zůstala síla od ruky | výklad | SEP | přímo |
| Milenec královny hozený v pytli do Seiny; botou praštil budoucího papeže | legendy | SEP | nepoužít |

**Odkud je osel**

1. V Buridanových spisech není nikde (SEP).
2. Starší obdoby bez osla: Aristotelés, O nebi II, 13 (295b32), člověk stejně hladový i žíznivý stojí stejně daleko od jídla a pití. Al-Ghazálí, Nesoudržnost filozofů, 1. rozprava: dvě stejné datle, a vůle si přesto jednu vezme. Averroes s ním nesouhlasil. Důvod (Nesoudržnost nesoudržnosti, 1. rozprava, překlad S. van den Bergh, https://www.muslimphilosophy.com/ir/tt/tt-ch1.htm, ověřeno 23. 12. 2026): ať si vezme kteroukoli, dosáhne svého cíle; vůle tu nevybírá mezi datlemi, ale mezi vzít a nechat. V rozuzlení hry je to převyprávěné, ne citované.
3. Jméno „Buridanův osel“ má SEP (pozn. 57) doložené z roku 1597 (Logicae Assertiones, § 43). Potom Spinoza, Etika II, 49, poznámka.
4. Nejspíš jde o posměšek na jeho učení o volbě (SEP). To je výklad, ne fakt: „příběh mu připsali jiní“.

**Co o volbě opravdu psal**

- Když rozum neví, která možnost je lepší, může vůle rozhodnutí odložit a nechat věc dál zkoumat (Otázky k Etice Nikomachově III, 5, podle SEP).
- Otázky k Etice III, 1 (tisk Paříž 1518, archive.org `bub_gb_ig-_TfUzp1sC`, snímek 76; četl jsem sken): z Paříže do Avignonu mohu jít přes Lyon, nebo jinou cestou. Vůle může jednu cestu přijmout, nebo nepřijmout žádnou a „in suspenso tenere, donec ratio docuerit vel determinaverit quae melior et quae peior sit“ (nechat věc otevřenou, dokud rozum nezjistí, která je lepší a která horší).

**Pozor:** místo o Avignonu začíná „Ad quod multi respondent“ (na to mnozí odpovídají) a okraj hlásí „Recitat opinionem“. Buridan tu podává názor druhých. Příklad je z jeho knihy, tvrzení se mu z něj připsat nedá. **Proto citát nedávám.** Jméno druhé cesty („Dunonem“) jsem neurčil: píše se „jinou cestou“.

```yaml
- id: buridan
  jmeno: Jan Buridan
  jmeno2: Jana Buridana
  narozen: { rok: 1300, priblizne: true }
  zemrel: { rok: 1360, priblizne: true }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  smery: [scholastika]
  nabozenstvi: [krestanstvi]
  mista:
    - { misto: bethune, role: narozeni, rok: 1300, priblizne: true, zdroj: sep-buridan }
    - { misto: pariz, role: pusobeni, od: 1325, do: 1358, priblizne: true, zdroj: sep-buridan }
  kdo: Pařížský učitel, který studoval z podpory pro chudé a dvakrát vedl univerzitu jako rektor.
  proc: Učil, že vůle smí s volbou počkat, dokud rozum neví, co je lepší; příběh o oslu mezi dvěma kupami sena mu připsali jiní.
  zdroje: [sep-buridan]
```

**Prvek „Dvě kupy sena“** (návrh; plán období s ním počítá, `stredovek-obsah.md`, odd. 5):

1. Dvě stejné kupy a osel uprostřed. Student vybere: levá, pravá, počkat.
2. Po „počkat“ se zeptá: „Co ještě zjišťuješ?“ Odpověď „nic, jsou stejné“ osla nechá hladového; odpověď „která je čerstvější“ jednu kupu odliší.
3. Rozuzlení: osla Buridan nikdy nenapsal. Psal, že počkat má smysl, dokud rozum něco zjišťuje. Al-Ghazálího dvě datle s odkazem na jeho medailonek.

Ve stránce generované z dat na něj není místo, potřebuje proto krok s komponentou.

## 6. Christine de Pizan

| Tvrzení | Typ | Zdroj | Jak podat |
| --- | --- | --- | --- |
| Narozena v Benátkách asi 1364 (ARLIMA 1365) | přibližný | National Geographic, ARLIMA | „kolem roku 1364“ |
| Od čtyř let v Paříži; otec Tommaso byl astrolog a lékař krále Karla V. | doložený | National Geographic | přímo |
| Roku 1379 se vdala za královského písaře; v 25 letech ovdověla se třemi dětmi a matkou | doložený (1389, jinde 1390) | National Geographic, UB Barcelona | „v pětadvaceti“ |
| Uživila rodinu psaním a dohlížela na výrobu svých knih | doložený | National Geographic | přímo |
| Kniha o městě dam 1405 | doložený | ARLIMA | přímo |
| Po roce 1415 v klášteře v Poissy, kde byla její dcera; 1429 báseň o Janě z Arku, za Janina života | doložený | National Geographic | přímo |
| Zemřela kolem roku 1430 | přibližný | ARLIMA | „kolem roku 1430“ |

**Příběh (vlastní slova, Kniha o městě dam I, 1; rukopis Harley 4431, přepis University of Edinburgh):** pro odpočinek otevře knihu, která se vysmívá ženám. Pak přemýšlí, proč tolik učených mužů píše totéž. Srovná to se sebou a s ženami, které zná, „kněžnami, velkými dámami, středními i malými“. Nesedí to, a stejně věří knihám: „m'en rapportoye plus au jugement d'autruy que à ce que moy mesmes en sentoye et savoye“ (spoléhala jsem víc na úsudek druhých než na to, co jsem sama cítila a věděla). Přijdou tři dámy, Rozum, Přímost a Spravedlnost, a řeknou jí, ať postaví město.

**Citát** `christine-mesto-dam-i-27`: Kniha o městě dam I, 27, mluví Rozum. „se coustume estoit de mettre les petites filles à l'escole et que suivamment on les feist apprendre les sciences comme on fait aux filz, qu'elles apprendroient aussi parfaictement et entendroient les soubtilletez de toutes les ars et sciences comme ilz font.“ Překlad: „Kdyby bylo zvykem posílat malé dívky do školy a učit je vědám jako chlapce, naučily by se je stejně dokonale jako oni.“ (Zkráceno: konec „a porozuměly by všem jemnostem umění a věd“ vypadl, aby se věta vešla do Kdo to řekl?; `preklad` to musí říct, nebo použít plné znění.)

**Hranice:** v téže kapitole Rozum říká, že ženy se do veřejných věcí svěřených mužům plést nemusí. Hlas jí proto nesmí připsat volební právo ani úřady.

```yaml
- id: christine-de-pizan
  jmeno: Christine de Pizan
  jmeno2: Christine de Pizan
  narozen: { rok: 1364, priblizne: true }
  zemrel: { rok: 1430, priblizne: true }
  obdobi: 3
  hloubka: medailonek
  medailonek: true
  nabozenstvi: [krestanstvi]
  otazky: [8]
  mista:
    - { misto: benatky, role: narozeni, rok: 1364, priblizne: true, zdroj: natgeo-christine }
    - { misto: pariz, role: pusobeni, od: 1368, do: 1415, priblizne: true, zdroj: natgeo-christine }
    - { misto: poissy, role: pobyt, od: 1415, do: 1430, priblizne: true, zdroj: natgeo-christine }
  kdo: Spisovatelka z Paříže, která v pětadvaceti ovdověla a psaním uživila tři děti i matku.
  proc: V Knize o městě dam ukázala, že dívky se naučí totéž co chlapci, když je někdo pošle do školy.
  atribut: { ikona: pen, nazev: pero, proc: "Psaním uživila celou rodinu.", zdroj: natgeo-christine }
  zdroje: [natgeo-christine, arlima-christine, christine-mesto-dam]
```

Tvar jména: Christine de Pizan, jak ji vede architektura. Český překlad ji má jako Kristinu Pisánskou (Kniha o městě dam, přel. Věra Soukupová, Argo 2018).

## Hlas Christine de Pizan na otázce 8

Otázka „Jak spolu máme žít?“, případ „Kdo má rozhodnout?“ (výlet třídy). Co už tam zaznělo:

| Hlas | Jeho myšlenka |
| --- | --- |
| Prótagorás | Hlasujte všichni, smysl pro právo má každý |
| Platón | Ať rozhodne, kdo se vyzná (loď) |
| Aristotelés | Mnozí dohromady posoudí líp než jeden |
| Diogenés | Proč vůbec jedete? Je doma všude |
| Epikúros | Hlavně klid mezi přáteli |
| Marcus Aurelius | Co pomůže celku (včelín) |
| Augustin | Co v tom sporu miluješ: vládnout, nebo sloužit |

**Nová myšlenka:** nikdo se zatím neptá, proč se někdo nevyzná. „Nerozumí tomu“ často znamená „nikdo ho to neučil“. Tím odpovídá Platónovi, ale jinak než Prótagorás: neříká, že se vyznají všichni, ale že o tom, kdo se vyzná, rozhodla škola.

**Nejsilnější důvod:** když vybíráš podle toho, kdo se dnes vyzná, a učit se směli jen někteří, vybereš pokaždé tytéž. Rozdíl, který jsi sám udělal, pak vypadá jako přirozený.

**Krok H (23. 12. 2026):** na stránce je upravené znění. Citát v I, 27 odpovídá na otázku Christine, jestli mají muži pravdu, že „entendement de femme est de petite apprehensive“ (rozum ženy málo chápe). Teprve potom se Rozum ptá, proč ženy vědí méně, a odpovídá, že zůstávají doma (přepis `cdam.xml`, University of Edinburgh). Původní návrh:

```yaml
  - osoba: christine-de-pizan
    odpoved: "Než někoho vyřadíš, protože se nevyzná, zeptej se, jestli ho to vůbec někdo učil. A když slyšíš, že o něčem nemá ponětí, zeptej se i jeho samotného."
    myslenka: >-
      Christine četla v knihách učených mužů, že ženy mají horší rozum, a nakonec jim věřila víc než sobě.
      V její Knize o městě dam za ní proto přijde paní jménem Rozum. Ženy podle ní vědí méně, protože zůstávají doma
      a do školy je nikdo neposílá:
    citat: christine-mesto-dam-i-27
    zdroje: [christine-mesto-dam]
```

Druhá věta odpovědi stojí na I, 1: Christine se ptala samotných žen. Dopad: otázka 8 bude mít osm hlasů. Osa hlasů se musí zkontrolovat (`scripts/osa-hlasu-rady.ts`, `tests/data/osa-hlasu.test.ts`) a upravit počty v `otazka.spec`, `stranky-osob.spec` a `hodina.spec`.

## Vztahy

```yaml
- { od: augustin, k: eriugena, typ: vliv-textem, poznamka: "opřel o něj knihu o předurčení", zdroj: sep-eriugena }
- { od: boethius, k: eriugena, typ: vliv-textem, poznamka: "znal jeho teologické spisy", zdroj: sep-eriugena }
- { od: aristoteles, k: roger-bacon, typ: vliv-textem, poznamka: "přednášel o něm v Paříži", zdroj: sep-roger-bacon }
- { od: avicenna, k: roger-bacon, typ: vliv-textem, poznamka: "četl jeho výklad duhy", zdroj: sep-roger-bacon }
- { od: seneca, k: roger-bacon, typ: vliv-textem, poznamka: "chtěl, aby papež četl jeho knihu o hněvu", zdroj: sep-roger-bacon }
- { od: avicenna, k: duns-scotus, typ: vliv-textem, poznamka: "co je na koních společné?", zdroj: iep-duns-scotus }
- { od: anselm, k: duns-scotus, typ: vliv-textem, poznamka: "co je lepší mít než nemít?", zdroj: sep-duns-scotus }
- { od: ockham, k: duns-scotus, typ: polemika, poznamka: "existuje něco společného mimo naše slova?", zdroj: iep-duns-scotus }
- { od: maimonides, k: eckhart, typ: vliv-textem, poznamka: "po Aristotelovi ho cituje nejčastěji", zdroj: sep-eckhart }
- { od: tomas-akvinsky, k: eckhart, typ: vliv-textem, poznamka: "v mládí vyšel z jeho učení", zdroj: sep-eckhart }
- { od: aristoteles, k: buridan, typ: vliv-textem, poznamka: "vykládal jeho Etiku", zdroj: sep-buridan }
- { od: ockham, k: buridan, typ: vliv-textem, poznamka: "znal jeho logiku, ale nejmenuje ho", zdroj: sep-buridan }
- { od: boethius, k: christine-de-pizan, typ: vliv-textem, poznamka: "jeho Útěcha ji jednou v noci vytrhla ze smutku", zdroj: christine-cesta }
```

- Christine a Boëthius: v Cestě dlouhého učení (Chemin de long estude, Harley 4431) čte v zármutku Útěchu do půlnoci: „Un livre que moult amay, car il m'osta hors d'esmay“ (kniha, kterou jsem si velmi zamilovala, protože mě zbavila úzkosti). Dobře se pojí s cestou 12.
- Al-Ghazálí a Buridan: vztah **není** doložený. Datle patří do prvku, ne do `vztahy.yaml`.
- Christine a Theofrastos: odpovídá na text o ženách a manželství, který se mu připisuje (II, 19). Autorství je nejisté, vztah nedávat.
- Averroes a Roger Bacon: doložený, vynechaný kvůli počtu čar.

## Nová místa

Souřadnice z Wikidat (P625), 22. 12. 2026. Paříž, Kolín, Oxford a Avignon v datech už jsou.

```yaml
- { id: laon, nazev: Laon, kde: "v Laonu", dnes: "Laon, Francie", souradnice: [3.621, 49.564] }              # Q167141
- { id: duns, nazev: Duns, kde: "v Duns", dnes: "Duns, Skotsko", souradnice: [-2.343, 55.778] }               # Q425611
- { id: tambach, nazev: Tambach, kde: "v Tambachu", dnes: "Tambach-Dietharz, Německo", souradnice: [10.616, 50.792] }  # Q530007
- { id: erfurt, nazev: Erfurt, kde: "v Erfurtu", dnes: "Erfurt, Německo", souradnice: [11.029, 50.978] }       # Q1729
- { id: strasburk, nazev: Štrasburk, kde: "ve Štrasburku", dnes: "Štrasburk, Francie", souradnice: [7.752, 48.573] }   # Q6602
- { id: bethune, nazev: Béthune, kde: "v Béthune", dnes: "Béthune, Francie", souradnice: [2.639, 50.531] }     # Q207145
- { id: benatky, nazev: Benátky, kde: "v Benátkách", dnes: "Benátky, Itálie", souradnice: [12.332, 45.44] }    # Q641
- { id: poissy, nazev: Poissy, kde: "v Poissy", dnes: "Poissy, Francie", souradnice: [2.045, 48.929] }         # Q457
```

Poissy leží asi 25 km od Paříže a Tambach asi 40 km od Erfurtu: na minimapě se body mohou překrýt (stejný případ jako Jeruzalém v celku 14). Když to test ohlásí, vypadne Tambach nebo Poissy.

## Zdroje do `zdroje.yaml`

| id | druh | co | url |
| --- | --- | --- | --- |
| `sep-eriugena` | encyklopedie | John Scottus Eriugena, rev. 30. 10. 2019 | plato.stanford.edu/entries/scottus-eriugena/ |
| `sep-roger-bacon` | encyklopedie | Roger Bacon | plato.stanford.edu/entries/roger-bacon/ |
| `iep-roger-bacon` | encyklopedie | Bacon, Roger | iep.utm.edu/roger-bacon/ |
| `sep-duns-scotus` | encyklopedie | John Duns Scotus, rev. 15. 12. 2025 | plato.stanford.edu/entries/duns-scotus/ |
| `iep-duns-scotus` | encyklopedie | John Duns Scotus | iep.utm.edu/john-duns-scotus/ |
| `sep-eckhart` | encyklopedie | Meister Eckhart | plato.stanford.edu/entries/meister-eckhart/ |
| `sep-buridan` | encyklopedie | John Buridan, rev. 24. 1. 2024, i poznámky 54–57 | plato.stanford.edu/entries/buridan/ |
| `eriugena-periphyseon` | pramen | Periphyseon, Patrologia Latina 122 (1853) | archive.org |
| `bacon-opus-maius` | pramen | Opus maius, ed. J. H. Bridges, sv. II | archive.org |
| `duns-scotus-ordinatio` | pramen | Philosophical Writings, ed. a přel. A. Wolter | archive.org/details/JohnDunsScotusPhilosphicalWritings |
| `eckhart-rdu` | pramen | Reden der Unterscheidung, ed. E. Diederichs (1913) | archive.org/details/meistereckhartsr00died |
| `christine-mesto-dam` | pramen | La Cité des dames, Harley MS 4431, přepis University of Edinburgh | www.pizan.lib.ed.ac.uk |
| `christine-cesta` | pramen | Chemin de long estude, tentýž rukopis | www.pizan.lib.ed.ac.uk |
| `natgeo-christine` | monografie | National Geographic History, 3/2020 | nationalgeographic.com/history/history-magazine/article/single-working-mom-europe-first-professional-woman-writer |
| `arlima-christine` | encyklopedie | ARLIMA, Christine de Pizan | arlima.net |

## Obrázky (stažený jen první, krok D)

| Osoba | Co je na Wikimedia Commons | Licence | Doporučení |
| --- | --- | --- | --- |
| Christine de Pizan | „Christine de Pisan and Queen Isabeau (2).jpg“, 1500 × 1159, Christine podává knihu královně; British Library, Harley MS 4431 | Public domain | **ano, jediný** |
| Christine de Pizan | „Christine de Pisan - cathedra.jpg“, 580 × 624 | Public domain | malý |
| Eckhart | „Meister Eckhart, recantation, 1327.jpg“, 2444 × 3246, listina z procesu | Public domain | možný, ale student ji nepřečte |
| Eriugena | „Johannes Scottus Eriugena.jpg“, 300 × 289 | Public domain | malý |
| Bacon, Duns Scotus, Buridan | nic vhodného; známé podoby jsou o staletí mladší a smyšlené | — | ne |

Medailonky antiky obrázek nemají. Ikony do atributu: `lens` a `pen` v sadě už jsou a nikdo je nepoužívá. Ostatní čtyři zůstanou bez atributu; ikony se kvůli nim nekreslí.

## Rozpory a co jsem zvolil

- **Bacon, narození:** 1214 podle starší literatury, 1220 podle novější. V datech rozmezí.
- **Duns Scotus, narození:** 1263/64 podle SEP z roku 2025, jinde 1265/66. Beru SEP.
- **Eckhart, smrt:** 28. 1. 1328 je pravděpodobný den. V datech jen rok.
- **Christine, narození a ovdovění:** 1364 nebo 1365, 1389 nebo 1390. „Kolem roku 1364“, „v pětadvaceti“.

## Neověřené

- Britannica (Christine, Buridan) a etymonline stažení odmítly. Životopis Christine stojí na National Geographic, ARLIMĚ a stránce Barcelonské univerzity; heslo v SEP ani v IEP jsem nenašel.
- Kniha o městě dam v překladu V. Soukupové: neotevřel jsem ji, překlad je vlastní.
- Číslo místa u Dunse Scota (Ordinatio I, 39) mám jen z Wolterovy edice.
- Kritické vydání Eckharta (Quint, DW V): četl jsem edici z roku 1913, pravopis se liší.
- Buridanovy Otázky k Etice III, 5 znám jen přes SEP; III, 1 jsem četl ve skenu.
