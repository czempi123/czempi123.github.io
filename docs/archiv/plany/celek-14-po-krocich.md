# Celek 14: záznamy hotových kroků P6, P6N, K1, K2, Sloučení, P7a, P7b, P8 a R

Přesunuto z `docs/archiv/plany/celek-14.md` při Sloučení (15. 12. 2026), Po K2 při P7a (18. 12. 2026), Po Sloučení a Po P7a při P7b (21. 12. 2026), Po P7b při P8, Po P8 při R a Po R při O (22. 12. 2026), aby plán zůstal pod 35 kB. P8 z nich čte Po K1 (zastávky k ověření), Po K2 a Po P7a.

## Po P6 (12. 12. 2026)

**Hotovo.** Podkladový list ve třech částech pod 35 kB: `docs/podklady/celek-14.md` (pět osob, příběhy, citáty, rozpory), `docs/podklady/celek-14-data.md` (Cesta knihy s deseti zastávkami a daty bloku, rozcestník islámu, hlasy na otázkách 5, 7 a 9, vztahy, patnáct nových míst, záznamy pěti osob, prameny) a `docs/podklady/celek-14-navrh.md` (případy, zastánci, návrh cesty 36 po krocích s kontrolou pravidel pestrosti, profily, medailonky, směr, pokus, obrázky, kurikulum, čtení očima čtyř tradic, oddíl 8). Odpovědi 1 až 5 v plánu zůstaly prázdné, takže platí doporučení; u obrázků nic nestaženo.

**Ověřeno v pramenech** (v překladech, převody vlastní): chalífova otázka u al-Marrákušího (francouzský překlad 1893), Rozhodné pojednání (Hourani), Nesoudržnost Nesoudržnosti s textem al-Ghazálího (Van den Bergh), Vysvobození z bludu (Watt), Průvodce zbloudilých (Friedländer), Avicennova autobiografie (Arberry) a Létající člověk z Knihy duše I, 1 (Adamson a Benevich). Životopisy z hesel SEP čtených celých.

**Nad čím jsem váhal.**
- **Kdo vypráví chalífovu otázku.** Není to anonymní tradice: Averroes ji sám vyprávěl žákovi a ten al-Marrákušímu. Doporučuji „Averroes sám později vyprávěl…“. Rok v prameni není; „kolem roku 1169“ je z EI² přes Wikipedii.
- **Dvě krize al-Ghazálího.** Plán měl „krizi pochybnosti v Bagdádu 1095“. Prameny mají dvě různé: dvouměsíční skepsi dřív a bez místa a krizi 1095, kdy mu „vyschl jazyk“ a odešel z Bagdádu z mravních důvodů. Medailonek je nesmí slít.
- **Spor o příčinách, ne o věčnosti.** Věčnost světa nese Roztřiď (krok 4); Spor jsem dal na bavlnu a oheň, protože vede rovnou k hodině biologie z případu a obě strany mají silnou verzi doslova v pramenu.
- **Závěr jako dopis.** Maimonides psal Průvodce jako dopisy zmatenému žákovi; forma dopis zatím v žádné cestě není.
- **Tomáš a Maimonides** jako `polemika`, ne `vliv-textem`: Summa I, q. 13, a. 2 Maimonidův výklad jmen Boha cituje a odmítá.

**Co šlo jinak.** Al-Fárábí mohl zůstat jen v textu (jediné, co mu Avicenna výslovně dluží, je jedna knížka); nechal jsem ho jako medailonek podle odpovědi 4. Cestu knihy jde zkrátit na osm zastávek vynecháním Alexandrie a druhé Paříže.

## Po P6N (12. 12. 2026)

**Hotovo.** Podklady `docs/podklady/islam.md`; stránka `/nabozenstvi/islam/` (scéna v jeskyni Hirá podle Buchárího 3, Volba `islam-chadidza` o důvěře ke člověku, citát Chadídži, oddíly Korán, Odchod do Medíny, Pět pilířů, Kdo po prorokovi?, Víra a filozofie, Lidé v atlasu prázdné do P7a, mapka Mekka a Medína); Maimonides v judaismu (Córdoba, almohadští vládci, Fez, Fustát, Mišne tora, Průvodce); kotva `hidzra` 622; místa `mekka`, `medina`; prameny a čtyři citáty v `zdroje.yaml` (Korán v překladu I. Hrbka z Tanzil.net). Prameny a citáty se omylem dostaly do commitu K1 (souběžná práce v jednom worktree). Testy: `tests/data` a `nove-stranky.spec.ts` (75) prošly, počet kotev období 3 na stránce středověku je teď 9. Snímky 390 a 1440 px ve světlém i tmavém režimu prohlédnuty: scéna, Volba, citáty i mapka Mekka a Medína sedí; mini-mapa je blízký výřez Hidžázu s pobřežím.

**Na později:** Bagdád a Córdobu do `mista` stránky islám přidá P7a (místa už jsou v datech z K1), stejně jako Córdobu a Fustát u judaismu a odkaz na Maimonida.

**Nad čím jsem váhal.** Britannicu nepustí curl ani WebFetch; četl jsem ji ve vestavěném prohlížeči. Volba po scéně je otázka důvěry, ne víry v anděla. Šaháda je vlastní převod podle Britanniky. Prorok Muhammad (ne Mohamed); Varakova slova jen nepřímo. Medínské židovské kmeny jsem na stránku nedal (dohoda jen „s místními rody“): R by měla posoudit, jestli to není zamlčení.

## Po K1 (12. 12. 2026)

**Hotovo.** Blok Cesta knihy (`src/components/bloky/CestaKnihy.astro`, ostrov `ostrovy/CestaKnihy.svelte`, logika `src/lib/cesta-knihy.ts`, výřez a texty pro sestavení `src/lib/cesta-knihy-mapa.ts`, schéma `BlokCestaKnihy` v `bloky-schema.ts`). Obsah `src/content/bloky/cesta-knihy.yaml`: deset zastávek z oddílu f podkladů, Fustát jako odbočka z Córdoby, věty prošly skillem `atlas-psani` (do 25 slov hlídá test). Student knihu táhne myší nebo prstem na zakroužkované příští město (puštěná vedle se vrátí), klepne na kroužek, nebo použije tlačítko Další zastávka; na mapě šipky a Enter, čtečka slyší „Zastávka 3 z 10: Bagdád, asi 830…“. Kniha letí obloukem (délka z tokenu `--d-kamera`), Zastavit pohyb ji nechá skákat, při omezeném pohybu skáče vždy. Výřez podle zastávek (`vyrezPodleMist` v `mapa.ts`, 1000 × 480), obrys pobřeží ve sdíleném `/podklad/<klíč>.svg`. Místa `bagdad`, `buchara`, `cordoba`, `fustat`, `toledo`, `pariz`; prameny zastávek v `zdroje.yaml`. Testy `tests/data/cesta-knihy.test.ts` a `tests/e2e/cesta-knihy.spec.ts` (obě šířky a oba režimy, axe, klávesnice, myš, dotyk přes CDP bez posunu stránky, let a jeho zastavení, obnovení, Začít znovu). Celé `npm test`: kontrola typů, vitest i sestavení čisté; v Playwrightu padá jen referenční snímek `video-390-den` (Augustinovy hrušky, blok K1 nemění; posoudí Sloučení).

**Nad čím jsem váhal.**
- **Co se ukládá.** Jen index zastávky, kam student došel (stav bloku bez zápisu do deníku); blok není mezi bloky s odpovědí, krok cesty na něj nečeká. Deset zastávek se nemá v hodině procházet znovu od Athén.
- **Odbočka.** Kniha do Fustátu letí čárkovaně a z něj se vrací přes Córdobu do Toleda; ve Fustátu kniha opravdu byla (Maimonides ji četl), jen odtud nevedla dál na západ.
- **Popisky jen u běžící a příští zastávky,** prošlá místa jsou tečky. Na telefonu by se jména u Córdoby a Toleda nebo Alexandrie a Fustátu přetahovala. Na konci cesty by šlo ukázat všechna jména aspoň na notebooku.
- **Córdoba** má vlastní id `cordoba` vedle antické `corduba` (Seneca) na téže poloze, jak navrhly podklady.
- **Přechod u SVG transformace.** Polohu kroužku a knihy nese atribut `transform`; globální pravidlo omezeného pohybu dává všemu přechod 0,01 ms a kroužek pak chvíli zůstal na staré zastávce pod knihou (klepnutí padlo na knihu). Skupiny `.cil`, `.ted` a `.kniha-obal` mají proto `transition-property: none`.
- **K ověření** (blok proto zatím smí jen do dílny): zákaz 1210 v Paříži (heslo SEP Condemnation ho nemá, jen Wikipedie podle Granta) a Gerard z Cremony v Toledu asi 1175. P8 je ověří, nebo zastávky upraví, než blok dá do cesty.
- **Na telefonu** je mapa asi 350 × 170 px; body, popisky a kniha se tam zvětší (`--mer`). Tažení je tam spíš hračka, hlavní je tlačítko.

**Co šlo jinak.** Zastávky mohly být props v MDX; zvolil jsem YAML se schématem jako u ostatních bloků (kontrola míst, osob, pramenů a délky vět při sestavení). Osoby kromě Aristotela mají zatím jen `kdo`; až P7a přidá Avicennu, al-Ghazálího, Averroa a Maimonida do dat, stačí v YAML `kdo` vyměnit za `osoba`.

## Po K2 (12. 12. 2026)

**Hotovo.** Minuta ve vzduchu (`src/components/bloky/Minuta.astro`, ostrov `ostrovy/Minuta.svelte` na rámu `Kresba.svelte`, logika a texty `src/lib/minuta.ts`, název v `src/lib/kresby.ts`), v MDX `<Minuta id="minuta-ve-vzduchu" />`. Avicennův člověk visí ve vzduchu s rukama a nohama od sebe a páskou přes oči. Začít minutu spustí odpočet, Zastavit a Pokračovat ho drží, Začít znovu vrátí celou minutu. Když minuta běží, člověk se jemně vznáší a kolem něj ubývá oblouk; zastavená minuta, omezený pohyb i sestavená stránka stojí v klidu a čas nese jen číslo (při omezeném pohybu oblouk vůbec není, minuta ale běží). Na konci zazní tichý tón (dodatek níž), člověk sundá pásku, plátno se projasní papírem období a pod kresbou je otázka „Co jsi celou tu dobu věděl jistě, i když jsi nic necítil?“, kterou má převzít Volba dalšího kroku pokusu (P7a). Čtečka slyší začátek, zastavení se zbývajícím časem a konec (text pod kresbou s `aria-live`), číslo má roli `timer` a samo se neohlašuje. Čas se počítá z okamžiku konce, takže sedí i po návratu do uspané záložky. Nic se neukládá.

**Telefonní výřez středověku.** Pole `mapa.telefon` v `obdobi.yaml` (schéma `schema.ts`, použití `vyrezObdobi` v `mapa.ts`): období 3 má na telefonu střed 26° v. d., 38,5° s. š. a měřítko 310 místo odvozených 555. Na 390 px je vidět Córdoba, Marrákeš, Paříž, Canterbury, Bagdád, Hamadán, Isfahán, Tús, Buchara i Mekka. Testy: `tests/data/vyrez-obdobi.test.ts` (souřadnice z oddílu i podkladů pro místa, která ještě nejsou v datech; po P7a se vezmou z `mista.yaml`), `tests/e2e/mapa-telefon-stredovek.spec.ts` (sestavený podklad, Mapa a čas ze stránky období).

**Testy a snímky.** `tests/data/minuta.test.ts`, `tests/e2e/minuta.spec.ts` (hodiny přes `page.clock`; 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí, axe v každé fázi, fokus po konci na Začít znovu, pohyb jen při běžící minutě, zastavená stojí jako při omezeném pohybu, skok hodin o 70 s). Snímky všech fází: `node scripts/snimky-minuta.mjs <šířka> <light|dark>` (`POHYB=1`). Celé `npm test` po krocích na vlastním portu 4356 (dočasný config): kontrola typů čistá, vitest 1892 testů prošlo, Playwright 1009 z 1011. Padá referenční snímek `video-390-den` (od K1, nechán Sloučení) a jednou `spor-reflexe.spec.ts:77` (pole o 8 px pod lištou při plné zátěži třemi procesy); samotný prošel 3× po sobě, s K2 nesouvisí.

**Nad čím jsem váhal.**
- **Kresba, nebo blok.** Zvolil jsem kresbu: minuta nic neukládá a nic nehodnotí. Rám tak nemá vlastní Zastavit pohyb; pohyb zastavuje odpočet, jinak by vedle sebe stála dvě tlačítka na zastavení.
- **Omezený pohyb.** Minuta běží i tam, jen se nic nehýbe. Kdyby při omezeném pohybu stála, student by pokus neudělal.
- **Změna na konci.** Páska a projasnění plátna jsou tiché; silnější změnu (lísteček s otázkou přímo v kresbě) jsem nedělal, otázka je pod kresbou a hned pod ní bude Volba. Barva projasnění je papír období v 30 % (v plné síle splýval člověk s pozadím).
- **Měřítko středověku na telefonu** je skoro poloviční a Itálie a Francie se zhustí; lístečky mapy se shlukují samy. Druhá cesta by byla nechat výřez užší a spoléhat na lístečky u okraje, ale ty plán období na telefonu odmítl.
- **Oblouk mezi tiky** jde lineárně 200 ms (tik hodin), ne tokenem pohybu: je to ručička hodin, ne přechod papíru.

**Dodatek 13. 12. 2026: tón na konci.** Autor upozornil, že se zavřenýma očima student odpočet nevidí. Na konci minuty proto zazní tichý tón: dva měkké údery jako miska, skládané v prohlížeči přes Web Audio (`src/lib/ton.ts`, žádný soubor ani nic zvenku). Zvuk se připraví při klepnutí na Začít minutu, jinak by ho Safari nepustil. Kde to telefon umí, krátce zavibruje. Pokyn teď končí větou „Až uslyšíš tichý tón, otevři oči.“ Ruční zastavení ani načtení stránky nezvoní (test počítá spuštěné tóny). Na iPhonu s přepínačem ztlumení tón neuslyší; vibrace tam prohlížeč nedovolí.

**Co šlo jinak.** Délka minuty je vlastnost bloku (`delka`), takže by šla i půlminuta pro hodinu ve třídě; v pokusu zůstane minuta.

## Po Sloučení (15. 12. 2026)

**Hotovo.** Hlavní větev po uzavření celku 13 (`0dacf10`, v ní celky 12 a 13) sloučena do `celek-14`. Tomáš je v datech, stránka otázky 9, Článek, Dialog, Břitva i Kolo Štěstěny jsou v dílně vedle Cesty knihy a Minuty. Po P6, Po P6N a Po K1 přesunuty do `docs/plany/celek-14-po-krocich.md`, aby plán zůstal pod 35 kB.

**Konflikty a jak jsem je vyřešil.**
- `src/components/bloky/index.ts` (komentář s importy) a `src/pages/dilna/bloky/index.mdx` (import): seznam z hlavní větve a k němu `CestaKnihy, Minuta`.
- `src/lib/bloky-schema.ts`: schémata `BlokClanek` a `BlokDialog` z hlavní větve, v unionu `Blok` navíc `BlokCestaKnihy`. `tests/data/bloky.test.ts`: seznam druhů s `cesta-knihy`, `clanek` i `dialog`.
- `src/data/mista.yaml` se sloučil bez konfliktu, ale s dvojí `pariz` (K1 i celek 13 P7a, řádky shodné). Nechal jsem řádek celku 14 u Cesty knihy, řádek celku 13 smazal; id je stejné, odkazy přepisovat netřeba. `bagdad` a `cordoba` celek 13 nepřidal.
- `src/data/zdroje.yaml`: `sep-anselm` z hlavní větve (novější ověření 13. 12.), za ním prameny Cesty knihy z K1. `udalosti.yaml` se sloučil sám, dvojí id žádné.
- `tests/e2e/nove-stranky.spec.ts`: kotev středověku je 14 (8 + 2 celek 12 + 3 celek 13 + hidžra).
- `docs/rozhodnuti.md`: záznamy obou stran podle data (Tomáš 14. 12., pak K2 a K1 celku 14, pak Břitva celku 13). `docs/plany/stredovek.md`: řádek celku 13 z hlavní větve, u celku 14 stav po Sloučení.

**Testy.** `npm run build` čisté, `astro check` 0 chyb, vitest 2000 z 2000. Playwright po třetinách na portu 4371 (souběžně běželo Sloučení 1 celku 15): 1088 z 1093. Pět pádů bylo jen časování pod zátěží a samotné prošly: `sloz-argument.spec.ts:329` (animace karty v okně 200 ms), `cesta.spec.ts:49` cesta2 1440 px (hydratace nestihla 15 s) a tři testy `minuta.spec.ts` (odpočet o pár sekund napřed, oblouk 74 místo 75). Sloučení žádný z nich nemění. Referenční snímek `video-390-den`, který od K1 padal, teď prošel.

## Po P7a (18. 12. 2026)

**Hotovo.**
- **Data.** Pět lidí v `lide.yaml`: Avicenna, Averroes a Maimonides jako profily, al-Fárábí a al-Ghazálí s `medailonek: true`; všichni s tradicí, náboženstvím (islám, judaismus) a linií víra a rozum. Devět nových míst v `mista.yaml` (Afšana, Hamadán, Isfahán, Tús, Damašek, Sevilla, Lucena, Marrákeš, Fez). Deset vztahů se zdrojem ve `vztahy.yaml`, mezi nimi Avicenna → Tomáš (vliv textem: rozum nejdřív pozná jsoucí) a Tomáš → Maimonides (polemika, Summa I, q. 13, a. 2). Sedm nových pramenů a čtrnáct citátů v `zdroje.yaml` (převody vlastní z anglických překladů, u každého o čem), čtyři události v `udalosti.yaml` (odchod al-Ghazálího z Bagdádu 1095, chalífova otázka asi 1169, Průvodce zbloudilých asi 1190, vyhnanství Averroa 1195 až 1197).
- **Stránky.** Profil Avicenny (`osobnosti/avicenna.mdx`): kapitoly Za čtyři dirhamy (Buchara, al-Fárábího knížka) a Od dvora ke dvoru (Hamadán, Kánon), Kdo žil dřív? Avicenna × Anselm, myšlenky Člověk, který nic necítí (odkaz na pokus) a Něco, co nepotřebuje žádné proč (nutně jsoucí, al-Ghazálí jen „je podle něj nevěřící a odpadlík“), Zkus to žít Jeden večer. Medailonky al-Ghazálího a al-Fárábího z dat. Pokus `/pokus/letajici-clovek/`: Příběh v Hamadánu, citát Kniha duše I, 1, Minuta ve vzduchu a hned Volba `pokus-letajici-co-jsi-vedel` s otázkou z Po K2, hlas Avicenny.
- **Islám a judaismus.** Islám: Bagdád a Córdoba v místech, v oddílu Odchod do Medíny věta o židovských kmenech (bod 8; zdroj Britannica Hijrah, ověřeno 15. 12.). Judaismus: Córdoba v místech. S ní se mapka zmenší a Javne se na 390 px dotkne shluku Jeruzalém a Alexandrie (čitelné, test teď počítá překryv až přes 1 px); Fustát by tam byl čtvrtý popisek, a tak zůstává jen v textu.
- **Napojení.** Cesta knihy: `osoba` místo `kdo` u Avicenny, al-Ghazálího, Averroa a Maimonida. `vyrez-obdobi.test.ts` bere souřadnice jen z `mista.yaml`. `tvaryJmena` (`src/lib/pojmy.ts`) skloňuje jména na -ího (al-Fárábího, al-Fárábímu, al-Fárábím). Test mini mapy hlídá i Avicennu, al-Ghazálího a al-Fárábího.

**Testy.** Po datech (bez stránek): build, kontrola typů 0 chyb, vitest 2008 z 2008, Playwright 1042 z 1042. S novými stránkami: build, kontrola typů 0 chyb, vitest 2011 z 2011, Playwright po třetinách na portu 4374 1112 z 1115. Samotné: `spor-reflexe.spec.ts:77` (pole o pár px pod lištou, známé časování) po novém buildu 6× prošel, `celek13-profily.spec.ts:93` 4× prošel; referenční snímek `video-390-den` je na Macu o 1 px vyšší (jako po K1), P7a se ho netýká. Snímky čtyř stránek a obou tradic na 390 a 1440 px ve světlém i tmavém režimu (`Claude outputs/c14-p7a/snimky/`, mimo git).

**Nad čím jsem váhal.**
- **Afšana a Buchara** (bod 6) se v mini mapě Avicenny nepřekrývají, zůstávají zvlášť.
- **Jeruzalém u al-Ghazálího.** Na 390 px se jeho popisek tloukl s Bagdádem. Pobyt asi 1096 je v SEP jen zastávka na cestě; odchod nese Damašek, a tak jsem Jeruzalém z jeho míst vypustil. U Maimonida Jeruzalém zůstává (P7b ho ohlídá testem mini mapy).
- **Atributy.** Avicenna lampa (četl a psal v noci, autobiografie), Averroes váhy (soudce), Maimonides loď (Průvodce I, 60: k pravdě o lodi se blížíš tím, co popřeš), al-Fárábí klíč (k Metafyzice). Lampa, váhy a loď jsou ikony, které už nesou Diogenés, Aristotelés a Aristippos; autor 18. 12. 2026: nechat. al-Ghazálí atribut nemá: pohár by mluvil o pití, ne o sklenici z Vysvobození.
- **al-Fárábí** má jako proč ctnostnou obec a hudbu; vazbu na Avicennu nese atribut a vztah, aby se věta neopakovala.
- **Descartes** v pokusu není: srovnání s cogito podklady neověřily.
- **Odkaz z judaismu na Maimonida** až v P7b, jeho stránka zatím není. Minuta zůstává i v dílně jako ukázka bloku.

**Obrázky** (bod 1, autor 21. 12. 2026 na kartičce: ano, všechny tři): v `public/obrazky/` zmenšené na 1280 px a v `zdroje.yaml` › obrazky. Avicenna má v hlavičce první stranu Kánonu z roku 1632 (Wellcome, CC BY 4.0); Averroes z Knihy o bylinách Monfreda de Monte Imperiali (Commons, volné dílo) a autograf Maimonidova Výkladu Mišny (Wellcome, CC BY 4.0) čekají na profily v P7b. Že je rukopis Kánonu z Isfahánu, katalog Wellcome neříká, v popisku proto není.

**Co šlo jinak.** Kdo žil dřív? mohl stavět Avicennu proti al-Ghazálímu; Anselm víc překvapí: žil na druhém konci světa a jejich životy se o pár let potkaly.

## Po P7b (21. 12. 2026)

**Hotovo.**
- **Profil Averroa** (`osobnosti/averroes.mdx`): úvod chalífovou otázkou zkrátka („Averroes sám později vyprávěl…“), končí citátem o žíznivém a vodě. Kapitoly Vyložit Aristotela (Sevilla asi 1169; Volba `averroes-tri-vyklady`, jak vyložit temnou knihu) a Knihy v ohni (Lucena asi 1195; Odkryj, proč medicínu, počty a část astronomie nespálili). Malá aktivita z dat: Tipni si `averroes-tipni-aristoteles` (kolik lidských životů dělí Aristotela a Averroa). Myšlenky Dvě pravdy se nemohou přít (Rozhodné pojednání) a Kdo popírá příčiny, přijde o rozum (Nesoudržnost Nesoudržnosti; al-Ghazálí s bavlnou jen jednou větou, Spor zůstává cestě). Zkus to žít Čtu to dobře?
- **Profil Maimonida** (`osobnosti/maimonides.mdx`): úvod dopisem žákovi Josefovi (`pruvodce-dopis`). Kapitoly Na vybranou (Córdoba 1148 a Almohadové; Kde to bylo? `maimonides-kde-fez` uvnitř kapitoly, než text Fez jmenuje; Akko, Jeruzalém a Hebron jen v textu) a Lékař ve Fustátu (vezírův lékař, den z dopisu, Mišne tora, Průvodce asi 1190, Averroovy komentáře čte až v těch letech). Myšlenky O Bohu jen to, čím není (I, 59, loď z I, 60 v Odkryj) a Kdyby to Aristotelés dokázal (II, 25). Zkus to žít Čím to není.
- **Dva životy.** `DvaZivoty.astro` a `DobaALide.astro` berou volitelné `druhy` (id výchozího druhého člověka). Pravidla `vychoziDvojice` by Averroovi dala Aristotela (četl), stránka stojí na Maimonidovi; Maimonidovi dají Averroa pravidla sama. Nový případ v `tests/e2e/dva-zivoty.spec.ts`.
- **Hlavičky:** Averroes `averroes-liber-de-herbis` s výřezem (`vyrez` 16 % 30 %, `vyrezNaSirku` 30 % 35 %; Porfyrios z pravé půlky listu zůstane mimo), Maimonides `maimonides-autograf-wellcome` bez výřezu. Prameny Averroa v `lide.yaml` doplněné o al-Marrákušího, Rozhodné pojednání a Nesoudržnost Nesoudržnosti.
- **Judaismus:** Maimonides odkazem v textu a lístkem v Kam dál.

**Testy.** Build čistý, kontrola typů 0 chyb, vitest 2020 z 2020. Playwright po třetinách na portu 4379 1124 z 1124 bez jediného pádu (306, 311 a 507). Snímky obou profilů a judaismu na 390 a 1440 px ve světlém i tmavém režimu v `Claude outputs/c14-p7b/snimky/` (mimo git).

**Nad čím jsem váhal.**
- **Výchozí dvojice Averroa.** `druhy` je výjimka z pravidla „dvojice z dat“. `VYPIS=1 npx vitest run tests/data/dvojice.test.ts` dál vypisuje „Averroes → Aristotelés [cetl]“, protože výpis o stránce neví. Bez výjimky by Dva životy Averroa a Maimonida stály jen na stránce Maimonida.
- **Hildegarda** má teď ve Dvou životech výchozího Averroa (současník, 53 let), protože Averroes dostal stránku. Tak to pravidla chtějí; nechal jsem.
- **Malé aktivity:** u Averroa Tipni si (na profilu poprvé; Kdo žil dřív? má Avicenna), u Maimonida Kde to bylo? Obě z dat, každá jinak.
- **Citáty pro P8:** `averroes-fasl-10` v profilu není (patří cestě a hlasu na otázce 7). `averroes-tt-pricina` je v profilu, ve Sporu cesty smí ještě jednou. `pruvodce-dopis` nese úvod Maimonida, závěr cesty ho citovat nemá. `pruvodce-i-59` a `pruvodce-ii-25` jsou v profilu; hlas na otázce 9 smí jeden z nich podruhé.
- **Mini mapa Averroa** na 390 px: Córdoba, Sevilla a Lucena stojí těsně, test překryv nehlásí. Jeruzalém × Fez u Maimonida se nepřekrývají, Jeruzalém zůstává.
- **Kam dál** obou profilů zatím nemá cestu 36; odkaz přidá P8.

**Co šlo jinak.** Tři výklady mohly být Odkryj; Volba nechá studenta rozhodnout dřív, než se dozví, co udělal Averroes. Kde to bylo? mohlo stát až za kapitolou; uvnitř student hádá dřív, než to text prozradí. Dva životy Averroa mohly přijmout Aristotela bez nové vlastnosti komponenty.

## Po P8 (21. 12. 2026)

**Hotovo.**
- **Cesta 36** `co-kdyz-si-vira-a-rozum-odporuji` (8 kroků, 26 minut podle `scripts/slova-cesta.mjs`, mapa 1169 s Averroem): 1 Otázka u chalífy (Změň jednu věc `cesta36-chalifa`, citát `marrakusi-nebe`), 2 Kniha na cestách (Cesta knihy), 3 Dvě věty, které se hádají (Fyzika VIII, 1 a Gn 1, 1, spočítej o sobě, biologie a večer doma, Volba `cesta36-zacatek` jako první tah), 4 Tři čtení jedné věty (Roztřiď `cesta36-tri-cteni`, citát `averroes-fasl-10`), 5 Bavlna a oheň (Spor `cesta36-bavlna`, Volba Jen pro tebe `cesta36-ty` s `ukladat: false`), 6 Když nejde o víru (Změň `cesta36-video`, sirup na kašel), 7 Kdo stojí s tebou (Strany ke třem rozhodnutím, Kdo to řekl? `cesta36-kdo-rekl`), 8 Dopis do knihy (závěr nového druhu `dopis`, Návrat `cesta36-navrat`, Do hodiny ve trojici).
- **Závěr `dopis`:** `content.config.ts` a `SLOVA_ZAVERU` v `src/lib/zaver.ts`. Spojuje bod 4 Co rozhodnout po P6 (dopis kamarádovi) se zadáním (komu bys knihu poslal dál).
- **Cesta knihy:** obě zastávky ověřené, `kOvereni` pryč. Paříž 1210 je synoda biskupů (Chartularium I, č. 11, zakazuje i výklady). V Toledu Gerard z Cremony přeložil O nebi; Averroovy výklady se v Toledu nepřekládaly (SEP Hasse), věta je opravená. Na poslední zastávce padal fokus na začátek stránky; teď jde na Konec cesty (test v `cesta-knihy.spec.ts`).
- **Směr** `islamska-filozofie` (pořadí 14, zakladatel al-Fárábí): Založení s al-Kindím a citátem `kindi-pravda` (SEP Adamson), myšlenky dvojí poznání (al-Fárábí, SEP Germann), svět stvořený a bez začátku (Avicenna), Létající člověk; Spor tři nauky al-Ghazálího; oddíl Na západ (Toledo, Komentátor, Tomáš; Averroes v perských školách 17. století); Zkus to žít Pravda odkudkoli. `smery` u al-Fárábího, Avicenny a Averroa; nový vztah avicenna → averroes (vliv-textem, SEP Ibn Rushd: vyložil lékařskou báseň a přel se s ním).
- **Hlasy:** Avicenna na otázce 5, al-Ghazálí a Averroes na otázce 7, Avicenna (možnost 1, čistým přemýšlením) a Maimonides (možnost 2, ze světa) na otázce 9.
- **Napojení:** cesta 36 v Kam dál Avicenny, Averroa, Maimonida, pokusu a islámu; směr u Avicenny, Averroa a islámu. Stránka období: Mapa a čas v roce 1190 s Averroem v Córdobě (dřív 410 s Augustinem). `ucitel/celek-14.md` s medínskými kmeny (Wikipedie Banu Qurayza a Banu Qaynuqa) a s al-Ghazálího trestem pro odpadlíky (SEP 4).
- **Prameny a citáty:** `chartularium-1210`, `sep-arabic-islamic-influence`, `wikipedia-gerard-cremona`, `aristoteles-fyzika-viii`, `sep-al-kindi`, `sep-al-farabi-soc-rel`; citáty `marrakusi-nebe`, `gn-1-1`, `fyzika-viii-1`, `kindi-pravda`. Skripty `slova-cesta.mjs` a `snimky-cesta.mjs` umí Cestu knihy.

**Testy.** Kontrola typů 0 chyb, vitest bez chyb. Playwright po třetinách na portu 4383: 1124 z 1133; všech 9 pádů byly staré počty (hlasy otázek 5 a 7, „zbývá 13 cest“, rok mapy období). Po úpravě prošlo všech pět souborů znovu, Cesta knihy a průchod po opravě fokusu taky. Snímky cesty, směru a otázek 5, 7 a 9 na 390 a 1440 px ve světlém i tmavém režimu v `Claude outputs/c14-p8/snimky/` (mimo git).

**Nad čím jsem váhal.**
- **Kdo to řekl? bez `averroes-fasl-10`.** Averroova věta pod razítkem („Tvrdil, že pravda neodporuje pravdě“) citát opisuje a `herna/citaty.ts` to nedovolí. Citát stojí v textu kroku 4 a v hlasu na otázce 7, Kdo to řekl? nese `averroes-tt-pricina` (v celku dvakrát: profil a cesta).
- **Osa hlasů:** otázky 5 a 7 mají na telefonu pět řádků, protože se antika stlačí, když osa sahá za rok 1000. Výjimka v `osa-hlasu.test.ts` má stejný tvar jako v celku 15 pro otázku 2; při Sloučení 2 se seznamy `NEJVYS_RAD` spojí. O zlomené ose rozhodne karta z celku 15.
- **Avicenna na otázce 9** u možnosti „čistým přemýšlením“: podle SEP (Lizzini 4.2) metafyzika dokazuje Boha bez smyslů a Averroes mu právě to vyčítal. Tomášův třetí důkaz by ho mohl řadit i ke „světu kolem nás“.
- **Avicenna říká „já“** na otázce 5, kde test zakazuje „já“ jako podstatné jméno u antických hlasů. Je to jeho slovo z Knihy duše; test ho nezachytí („jeho já“) a komentář v `cesta2.spec.ts` to říká.
- **al-Ghazálí u lékaře z videa** (krok 7) byl natažený; možnost zůstala bez zastánce jako doktorka.
- **Pokus** má Kam dál nejvýš čtyři položky; směr se nevešel, cesta ano.
- **Medínské kmeny** ověřené jen přes Wikipedii (Britannica z Macu přes curl nejde); R je může ověřit v Britannice ve vestavěném prohlížeči.
- **Při Sloučení 2** se střetnou i druhy závěru (`dopis` tady, `prohlaseni` v celku 15) v `content.config.ts` a `zaver.ts`: ponechat oba.

**Co šlo jinak.** Kdo to řekl? měl nést `averroes-fasl-10` (podklady › p); kontrola herny to nedovolila. Rok mapy období mohl zůstat 410; Córdoba 1190 ukáže Averroa i Maimonida a celek 14 na mapě.

## Po R (22. 12. 2026)

**Hotovo.** Revize celého celku, záznam `docs/archiv/revize/celek-14-2026-12-22.md`. Verdikt: připraveno ke kroku O.
- **Maimonides** (blokující, bod 1 níž): krok 4, krok 7, Kdo to řekl?, profil a list pro učitele teď říkají totéž co Průvodce II, 25. S důkazem věčnosti světa by podle něj padlo celé učení Písma, jiný výklad by nestačil.
- **Epikúros** (bod 2 níž) stojí v kroku 7 vedle al-Ghazálího u volby „Jeden z nich se mýlí“, aby zastánce našel i nevěřící student.
- **Maimonides o Bohu:** profil dodává, že o Božích činech mluvit jde (Průvodce I, 52 až 54).
- **Cesta knihy:** na telefonu mapa uřízla knihu nad Paříží; výřez je vyšší a nad nejsevernější zastávkou nechává místo (`src/lib/cesta-knihy-mapa.ts`).
- **Drobnosti:** osm oprav znění (kroky 1, 5, 6 a 8, islám, směr, Averroes v `lide.yaml`, hlas Averroa na otázce 7, list pro učitele).

**Testy.** `npm run build`, `astro check` 0 chyb, vitest 2035/2035 (jeden test pod zátěží vypršel, samotný prošel). Playwright (PW_BEZ_BUILDU=1), 24 dotčených souborů, 550 testů: 548 prošlo napoprvé, `otazka.spec.ts:23` hlídal staré znění (upraveno), `cesta.spec.ts:49` vypršel pod zátěží; oba pak prošly samotné. Celé `npm test` pustí krok O.

**Nad čím jsem váhal.**
- **Osa hlasů** otázek 5 a 7 má na telefonu pět řádků. Čte se dobře a nic se nepřekrývá, proto tu nic neměním; o zlomené ose rozhodne karta celku 15.
- **Britannica** k medínským kmenům: vestavěný prohlížeč ji nepustí, list se opírá o záznam P7a z 15. 12. 2026.
- **Prázdný kroužek** al-Ghazálího na ose hlasů: medailonky atribut nemají, stejně je na tom Xenofanés, Anselm a Tomáš. Nechávám.

## Co rozhodnout po R

Obojí je rozhodnuté kartičkami 22. 12. 2026, nic dalšího nečeká.
1. Co by Maimonides udělal, kdyby Aristotelés svět bez začátku dokázal? **Odpověď:** opravit všude podle pramene (provedeno).
2. Přidat do kroku 7 zastánce pro studenta, který dá za pravdu biologii? **Odpověď:** přidat Epikúra (provedeno).
