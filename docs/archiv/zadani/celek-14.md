# Provedená zadání větve celek-14

Zadání kroků v pořadí, jak proběhly. Plán větve je v `docs/archiv/plany/celek-14.md`.

## Zadání P6: podklady (provedeno 12. 12. 2026)

Opus 5.5 · high s vyhledáváním. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až vyplníš odpovědi; může běžet souběžně s kroky celků 12 a 13.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopie /Users/vojtechczempka/Atlas je na větvi celek-12 a worktree .claude/worktrees/celek-13 patří celku 13: na ně nesahej. Vzdálené souborové nástroje pod .claude/ nezapisují, piš přes device_bash; git potřebuje jednou povolení mazat. Úkol: krok P6 celku 14, podklady se skillem atlas-overeni. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-overeni a jeho reference, z docs/plany/celek-14.md body 1 až 6 s mými odpověďmi a toto zadání, z docs/plany/stredovek-obsah.md oddíly 2 (řádky Avicenna, Maimonides, Averroes, al-Ghazálí, al-Fárábí), 3 (celek 14), 4 (otázky 5, 7 a 9), 5, 6 a 8. Když odpovědi v repozitáři nejsou, vezmi je z projektu (celek-14.md). Vzor podkladového listu: jen tabulka obsahu a jeden oddíl z docs/podklady/celek-11.md.

1. Podkladový list docs/podklady/celek-14.md (když přeroste 35 kB, rozděl ho podle oddílů). Ověř se zdroji, s českým překladem a místem v díle (český překlad dohledej; kde není, přelož sám a napiš to):
   a) Averroes: data, místa s rolí a časem (Córdoba, Sevilla, Marrákeš, Lucena), chalífova otázka (kdo ji vypráví: al-Marrákuší podle Averroova žáka, role Ibn Tufajla, rok, přesná slova), komentáře k Aristotelovi, Rozhodné pojednání (Fasl al-maqál: filozofie a zjevení si neodporují, odporuje-li zdání, vykládej), spálení knih a vyhnanství 1195, návrat a smrt 1198.
   b) al-Ghazálí: data a místa (Tús, Bagdád, Damašek, Jeruzalém), krize 1095 a Vysvobození z bludu, Nesoudržnost filozofů (tři body, ve kterých filozofové bludaří, věčnost světa, příčinnost a bavlna s ohněm), dvě stejné datle; Averroes, Nesoudržnost Nesoudržnosti: odpověď na věčnost světa a na bavlnu. Nejsilnější verze obou.
   c) Maimonides: data a místa (Córdoba, Fez, Fustát), útěk před Almohady, lékař, Průvodce zbloudilých (úvodní dopis žákovi, II, 25 o věčnosti světa, I, 58 o tom, co o Bohu říct nelze); jestli a kdy četl Averroa (zdroj), Dva životy s Averroem.
   d) Avicenna: data a místa (Afšana u Buchary, Buchara, Hamadán, Isfahán), Metafyzika čtyřicetkrát a al-Fárábího knížka (autobiografie, Džúzdžání), létající člověk (Kniha duše v Šifá, I, 1 a V, 7, přesné znění), nutně jsoucí (pro cestu 9 a otázku 9).
   e) al-Fárábí: data, místa, „druhý učitel“, co ověřitelně dal Avicennovi.
   f) Cesta knihy: zastávky Aristotelových spisů z Athén do Paříže s roky a lidmi (Dům moudrosti a Hunajn ibn Isháq, Buchara, Córdoba, Toledo a Gerard z Cremony nebo Michael Scotus, Paříž 1210 a 1277), co se na které zastávce stalo s otázkou věčnosti světa. Jen ověřené zastávky; návrh dat bloku (zastávka, místo z mista.yaml nebo nové, rok, kdo, věta).
   g) Islám pro P6N stačí rozcestník zdrojů; podklady píše P6N. Hidžra 622 jako kotva se zdrojem.
   h) Hlasy: Avicenna na otázce 5, Averroes a al-Ghazálí na otázce 7, Avicenna a Maimonides na otázce 9 (podle mé odpovědi 2): citát s místem a věta kdo a proč; každá možnost úvodního případu stránky má zastánce.
   i) Vztahy se zdrojem a typem podle plánu (oddíl Mapa, čas a data); Avicenna a Maimonides → Tomáš.
   j) Současný případ (dva zdroje, kterým věříš, si odporují; víra doma a hodina biologie) a nový případ pro Návrat; zastánci odpovědí ze všech Voleb.
   k) Návrh cesty 36 krok po kroku (kostra mapa: vstup s chalífou, Cesta knihy, tři čtení jedné věty v Roztřiď, Spor al-Ghazálí × Averroes, Maimonides v textu, závěr jinou formou než cesty 10, 12 a 9), kontrola pravidel pestrosti 1, 5, 6 a 7; názvy kroků a první blok jiné než v cestě 1.
   l) Návrh profilů Avicenny, Averroa a Maimonida (bez nálady, malé aktivity z dat podle pravidla 4), medailonků al-Ghazálího a al-Fárábího, stránky směru islámská filozofie a pokusu Létající člověk s časovačem.
   m) Obrázky Avicenny, Averroa a Maimonida a podklad pro Cestu knihy: návrh se zdrojem a licencí. Nic nestahuj.
   n) Odpovědi na sedm otázek kontroly kurikula (skills/atlas-obdobi/references/kontrola-kurikula.md); výstup RVP G dohledej v docs/plany/kurikulum.md.
   o) Čtení očima věřícího muslima, žida, křesťana i nevěřícího: které obrazovky to potřebují a jak.
   p) Co z oddílu 8 plánu období platí pro celek 14.

2. Do plánu celku 14 přidej oddíl Po P6 (co je hotové, nad čím jsi váhal, co šlo jinak) a Co rozhodnout po P6 (obrázky, sporné prameny, změny rozpisu). Tabulka kroků: P6 hotovo s datem. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.

3. Pak se zastav a napiš mi krátce, co jsi ověřil, co se nedalo ověřit, co je k rozhodnutí a hotové zadání P6N a K1 s modelem a úsilím.
```

## Zadání P6N: islám a Maimonides (provedeno 12. 12. 2026)

Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani`. Může běžet hned, souběžně s K1 a s kroky celku 13.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas a worktree .claude/worktrees/celek-13 neměň; nikdy nespouštěj git worktree prune. Úkol: krok P6N celku 14, stránka tradice islám a doplnění judaismu o Maimonida. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-overeni a atlas-psani a jejich reference, z docs/plany/celek-14.md oddíly Tradice islám a doplnění judaismu, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z projektu, celek-14.md), z docs/podklady/celek-14-data.md oddíl g (rozcestník islámu, hidžra) a z docs/podklady/celek-14-navrh.md oddíl o (čtení očima čtyř tradic). Vzor stránky tradice: src/content/nabozenstvi/krestanstvi.mdx a jeho podklady docs/podklady/krestanstvi.md (jen tabulku obsahu a jeden oddíl). Šablona stránky tradice je v skills/atlas-cesta/references/stranky.md.

1. Podklady docs/podklady/islam.md (pod 35 kB): Korán (vznik, súry, jak ho muslimové čtou; český překlad I. Hrbka, vydání ověř), Muhammad a hidžra 622 (kotva do udalosti.yaml se zdrojem; Britannica nebo odborné heslo, ne jen Wikipedie), pět pilířů, sunnité a šíité (proč se rozdělili, bez hodnocení), islám ve středověku jako civilizace, kde se překládal Aristotelés (navázat na stránku období a Cestu knihy, neopakovat je). Každé tvrzení se zdrojem, citáty Koránu s místem a překladem.
2. Text stránky src/content/nabozenstvi/islam.mdx podle šablony tradice, bez odkazů na osoby, které ještě nejsou v datech (Avicenna, Averroes, al-Ghazálí, al-Fárábí přijdou v P7a; připrav pro ně místo, LideTradice je doplní z pole nabozenstvi). Bez obrazů osob, žádné zobrazení proroka. Prorok Muhammad (ne Mohamed). Čti každou obrazovku očima věřícího muslima i nevěřícího spolužáka: popis, ne obhajoba ani kritika; víra se neznámkuje.
3. Judaismus: do src/content/nabozenstvi/judaismus.mdx doplň krátký text o Maimonidovi (Córdoba, útěk před almohadskými vládci, Fustát, Mišne tora, Průvodce zbloudilých) z docs/podklady/celek-14.md oddíl c; odkaz na jeho stránku doplní P7a. Do almohadských vládců nepiš „muslimové“.
4. Kotva hidžra do src/data/udalosti.yaml (druh: kotva, obdobi: [3], zdroj do zdroje.yaml). Spusť dotčené testy (npx vitest run, po npm run build PW_BEZ_BUILDU=1 npx playwright test pro stránky náboženství) a vyfoť stránku islám na 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs); prohlédni listy.
5. Do plánu celku 14 přidej oddíl Po P6N (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků: P6N hotovo s datem. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, a hotové zadání dalšího kroku s modelem a úsilím.
```

## Zadání K1

Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`. Může běžet hned, souběžně s P6N; obě větve se potkají nejvýš v `src/data/zdroje.yaml`.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas a worktree .claude/worktrees/celek-13 neměň; nikdy nespouštěj git worktree prune. Úkol: krok K1 celku 14, nový blok Cesta knihy. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, z docs/plany/celek-14.md řádek K1, oddíl Cesta 36, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z projektu, celek-14.md), z docs/podklady/celek-14-data.md oddíl f (zastávky, data bloku) a oddíl i (nová místa), z docs/podklady/celek-14-navrh.md oddíl k (krok 2 cesty) a p (výřez mapy). Mapu atlasu najdeš v src/lib/mapa.ts a v hotových blocích, které ji používají (Kde to bylo?, Přehrát život); vezmi jeden jako vzor.

1. Blok src/components/bloky/CestaKnihy.astro (Svelte ostrov, pokud je třeba tažení): student táhne Aristotelovu knihu po mapě ze zastávky na zastávku v pořadí (Athény, Alexandrie, Bagdád, Buchara, Bagdád, Córdoba, Toledo, Paříž 1210, Paříž 1277; Fustát jako boční zastávka). Na každé zastávce se ukáže rok, kdo a jedna věta, co se tam stalo s otázkou, jestli je svět věčný. Varianta bez tažení: tlačítko Další zastávka a ovládání klávesnicí (šipky, Enter); čtečka obrazovky slyší zastávku a větu. Výřez mapy podle zastávek, ne podle období, aby na 390 px byl vidět Bagdád, Buchara i Paříž (bod 7 v Co rozhodnout po P6 a oddíl p podkladů). Pohyb knihy jde zastavit a s prefers-reduced-motion skočí rovnou na zastávku. Nic se neukládá, nebo jen to, kam student došel (rozhodni podle vzoru a napiš proč).
2. Data: zastávky v YAML se schématem (src/data/ nebo props bloku, podle toho, co je v atlasu zvykem), místa z mista.yaml. Nová místa (bagdad, buchara, cordoba, fustat, toledo, pariz) přidej s id a souřadnicemi z podkladů, oddíl i; do commitu napiš, že celek 13 má pro Paříž použít id pariz. Postavy jen v textu (Filoponos, Hunajn, Gerard z Cremony) do dat nepřidávej. Věty zastávek projdi skillem atlas-psani (do 25 slov, bez strojových obratů).
3. Ukázka v dílně, registrace v src/components/bloky/index.ts, testy v Playwrightu (tažení, klávesnice, varianta bez tažení, reduced motion, 390 a 1440 px), snímky ve světlém i tmavém režimu (node scripts/snimky-prvek.mjs); prohlédni je sám a oprav, co nesedí. Dotčené testy během práce, celé npm test jednou před posledním commitem.
4. Do plánu celku 14 přidej oddíl Po K1 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků: K1 hotovo s datem. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
5. Pak se zastav a napiš mi krátce, co je hotové, co mám vidět v dílně (adresa), nad čím jsi váhal, a hotové zadání K2 s modelem a úsilím.
```

## Zadání K2: Minuta s časovačem a výřez mapy pro telefon (provedeno 12. 12. 2026)

Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`. Může běžet hned; s P7a se potká nejvýš v `src/data/mista.yaml` (Hamadán, Isfahán, Tús).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas a worktree .claude/worktrees/celek-13 neměň; nikdy nespouštěj git worktree prune. Úkol: krok K2 celku 14, minuta s časovačem pro pokus Létající člověk a výřez mapy období 3 pro telefon. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, z docs/plany/celek-14.md řádek K2 a oddíl Po K1, z docs/podklady/celek-14-navrh.md oddíl l (Pokus Létající člověk) a p (výřez mapy pro telefon), z docs/plany/stredovek.md bod 6 (výřez období 3 pro telefon). Vzor kresby s pohybem a tlačítka Zastavit pohyb: src/components/ostrovy/Kresba.svelte a Retez.svelte; vzor mapy: src/lib/mapa.ts (vyrezObdobi, vyrezPodleMist z K1).

1. Minuta s časovačem (Svelte ostrov a obal v src/components/bloky/, registrace v index.ts): student zavře oči a nechá běžet minutu; odpočet jde zastavit a pustit, po zastavení i při prefers-reduced-motion ukáže klidový stav (zbývající čas číslem, nic se nehýbe). Na konci krátký zvuk ne, jen jemná změna stránky, kterou student uvidí, až otevře oči, a otázka do dalšího kroku pokusu. Čtečka slyší začátek a konec, ne každou sekundu. Nic se neukládá. Text zadání minuty z oddílu l podkladů, prošlý skillem atlas-psani. Ukaž mi ji dřív, než ji popíšeš jako hotovou (snímky a adresa v dílně v průběžné zprávě).
2. Výřez mapy období 3 pro telefon: na 390 px mají být vidět Bagdád, Hamadán, Isfahán, Tús a Buchara. Navrhni vlastní telefonní výřez období 3 ve vyrezObdobi (nebo pole v obdobi.yaml), ověř ho v Mapě a čase na /mapa/ a na stránce období středověk a hlídej testem, že tato místa leží uvnitř. Místa Hamadán, Isfahán a Tús přidá P7a; pro test použij souřadnice z docs/podklady/celek-14-data.md › i.
3. Dílna, testy v Playwrightu (časovač běží a jde zastavit, zastavený hned po načtení je ve stavu jako při omezeném pohybu, klávesnice, axe, 390 a 1440 px ve světlém i tmavém režimu), snímky (node scripts/snimky-prvek.mjs); prohlédni je sám. Testy pouštěj s vlastním portem (dočasný config, který přepíše baseURL a webServer; port ověř přes lsof), ne na 4322. Dotčené testy během práce, celé npm test jednou před posledním commitem.
4. Do plánu celku 14 přidej oddíl Po K2 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků: K2 hotovo s datem; zadání K2 přesuň do docs/archiv/zadani/celek-14.md. Commit v celek-14 jen tvých souborů, česky a stručně. Na GitHub nic neposílej.
5. Pak se zastav a napiš mi krátce, co je hotové, co mám vidět v dílně (adresa), nad čím jsi váhal, a hotové zadání dalšího kroku s modelem a úsilím (Sloučení, pokud je celek 13 v hlavní větvi, jinak P7a).
```

## Zadání Sloučení: hlavní větev po celku 13 (provedeno 15. 12. 2026)

Opus 5.5 · medium. Až bude celek 13 uzavřený a sloučený do hlavní větve (v hlavní větvi Tomáš v datech, stránka otázky 9, Článek, Břitva).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Úkol: krok Sloučení celku 14, hlavní větev do celek-14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn (jinak se zastav a napiš mi, čí změny tam jsou). Ověř, že v hlavní větvi je celek 13 (git log main, Tomáš v src/data/lide.yaml). Přečti CLAUDE.md, rozcestník docs/pouceni.md a v docs/plany/celek-14.md tabulku kroků, Proč v tomhle pořadí, Po P6N, Po K1 a Po K2.
1. git merge main do celek-14. Konflikty řeš po souborech: src/data/mista.yaml (dvojí id, hlavně pariz, bagdad, cordoba: nech jedno, id z celku 14, odkazy celku 13 přepiš), src/data/zdroje.yaml a udalosti.yaml (obě strany zachovat, pořadí podle období), src/components/bloky/index.ts a tests/data/bloky.test.ts (obě registrace), tests/e2e/nove-stranky.spec.ts (počty kotev a oddílů sečíst podle dat).
2. npm run build, pak celé npm test (port pro Playwright najdi volný přes lsof a dej ho do PW_PORT). Co spadne kvůli sloučení, oprav; co padá i v hlavní větvi, jen zapiš.
3. Do plánu celku 14 oddíl Po Sloučení (konflikty a jak jsem je vyřešil), tabulka kroků: Sloučení hotovo s datem; zadání Sloučení přesuň do docs/archiv/zadani/celek-14.md. Commit sloučení česky. Na GitHub nic neposílej.
4. Pak se zastav a napiš mi krátce, co se potkalo, a hotové zadání P7a s modelem a úsilím.
```

## Zadání P7a: pět lidí v datech, medailonky, profil Avicenny, pokus Létající člověk (provedeno 18. 12. 2026)

Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 15 v jeho worktree.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: krok P7a celku 14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-data, atlas-osobnost a atlas-psani s referencemi, v docs/plany/celek-14.md tabulku kroků, Obsah větve (Profily, Medailonky, Tradice, Pokus, Mapa, čas a data), Co rozhodnout po P6 (body 1, 6 a 8), Po K2 a Po Sloučení; v docs/plany/celek-14-po-krocich.md Po P6N › Na později a Po K1. Z podkladů docs/podklady/celek-14.md, -data.md (záznamy pěti osob, místa, vztahy) a -navrh.md (profily, medailonky, pokus, obrázky) jen oddíly, které krok potřebuje (nejdřív grep -n '^## '). Vzor: jeden profil z celku 13 (src/content/osobnosti/anselm.mdx) a jeden záznam s medailonek: true v lide.yaml (medailonek se skládá z dat).
1. Data: Avicenna, al-Fárábí, al-Ghazálí, Averroes a Maimonides do src/data/lide.yaml (směr, nabozenstvi [islam] nebo [judaismus], věty kdo a proč, příznak medailonek), místa s rolí a časem do mista.yaml (Hamadán, Isfahán, Tús, Sevilla, Marrákeš, Lucena, Fez, Damašek… podle podkladů; Bagdád, Buchara, Córdoba, Fustát, Toledo a Paříž už v datech jsou, Paříž jen jednou), vztahy se zdrojem do vztahy.yaml včetně Avicenna → Tomáš a Maimonides → Tomáš (polemika, Summa I, q. 13, a. 2), citáty a prameny do zdroje.yaml, události ze životů do udalosti.yaml. Afšanu podle bodu 6 (sloučení s Bucharou v Přehrát život jen když test mini-mapy hlásí překryv). Hned potom npm run build a celé npm test po třetinách (awk 'NR%3==k' na seznam e2e souborů, v zsh pole F=($(...)), PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav hlas po každé třetině; noví lidé mění počty v e2e (hlavně stranky-osob, hodina, domu a nove-stranky).
2. V src/content/bloky/cesta-knihy.yaml vyměň `kdo` za `osoba` u Avicenny, al-Fárábího, al-Ghazálího, Averroa a Maimonida; v tests/data/vyrez-obdobi.test.ts vezmi souřadnice Hamadánu, Isfahánu a Túsu z mista.yaml místo z podkladů.
3. Medailonky al-Ghazálího a al-Fárábího z dat (dvě krize al-Ghazálího se nesmí slít; výrok o odpadlících jen „je podle něj nevěřící a odpadlík“, bod 2) a profil Avicenny (Létající člověk jako hlavní myšlenka s odkazem na pokus, malá aktivita z dat podle pravidla 4, bez nálady stránky).
4. Pokus Létající člověk ze šablony pokusu s Minutou ve vzduchu (<Minuta id="minuta-ve-vzduchu" />) a hned po ní Volbou, která převezme otázku „Co jsi celou tu dobu věděl jistě, i když jsi nic necítil?“ (Po K2).
5. Stránka islám: Lidé v atlasu z dat, Bagdád a Córdoba do míst, věta o medínských židovských kmenech v oddílu Odchod do Medíny (bod 8). Judaismus: Córdoba a Fustát do míst, odkaz na Maimonida.
6. Obrázky podle bodu 1: Averroes z Liber de herbis (BnF), Avicenna z rukopisu Kánonu (Wellcome), autograf Maimonida jen při licenci podle LICENSE-OBSAH.md. Licenci každého souboru mi ukaž (odkaz na stránku souboru) a stáhni až po mém potvrzení na kartičce.
7. Snímky nových stránek 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs), prohlédni je sám. Celé npm test jednou před posledním commitem (po třetinách jako v bodě 1). Do plánu oddíl Po P7a (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka: P7a hotovo s datem; zadání P7a přesuň do docs/archiv/zadani/celek-14.md; Po K2 přesuň do docs/plany/celek-14-po-krocich.md. Plán drž pod 35 kB. Commit česky. Na GitHub nic neposílej.
8. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, otázky jako kartičky s možnostmi a doporučením, a hotové zadání P7b s modelem a úsilím.
```

## Zadání P7b: profily Averroa a Maimonida (provedeno 21. 12. 2026)

Opus 5.5 · high se skilly `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 15 v jeho worktree.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: krok P7b celku 14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-osobnost a atlas-psani s referencemi, v docs/plany/celek-14.md tabulku kroků, Obsah větve (Profily, Mapa, čas a data), Nad čím jsem váhal a Po P7a. Z podkladů docs/podklady/celek-14.md a -navrh.md jen oddíly o Averroovi, Maimonidovi a profilech (nejdřív grep -n '^## '). Data obou už jsou v src/data (lide.yaml, zdroje.yaml s citáty averroes-*, pruvodce-*, udalosti.yaml). Vzor: src/content/osobnosti/avicenna.mdx (P7a) a jeden profil s Mapou při čtení (grep -l MapaPriCteni src/content/osobnosti).
1. Profil Averroa (src/content/osobnosti/averroes.mdx): Córdoba, soudce v Seville a Córdobě, chalífův lékař v Marrákeši, Komentátor, spálené knihy a vyhnanství v Luceně 1195, návrat a smrt 1198. Chalífova otázka jen krátce (patří cestě 36 v P8; „Averroes sám později vyprávěl…“). Mapa při čtení a Dva životy s Maimonidem; bez nálady stránky; malá aktivita z dat podle pravidla 4, jiná než Kdo žil dřív? u Avicenny. Velké myšlenky z Rozhodného pojednání a Nesoudržnosti Nesoudržnosti (bavlna a oheň jen tak, aby nepředběhly Spor v cestě).
2. Profil Maimonida (src/content/osobnosti/maimonides.mdx): Córdoba, útěk před Almohady, Fez, plavba do Akka a Egypta, Fustát, lékař, Průvodce zbloudilých jako dopis žákovi (citát pruvodce-dopis), o Bohu jen to, čím není (I, 59 a loď z I, 60, kterou nese atribut), věčnost světa nedokázaná (II, 25). Dva životy s Averroem bez opakování profilu Averroa; že Maimonides četl Averroa až ve stáří, jen se zdrojem. Na stránce judaismus odkaz na Maimonida v textu a v Kam dál.
3. Obrázky už stáhl P7a (Po P7a › Obrázky): v lide.yaml dej averroes obrazek averroes-liber-de-herbis a maimonides obrazek maimonides-autograf-wellcome a prohlédni výřez hlavičky na 390 a 1440 px (vyrez, vyrezNaSirku).
4. Testy: averroes a maimonides do PROFILY v tests/e2e/mini-mapa.spec.ts (u Maimonida hlídej Jeruzalém × Fez; při překryvu postupuj jako P7a u al-Ghazálího a napiš to) a do STRANKY v tests/e2e/prohlidka.spec.ts; VYPIS=1 npx vitest run tests/data/dvojice.test.ts a tests/e2e/dva-zivoty.spec.ts. Pak npm run build a celé npm test po třetinách (awk 'NR%3==k' na seznam e2e souborů, v zsh pole F=($(...)), PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav hlas po každé třetině; pády jen z časování pusť samotné.
5. Snímky obou profilů a stránky judaismus na 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs; ZAKLAD na node scripts/staticky-server.mjs <volný port>, astro preview drží jiná kopie), prohlédni je sám. Do plánu oddíl Po P7b (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka: P7b hotovo s datem; zadání P7b přesuň do docs/archiv/zadani/celek-14.md; Po Sloučení přesuň do docs/plany/celek-14-po-krocich.md. Plán drž pod 35 kB. Commit česky. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, otázky jako kartičky s možnostmi a doporučením, a hotové zadání P8 s modelem a úsilím.
```

## Zadání P8: cesta 36, směr, hlasy, list pro učitele (provedeno 21. 12. 2026)

Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 15 v jeho worktree.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň; nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: krok P8 celku 14. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-cesta a atlas-psani s referencemi (hlavně aktivity.md a citlive-tema.md), v docs/plany/celek-14.md tabulku kroků, Obsah větve (Cesta 36, Směr, Hlasy, Rozpis aktivit, Kurikulum), Nad čím jsem váhal, Co rozhodnout po P6 a Po P7b; v docs/plany/celek-14-po-krocich.md Po K1 (dvě zastávky k ověření), Po K2 a Po P7a. Z podkladů docs/podklady/celek-14.md, -data.md a -navrh.md jen oddíly k cestě, Sporu, třem čtením, směru, hlasům, současnému případu, kurikulu a čtení očima věřících (nejdřív grep -n '^## '). Vzor cesty: src/content/cesty/muze-rozum-dokazat-boha.mdx s kroky; vzor směru src/content/smery/stoicismus.mdx; list ucitel/celek-13.md.
1. Cesta 36 „Co když si víra a rozum odporují?“ podle podkladů › k: vstup chalífovou otázkou (scéna patří cestě, první čin do 120 slov), Cesta knihy z dílny v kroku (zastávky Paříž 1210 a Toledo s Gerardem z Cremony nejdřív ověř, nebo uprav), tři čtení jedné věty (Roztřiď: al-Ghazálí, Averroes, Maimonides), Spor al-Ghazálí × Averroes (každý v nejsilnější verzi; al-Ghazálí není „ten proti rozumu“), Maimonides jako třetí hlas v textu, současný případ, otázka na vlastní víru jako Volba s ukladat: false. Závěr jinou formou než cesty 9, 10, 11 a 12 (návrh: kam bys knihu poslal dál). Od cesty 1 (otázka 7) se liší v názvech kroků i v prvním bloku. Citáty podle Po P7b: averroes-fasl-10 patří sem, averroes-tt-pricina v cestě nejvýš jednou, pruvodce-dopis ne. Úvod a závěr piš naposledy.
2. Směr islámská filozofie (falsafa) podle šablony směru: rodokmen al-Fárábí → Avicenna → Averroes, al-Kindí jen v textu, spor s al-Ghazálím, cesta do latinského světa k Tomášovi. Scény profilů neopakuj.
3. Hlasy: Avicenna na otázce 5, Averroes a al-Ghazálí na otázce 7, Avicenna a Maimonides na otázce 9 (bod 2 Co rozhodnout před prvním krokem). Rozvržení osy vypiš (npx vite-node scripts/osa-hlasu-rady.ts). Nová otázka u osoby mění počty v otazka.spec, stranky-osob.spec, hodina.spec a domu.spec.
4. Napojení: cesta 36 do Kam dál profilů Avicenny, Averroa a Maimonida, pokusu Létající člověk a stránky islám; stránka období src/content/obdobi/stredovek.mdx (Córdoba s Averroem v Mapě a čase); list pro učitele ucitel/celek-14.md s poznámkou ke třídě, kde sedí muslimové, židé, křesťané i nevěřící (vyhnání medínských kmenů a poprava mužů Kurajzy a al-Ghazálího trest pro odpadlíky jen tady). Čtení očima věřícího muslima, žida, křesťana i nevěřícího podle podkladů › o.
5. Testy: novou cestu, směr a hlasy dej do testů jako celek 13 (grep -rln muze-rozum-dokazat-boha tests/). npm run build, pak celé npm test po třetinách (awk 'NR%3==k' na seznam e2e souborů, v zsh pole F=($(...)), PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav hlas po každé třetině; pády jen z časování pusť samotné.
6. Snímky cesty (scripts/snimky-cesta.mjs), směru a otázek 5, 7 a 9 na 390 a 1440 px ve světlém i tmavém režimu (ZAKLAD na node scripts/staticky-server.mjs <volný port>), prohlédni je sám; Cestu knihy v kroku vyzkoušej i klávesnicí. Do plánu oddíl Po P8 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka: P8 hotovo s datem; zadání P8 přesuň do docs/archiv/zadani/celek-14.md, Po P7b do docs/plany/celek-14-po-krocich.md; napiš zadání R. Plán drž pod 35 kB. Commit česky. Na GitHub nic neposílej.
7. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal, otázky jako kartičky s možnostmi a doporučením, a hotové zadání R s modelem a úsilím.
```

## Zadání R (provedeno 22. 12. 2026)

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň, git worktree prune nikdy nespouštěj. Git, npm a testy přes Desktop Commander. Úkol: krok R celku 14, revize celku „Co když si víra a rozum odporují?“. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-revize a atlas-psani, v docs/plany/celek-14.md tabulku kroků, Obsah větve, Co rozhodnout po P6 a Po P8; v docs/plany/celek-14-po-krocich.md jen Nad čím jsem váhal u Po P7a a Po P7b. Podklady docs/podklady/celek-14*.md čti jen tam, kde ověřuješ konkrétní tvrzení (nejdřív grep -n '^## ').
1. Projdi celek: cesta 36 (8 kroků), směr islámská filozofie, profily Avicenny, Averroa a Maimonida, medailonky al-Ghazálího a al-Fárábího, stránka islámu a doplněk judaismu, pokus Létající člověk, hlasy na otázkách 5, 7 a 9, stránka období (Mapa a čas 1190), list ucitel/celek-14.md. Pět perspektiv skillu atlas-revize (filozof, historik, student, učitel, uživatel) a Lidský hlas podle atlas-psani.
2. Zvlášť: čtení očima věřícího muslima, žida, křesťana i nevěřícího (podklady celek-14-navrh.md › o; nikdo nemá dojít k tomu, že jeho víra nebo nevíra je hloupost; al-Ghazálí není „ten proti rozumu“; almohadští vládci, ne muslimové); medínské kmeny a al-Ghazálího trest pro odpadlíky jen v listu pro učitele (ověř medínské kmeny v Britannice ve vestavěném prohlížeči, P8 měl jen Wikipedii); kontrola kurikula (7 otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) a pravidel pestrosti (skills/atlas-cesta/references/aktivity.md); opakování scén a citátů v celku (nejvýš dvakrát; averroes-fasl-10 a averroes-tt-pricina jsou na hraně); osa hlasů na 390 px (npx vite-node scripts/osa-hlasu-rady.ts; otázky 5 a 7 mají pět řádků, viz Po P8).
3. Prohlídka v prohlížeči: cesta na 390 a 1440 px ve světlém i tmavém režimu, jen klávesnicí a jednou bez odkrytí bloků; Cesta knihy, Roztřiď, Spor, Změň jednu věc a Kdo to řekl? i na telefonu. Snímky do Claude outputs/c14-r/ (node scripts/staticky-server.mjs na volném portu, ZAKLAD; snimky-cesta.mjs). Playwright s PW_PORT na volném portu (lsof) a PW_BEZ_BUILDU=1 po npm run build.
4. Drobnosti oprav rovnou (s dotčenými testy), zásadní nálezy seřaď podle dopadu s návrhem opravy do plánu jako oddíl Po R s „Co rozhodnout po R“ (prázdná odpověď = souhlas s doporučením) a hotové zadání O. Revizi ulož do docs/revize/celek-14-<datum>.md. Tabulka kroků: R hotovo s datem; zadání R přesuň do docs/archiv/zadani/celek-14.md, Po P8 do docs/plany/celek-14-po-krocich.md; plán drž pod 35 kB. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
5. Pak se zastav a napiš mi krátce, co jsi opravil, nálezy k rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání O s modelem a úsilím.
```

## Zadání O: opravy po revizi (provedeno 22. 12. 2026)

Opus 5.5 · high. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-14 (větev celek-14). Hlavní kopii /Users/vojtechczempka/Atlas ani jiné worktree neměň, git worktree prune nikdy nespouštěj. Git, npm a testy přes Desktop Commander. Úkol: krok O celku 14, opravy po revizi. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti v docs/plany/celek-14.md tabulku kroků, Po R a Co rozhodnout po R, a celý záznam docs/revize/celek-14-2026-12-22.md. Skilly atlas-komponenta (bod 1) a atlas-psani (bod 2).
1. Zbylý nález: text karty v bloku Roztřiď prožeň funkcí nezlomitelne ze src/lib/sazba.js stejně jako zpětnou vazbu (týká se všech Roztřiď v atlasu). Pak v sazba.js zkus spojit „al-“ se jménem (U+2060 za spojovníkem), aby se al-Ghazálí na telefonu nerozdělil; ověř hledání (Pagefind najde „al-Ghazálí“ i „Ghazálí“), výstřižky citátů a testy. Když to něco rozbije, vrať to a napiš proč. Snímek kroku 4 cesty 36 na 390 px před a po.
2. Moje připomínky k celku, pokud jsem nějaké napsal do vlákna: zapracuj je podle docs/styl.md. Testy hlídají přesné znění: před změnou textu grep v tests/ a test uprav v tomtéž commitu.
3. Poučení z revize zapiš do referencí skillů a do docs/pouceni/ (docs/pouceni.md › rozcestník): věta „co by myslitel udělal, kdyby“ se ověřuje na konci téže kapitoly, ze které je citát; v kroku Kdo stojí s tebou má mít každá volba zastánce, který ji opravdu hájí, u sporu víry a vědy i nevěřící student; zpětná vazba ve Změň jednu věc se čte pro každou výchozí volbu a nesmí jmenovat volbu, kterou student neudělal; prvek kreslený nad bodem mapy se zkouší na nejsevernější zastávce na 390 px.
4. npm run build, pak celé npm test po částech (PW_PORT na volném portu podle lsof, PW_BEZ_BUILDU=1, seznam přes awk, průběžně hlas stav). Revize pustila jen dotčené soubory. Po pádu pouštěj znovu jen to, co spadlo. Občas padají pod zátěží spor-reflexe.spec.ts:77 a celek13-profily.spec.ts:93, samotné procházejí.
5. Do plánu Po O, tabulka kroků: O hotovo s datem, zadání O přesuň do docs/archiv/zadani/celek-14.md, Po R do docs/plany/celek-14-po-krocich.md a připiš hotové zadání Uzavření (Opus 5.5 · medium; sloučení do hlavní větve a push jen s mým výslovným souhlasem). Plán drž pod 35 kB. Commit v celek-14, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co jsi opravil a co nevyšlo, případná rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání Uzavření s modelem a úsilím.
```

## Zadání Uzavření (provedeno 22. 12. 2026)

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až celek schválíš. Sloučení a push jdou jen s tvým výslovným souhlasem v bodě 1.

```text
Uzavření větve celek-14 (celek 14 „Co když si víra a rozum odporují?“). Slučuje se v hlavní kopii /Users/vojtechczempka/Atlas (má být na main); worktree celek-14 jen čti. Jiné worktree neměň, git worktree prune nespouštěj. Git, npm a testy přes Desktop Commander. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. V hlavní kopii git status a git branch --show-current (nesledované soubory a „Claude outputs/“ nech být; když tam pracuje jiné vlákno nebo kopie není na main, zastav se a napiš mi), ve worktree celek-14 git status bez necommitnutých změn. Přečti v docs/plany/celek-14.md tabulku kroků a Po O. Zjisti, co v main od založení větve přibylo (git log celek-14..main --oneline). Bez mého souhlasu v bodě 1 nic neslučuj a nic neposílej na GitHub; jen se mě zeptej kartičkou.
1. Když jsem celek schválil: v hlavní kopii git merge --no-ff celek-14 s českou zprávou (konflikty ve výčtech bloků a dat: ponechat obojí), npm run build a celé npm test po třetinách (seznam přes awk 'NR%3==k', PW_PORT na volném portu podle lsof, PW_BEZ_BUILDU=1, průběžně hlas stav; po pádu znovu jen to, co spadlo; pod zátěží občas padají spor-reflexe.spec.ts:77 a celek13-profily.spec.ts:93 a minuta.spec.ts, samotné procházejí; snimky.spec.ts video-390-den padá na Macu o 1 px i samotný, nesahej na něj). Pak git push origin main a ověř přes curl api.github.com/repos/czempi123/czempi123.github.io/actions/runs, že Pages doběhl, a že se načte https://czempi123.github.io/cesta/co-kdyz-si-vira-a-rozum-odporuji/, /smer/islamska-filozofie/ a /nabozenstvi/islam/.
2. Změny ve skills/ z větve (git diff main~1..main --stat -- skills/) předej koordinátorovi k návrhu do účtu nástrojem propose_skills (vlákno ho nemá), každý skill zvlášť.
3. Plán docs/plany/celek-14.md a celek-14-po-krocich.md přesuň do docs/archiv/plany/, tohle zadání připiš do docs/archiv/zadani/celek-14.md a záznam revize docs/revize/celek-14-2026-12-22.md přesuň do docs/archiv/revize/; podklady zůstanou. V docs/plan-vetve.md, docs/plan.md a docs/plany/stredovek.md zapiš celek 14 jako hotový a další krok: Sloučení 2 hlavní větve do celek-15 (docs/plany/celek-15.md na jeho větvi). Odkazy na přesunuté soubory oprav (grep). Commit v main, push jen v rámci souhlasu z bodu 1.
4. V Projektu Claude odeber plán celku 14 a nahraj aktualizovaný docs/plan-vetve.md a docs/plan.md.
5. Pak se zastav a napiš mi krátce, co je sloučené a nasazené, a hotový prompt dalšího kroku (celek 15, Sloučení 2) s modelem a úsilím.
```
