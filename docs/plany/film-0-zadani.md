# Větev film-0: zadání kroků K1 až Uzavření

Celá zadání kroků po P6. Plán, stav a otázky jsou v `docs/plany/film-0.md`; každý krok si zadání dalšího kroku upraví podle toho, co zjistil, a zkopíruje ho do oddílu „Po …“ v plánu. Napsal krok Plán 24. 11. 2026.

## Zadání K1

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

## Zadání K2

Opus 5.5 · high (xhigh při zaseknutí), nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K2 větve film-0: scéna Augustinových hrušek. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md oddíly 1. Formát, 2. Scénář, 3. Ovládání, 4. Co student udělá po filmu, 5. Kde zkouška žije a poslední oddíl Po K1, a v docs/podklady/film-0-hrusky.md oddíly o titulcích, citátu, volbě a o tom, co smí být v obraze. Načti skilly atlas-komponenta a atlas-psani. Z kódu čti src/components/ostrovy/Film.svelte, src/lib/film.ts a jako vzor koláže src/components/ostrovy/Jeskyne.svelte (výstřižky, natržený list, src/lib/kresby.ts). Archiv nečti.

1. src/content/bloky/augustin-hrusky.yaml: osm záběrů s titulky, popisy obrazu a délkami podle Scénáře a podkladů, zastavení po záběru 7 se čtyřmi možnostmi a zpětnými vazbami (pracovní znění, doladí T), věta po filmu, citát záběru 8 s dílem, místem, překladem a pramenem.
2. Scéna src/components/ostrovy/FilmHrusky.svelte: osm záběrů koláží (natržený list, výstřižky bez tváří, barvu období 3 nese jen hrušky), v každém záběru jeden krátký pohyb, jen transform a opacity, pohyb pod třídou běžícího filmu; zastavený záběr a omezený pohyb ukážou konec pohybu. Noc ve světlém i tmavém režimu jen z tónů k-svetlo, k-stin, k-tma. Na telefonu jednotka kresby asi pixel.
3. Dílna: zkušební film z K1 nahraď filmem hrušek (yaml i scénu zkoušky smaž, testy přepiš), popis oddílu Film jednou větou, perex dílny oprav (dnes „sedm kreseb“, je jich třináct, a film chybí). Zápis v deníku jako u ostatních ukázek z dílny.
4. Testy tests/e2e/film.spec.ts na film hrušek: všech osm záběrů s titulkem a popisem, záběr 8 až po volbě, Celý film slovy, omezený pohyb, Zastavit hned po Pustit ukáže konec pohybu, referenční snímek prvku (atlas-komponenta › Papír). Celé npm test na pozadí.
5. Snímky: každý záběr na 390 a 1440 px ve světlém i tmavém režimu jako montáž (node scripts/snimky-montaz.mjs) do Claude outputs/; prohlédni je a oprav, co nesedí (ořez, přesah textu, nečitelné na 390 px).
6. Měření videa (plán › 1. Formát): nahraj přehrání filmu Playwrightem jako WebM (recordVideo, okno 390 × 844 a 1440 × 900, světlý i tmavý režim) do Claude outputs/film-0-video/, do repozitáře ne. Zapiš do plánu velikosti souborů, délku a jak ostré jsou na 1440 px a jak čitelné titulky na 390 px, proti velikosti sestaveného ostrovu (dist/_astro, gzip).
7. Do docs/plany/film-0.md podklad pro kritérium, bod 5: kolik řádků a kB je rám (Film.svelte, film.ts) a kolik scéna (FilmHrusky.svelte, yaml), a odhad, co by stál další film.

Na konci: tabulka kroků (K2 hotovo, T na řadě), oddíl Po K2 a zadání T z docs/plany/film-0-zadani.md upravené podle K2. Řádek film-0 v docs/plan-vetve.md. Commity ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: odkaz na film v náhledu (http://localhost:4321/dilna/bloky/#…), montáž snímků, čísla videa proti scéně, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt T s modelem a úsilím. Zastav se.
```

## Zadání T

Opus 5.5 · high, nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok T větve film-0: texty filmu Augustinovy hrušky. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Prameny a formulace, Bloky, Student, kterého se téma bolestně týká), v docs/plany/film-0.md oddíly 2. Scénář, 4. Co student udělá po filmu a poslední oddíl Po K2, celý docs/podklady/film-0-hrusky.md a src/content/bloky/augustin-hrusky.yaml. Načti skill atlas-psani (celý postup při psaní). Archiv nečti.

Projdi a napiš načisto: osm titulků (každé tvrzení proti podkladům, citát doslova z ověřeného překladu, žádná vymyšlená myšlenka ani výrok Augustina), popisy obrazu pro čtečku (co je vidět, ne co si máme myslet), otázku zastavení a čtyři možnosti, zpětnou vazbu ke každé možnosti (první věta řekne, co ta odpověď umí, poslední se ptá dál; žádná není špatně a Augustinova není správná), výzvu a popisek věty po filmu (za kluka, který nechtěl jít, ne zpověď), nadtitulek a název filmu, popis oddílu Film a perex dílny. Čti zpětné vazby očima studenta, který sám v partě něco udělal, a očima věřícího i nevěřícího (Vyznání jsou modlitba k Bohu; ve filmu to nezazní jako kázání ani jako posměch). Titulky změř na 390 px (nejvýš dva řádky) snímkem. Než změníš větu, najdi ji v tests/ a test uprav v témže commitu. Celé npm test na pozadí.

Na konci: tabulka kroků (T hotovo, R na řadě), oddíl Po T a zadání R z docs/plany/film-0-zadani.md upravené podle T. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co se v textech změnilo, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt R s modelem a úsilím. Zastav se.
```

## Zadání R

Opus 5.5 · high, nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok R větve film-0: revize zkoušky filmu. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), celý docs/plany/film-0.md a v docs/plany/po-auditu.md oddíl Zásada. Načti skilly atlas-revize, atlas-komponenta a atlas-psani. Podklady čti jen tam, kde ověřuješ titulek nebo citát. Archiv nečti.

Projdi film v dílně (npm run build, náhled) a větev (git diff main...film-0):
1. Student (16 let, telefon v autobuse): pustí film? Dokouká ho? Chce vědět odpověď, než se záběr 8 odemkne? Je věta po filmu něco, co chce napsat?
2. Zásada aktivit: čtyři otázky, každá s důvodem.
3. Filozof a historik: titulky a citát proti podkladům, nic vymyšleného, Augustinova odpověď v nejsilnější verzi.
4. Uživatel čtečky a klávesnice: projdi film jen klávesnicí a s omezeným pohybem; Celý film slovy, aria-live, fokus pod pevnou lištou (scripts/kontrola-fokus.mjs na dílně).
5. Technika: 390 a 1440 px ve světlém i tmavém režimu a v Klidném režimu, snímky jako montáž do Claude outputs/, velikost ostrovu v dist, žádný přenos ze zvenku, test herna.spec.ts na Macu i s CI=1, celé npm test.
6. Podklad pro kritérium (plán › 6. Kritérium): odpověz za sebe na otázky 2 až 5 s důvodem a zapiš čísla rámu a scény z Po K2; otázku 1 nech autorovi.

Nálezy zapiš podle atlas-revize do docs/revize/film-0-<datum>.md s dopadem a návrhem opravy; drobnosti oprav rovnou. Na konci: tabulka kroků (R hotovo, O na řadě), oddíl Po R (verdikt, nálezy, otázky pro autora jen na to, co smí rozhodnout jen on; prázdná odpověď = souhlas) a zadání O z docs/plany/film-0-zadani.md upravené podle nálezů. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: verdikt, nálezy podle dopadu, nad čím jsi váhal, otázky a celý prompt O s modelem a úsilím. Zastav se.
```

## Zadání O

Opus 5.5 · high, nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok O větve film-0: opravy po revizi. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md tabulku kroků, oddíl 6. Kritérium a oddíl Po R s mými odpověďmi (prázdná odpověď = souhlas s doporučením) a revizi docs/revize/film-0-*.md. Načti skilly atlas-komponenta a atlas-psani. Archiv nečti.

Oprav všechny nálezy podle odpovědí; u každého commit nebo skupina commitů s číslem nálezu. Co jsi při opravě zjistil a má se příště hlídat, zapiš do docs/pouceni.md (do oddílu, kam patří, s „(film-0, O)“). Celé npm test na pozadí, snímky změněných míst do Claude outputs/, restart náhledu.

Pak připrav autorovi zkoušku: v docs/plany/film-0.md oddíl Po O s návodem na jednu obrazovku (adresa filmu v náhledu i na telefonu přes síť, co zkusit: pustit, zastavit, vrátit záběr, volba, věta, omezený pohyb v nastavení macOS nebo iOS, Celý film slovy, VoiceOver jen pokud chce) a pod ním pět otázek kritéria s řádkem Odpověď. Tabulka kroků (O hotovo, na řadě zkouška autora a Uzavření) a zadání Uzavření z docs/plany/film-0-zadani.md upravené podle O. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co se opravilo, návod na zkoušku, pět otázek kritéria a celý prompt Uzavření s modelem a úsilím. Zastav se.
```

## Zadání Uzavření

Opus 5.5 · medium, nový chat.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok Uzavření větve film-0. Přečti CLAUDE.md a v docs/plany/film-0.md tabulku kroků, oddíly 5. Kde zkouška žije, 6. Kritérium, Otázky pro autora a Po O s mými odpověďmi na pět otázek kritéria. Archiv nečti.

1. Rozhodnutí: podle pravidla v oddílu 6 (pět ano / jen kde je scéna / jen dílna) zapiš rozhodnutí o filmech do docs/rozhodnuti.md s datem a mými odpověďmi. Když některá odpověď chybí, rozhodni podle doporučení revize a napiš to.
2. Podle rozhodnutí: v docs/plany/po-auditu.md › Katalog aktivit řádek Obraz a pohyb (minutový film tučně jako hotový formát, nebo s poznámkou, kde se používá, nebo vypustit); v docs/plany/stredovek.md řádek celku 11 a rozpis aktivit (film hrušek v prvním kroku cesty 10, podklady docs/podklady/film-0-hrusky.md převezme P6 celku 11, citát přejde do zdroje.yaml s osobou augustin) a u celků 12 až 15 film podle rozhodnutí.
3. Skill atlas-komponenta: krátký oddíl Film (rám Film.svelte, YAML bloku, ovládání, omezený pohyb jako listování, čtečka, zastavení s volbou, co stojí další film) do souboru skills/atlas-komponenta/ a stejné znění do skillu v účtu Claude navrhni nástrojem propose_skills (jen změny jako edits).
4. Poučení z větve, která ještě nejsou v docs/pouceni.md, tam zapiš.
5. Plán docs/plany/film-0.md a docs/plany/film-0-zadani.md přesuň do docs/archiv/plany/; v docs/plan-vetve.md řádek film-0 (hotovo, odkaz do archivu) a Další větve v pořadí (na řadě uklid-v1).
6. Celé npm test na pozadí; když je zelené a autor napsal „schvaluji“ (Otázky pro autora, bod 3), slouč film-0 do main (git switch main, git merge --no-ff film-0), pusť znovu npm test a pošli main na GitHub (push dělej sám); po pushi zkontroluj, že kontroly na GitHubu prošly, hlavně tests/e2e/herna.spec.ts. Bez „schvaluji“ se zastav před sloučením.
7. Nahraj docs/plan-vetve.md a změněné plány do Projektu Claude a smaž z Projektu docs/plany/film-0.md (je v archivu).

Ve zprávě autorovi: rozhodnutí o filmech, co se kde změnilo, stav GitHubu a celý prompt dalšího kroku (uklid-v1, plán větve; Fable 5.2 · high) s modelem a úsilím. Zastav se.
```
