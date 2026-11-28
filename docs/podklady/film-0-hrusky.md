# Podklady: Augustinovy hrušky (film-0)

Ověřeno 24. 11. 2026 (P6 větve `film-0`). Celek: zkušební minutový film v dílně (`docs/archiv/plany/film-0.md`); později první krok cesty 10 „Proč dělám, co nechci?“ v celku 11 (`docs/plany/stredovek.md`). Studentský text tu nevzniká, jen pracovní znění titulků, citátu a možností volby (oddíly e a f), které dopíše krok T. Augustin do `lide.yaml` nepřibude a citát nejde do `zdroje.yaml` › `citaty` (Otázky pro autora, bod 1: prázdná odpověď = souhlas); film nese citát ve vlastním YAML s dílem, místem a překladem.

**Jak se ověřovalo.** Knihu II jsem četl celou latinsky (The Latin Library, `augustine/conf2.shtml`; číslování kniha, kapitola, odstavec, tedy II, 4, 9 = `2.4.9`) a anglicky v překladu J. G. Pilkingtona (Nicene and Post-Nicene Fathers I/1, 1887, revidováno pro New Advent, `fathers/110102.htm`). Puseyho překlad na Projektu Gutenberg byl ten den v údržbě. Životopis a datace: SEP „Augustine of Hippo“ (Christian Tornau, rev. 26. 4. 2024), četl jsem text hesla. Texty jsem stahoval jen do `/tmp` na Macu, do repozitáře nic.

**Co jsem neotevřel.** Žádný český překlad (oddíl a). Knihu G. Willse *Augustine's Confessions: A Biography* (Princeton 2011), na které stojí věta o diktování (oddíl d), znám jen z výňatku citovaného na webu (The Gospel Coalition, 3 Quarks Daily). Possidiův Život Augustinův jsem nečetl.

**Čeho se film drží.** Augustin vypráví o sobě sám a po letech: všechno ve filmu je jeho vzpomínka, ne zpráva jiného autora. Proto vypravěč neříká „vypráví se“, ale „Augustin vzpomíná“. A Augustinova odpověď na „Proč?“ není jedna věta: zkouší několik důvodů, každý zčásti odmítne a nakonec přizná, že uzel nerozplete (II, 10, 18). Film dá jednu jeho větu; zpětné vazby volby (oddíl f) musí udržet, že ani ta není celé vysvětlení.

## Nejsilnější příběh

1. **Hrušky, které nikdo nechtěl.** Skoro šestnáctiletý Augustin se s partou toulá do hluboké noci. Otřesou hrušeň u vinice, odnesou celé náklady hrušek, které nelákaly vzhledem ani chutí, pár jich snědí a zbytek hodí prasatům. Lepších měl dost; sám by to prý nikdy neudělal. — typ: doložený text (vlastní vzpomínka sepsaná asi o třicet let později) — zdroj: Vyznání II, 4, 9; II, 6, 12; II, 8, 16 – II, 9, 17 — formulace: oddíl e.
2. **Chlubil se tím, co neudělal** (jen pro celek 11, ne do filmu). V téže knize Augustin píše, že mezi vrstevníky se styděl být méně nestoudný a vymýšlel si činy, které nespáchal, aby nevypadal jako slaboch (II, 3, 7: „fingebam me fecisse quod non feceram, ne viderer abiectior quo eram innocentior“). Je to tentýž stud jako u hrušek. Souvislost v knize je ale sexuální (chlubení se před kamarády), takže celek 11 by ho mohl podat jen obecně; rozhodne P6 celku 11.

## a) Český překlad

| Vydání | Překladatel | Nakladatel, rok | Co jsem ověřil |
| --- | --- | --- | --- |
| Vyznání | Mikuláš Levý | Kalich, Praha: 1990 (ISBN 80-7017-144-8), 3. vyd. 1992 (562 s.), 1997 (ed. Václav Ventura a Lenka Karfíková, 558 s., ISBN 80-7017-037-9), 4. vyd. 1999 (565 s.), 5. vyd. 2006 (565 s., ISBN 80-7017-027-1) | jen katalogové záznamy (is.muni.cz/publication/127596, 127597, 127598, 448230, 699141); recenze v Aither 2022 ho nazývá „prvorepublikovým“, rok prvního vydání jsem neověřil |
| Vyznání | Marie Kyralová a Pavel Mareš (knihy I–IX), Ondřej Koupil (X–XIII), z latiny | 2015 (tak ho cituje Aither 2022 jako „Augustinus 2015“); katalog UJEP nakladatele ve výpisu neukazuje. Karmelitánské nakladatelství vydalo 2025 „třetí vydání“ nového překladu (444 s., ISBN 978-80-7566-652-9), podle popisu v obchodě nejspíš týž překlad | katalog UJEP, recenze J. Nechutové 2016 (MU), nabídka obchodu; nakladatele vydání 2015 jsem neověřil |
| Vyznání I–IX = Confessiones I–IX, latinsko-české | Jiří Šubrt | OIKOYMENH, Praha 2019, Knihovna raně křesťanské tradice, 503 s., ISBN 978-80-7298-354-4 | katalog SVK Košice |

**Text knihy II v žádném z nich dohledat nejde:** volně dostupný není a žádný výtisk jsem neměl. Místa II, 3, 6; II, 4, 9; II, 8, 16 a II, 9, 17 v českém překladu jsem proto neověřil. **Všechny převody v tomto listu jsou vlastní** (`preklad.druh: vlastni`), z latiny podle Pilkingtonova anglického překladu, stejně jako u ostatních citátů v `src/data/zdroje.yaml`. Kdyby autor chtěl publikovaný překlad, nejbližší je Šubrtovo dvojjazyčné vydání (latina vedle češtiny); místa by pak bylo třeba přečíst ve výtisku.

### Místa v latině

| Místo | Latinsky (The Latin Library) | Vlastní převod |
| --- | --- | --- |
| II, 3, 5 | „… animositate magis quam opibus patris, municipis Thagastensis admodum tenuis“ | (studia v Kartágu platil) spíš z ctižádosti než z majetku otec, velmi skromný měšťan Thagaste |
| II, 3, 6 | „sed ubi sexto illo et decimo anno, interposito otio ex necessitate domestica, feriatus ab omni schola cum parentibus esse coepi …“ | Ale když jsem v tom šestnáctém roce, kdy doma nebyly peníze, přerušil školu a zůstal u rodičů … |
| II, 4, 9 | „nam id furatus sum quod mihi abundabat et multo melius, nec ea re volebam frui quam furto appetebam, sed ipso furto et peccato. arbor erat pirus in vicinia nostrae vineae pomis onusta nec forma nec sapore inlecebrosis. ad hanc excutiendam atque asportandam nequissimi adulescentuli perreximus nocte intempesta (quousque ludum de pestilentiae more in areis produxeramus) et abstulimus inde onera ingentia, non ad nostras epulas sed vel proicienda porcis, etiamsi aliquid inde comedimus, dum tamen fieret a nobis quod eo liberet quo non liceret.“ | Ukradl jsem totiž to, čeho jsem měl dost, a mnohem lepšího. A nechtěl jsem si užít věc, po které jsem sahal krádeží, ale krádež samu a hřích. Blízko naší vinice stála hrušeň plná plodů, které nelákaly vzhledem ani chutí. Šli jsme ji otřást a hrušky odnést, my nejhorší výrostci, v hluboké noci (až do té doby jsme podle svého zhoubného zvyku protahovali hry venku), a odnesli jsme ohromné náklady, ne k jídlu, ale třeba jen pro prasata, i když jsme něco snědli. Hlavně aby se stalo, co nás lákalo právě proto, že se to nesmělo. |
| II, 6, 12 | „o facinus illud meum nocturnum sexti decimi anni aetatis meae … erat mihi enim meliorum copia, illa autem decerpsi tantum ut furarer. nam decerpta proieci … nam et si quid illorum pomorum intravit in os meum, condimentum ibi facinus erat.“ | ty můj noční čine šestnáctého roku mého života … Lepších jsem měl dost a tyhle jsem otrhal jen proto, abych kradl. Otrhané jsem zahodil … A když se mi nějaká dostala do úst, kořením jí byl ten čin. |
| II, 8, 16 | „et tamen solus id non fecissem (sic recordor animum tunc meum), solus omnino id non fecissem. ergo amavi ibi etiam consortium eorum cum quibus id feci.“ … „sed quoniam in illis pomis voluptas mihi non erat, ea erat in ipso facinore quam faciebat consortium simul peccantium.“ | A přece sám bych to neudělal (tak si pamatuji svou tehdejší mysl), sám bych to vůbec neudělal. Miloval jsem tedy i společnost těch, s nimiž jsem to udělal. … Protože ta radost nebyla v hruškách, byla v činu samém, a dělala ji parta, která to dělala se mnou. |
| II, 9, 17 | „risus erat quasi titillato corde, quod fallebamus eos qui haec a nobis fieri non putabant et vehementer nolebant. … at ego illud solus non facerem, non facerem omnino solus. … o nimis inimica amicitia … ex ludo et ioco nocendi aviditas et alieni damni appetitus nulla lucri mei, nulla ulciscendi libidine! sed cum dicitur, ‚eamus, faciamus‘, et pudet non esse impudentem.“ | Smáli jsme se, jako by nás lechtalo u srdce, že jsme napálili ty, kdo by to od nás nečekali a moc by to nechtěli. … Ale já bych to sám neudělal, vůbec ne sám. … Ó přátelství až moc nepřátelské … ze hry a legrace chuť škodit a lačnost po cizí škodě, bez touhy po vlastním zisku nebo po pomstě! Ale když se řekne: „Pojďme, udělejme to!“, stydíme se nebýt nestoudní. |
| II, 10, 18 | „quis exaperit istam tortuosissimam et implicatissimam nodositatem? foeda est; nolo in eam intendere, nolo eam videre.“ | Kdo rozplete ten nejzamotanější uzel? Je ošklivý; nechci se do něj dívat, nechci ho vidět. |
| II, 5, 11 | „nec ipse igitur Catilina amavit facinora sua, sed utique aliud cuius causa illa faciebat.“ | Ani Catilina tedy nemiloval své zločiny, ale vždycky něco jiného, kvůli čemu je páchal. |
| II, 6, 14 | „an libuit facere contra legem saltem fallacia, quia potentatu non poteram, ut mancam libertatem captivus imitarer …? … potuitne libere quod non licebat, non ob aliud nisi quia non licebat?“ | Lákalo mě jednat proti zákonu aspoň lstí, když silou jsem nemohl, abych jako zajatec napodobil aspoň zmrzačenou svobodu …? … Mohlo mě těšit, co se nesmělo, jen proto, že se to nesmělo? |

**Oprava proti plánu:** Thagaste nestojí v II, 3, 6, ale o odstavec dřív (II, 3, 5, otec jako měšťan Thagaste). Že se krádež stala tam, Augustin výslovně neříká; plyne to z toho, že ten rok trávil doma u rodičů (II, 3, 6) a vinice je „naše“ (II, 4, 9).

## b) Fakta scény

| # | Tvrzení | Typ | Zdroj a místo | Doporučená formulace pro studenty |
| --- | --- | --- | --- | --- |
| 1 | Věk | doložený text, ale jinak, než plán čekal | II, 3, 6 („sexto illo et decimo anno“); II, 6, 12 („sexti decimi anni aetatis meae“); SEP: narozen 13. 11. 354 | „Šestnáctý rok života“ znamená mezi patnáctými a šestnáctými narozeninami. Pilkington i Pusey mají „sixteenth year“. **„Je mu skoro šestnáct“**, ne „šestnáctiletý“. |
| 2 | Thagaste v severní Africe | doložený fakt | II, 3, 5; SEP oddíl 1 (Thagaste v římské Africe, dnes Souk Ahras v Alžírsku) | Do titulku jen „severní Afrika“ (jméno města příběh nenese, `docs/styl.md`, pravidlo 6); do popisu obrazu „malé město Thagaste“. |
| 3 | Rok asi 370 | přibližný fakt | narozen 354 + šestnáctý rok = listopad 369 až listopad 370; rok volna mezi Madaurou a Kartágem (II, 3, 5–6) | „kolem roku 370“ |
| 4 | Noc a hry venku | doložený text | II, 4, 9 („nocte intempesta“, „ludum … in areis produxeramus“, „de pestilentiae more“); II, 6, 12 („facinus … nocturnum“) | „S partou zůstává venku do hluboké noci, jako obvykle.“ (*areae* jsou volná prostranství; „venku“ stačí, „na ulici“ taky) |
| 5 | Vinice a hrušeň | doložený text | II, 4, 9 („arbor erat pirus in vicinia nostrae vineae pomis onusta“) | „U vinice roste hrušeň.“ Vinice je „naše“, tedy rodiny; strom stál „poblíž“, čí byl, Augustin neříká. |
| 6 | Hrušky ani pěkné, ani sladké | doložený text, s výhradou | II, 4, 9 („nec forma nec sapore inlecebrosis“) × II, 6, 12 („pulchra erant poma illa“: krásné byly jako Boží dílo) | „Nelákají vzhledem ani chutí.“ Ne „ošklivé“: v II, 6, 12 je Augustin výslovně nazve krásnými. |
| 7 | Doma lepší | doložený text; „doma“ je náš výklad | II, 4, 9 („id furatus sum quod mihi abundabat et multo melius“); II, 6, 12 („erat mihi enim meliorum copia“) | „Lepších má Augustin doma dost.“ Text říká „měl jsem“, ne kde; rodina s vinicí, u níž bydlel, to unese. |
| 8 | Ochutnali málo | doložený text | II, 4, 9 („etiamsi aliquid inde comedimus“); II, 6, 12 („si quid illorum pomorum intravit in os meum“) | „Pár jich snědí.“ Plivání v pramenu není (oddíl d). |
| 9 | Zbytek prasatům | doložený text | II, 4, 9 („vel proicienda porcis“); II, 6, 12 („decerpta proieci“) | „Zbytek hodí prasatům.“ *Vel proicienda porcis* je spíš „třeba jen pro prasata“; anglické překlady to čtou jako to, co udělali, a II, 6, 12 potvrzuje, že hrušky zahodili. |
| 10 | Parta, sám by to neudělal | doložený text | II, 8, 16 a II, 9, 17 (čtyřikrát „solus non“) | Augustin to říká jen o sobě. Co chtěli ostatní, neví; film ostatním kluků žádný důvod nepřipisuje. |
| 11 | Smáli se, že napálili majitele | doložený text | II, 9, 17 | do zpětné vazby možnosti „Pro zábavu“ |

## c) Kdy Augustin Vyznání psal

- **Datace:** SEP: „Confessiones (ca. 396–400; Toom 2020)“; obvyklé rozpětí je 397–400 (O'Donnell). Biskupem v Hippo Regiu (dnes Annaba v Alžírsku) se stal asi 396 (SEP oddíl 1). Psal tedy už jako biskup, ve věku kolem pětačtyřiceti, a jinde než v Thagaste.
- **Odstup:** krádež 369/370, sepsání 396–400: 26 až 31 let. „Skoro o třicet let“ by bylo silnější než pramen (31 let je přes třicet). **„Asi o třicet let později“** platí pro celé rozpětí.
- **Titulek (záběr 8, pod citátem):** „Augustin to napsal asi o třicet let později, už jako biskup.“ (60 znaků.) „Už jako biskup“ je jediný detail, který stojí za řádek: biskup se veřejně přiznává ke klukovské krádeži, a to je samo o sobě překvapení.

## d) Co smí být v obraze

Severní Afrika ve 4. století je římská provincie (Thagaste leželo v Numidii, ve vnitrozemí, v kopcích). Kreslíme výstřižky z černého papíru bez tváří, takže většina podrobností se ztratí v obrysu. Hlídat stačí tohle:

| Záběr | V obraze smí být | Nesmí být nebo změnit | Opora |
| --- | --- | --- | --- |
| 1 | nízké domy s plochou nebo mírně šikmou střechou z tašek, zdi bez oken do ulice, dřevěné okenice; kluci v krátkých tunikách po kolena; noční nebe | skleněná okna s rámy, lampy na ulici, kalhoty, čepice; měsíc je znak noci, pramen ho nemá, ale nic netvrdí | obecná znalost římského města; pramen jen „noc“ |
| 2 | nízká vinná réva na kůlech nebo keřích, za ní jedna hrušeň plná malých plodů | velké lesklé „obrázkové“ hrušky: nelákaly vzhledem (b6); barvu období nese hruška, ale tvar ať je obyčejný | II, 4, 9 |
| 3 | hliněná mísa s hruškami na stole | — | II, 4, 9 („měl jsem dost a lepších“) |
| 4 | kluci třesou větvemi, plody padají | — | II, 4, 9 („excutiendam“) |
| 5 | náruče hrušek, jeden kluk kousne a hrušku zahodí | **plivnutí** (výraz, který pramen nemá; „zahodil“ má II, 6, 12) | II, 4, 9; II, 6, 12 |
| 6 | ohrada z kamene nebo proutí, prasata, hrušky letí přes plot | — | II, 4, 9 („porcis“); prasata se v římské Africe chovala |
| 7 | prázdný strom, parta odchází; spadne poslední hruška | **ohlédnutí jednoho kluka**: dává historickému člověku pochybnost, o které pramen nic neříká, a student by ho pak četl jako kluka z otázky po filmu, který v partě nebyl | `CLAUDE.md` › Obsah a zdroje (bez vymyšlených myšlenek) |
| 8 | dospělý muž sedí u hliněné olejové lampy a **diktuje**, vedle něj písař s voskovou tabulkou nebo kodexem; na stěně za nimi stín hrušně | **hrušeň za oknem**: psal v Hippo, ne v Thagaste. **Augustin sám s perem**: knihy diktoval písařům (Wills 2011, neotevřeno; je to obvyklá praxe doby). Stín na zdi je zjevně vzpomínka, ne strom | SEP (Hippo, biskup); Wills 2011 |

Lampa: hliněná olejová lampa s jedním knotem je pro římskou Afriku 4. století běžná věc; konkrétní typ nikde nejmenujeme a do popisu obrazu stačí „olejová lampa“. Tváře ani výrazy nemá nikdo (výstřižky); kluci nemají jména (`docs/styl.md`, pravidlo 6).

## e) Titulky a citát

Titulek nejvýš asi 90 znaků (dva řádky na 390 px). Vypravěč mluví v přítomném čase a jednou na začátku řekne „Augustin vzpomíná“: to je přiznání, odkud scéna je, bez „vypráví se“. Přímá řeč jen v citátu (záběr 8).

| Záběr | Titulek (pracovní, dopíše T) | Znaků | Opora |
| --- | --- | --- | --- |
| 1 | Augustin vzpomíná: severní Afrika, kolem roku 370. Je mu skoro šestnáct. | 71 | II, 3, 5–6; II, 6, 12 |
| 2 | S partou zůstává venku do hluboké noci, jako obvykle. U vinice roste hrušeň. | 77 | II, 4, 9 |
| 3 | Hrušky nelákají vzhledem ani chutí. Lepších má Augustin doma dost. | 66 | II, 4, 9; II, 6, 12 |
| 4 | Přesto jdou hrušeň otřást. | 26 | II, 4, 9 |
| 5 | Odnesou celé náruče. Pár jich snědí. | 36 | II, 4, 9 |
| 6 | Zbytek hodí prasatům. | 21 | II, 4, 9; II, 6, 12 |
| 7 | Proč to udělali? | 16 | otázka vypravěče |
| 8 | citát (níž), pod ním: Augustin to napsal asi o třicet let později, už jako biskup. | 68 + 60 | II, 9, 17; SEP |

**Citát pro záběr 8:** „Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“ (Augustin, Vyznání II, 9, 17; vlastní převod.)

Proč tenhle, a ne dva navržené (`atlas-psani` › Citáty):

- **Odpovídá na otázku těsně před ním.** Záběr 7 se ptá „Proč?“. Věta „sám bych to neudělal“ (II, 9, 17) odpovídá na „s kým“, ne na „proč“, a co nese, řekne zpětná vazba možnosti Kvůli partě i bez citátu. Věta „pojďme“ dá důvod: stud před partou.
- **Drží Augustinův vlastní rozbor.** „Lákalo to zakázané“ (II, 4, 9) je jeho první odpověď, kterou o pět odstavců dál sám omezí: sám by ho zakázané nelákalo (II, 9, 17, „quod me solum facere prorsus non liberet“). Dát ji do filmu jako *jeho* odpověď by řeklo méně, než pramen (`docs/pouceni.md` › Prameny, první bod). Věta „pojďme“ je poslední slovo rozboru a obsahuje partu i to, že šlo o čin, ne o hrušky.
- **Konkrétní a k zapamatování.** Paradox „stydíme se nebýt nestoudní“ si student převypráví kamarádovi; je to věta, kterou zná z vlastní třídy.
- **Situace je dána.** Uvozovací větu ve filmu nahrazuje řádek pod citátem: kdo, kdy a jako kdo to napsal.
- **Film se po něm vrací k případu.** Otázka po filmu (věta za kluka, který nechtěl jít, „aby ho neměli za zbabělce“) staví přímo na tomhle studu.
- **Zkouška zakrytím:** bez citátu film končí datem a student nemá nic, s čím by svou volbu porovnal; s ním má protihlas ke své volbě.

Znění: *pudet* je neosobní („je stud“); první osoba množného čísla drží partu a sedí s anglickým „we are ashamed not to be shameless“ (Pilkington). Vnitřní uvozovky ‚ ‘ podle českých pravidel. „Nestoudní“ zní knižně, ale je přesné; „drzí“ by ztratilo hru se studem.

**Záložní podoby** (kdyby T nebo autor chtěli jinou): „Sám bych to neudělal, vůbec ne sám.“ (II, 9, 17, `augustin-vyznani-ii-9-17-sam`); „Hlavně aby se stalo, co nás lákalo právě proto, že se to nesmělo.“ (II, 4, 9, `augustin-vyznani-ii-4-9`).

## f) Volba „Proč to udělali?“: čtyři možnosti

Augustin rozebírá jen sebe; film se ptá na partu. Zpětná vazba proto mluví o tom, co Augustin zjistil o sobě. Žádná možnost není špatně a jeho odpověď není „správná“ (`docs/archiv/plany/film-0.md` › 4).

| Možnost (pracovní) | Co vysvětluje | Co nevysvětluje, podle Augustina | Místo |
| --- | --- | --- | --- |
| Měli hlad. | Proč lidé obvykle kradou jídlo. Augustin sám říká, že u každého činu hledáme důvod a bez něj nevěříme; i Catilina měl svůj (II, 5, 11). | Hlad nemají: lepších hrušek mají dost, pár jich snědí a zbytek zahodí. Krádež „nedohnala žádná nouze“. | II, 4, 9; II, 5, 11; II, 6, 12 |
| Pro zábavu. | Noc a hry venku byly zvyk; smáli se, že napálili majitele, „ze hry a legrace“. | Smát se umí člověk i sám, ale krást by sám nešel. A proč zábava zrovna takhle, když si jinak hráli bez škody? | II, 4, 9; II, 9, 17 |
| Kvůli partě. | Augustinova nejsilnější odpověď: sám by to neudělal; radost „dělala parta“; „když se řekne: Pojďme…“. | I partu nazve „ničím“ a ptá se dál, co to tedy bylo; uzel nakonec nerozplete. A parta je jen víc kluků, kteří by sami taky nešli: kdo z nich tedy chtěl? | II, 8, 16; II, 9, 17; II, 10, 18 |
| Lákalo je, že se to nesmí. | Proč nevadilo, že hrušky nestály za nic: lákal zákaz sám, „aby se stalo, co se nesmělo“; Augustin v tom vidí zmrzačenou svobodu zajatce. | Sám by ho zakázané nelákalo vůbec („quod me solum facere prorsus non liberet“, II, 9, 17; opraveno v R 26. 11. 2026, dřív „nelákalo dost“). Zákaz potřeboval svědky. | II, 4, 9; II, 6, 14; II, 9, 17 |

Pro T: zpětné vazby nemají citovat; jediný citát filmu je v záběru 8. Parafráze s místem stačí. Žádná zpětná vazba nesmí krádež omlouvat ani soudit; Augustin ji soudí sám a přísněji, než by kdo čekal, a to je zajímavější než naše hodnocení.

## g) Citlivá místa

- **Krádež v partě a stud.** Drobná krádež je pro šestnáctileté známá situace a scéna je dost malá, aby ji nikdo nebral jako zpověď. Film nepřiznává nic za studenta a volba se ptá na Augustina, ne na něj. Riziko je jinde: student, kterého parta do něčeho horšího dotlačila, nebo ten, na kom si parta „zábavu“ vybila. Proto zpětné vazby nemluví o „klukovinách“ a nezlehčují škodu (Augustin sám píše o „lačnosti po cizí škodě“).
- **Otázka po filmu drží odstup.** Věta za vymyšleného kluka, který nechtěl jít, je čin za postavu, ne přiznání (`docs/pouceni.md` › Bloky). Navíc dává studentovi do ruky to, co Augustinovi chybělo: větu, se kterou se dá odejít a neztratit tvář. Kdo chce, přenese si ji na sebe sám. Oddíl d proto ruší ohlédnutí v záběru 7: kluk z otázky nesmí vypadat jako skutečný účastník.
- **Kniha II kolem krádeže je o sexualitě** (II, 2–3: „trní chtíčů“, otec v lázních, matčino varování). Film z toho nebere nic a Celý film slovy taky ne.
- **Náboženský rámec.** Vyznání je řeč k Bohu a krádež je pro Augustina hřích. Film to nezamlčí tím, že by Augustina dělal moralistou bez důvodu: řádek „už jako biskup“ rámec naznačí a víc film nepotřebuje. Náboženský výklad patří do celku 11.
- Kontakt na pomoc ani poznámku k citlivosti scéna nepotřebuje.

## Citáty

Převody vlastní; latinské znění ověřené v The Latin Library, anglické v Pilkingtonově překladu. Id jsou návrhy pro YAML filmu (`src/content/bloky/augustin-hrusky.yaml`), ne pro `zdroje.yaml` › `citaty`.

| Id (návrh) | Znění v atlasu | Autor, dílo, místo | Originál | Poznámka |
| --- | --- | --- | --- | --- |
| `augustin-vyznani-ii-9-17` | „Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“ | Augustin, Vyznání II, 9, 17 | sed cum dicitur, ‚eamus, faciamus‘, et pudet non esse impudentem. | **citát filmu**; „sed“ vynecháno na začátku, výpustku nepsat |
| `augustin-vyznani-ii-9-17-sam` | „Sám bych to neudělal, vůbec ne sám.“ | tamtéž | at ego illud solus non facerem, non facerem omnino solus. | záloha |
| `augustin-vyznani-ii-4-9` | „Hlavně aby se stalo, co nás lákalo právě proto, že se to nesmělo.“ | Augustin, Vyznání II, 4, 9 | dum tamen fieret a nobis quod eo liberet quo non liceret. | záloha; samotná zkresluje rozbor (oddíl e) |

Tvar pro YAML filmu podle schématu `Citat` v `src/lib/schema.ts`. To už pro autora mimo data má `bezOsoby: true` (Durkheim, Otto); K1 může tvar převzít celý, jen bez `id` a `oCem`, protože citát filmu nežije v `zdroje.yaml` a do herny nepatří:

```yaml
citat:
  bezOsoby: true
  autor: Augustin
  dilo: Vyznání
  misto: "II, 9, 17"
  cesky: "Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní."
  original: "sed cum dicitur, ‚eamus, faciamus‘, et pudet non esse impudentem."
  preklad:
    druh: vlastni
    podle: "latinský text (The Latin Library) a anglický překlad J. G. Pilkingtona („we are ashamed not to be shameless“)"
  zdroj: augustin-vyznani-ii
```

## Návrh dat

**Osoby a vztahy:** žádné (bod 1).

**Prameny (`zdroje.yaml`, zapsáno v P6):** `augustin-vyznani-ii` (latinský text a Pilkingtonův překlad knihy II, s místy) a `sep-augustine` (Tornau, život a datace). Český překlad do pramenů nejde: žádný jsem neotevřel.

## Obrázky

Žádné. Všechno je koláž v kódu (bod 2).

## Rozpory a rozhodnutí

- **Věk:** „šestnáctý rok“ × „šestnáct let“. Volím „skoro šestnáct“: platí pro celý rok volna a nezní jako oprava.
- **Ani pěkné × krásné:** II, 4, 9 × II, 6, 12. Volím „nelákají vzhledem ani chutí“, tedy znění II, 4, 9 bez slova „ošklivé“.
- **Prasata:** „vel proicienda porcis“ je záměr („třeba jen pro prasata“), II, 6, 12 „decerpta proieci“ čin. Titulek „Zbytek hodí prasatům“ je čtení všech anglických překladů, které znám.
- **Odstup:** „skoro o třicet“ (plán) × „asi o třicet“. Volím „asi“ (c).
- **Thagaste v titulku:** plán ho měl, volím „severní Afrika“ a jméno do popisu obrazu.
- **Citát:** ani jeden ze dvou navržených; třetí věta téhož odstavce (e).
- **Psaní × diktování:** volím diktování; opora je jen sekundární a neotevřená (Wills), proto obraz nic netvrdí nápisem a titulek říká „napsal“, což v češtině platí i pro nadiktovanou knihu.

## Otevřené otázky pro autora

Žádné nové. Bod 1 až 3 z plánu (Augustin bez dat, nic nestahovat, sloučení až po Uzavření) platí, odpovědi zůstaly prázdné.

## Pro skill atlas-overeni

- Latinský text Vyznání je na The Latin Library po knihách (`augustine/conf2.shtml`); `curl` z Macu a Python bez značek dá čistý text s čísly odstavců `2.4.9`. Anglicky Pilkington na New Advent (`fathers/1101NN.htm`, NN = kniha); Gutenberg (Pusey, 3296) bývá v údržbě.
- „Sextus decimus annus“ je šestnáctý rok života, tedy věk patnáct. Řadové číslo věku v latině ověřuj vždycky; popularizace z něj dělají „šestnáct let“.
- Český překlad patristického textu, který není volně dostupný, neověříš z katalogu: zapiš vydání a převod udělej vlastní.
