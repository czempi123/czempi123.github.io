# Celek 14: záznamy hotových kroků P6, P6N a K1

Přesunuto z `docs/plany/celek-14.md` při Sloučení (15. 12. 2026) a Po K2 při P7a (18. 12. 2026), aby plán zůstal pod 35 kB. P7a z nich čte Na později (Po P6N), Nad čím jsem váhal (Po P6) a Po K1 (kdo → osoba v Cestě knihy).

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
