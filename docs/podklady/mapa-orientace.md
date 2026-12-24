# Podklady: orientační města a krajiny na mini mapách

Ověřeno 22. 12. 2026 skillem `atlas-overeni`. Týká se `src/lib/orientace-mista.ts` (103 měst, 30 krajin). Ověřovalo se jen to, co mapa tvrdí: jméno, poloha a že v daných letech město nebo krajina pod tím jménem byly. Roky `od` a `do` nejsou data založení a zániku, ale meze, ve kterých smí být popisek na mapě; schválně jsou spíš užší.

Na mapách jsou česká jména (Řezno, Damašek, Rýn), u antiky dobová, kde se od dnešních liší (Lugdunum, Vindobona, Hebros).

## Prameny

- **Poloha:** Wikidata P625 u všech měst kromě Rhodu; u 50 starověkých i Pleiades (`pleiades.stoa.org/places/<číslo>`). Odchylka do 3 km, po opravách níže do 1 km.
- **Starověká jména a období:** Pleiades, pole Names a Attestations.
- **Středověk:** EB = Encyclopædia Britannica 1911 na Wikizdrojích, heslo města nebo krajiny.
- **W** = otevřena jen Wikipedie, bez lepšího zdroje. Slabší opora; při příští práci s těmi místy doplnit.

## Co se ověřením změnilo

| Místo | Bylo | Je | Důvod |
| --- | --- | --- | --- |
| Basra | na místě dnešního města | o 15 km jihozápadněji | EB: původní Basra (636) ležela asi 8 mil jihozápadně, u dnešního Zubajru |
| Londinium, Londýn | Charing Cross | City | Pleiades 79574; římské i středověké město stálo v dnešní City |
| Palermo | od 700 | od 831 | Do příchodu Arabů Panormus (EB klade dobytí do 835; dnes se uvádí 831, W) |
| Valencie | od 700 | od 1010 | Město 788–789 zpustošeno, jméno pak patřilo spíš kraji (W) |
| Samarkand | od 640 | od 712 | Dobytí Kutajbou ibn Muslim asi 712 (W); dřív Marakanda (Pleiades 59915) |
| Svatá říše římská | od 1157 | od 1254 | 1157 jen „Svatá říše“, celé jméno doloženo od 1254 (W) |
| Sparta | do 390 | do 395 | EB: 396 ji zničil Alarich |
| Mosul | od 640 | od 641 | EB: město jménem al-Mausil tu stálo v době arabského dobytí |
| Marica (řeka) | Marica | Hebros | Ostatní řeky Řecka a Malé Asie mají na mapách dobové jméno (Strymón, Haliakmón, Hermos) |

## Starověká města

Jméno doložené v Pleiades pro období, ve kterém ho mapa ukazuje:

Athény 579885, Řím 423025, Kartágo 314921, Alexandrie 727070, Sparta 570685, Byzantion 520985, Konstantinopol 520998, Milétos 599799, Efesos 599612, Korinth 570182, Delfy 540726, Olympie 570531, Théby 541138, Pella 491687, Thessaloniké 491741, Rhodos 590031 (heslo je ostrov), Sardy 550867, Pergamon 550812, Antiochie 658381, Syrákúsy 462503, Tarent 442810, Krotón 452317, Neapolis 433014, Massalia 148127, Kyréné 373778, Memfis 736963, Tyros 678437, Jeruzalém 687928, Aquileia 187290, Mediolanum 383706, Vindobona 128537, Lugdunum 167717, Londinium 79574, Tarraco 246349, Gades 256177, Salona 197488, Sirmium 207447, Pompeje 433032, Verona 383816, Babylón 893951.

Meze s vlastním dokladem: Olympie (hry končí 393, EB), Babylón (275 př. n. l. přesídlení obyvatel do Seleukie, EB), Lugdunum (kolonie 43 př. n. l., EB), Massalia (asi 600 př. n. l., EB), Krotón (710 př. n. l., EB), Thessaloniké (315 př. n. l., Wikidata), Alexandrie (331 př. n. l., Wikidata), Memfis (při arabském dobytí už upadala, EB), Kyréné (řecký život ji opouští před rokem 641, EB; mapa končí dřív, 365).

Ostatní meze (například Pella od 399 př. n. l., Rhodos od 408 př. n. l., Tarraco od 200 př. n. l.) stojí na obecně známých datech a jen drží popisek uvnitř období z Pleiades; jednotlivě dohledané nejsou.

## Středověká města

| Město | Doklad |
| --- | --- |
| Praha | EB: sídlo Přemyslovců; první zmínka 965 (Wikidata) |
| Vídeň | EB: nejistá zmínka 1030, „civitas“ 1130, sídlo Jindřicha Jasomirgotta |
| Norimberk | první zmínka 1050 (Wikidata, EB) |
| Brno | městská práva 1243, zmínka 1091 (Wikidata), hrad už dřív (EB) |
| Drážďany | EB: doloženy 1206 |
| Mnichov | EB: mincovna Jindřicha Lva 1158 |
| Lipsko | EB: v 11. století opevněné místo, práva města před 1190 |
| Řezno, Pasov, Mohuč, Štrasburk, Augsburg, Worms, Trevír, Kolín | EB: biskupství nebo franské sídlo před rokem 800; Pasov biskupství 738 |
| Salcburk | jen poloha a existence (Wikidata) |
| Frankfurt | EB: Einhard k roku 793 |
| Krakov, Vratislav | EB: biskupství Boleslava Chrabrého; Vratislav u Dětmara k roku 1000 |
| Basilej | W: Basilia od 3. století |
| Paříž, Remeš, Orléans, Tours, Rouen, Nantes, Dijon, Lyon, Bordeaux, Toulouse, Marseille | EB: jména podle kmenů nebo římských měst, doložená před 6. stoletím |
| Londýn, York | EB; Londýn biskupství 604 |
| Benátky, Milán, Janov, Florencie, Bologna, Neapol | EB, Pleiades; bez přerušení od antiky, Benátky od přesunu na Rialto |
| Toledo | W: visigótské hlavní město |
| Lisabon, Barcelona, Ceuta | EB: arabsky Lašbúna, Baršilúna, Sebta |
| Fez | EB: 808 |
| Tunis | EB: hlavní mešita 698 |
| Káhira | W: 969 |
| Halab | EB: po roce 638 mizí jméno Beroia a vrací se Halab |
| Bagdád | EB: 762 |
| Mekka, Damašek | EB (Mekka), Pleiades 678106 (Damašek) |
| Isfahán | W: dobyt 642; Pleiades 902990 |
| Šíráz | EB: 693 |
| Raj, Níšápúr, Merv | W a EB (Merv): Mongolové 1220–1221, na mapě jen do té doby |
| Herát | EB a Wikidata: poloha a existence |

**Neověřeno v prameni:** Curych od 900 a Granada od 1013 (stránka se neotevřela). Ani jedno dnes na žádné mapě není.

## Krajiny

| Krajina | Doklad |
| --- | --- |
| Germánie, Hispánie, Afrika, Sýrie, Mezopotámie, Arábie | Pleiades nebo EB; jména užívaná antickými autory |
| Panonie, Dalmácie | EB: provincie, Panonie od roku 10 |
| Čechy, Morava | EB a W: knížectví 9. století |
| Bavorsko, Švábsko, Franky, Lotrinsko | vévodství 10. století (EB, W); Franky = východní Franky, kde jméno zůstalo (EB) |
| Rakousy | W: vévodství 1156; jméno Ostarrîchi je z roku 996, pramen neotevřen |
| Uhry | EB: koruna Štěpána I. 1001 |
| Normandie | EB: 911 |
| Bretaň | EB: jméno po příchodu Britů, dřív Armorica |
| Champagne, Burgundsko, Anjou, Akvitánie | EB: hrabství a vévodství |
| Lombardie | EB, W: Langobardi od 568 |
| Toskánsko | EB: Tuscia už v pozdní antice |
| Kastilie | W: království od 1065 |
| Maghreb | W: arabské jméno ze 7. století |
| Chorásán | EB: jméno sásánovské, zůstalo i po arabském dobytí |
| Egypt, Persie | běžná jména; samostatně nedohledáno |

## Okno do Asie

Ověřeno 24. 12. 2026 pro vloženou mapku oddílu Mezitím jinde (`src/lib/okno-asie.ts`). Výřez vede od Říma a Athén po Luo-jang, asi 10–125° v. d.

| Řeka | Tok na mapce (Natural Earth 1 : 10 m, `ne_10m_rivers_lake_centerlines`) | Jméno |
| --- | --- | --- |
| Indus | Shiquan a Indus | Wikidata Q7348; EB, heslo Indus |
| Ganga | Ganges | Wikidata Q5089; EB, heslo Ganges |
| Žlutá řeka | Huang | Wikidata Q7355 |
| Jang-c’ | Tuotuo, Tongtian, Jinsha, Chang Jiang a Yangtze | Wikidata Q5413 (Jang-c’-ťiang); EB, heslo Yangtsze-kiang. Posledních pár set kilometrů k moři (od 119,6° v. d.) v datech chybí |

Mapka pojmenuje jen řeky, jejichž popisek nikomu nepřekáží. Ganga proto bývá beze jména: u ní stojí Sárnáth, Bódhgaja a Pátaliputra.

| Místo | Doklad |
| --- | --- |
| Lumbiní, Bódhgaja, Sárnáth, Pátaliputra (Patna), Kaladi, Luo-jang | poloha Wikidata P625, čísla v komentáři `src/data/mista.yaml` |
| Ságala | Většina badatelů ji klade k Sijálkotu, archeologický důkaz chybí: A. Schmiedchen, The Description of Sāgala (present-day Sialkot), Ancient Pakistan XXVIII (2017), s. 61–68. EB, heslo Sialkot: „some authorities identify it“. Proto „nejspíš Sijálkot“ |
| Váránasí | Wikidata Q79980 (83.013, 25.319); posvátné město na Ganze, Smithsonian Magazine. Užívá ho stránka Hinduismus (T3) |
| Sung (stát) | jen oblast, bod u dnešního Šang-čchiou (Che-nan), kde měl stát hlavní město; čísla v komentáři `src/data/mista.yaml` |
| **Meng (vynechán)** | Š’-ťi 63 říká jen „muž z Mengu“ a SEP polohu neuvádí. Wikipedie ho klade k Meng-čchengu (An-chuej), položka Wikidat Q404817 je jen dnešní Šang-čchiou (Che-nan). Na mapku nepatří |

| Krajina | Doklad |
| --- | --- |
| Baktrie | EB: mezi Hindúkušem a Oxem, hlavní město Baktra (Balch). Jen v okně období 2 místo Persie |
| Indie, Čína, Persie | běžná jména; samostatně nedohledáno |

## Kde se co ukáže

Na mapu se dostane jen část seznamu: 22. 12. 2026 to bylo 66 měst a 27 krajin a moří (část krajin pochází ze `src/data/krajiny.yaml`, viz `mapa-a-cas.md`).
