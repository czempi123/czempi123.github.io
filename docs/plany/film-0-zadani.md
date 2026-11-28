# Větev film-0: zadání kroků P6 až Uzavření

Celá zadání kroků po P6. Plán, stav a otázky jsou v `docs/plany/film-0.md`; každý krok si zadání dalšího kroku upraví podle toho, co zjistil, a zkopíruje ho do oddílu „Po …“ v plánu. Napsal krok Plán 24. 11. 2026.

## Zadání P6 (hotovo)

Opus 5.5 · high s vyhledáváním, nový chat. Přesunuto z plánu při K1 (25. 11. 2026).

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0 (git switch film-0). Krok P6 větve film-0: podklady k minutovému filmu Augustinovy hrušky. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíl Prameny a formulace) a v docs/plany/film-0.md oddíly Co platí, 2. Scénář, 4. Co student udělá po filmu a Otázky pro autora. Načti skill atlas-overeni (a atlas-psani pro znění titulků). Vzor podkladového listu: jeden list z docs/podklady/ (stačí docs/podklady/celek-10.md, jen jeho stavba). Archiv nečti.

Napiš podkladový list docs/podklady/film-0-hrusky.md. Ověř a zapiš se zdrojem:
1. Český překlad Vyznání: které vydání (překladatel, nakladatel, rok), jestli je dohledatelný text knihy II, a místa II, 3, 6; II, 4, 9; II, 8, 16; II, 9, 17 v něm; latinský originál těch míst. Když dostupný český překlad nejde ověřit, napiš vlastní překlad z latiny podle anglického překladu (druh: vlastni, jako u citátů v src/data/zdroje.yaml) a zapiš to.
2. Fakta scény: věk (šestnáct let), Thagaste, rok (asi 370), noc a hry na ulici, vinice a hrušeň, hrušky ani pěkné ani sladké, doma lepší, ochutnali málo, zbytek prasatům, parta (sám by to neudělal). U každého místo v díle.
3. Kdy Augustin Vyznání psal (asi 397–400) a kolik let uplynulo od krádeže; jak to říct jedním titulkem.
4. Co smí být v obraze, aby nebylo anachronické: římské provincie severní Afriky ve 4. století (dům, vinice, ohrada pro prasata, lampa pro záběr 8), bez tváří a bez vymyšlených výrazů.
5. Znění osmi titulků podle tabulky Scénář (nejvýš dva řádky na 390 px, asi 90 znaků) a jeden citát pro záběr 8: Augustinova odpověď na „Proč to udělali?“ (II, 9, 17 sám bych to neudělal, nebo II, 4, 9 lákalo to zakázané); zdůvodni výběr podle atlas-psani › Citáty. Vypravěč neříká „vypráví se“, Augustin vypráví sám („Augustin vzpomíná“).
6. Čtyři možnosti volby „Proč to udělali?“ a co každá z nich vysvětluje a nevysvětluje podle Augustinova vlastního rozboru v knize II (jako podklad pro zpětné vazby v T).
7. Jestli scéna nese něco citlivého pro studenta (krádež v partě, stud) a jak to drží otázka po filmu (věta za kluka, který nechtěl jít).

Augustina nepřidávej do src/data/lide.yaml a citát nepiš do zdroje.yaml › citaty (Otázky pro autora, bod 1). Vydání překladu smíš přidat do zdroje.yaml › prameny (pramen bez osoby), pokud bod 1 autor nezamítl; pusť pak npx vitest run a kontrolu dat. Nic nestahuj.

Na konci: v docs/plany/film-0.md tabulka kroků (P6 hotovo, K1 na řadě), oddíl Po P6 (co se ve scénáři změnilo, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen autor; prázdná odpověď = souhlas) a celé zadání K1 z docs/plany/film-0-zadani.md upravené podle podkladů. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co podklady našly, nad čím jsi váhal, otázky a celý prompt kroku K1 s modelem a úsilím. Zastav se.
```

## Zadání K1 (hotovo)

Opus 5.5 · high (xhigh při zaseknutí), nový chat. Upraveno po P6 (24. 11. 2026).

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K1 větve film-0: oprava padajícího testu a rám filmu. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky, Co se skládá z dat a Technika) a v docs/plany/film-0.md tabulku kroků, oddíly 1. Formát, 2. Scénář (jen tabulku), 3. Ovládání, 4. Co student udělá po filmu, 7. Oprava testu a poslední oddíl Po P6. Z podkladů jen oddíl Citáty v docs/podklady/film-0-hrusky.md (tvar citátu). Načti skill atlas-komponenta. Z kódu čti jen src/components/ostrovy/Kresba.svelte (vzor rámu), src/lib/pohyb.ts, jak blok Volba ukládá do deníku (src/lib/denik.ts a ostrov Volby, jen ukládání a Začít znovu), jak src/lib/bloky-schema.ts popisuje jeden blok a schéma Citat v src/lib/schema.ts. Archiv nečti.

1. Nejdřív test (Co platí, Nejdřív zelené kontroly). V tests/e2e/herna.spec.ts test „Seřaď na ose a Kdo to řekl?: dotyk přes CDP na telefonu“ (řádek 302): klepnutí po dotykovém tažení zkoušej na nové stránce, ne s čekáním (docs/pouceni.md › Technika, denik-v2 K1). Přesuň „Klepnutí na dvě karty je prohodí“ na novou stránku ve stejném kontextu telefonu (nebo do vlastního testu), smaž waitForTimeout(500); vzor je tests/e2e/herna-k2.spec.ts. Ověř PW_BEZ_BUILDU=1 npx playwright test tests/e2e/herna.spec.ts po npm run build, a znovu s CI=1. Commit zvlášť.
2. Logika src/lib/film.ts bez DOM: záběry s délkou v sekundách, záběr podle uplynulého času, další, předchozí, od začátku, zastavení s volbou (záběr, za kterým film čeká), co je odemčené po volbě, celková délka. Vitest v tests/unit (nebo kde jsou ostatní jednotkové testy).
3. Schéma bloku filmu v src/lib/bloky-schema.ts: id, nadtitulek, nazev, obdobi, zdroje (id v zdroje.yaml › prameny), zabery[] (titulek nejvýš 90 znaků, hlídá schéma; popis obrazu pro čtečku; delka v sekundách; nepovinně citat ve tvaru Citat ze src/lib/schema.ts s bezOsoby: true, bez id a oCem, zdroj je id pramene), nepovinné zastaveni (po záběru, otázka, moznosti[] s textem a zpětnou vazbou; hrušky budou mít čtyři) a nepovinná veta (výzva a popisek pole). Záběr s citátem má citát i titulek pod ním. Do src/lib/kontroly.ts přidej, že pramen citátu i zdroje filmu existují v zdroje.yaml (pramen augustin-vyznani-ii už tam je). Augustin v datech není (Otázky, bod 1): citát filmu nemá osobu a nejde do zdroje.yaml › citaty.
4. Rám src/components/ostrovy/Film.svelte po vzoru Kresba.svelte: plátno SVG se snippetem záběru (scéna dostane číslo záběru a jestli běží), titulek pod plátnem, ovládání podle oddílu 3 (Pustit / Zastavit / Pokračovat, Předchozí a Další záběr, Od začátku, Začít znovu, Záběr N z M, tečky průběhu), klávesy šipky a K jen s fokusem ve filmu, bez automatického přehrání, zastavení při odrolování a skryté kartě, omezený pohyb jako listování (tlačítko Projít film, záběr ukazuje konec pohybu), aria-live jen po činu studenta, rozbalovací Celý film slovy (popis obrazu, titulek, citát s údajem autor, dílo, místo; záběr za zastavením až po volbě), zastavení s volbou a věta do deníku, stav po obnovení stránky. Na 390 px se pod plátno musí vejít citát o dvou řádcích nad titulkem o dvou řádcích, aniž by ovládání odjelo pod okraj. Blok src/components/bloky/Film.astro, export v src/components/bloky (index), jeden řádek v MDX: <Film id="…" />.
5. Zkušební film o dvou záběrech jen pro rám (src/content/bloky/dilna-film-zkouska.yaml a jednoduchá scéna, třeba dva výstřižky) v dílně src/pages/dilna/bloky/index.mdx v novém oddílu Film za Kresbami. Druhý záběr nese citát filmu hrušek z podkladů (Vyznání II, 9, 17, zdroj augustin-vyznani-ii), aby se ověřila sazba citátu; zastavení se dvěma možnostmi před ním. Titulky zkušebního filmu nesmí tvrdit nic, co není v podkladech. V K2 ho nahradí film hrušek.
6. Testy: e2e test filmu (tests/e2e/film.spec.ts) na 390 a 1440 px, světlý a tmavý režim, axe, klávesnice, žádné přehrání bez stisku, zastavení při omezeném pohybu, zastavení na volbě, deník a Začít znovu, stav po obnovení, cíle 44 px, citát nad titulkem na 390 px bez přetečení; přidej film do pruchod.spec.ts, scripts/slova-cesta.mjs a scripts/snimky-cesta.mjs jen tam, kde procházejí dílnu (atlas-komponenta › Časté pasti). Snímky obou šířek a režimů do Claude outputs/ a prohlédni je.
7. Celé npm test na pozadí s výstupem do souboru (příkaz na Mac musí skončit do minuty), restart náhledu npm run dev.

Na konci: v docs/plany/film-0.md tabulka kroků (K1 hotovo, K2 na řadě), oddíl Po K1 (co vzniklo, odchylky od plánu, nad čím jsi váhal) a zadání K2 z docs/plany/film-0-zadani.md upravené podle K1. Řádek film-0 v docs/plan-vetve.md. Commity ve větvi film-0 česky, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co vzniklo, snímky, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt K2 s modelem a úsilím. Zastav se.
```

## Zadání K2 (hotovo)

Opus 5.5 · high (xhigh při zaseknutí), nový chat. Upraveno po K1: jména polí YAML, scéna jako snippet `scena(zaber, pohyb)` a výběr scény v `Film.astro`, testy podle K1, rozhodnutí o prvním obrazu.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K2 větve film-0: scéna Augustinových hrušek. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md oddíly 1. Formát, 2. Scénář, 3. Ovládání, 4. Co student udělá po filmu, 5. Kde zkouška žije a poslední oddíl Po K1, a v docs/podklady/film-0-hrusky.md oddíly d) Co smí být v obraze, e) Titulky a citát, f) Volba a Citáty. Načti skilly atlas-komponenta a atlas-psani. Z kódu čti src/components/ostrovy/Film.svelte (jen úvodní komentář a Props), src/lib/film.ts, src/components/bloky/Film.astro, src/components/ostrovy/FilmZkouska.svelte (vzor scény), src/content/bloky/dilna-film-zkouska.yaml (vzor YAML) a jako vzor koláže src/components/ostrovy/Jeskyne.svelte (výstřižky, natržený list, src/lib/kresby.ts). Archiv nečti.

1. src/content/bloky/augustin-hrusky.yaml (druh film, obdobi 3, zdroje augustin-vyznani-ii a sep-augustine): osm záběrů s titulek (nejvýš 90 znaků), obraz (popis pro čtečku, odpovídá kresbě) a delka podle Scénáře a podkladů (6–15 s, celkem do 60 s; hlídá schéma BlokFilm), zastaveni po: 7 se čtyřmi možnostmi a zpětnými vazbami (pracovní znění, doladí T; žádná nesmí citovat ani soudit), veta (výzva a popisek), citát záběru 8 ve tvaru z dilna-film-zkouska.yaml (bezOsoby, dílo, místo, original, preklad, zdroj).
2. Scéna src/components/ostrovy/FilmHrusky.svelte na rámu Film.svelte (snippet scena(zaber, pohyb) jako ve FilmZkouska.svelte): osm záběrů koláží (natržený list, výstřižky bez tváří, barvu období 3 nese jen hrušky), v každém záběru jeden krátký pohyb, jen transform a opacity, animace pod :global(.film--pohyb) s rozepsanými vlastnostmi; pauzu řeší rám. Bez pohybu (listování, omezený pohyb) kreslí záběr konec svého pohybu. Rozhodni, jestli klidný obraz před prvním Pustit film ukáže začátek záběru 1 místo konce (Po K1 › Nad čím jsem váhal) a zapiš proč. Noc ve světlém i tmavém režimu jen z tónů k-svetlo, k-stin, k-tma; smyčky (plamen) vypnout pod :root[data-klidny]. Na telefonu jednotka kresby asi pixel.
3. src/components/bloky/Film.astro: import FilmHrusky a řádek pro augustin-hrusky, seznam SCENY. Dílna: zkušební film z K1 nahraď filmem hrušek (dilna-film-zkouska.yaml a FilmZkouska.svelte smaž, odkaz v Film.astro taky), popis oddílu Film jednou větou, perex dílny oprav (dnes „sedm kreseb“, je jich třináct, a film chybí). Zápis v deníku jako u ostatních ukázek z dílny.
4. Testy tests/e2e/film.spec.ts přepiš na film hrušek (id augustin-hrusky; hydratace ostrovu FilmHrusky): všech osm záběrů s titulkem a obrazem, k zastavení se při omezeném pohybu dojde Projít film a šestkrát Další záběr, záběr 8 a jeho řádek v Celém filmu slovy až po volbě, omezený pohyb, Zastavit hned po Pustit ukáže konec pohybu, citát o dvou řádcích nad titulkem na 390 px, referenční snímek prvku (atlas-komponenta › Papír); testy z K1 na rám (klávesy jen ve filmu, odrolování, skrytá karta, cíle 44 px, deník a obnovení) ponech. tests/data/film.test.ts: schéma ověř na augustin-hrusky.yaml. Celé npm test na pozadí.
5. Snímky: každý záběr na 390 a 1440 px ve světlém i tmavém režimu jako montáž (node scripts/snimky-montaz.mjs; jednotlivé záběry přes scripts/snimky-prvek.mjs s POHYB=1, nebo deníkem s volbou v DENIK) do Claude outputs/; prohlédni je a oprav, co nesedí (ořez, přesah textu, nečitelné na 390 px, výstřižek, který v noci zmizí).
6. Velikost sestaveného ostrovu FilmHrusky (dist/_astro, raw a gzip) zapiš do plánu › 1. Formát vedle změřeného videa. Video se znovu neměří (rozhodnutí 26. 11. 2026). Z videa si vezmi režii, ne vzhled: hrušeň ve 2, 4 a 7 je tentýž strom, kterému ubývá plodů, a pod otázkou zůstane jediná barevná hruška na zemi (kontaktní list Claude outputs/film-0-video/kontakt.jpg).
7. Do docs/plany/film-0.md podklad pro kritérium, bod 5: kolik řádků a kB je rám (Film.svelte, film.ts, Film.astro, schéma) a kolik scéna (FilmHrusky.svelte, yaml), a odhad, co by stál další film.

Na konci: tabulka kroků (K2 hotovo, T na řadě), oddíl Po K2 a zadání T z docs/plany/film-0-zadani.md upravené podle K2 (T ladí i popisky rámu: nadtitulek „Pusť si film“, „Tohle si myslím“, „Jeho věta“). Řádek film-0 v docs/plan-vetve.md. Restart náhledu npm run dev. Commity ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: odkaz na film v náhledu (http://localhost:4321/dilna/bloky/#augustin-hrusky), montáž snímků, čísla videa proti scéně, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt T s modelem a úsilím. Zastav se.
```

## Zadání T (hotovo)

Opus 5.5 · high, nový chat. Znění upravené po K2, provedeno 26. 11. 2026 (oddíl Po T).

```
Na Macu (/Users/vojtechczempka/Atlas), větev film-0. Krok T větve film-0: texty filmu Augustinovy hrušky. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Prameny a formulace, Bloky, Student, kterého se téma bolestně týká), v docs/plany/film-0.md oddíly 2. Scénář, 4. Co student udělá po filmu, Po K2 a Video na YouTube, celý docs/podklady/film-0-hrusky.md a src/content/bloky/augustin-hrusky.yaml. Načti skill atlas-psani (celý postup při psaní). Archiv nečti.

Projdi a napiš načisto: osm titulků (každé tvrzení proti podkladům, citát doslova z ověřeného převodu, žádná vymyšlená myšlenka ani výrok Augustina), popisy obrazu pro čtečku (co je vidět v kresbě FilmHrusky.svelte, ne co si máme myslet; podívej se na snímky v Claude outputs/film-0-k2/), otázku zastavení a čtyři možnosti, zpětnou vazbu ke každé možnosti (první věta řekne, co ta odpověď umí, poslední se ptá dál; žádná není špatně a Augustinova není správná; čtyři vazby nesmí mít stejnou stavbu), výzvu a popisek věty po filmu (za kluka, který nechtěl jít, ne zpověď), nadtitulek a název filmu, popisky rámu Film.svelte („Pusť si film“, „Tohle si myslím“, „Jeho věta“, „Celý film slovy“, „Tady se film zastaví“), popis oddílu Film a perex dílny. Čti zpětné vazby očima studenta, který sám v partě něco udělal, a očima věřícího i nevěřícího (Vyznání jsou modlitba k Bohu; ve filmu to nezazní jako kázání ani jako posměch). Titulky změř na 390 px (nejvýš dva řádky) snímkem (node scripts/snimky-film.mjs po npx astro build a npx astro preview --port 4323). Než změníš větu, najdi ji v tests/ a test uprav v témže commitu. Konečné titulky a citát přepiš i do videa: CAPS1 a CAPS2 v Claude outputs/film-0-video/film.js (zalomení do dvou řádků), video nerenderuj. Celé npm test na pozadí.

Na konci: tabulka kroků (T hotovo, V čeká na autora, R na řadě), oddíl Po T a zadání R z docs/plany/film-0-zadani.md upravené podle K2 a T (R projde i návrh Video na YouTube). Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Plán drž pod 35 kB a nahraj ho do Projektu Claude. Ve zprávě autorovi: co se v textech změnilo, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt R s modelem a úsilím. Zastav se.
```

## Zadání R (hotovo)

Opus 5.5 · high, nový chat. Upraveno po K2 a T.

```
Na Macu (/Users/vojtechczempka/Atlas), větev film-0. Krok R větve film-0: revize zkoušky filmu. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky, Student, kterého se téma bolestně týká, a Technika), celý docs/plany/film-0.md, docs/plany/film-0-po-k1.md a film-0-po-k2.md a v docs/plany/po-auditu.md oddíl Zásada. Načti skilly atlas-revize, atlas-komponenta a atlas-psani. Podklady (docs/podklady/film-0-hrusky.md) čti jen tam, kde ověřuješ titulek, popis obrazu, zpětnou vazbu nebo citát. Archiv nečti.

Projdi film v dílně (npx astro build, npx astro preview --port 4323, /dilna/bloky/#augustin-hrusky) a větev (git diff main...film-0):
1. Student (16 let, telefon v autobuse): pustí film? Dokouká ho? Chce znát odpověď, než se záběr 8 odemkne? Je věta po filmu něco, co chce napsat? Zpětné vazby čti i očima studenta, který sám v partě něco udělal, a očima věřícího i nevěřícího.
2. Zásada aktivit: čtyři otázky, každá s důvodem.
3. Filozof a historik: titulky, popisy obrazu, zpětné vazby a citát proti podkladům (oddíly b, e, f), nic vymyšleného, Augustinova odpověď v nejsilnější verzi, žádná možnost jako správná a nic, co by Augustin řekl o ostatních klucích.
4. Uživatel čtečky a klávesnice: film jen klávesnicí a s omezeným pohybem; popisy obrazu proti kresbě (snímky Claude outputs/film-0-t/), Celý film slovy, aria-live, fokus pod pevnou lištou (scripts/kontrola-fokus.mjs na dílně).
5. Technika: 390 a 1440 px ve světlém i tmavém režimu a v Klidném režimu (node scripts/snimky-film.mjs, montáž do Claude outputs/), velikost ostrovu v dist, žádný přenos ze zvenku, test herna.spec.ts na Macu i s CI=1, celé npm test na pozadí.
6. Návrh Video na YouTube (oddíl v plánu, krok V, kód se nepíše): drží Co platí, soukromí (před klepnutím žádný požadavek na YouTube, youtube-nocookie), přístupnost (titulky ve videu, title iframe, klávesnice, tmavý režim), Zásadu aktivit (část 2 až po volbě) a pravidlo, že scéna v kódu zůstává hlavní podobou? Co má V testovat navíc? Nálezy k návrhu zapiš jako nálezy.
7. Podklad pro kritérium (oddíl 6. Kritérium): odpověz za sebe na otázky 2 až 5 s důvodem a zapiš čísla rámu a scény z Po K2; otázku 1 nech autorovi.

Nálezy zapiš podle atlas-revize do docs/revize/film-0-<datum>.md s dopadem a návrhem opravy; drobnosti oprav rovnou (větu najdi v tests/ a test uprav v témže commitu; změněný titulek nebo citát přepiš i do CAPS1/CAPS2 v Claude outputs/film-0-video/film.js, video nerenderuj). Na konci: tabulka kroků (R hotovo, O na řadě, V čeká na autora), oddíl Po R (verdikt, nálezy, otázky pro autora jen na to, co smí rozhodnout jen on; prázdná odpověď = souhlas) a zadání O z docs/plany/film-0-zadani.md upravené podle nálezů. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Plán drž pod 35 kB a nahraj ho do Projektu Claude. Ve zprávě autorovi: verdikt, nálezy podle dopadu, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt O s modelem a úsilím. Zastav se.
```

## Zadání K3 (hotovo)

Opus 5.5 · high (xhigh při zaseknutí), nový chat. Vzniklo 26. 11. 2026 po obratu: blok Video místo scény v kódu (`docs/plany/film-0.md` › Blok Video).

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K3 větve film-0: blok Video (dvě videa z YouTube s prostorem na zamyšlení mezi nimi) místo scény v kódu. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md tabulku kroků a oddíl Blok Video s mými odpověďmi (prázdná odpověď = souhlas s doporučením), v docs/revize/film-0-2026-11-26.md dodatek a nálezy 2 až 5 a v docs/podklady/film-0-hrusky.md oddíly e a g. Načti skilly atlas-komponenta a atlas-psani. Z videa čti jen Claude outputs/film-0-video/film.js (CAPS1, CAPS2), TREATMENT.md a kontakt.jpg (co je v záběrech vidět). Archiv nečti.

1. Nejdřív git tag film-0-scena na commitu 61ba74f (lokálně), ať jde scéna kdykoli vrátit. Podle odpovědi 4 pak odstraň scénu: Film.svelte, FilmHrusky.svelte, src/lib/film.ts, bloky/Film.astro, schéma BlokFilm a kontrolu filmu, tests/e2e/film.spec.ts, tests/data/film.test.ts, snímek film-390-den ve snimky.spec.ts a scripts/snimky-film.mjs; druh 'film' v src/lib/denik.ts nahraď 'video' a uprav regex v src/lib/prameny-stranky.ts a řádky v docs/design.md. Mazání v repozitáři smíš jen podle mé odpovědi 4. Id bloku augustin-hrusky zůstává, YAML přepiš na druh video; čtyři možnosti se zpětnou vazbou přesuň do mezi.tipy.
2. Logika src/lib/video.ts bez DOM (adresa přehrávače z id, kontrola id, co je odemčené podle stavu, platný stav z deníku) s Vitestem; schéma druhu video podle oddílu Blok Video a kontrola pramenů citátu a zdrojů jako dřív u filmu.
3. Ostrov src/components/ostrovy/Video.svelte a blok src/components/bloky/Video.astro (<Video id="…" />) podle oddílu Blok Video: vlastní náhled, přehrávač až po klepnutí (youtube-nocookie, rel=0, playsinline=1, autoplay=1, title, allow s fullscreen, allowfullscreen, fokus na přehrávač), prostor na zamyšlení po klepnutí na část 1 nebo po otevření Video slovy části 1 (otázka, čtyři tipy jako přepínače s aria-pressed a pole Nebo vlastními slovy), tip nebo vlastní slova do deníku odemknou část 2 (fokus na její tlačítko), Tvůj odhad pod částí 2 (u tipu jeho zpětná vazba, upravit jde tip i slova), Video slovy u každé části (část 2 až po odhadu), Začít znovu, stav po obnovení, tisk bez přehrávače. Blok s jednou částí bez mezi musí fungovat taky (filmy osobností). Jen tokeny a třídy papíru, cíle 44 px, 390 a 1440 px, oba režimy, Klidný režim.
4. Náhledy: vlastní snímky z videa (Claude outputs/film-0-video/poster.jpg, stills nebo snímek z mp4) zmenšené na 1280 × 720 JPEG do public/video/ (každý do 120 kB, sips na Macu); u obrázku zapiš, že je vlastní (autor, video pro atlas). Nic z YouTube.
5. Texty podle atlas-psani: nadtitulek, výzva u odhadu, popisek pole a tipy se zpětnými vazbami (otázka „Proč to udělali?“ zůstává; zpětné vazby z T zkontroluj, že po části 2 navazují na rozuzlení a nehodnotí souhlas), řádek u přehrávače (YouTube, se zvukem, na telefonu celá obrazovka), Video slovy obou částí: titulky slovo od slova z CAPS1 a CAPS2 včetně úvodní karty „Vyznání, kniha II“, co je vidět podle videa (dřevoryt, ne stará scéna), citát II, 9, 17 s údajem. Popis oddílu Film v dílně a perex dílny uprav podle nového bloku.
6. Testy tests/e2e/video.spec.ts podle nálezu 5 revize: bez klepnutí žádný požadavek na youtube.com, youtube-nocookie.com, ytimg.com, googlevideo.com, google.com a doubleclick.net (i po obnovení s uloženým odhadem); adresa a atributy přehrávače; fokus; prostor na zamyšlení po klepnutí i po Video slovy; část 2 a její přepis až po tipu i po vlastních slovech; zpětná vazba tipu až pod částí 2; Začít znovu; obnovení; deník; blok s jednou částí (Vitest schématu nebo testovací YAML); axe, 390 a 1440 px, oba režimy, Klidný režim, tisk; síť YouTube v testu blokuj (page.route). Referenční snímek bloku ve snimky.spec.ts.
7. CLAUDE.md › Technika: výjimka „vlastní video na YouTube (youtube-nocookie.com) až po klepnutí studenta“; docs/design.md › Komponenty řádek bloku Video; v docs/rozhodnuti.md doplň, co K3 rozhodl; poučení do docs/pouceni.md s „(film-0, K3)“.
8. Celé npm test na pozadí, snímky bloku před klepnutím, s otevřeným prostorem na zamyšlení, s odhadem a po obnovení na 390 a 1440 px v obou režimech do Claude outputs/film-0-k3/ (montáž), prohlédni je; restart náhledu npm run dev.

Na konci: v docs/plany/film-0.md tabulka kroků (K3 hotovo, R2 na řadě), oddíl Po K3 (co vzniklo, odchylky, nad čím jsi váhal, adresa v dílně) a zadání R2 (krátká revize bloku Video: student, Zásada aktivit, přepis proti videu, čtečka a klávesnice, soukromí, kritérium 2 až 5 znovu; Opus 5.5 · high) v docs/plany/film-0-zadani.md i v plánu. Řádek film-0 v docs/plan-vetve.md. Plán drž pod 35 kB. Commity ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co vzniklo, kde to v dílně najde, snímky, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt R2 s modelem a úsilím. Zastav se.
```

## Zadání R2

Opus 5.5 · high, nový chat v Projektu (Desktop Commander na Macu). Totéž znění je v plánu `docs/plany/film-0.md`.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok R2 větve film-0: krátká revize bloku Video (dvě videa z YouTube s prostorem na zamyšlení). Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky, Student, kterého se téma bolestně týká, a Technika), v docs/plany/film-0.md tabulku kroků a oddíly Blok Video a 6. Kritérium, docs/plany/film-0-po-k3.md, v docs/plany/po-auditu.md oddíl Zásada a v docs/revize/film-0-2026-11-26.md dodatek a nálezy 2 až 5. Načti skilly atlas-revize, atlas-komponenta a atlas-psani. Podklady (docs/podklady/film-0-hrusky.md) čti jen tam, kde ověřuješ titulek, popis obrazu, zpětnou vazbu nebo citát. Z videa čti jen Claude outputs/film-0-video/film.js (CAPS1, CAPS2) a kontakt.jpg. Archiv nečti.

Projdi blok v dílně (npx astro build, npx astro preview --port 4323 --ignore-lock, /dilna/bloky/#augustin-hrusky) a změny K3 (git diff b279e6b..film-0):
1. Student (16 let, telefon v autobuse): pustí video? Chce tipnout dřív, než se odemkne pokračování? Čte zpětnou vazbu po části 2 a táhne ho otázka na jejím konci? Zpětné vazby a výzvu čti i očima studenta, kterého parta do něčeho dotlačila, a očima věřícího i nevěřícího; zní „Proč by se člověk styděl zůstat slušný?“ jako otázka, nebo jako výčitka?
2. Zásada aktivit (docs/plany/po-auditu.md › Zásada): čtyři otázky, každá s důvodem. Nenechá blok studenta jen dívat se?
3. Přepis proti videu: Video slovy obou částí slovo od slova proti CAPS1 a CAPS2 (i „Vyznání, kniha II“), co je vidět proti kontakt.jpg a videu (dřevoryt), citát a údaj proti podkladům (oddíl e); zpětné vazby proti podkladům (oddíl f), nic, co Augustin neřekl.
4. Čtečka a klávesnice: blok jen klávesnicí (tlačítko, tipy mezerníkem, pole, Uložit odhad, fokus na přehrávač a na tlačítko části 2, Upravit odhad, Začít znovu), aria-pressed, aria-live, title přehrávače, fokus pod pevnou lištou (scripts/kontrola-fokus.mjs na dílně), tisk.
5. Soukromí: bez klepnutí žádný požadavek na youtube.com, youtube-nocookie.com, ytimg.com, googlevideo.com, google.com a doubleclick.net (i po obnovení s uloženým odhadem); náhledy z public/video/ s licencí v Pramenech; co může přehrávač s rel=0 nabídnout na konci veřejné části 1.
6. Technika: 390 a 1440 px ve světlém i tmavém režimu a v Klidném režimu (node scripts/snimky-video.mjs Claude outputs/film-0-r2, montáž), velikost ostrovu Video v dist (gzip), celé npm test na pozadí.
7. Kritérium (oddíl 6) znovu pro blok Video: odpověz za sebe na otázky 2 až 5 s důvodem; otázku 1 nech mně.

Nálezy zapiš podle atlas-revize do docs/revize/film-0-r2-<datum>.md s dopadem a návrhem opravy; drobnosti oprav rovnou (větu najdi v tests/ a test uprav v témže commitu). Na konci: tabulka kroků (R2 hotovo, Uzavření na řadě), oddíl Po R2 (verdikt, nálezy, odpovědi na kritérium, otázky pro mě jen na to, co smím rozhodnout jen já; prázdná odpověď = souhlas) a zadání Uzavření v docs/plany/film-0-zadani.md i v plánu upravené podle R2. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Plán drž pod 35 kB a nahraj ho do Projektu Claude. Ve zprávě: verdikt, nálezy podle dopadu, nad čím jsi váhal, otázky jen na to, co smím rozhodnout jen já, a celý prompt Uzavření s modelem a úsilím. Zastav se.
```

## Zadání O (zrušeno 26. 11. 2026)

Zrušeno obratem po R: nálezy 1 a 8 až 10 se týkaly scény v kódu, 2 až 5 převzal K3. Opus 5.5 · high, nový chat. Upraveno po R (nálezy v `docs/revize/film-0-2026-11-26.md`).

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok O větve film-0: opravy po revizi. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md tabulku kroků, oddíly 3. Ovládání, 6. Kritérium, Video na YouTube a Po R s mými odpověďmi (prázdná odpověď = souhlas s doporučením) a revizi docs/revize/film-0-2026-11-26.md. Načti skilly atlas-komponenta a atlas-psani. Podklady čti jen tam, kde měníš text. Archiv nečti.

1. Nález 1 (Film.svelte): pod zpětnou vazbou hlavní tlačítko „Co na to Augustin?“ (přejde na záběr za zastavením, posune plátno do okna, fokus na plátno nebo hlavní tlačítko, při povoleném pohybu záběr pustí, při omezeném ukáže; po obnovení stránky nestojí) a věta po filmu hned pod ovládáním, nad zastavením. Rám je společný pro další filmy: popisek tlačítka ber z YAML (nepovinné pole zastavení, výchozí „Pokračovat ve filmu“), pro hrušky „Co na to Augustin?“.
2. Nález 8: při přehrávání hlásit aria-live (polite) jen titulek nového záběru; uprav komentář v hlavičce Film.svelte a oddíl 3. Ovládání v plánu.
3. Nález 9 a 10 (FilmHrusky.svelte, augustin-hrusky.yaml): vinice z kůlů s révou v záběru 2, stolička v záběru 8, záběr 2 na 6 s, v záběru 3 se jedna hruška v míse překulí. Popisy obrazu uprav jen tam, kde kresba přibude (záběr 3: „Jedna hruška se v míse překulí.“). Titulky se nemění; video nerenderuj.
4. Nálezy 2 až 5 (kód se nepíše): přepiš oddíl Video na YouTube v plánu podle nálezů (iframe na místo plátna, otázka hned po klepnutí na část 1, část 2 až po volbě, fullscreen, fokus, autoplay po klepnutí, Začít znovu, výjimka pro CLAUDE.md a docs/design.md, seznam testů z nálezu 5, id videí a moje odpovědi o nastavení na YouTube) a napiš zadání V do docs/plany/film-0-zadani.md (Opus 5.5 · high).
Každý nález commit nebo skupina commitů s číslem nálezu; větu, kterou měníš, najdi nejdřív v tests/ a test uprav v témže commitu. Testy k nálezům 1, 8 a 10 podle revize. Co jsi při opravě zjistil a má se příště hlídat, zapiš do docs/pouceni.md (do oddílu, kam patří, s „(film-0, O)“). Celé npm test na pozadí, snímky změněných míst (node scripts/snimky-film.mjs s VEN=Claude outputs/film-0-o, montáž) a restart náhledu.

Pak připrav autorovi zkoušku: v docs/plany/film-0.md oddíl Po O s návodem na jednu obrazovku (adresa filmu v náhledu i na telefonu přes síť, co zkusit: pustit, zastavit, vrátit záběr, volba, Co na to Augustin?, věta, omezený pohyb v nastavení macOS nebo iOS, Celý film slovy, VoiceOver jen pokud chce) a pod ním pět otázek kritéria s řádkem Odpověď; k otázkám 2 až 5 připiš jednou větou odpověď revize. Tabulka kroků (O hotovo, na řadě zkouška autora; V podle mých odpovědí v Po R; Uzavření po V nebo bez něj, rozhodne autor). Zadání Uzavření v docs/plany/film-0-zadani.md uprav podle O a V. Řádek film-0 v docs/plan-vetve.md. Plán drž pod 35 kB. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co se opravilo, návod na zkoušku, pět otázek kritéria a celý prompt dalšího kroku (V, nebo Uzavření) s modelem a úsilím. Zastav se.
```

## Zadání Uzavření

Opus 5.5 · medium, nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok Uzavření větve film-0. Přečti CLAUDE.md a v docs/plany/film-0.md tabulku kroků, oddíly Blok Video, 5. Kde zkouška žije, 6. Kritérium a Po R2 s mými odpověďmi na pět otázek kritéria. Archiv nečti.

1. Rozhodnutí: podle pravidla v oddílu 6 (pět ano / jen kde je scéna / jen dílna) zapiš rozhodnutí o filmech do docs/rozhodnuti.md s datem a mými odpověďmi. Když některá odpověď chybí, rozhodni podle doporučení revize a napiš to.
2. Podle rozhodnutí: v docs/plany/po-auditu.md › Katalog aktivit řádek Obraz a pohyb (minutový film tučně jako hotový formát, nebo s poznámkou, kde se používá, nebo vypustit); v docs/plany/stredovek.md řádek celku 11 a rozpis aktivit (blok Video hrušek v prvním kroku cesty 10 jako <Video id="augustin-hrusky" />, podklady docs/podklady/film-0-hrusky.md převezme P6 celku 11, citát přejde do zdroje.yaml s osobou augustin) a u celků 12 až 15 film podle rozhodnutí.
3. Skill atlas-komponenta: krátký oddíl Video (blok Video.svelte, YAML bloku, přehrávač až po klepnutí, prostor na zamyšlení, Video slovy, náhledy s licencí, co stojí další film) do souboru skills/atlas-komponenta/ a stejné znění do skillu v účtu Claude navrhni nástrojem propose_skills (jen změny jako edits).
4. Poučení z větve, která ještě nejsou v docs/pouceni.md, tam zapiš.
5. Plán docs/plany/film-0.md a docs/plany/film-0-zadani.md přesuň do docs/archiv/plany/; v docs/plan-vetve.md řádek film-0 (hotovo, odkaz do archivu) a Další větve v pořadí (na řadě uklid-v1).
6. Celé npm test na pozadí; když je zelené a autor napsal „schvaluji“ (Otázky pro autora, bod 3), slouč film-0 do main (git switch main, git merge --no-ff film-0), pusť znovu npm test a pošli main na GitHub (push dělej sám); po pushi zkontroluj, že kontroly na GitHubu prošly, hlavně tests/e2e/herna.spec.ts. Bez „schvaluji“ se zastav před sloučením.
7. Nahraj docs/plan-vetve.md a změněné plány do Projektu Claude a smaž z Projektu docs/plany/film-0.md (je v archivu).

Ve zprávě autorovi: rozhodnutí o filmech, co se kde změnilo, stav GitHubu a celý prompt dalšího kroku (uklid-v1, plán větve; Fable 5.2 · high) s modelem a úsilím. Zastav se.
```
