

## Zadání P8: cesta 12 a otázka 10 (provedeno 9. 12. 2026)

Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po P7 (prázdná odpověď = souhlas). Souběžně smí běžet jen V.

```text
Krok P8 větve celek-12: cesta 12 „Kde je štěstí, když o všechno přijdu?“ a stránka otázky 10 „Proč nás něco dojímá?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skilly atlas-cesta a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být; když jsou necommitnuté soubory filmu z vlákna V, nech je být a necommituj je). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Obsah větve, Po K2, Po V (je-li), Po P7 a Co rozhodnout po K2 a P7, z docs/plany/celek-12-zaklad.md Po K1 a Co rozhodnout po P6 a K1 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly b (osnova Dialogu), c, d, f, g a k. Jako vzor cesty stačí cesta 10 (src/content/cesty/proc-delam-co-nechci.mdx a dva její kroky), bloky Dialog v dílně (src/content/bloky/dilna-dialog*.yaml) a blok Video src/content/bloky/boethius-navsteva.yaml.

1. Když jsem schválil atributy (Co rozhodnout po P7, bod 1), přidej ikony wheel a flames do docs/design/atributy-ikony.json, atributy do lide.yaml podle docs/podklady/atributy.md › Celek 12 a smaž oba ze src/lib/cekajici.ts.
2. Cesta 12 podle osnovy Dialogu (podklady › b): kroky jako Dialog s Filozofií (a Štěstěnou), vložený blok Video (film Návštěva), kresba Kolo Štěstěny s textem kroku, Spor Boëthius × Aristotelés (podklady › d), hlavní současný případ (sportovkyně s přetrženým vazem) a Návrat s novým případem (napadený účet), závěr, který vrací odpověď z kroku s uloženým uzlem. Repliky jen z citátů v zdroje.yaml (P7 je tam dal) nebo převyprávěné; nic Boëthiovi do úst. Citlivá místa podle podkladů › g (žádné přání smrti, žádný způsob popravy). Přepiš pracovní znění kresby (POPISY_KOLA, MISTA, VYKYVY v src/lib/kolo-stesteny.ts) skillem atlas-psani. Dovětek Dialogu zkrať podle rozhodnutí z kroku V. V profilu Boëthia doplň odkaz na cestu v kapitole 04 (místo označené {/* P8 */}) a cestu do Kam dál obou profilů.
3. Stránka otázky 10: hlasy Boëthia (struna, de-musica-i-1) a Hildegardy (duše je souzvučná, hildegarda-dopis-221c), pátá možnost úvodního případu (Hildegarda), citáty a prameny všech hlasů (Platón ustava-iii-401d, ustava-x-605c a symposion-211d, Aristotelés poetika-6 a politika-viii-5, Augustin vyznani-x-33-49 a -50), přepiš pracovní znění vyjmenované v Po K2 (úvod, pripad, možnosti, odpovedi a myslenky). Hlídej citáty nejvýš dvakrát v celku (Po P7). Oprav úzkou osu hlasů v src/lib/osa-hlasu.ts, aby i s pěti hlasy (480–1179) měla aspoň jednu značku př. n. l. (npx vite-node scripts/osa-hlasu-rady.ts, tests/data/osa-hlasu.test.ts).
4. Hlas Boëthia na otázce 3 „Má život smysl?“ (štěstí, které nejde vzít, utecha-ii-4-v-sobe; cesta ho smí použít jen jednou, celkem dvakrát).
5. List pro učitele k cestě 12 a k otázce 10 v ucitel/ (vzor: list k cestě 10), s kurikulem (docs/plany/kurikulum.md, sedm otázek kontroly).
6. Testy cesty a otázky (Dialog, Video, Kolo, Spor, Návrat, otázka 10 s pěti hlasy, otázka 3 se šesti, osa), snímky celé cesty (node scripts/snimky-cesta.mjs) a otázky 10 na 390 a 1440 px ve světlém i tmavém režimu, prohlédni je. Po přidání stránek restartuj náhled podle CLAUDE.md. Celé npm test po částech (na Macu dělit přes awk, ne split -n).
7. Do plánu větve přidej oddíl Po P8 a Co rozhodnout po P8, uprav tabulku kroků, přidej zadání R v plném znění (revize celku skillem atlas-revize; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px; Opus 5.5 · high) a zadání P8 přesuň do docs/archiv/zadani/celek-12.md. Commit v celek-12, česky a stručně; jen své soubory. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
8. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož snímky a hotový prompt dalšího kroku (R) s modelem a úsilím.
```

## Zadání V: film k cestě 12 (provedeno a zrušeno 9. 12. 2026)

Opus 5.5 · medium se skillem `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až vybereš scénu (Co rozhodnout po P6, bod 2). Video vyrábíš a nahráváš ty; krok jde souběžně s K1.

```text
Krok V větve celek-12: film k cestě 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti, kromě vzoru níže.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly h (náměty filmu), b (místa Útěchy 1–12 a 15–16) a g (co nesmí zaznít). Jako vzor bloku Video stačí src/content/bloky/augustin-hrusky.yaml a nadpisy docs/podklady/film-0-hrusky.md (grep -n '^## ').

1. Podle scény, kterou jsem vybral (bez odpovědi platí doporučená „Návštěva“ se třemi záběry ze dne konzulátu synů), napiš scénář: obrazy po záběrech, titulky a mluvené slovo, místo pro odhad mezi částmi (otázka a tři až čtyři možnosti, každá se zpětnou vazbou s důvodem). Přímá řeč jen z pramene (Útěcha podle podkladů, oddíl b), vše ostatní popis; vyprávěj jako „Boëthius napsal, že…“, kde jde o scénu z jeho knihy. Žádné přání smrti (I, báseň 1, 13–16), žádný způsob popravy. Délka do tří minut.
2. Scénář zapiš do docs/podklady/film-12-navsteva.md (tvar jako film-0-hrusky.md) a pošli mi ho ve vlákně. Počkej, až ho upravím a video vyrobím a nahraju; mezitím připrav YAML bloku Video src/content/bloky/boethius-navsteva.yaml s prázdným id videa a dva náhledy jako návrh (popis obrázku, nic nestahuj).
3. Až pošlu id videa, doplň ho, zkontroluj blok v dílně (npm run dev, restart náhledu podle CLAUDE.md), na 390 a 1440 px ve světlém i tmavém režimu, a pusť dotčené testy.
4. Do plánu větve přidej oddíl Po V, uprav tabulku kroků a zadání V přesuň do docs/archiv/zadani/celek-12.md. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
5. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož hotový prompt dalšího kroku s modelem a úsilím.
```

## Zadání R

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po P8 (prázdná odpověď = souhlas). Cesta je bez filmu (Po V).

```text
Krok R větve celek-12: revize celku 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-revize (a atlas-psani pro perspektivu Lidský hlas a čtivost). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Obsah větve, Po P8 a Co rozhodnout po P8 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly b, d, f, g a k a z docs/plany/stredovek.md pravidla pestrosti (Po auditu).

1. Revize podle skillu atlas-revize, pěti perspektivami (filozof, historik, student, učitel, uživatel) a Lidským hlasem: cesta 12 (src/content/cesty/kde-je-stesti-kdyz-o-vsechno-prijdu*, bloky src/content/bloky/cesta12-*.yaml, Do hodiny), profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 a hlas Boëthia na otázce 3, kresba Kolo Štěstěny v kroku 4, list pro učitele ucitel/celek-12.md. Každé historické tvrzení a citát proti podkladům a zdroje.yaml; přímá řeč jen z pramene; citát nejvýš dvakrát v celku.
2. Projdi cestu jako student na 390 px jen klávesnicí, jednou s odpověďmi a jednou bez odkrytí bloků (node scripts/snimky-cesta.mjs … odkryt i zavreno), i očima studenta, který s Boëthiem nesouhlasí, a studenta, který právě o někoho přišel (citlivá místa podle podkladů › g). Posuď, jestli šest Dialogů za sebou nudí (Co rozhodnout po P8, bod 1).
3. Kontrola kurikula (sedm otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) proti ucitel/celek-12.md a kontrola pravidel pestrosti proti cestám 8, 10 a 33 (úvody, první věty kroků, závěry, názvy kroků). Osa hlasů na otázce 10 a na otázce 3 na 390 px: značky, popisky a mince se nepřekrývají (node scripts/snimky-listy.mjs s PRESKOCIT, prohlédni).
4. Drobnosti oprav rovnou (s úpravou testů v tomtéž commitu); zásadní nálezy seřaď podle dopadu s hotovým návrhem opravy do docs/revize/celek-12.md podle formátu skillu. Dotčené testy pusť; celé npm test po částech (na Macu dělit přes awk, ne split -n).
5. Do plánu větve přidej Po R a Co rozhodnout po R, uprav tabulku, přidej zadání O v plném znění a zadání R přesuň do docs/archiv/zadani/celek-12.md; plán drž pod 35 kB (starší Po … do docs/plany/celek-12-zaklad.md). Commit v celek-12, česky a stručně; jen své soubory. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
6. Pak se zastav a napiš mi krátce, co jsi opravil, co navrhuješ a co rozhodnout; přilož snímky a hotový prompt dalšího kroku (O) s modelem a úsilím.
```

## Zadání O

Opus 5.5 · high se skilly `atlas-overeni` (citát Aristotela), `atlas-cesta` a `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po R (prázdná odpověď = souhlas).

```text
Krok O větve celek-12: opravy po revizi celku 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po R a Co rozhodnout po R (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude) a celý záznam docs/revize/celek-12.md.
1. Nález 1 (krok 7, zastánce nového začátku): ověř skillem atlas-overeni EN I, 10, 1101a1–6 (řecký text, český překlad nebo vlastní překlad s oporou), zapiš do docs/podklady/celek-12.md › d a citát do src/data/zdroje.yaml. Pak uprav src/content/bloky/cesta12-utocnice.yaml (zastánci možnosti D, zpětná vazba) a odstavec v kroku 7 podle návrhu v revizi; přečti ho podle atlas-psani.
2. Nález 2: výjimku pro Dialog zapiš do docs/rozhodnuti.md a do pravidla 1 v skills/atlas-cesta/references/aktivity.md, jednou větou i do části poučení se značkou domova.
3. Nálezy 3 až 5: návrat v src/content/bloky/cesta12-clovek.yaml, Myšlenka 1 v src/content/osobnosti/boethius.mdx (bez opakování etika-1153b), místo plánu přeložit Aristotela do podkladů › a a uzavření položky v docs/podklady/k-overeni.md.
4. Poučení z revize zapiš do referencí skillů, které je uplatní (citát připsaný jiné postavě v Dialogu; zastánce pro každou možnost závěrečné Volby), a do části poučení jednou větou se značkou domova.
5. Před každou změnou věty ji najdi v tests/ a test uprav v tomtéž commitu. npm run build, dotčené testy, pak celé npm test po čtvrtinách (awk 'NR%4==k'). Snímky kroku 7 na 390 px (node scripts/snimky-cesta.mjs kde-je-stesti-kdyz-o-vsechno-prijdu 390 light odkryt, náhled npx astro preview --port 4323), prohlédni.
6. Do plánu větve přidej Po O a Co rozhodnout po O, uprav tabulku, přidej zadání Uzavření v plném znění a zadání O přesuň do docs/archiv/zadani/celek-12.md; plán drž pod 35 kB. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
7. Pak se zastav a napiš mi krátce, co je opravené, nad čím jsi váhal a co rozhodnout; přilož snímky a hotový prompt Uzavření s modelem a úsilím.
```

## Zadání Uzavření (provedeno 10. 12. 2026)

Opus 5.5 · medium. Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po O (prázdná odpověď = souhlas). Sloučení a push jdou jen s tvým výslovným souhlasem v bodě 1.

```text
Uzavření větve celek-12 (celek 12 „Kde je štěstí, když o všechno přijdu?“). Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po O a Co rozhodnout po O (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude).
1. Když jsem celek schválil: celé npm test po čtvrtinách (awk 'NR%4==k'), pak git switch main, git merge --no-ff celek-12 s českou zprávou, npm run build a git push origin main. Ověř, že workflow Pages doběhl (gh run list --workflow pages.yml) a že https://czempi123.github.io/cesta/kde-je-stesti-kdyz-o-vsechno-prijdu/ se načte. Když jsem neschválil, nic neslučuj a napiš mi, co chybí.
2. Navrhni do účtu změny skillů z větve (skills/atlas-cesta, skills/atlas-obdobi a další, které větev změnila; git diff main...celek-12 --stat -- skills/) nástrojem propose_skills.
3. Plán docs/plany/celek-12.md a docs/plany/celek-12-zaklad.md přesuň do docs/archiv/plany/, zadání Uzavření do docs/archiv/zadani/celek-12.md, v docs/plan-vetve.md označ celek-12 jako hotový a doplň další větev podle pořadí (celek 13 podle docs/plany/stredovek.md). Commit v main, push.
4. V Projektu Claude odeber docs/plany/celek-12.md, nahraj aktualizovaný docs/plan-vetve.md a plán další větve, pokud už existuje.
5. Pak se zastav a napiš mi krátce, co je sloučené a nasazené, a přilož hotový prompt prvního kroku další větve s modelem a úsilím.
```
