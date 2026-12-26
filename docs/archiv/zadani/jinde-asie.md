# Provedená zadání: okno do Asie

Plán větve: `docs/archiv/plany/jinde-asie.md`. Zadání níž jsou doslova, cesty v nich platily v době kroku.

## Zadání K1

Model a úsilí: Opus 5.5 · high, skilly `atlas-komponenta` a `atlas-psani`.

```text
Pokračuj ve větvi jinde-asie: krok K1 (vložená mapka, oddíl Mezitím jinde, kresba Rozeber vůz).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Než začneš, převezmi main, jestli se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/pouceni.md, docs/plany/jinde-asie.md, docs/svety.md (Pravidla a Hlavní postavy), v docs/podklady/jinde-asie.md Nejsilnější příběhy 1 až 3 a 10, oddíl d) a Návrh dat (místa).

Udělej:
1. Ověř do docs/podklady/mapa-orientace.md řeky, města a krajiny pro výřez Athény–Luo-jang (Indus, Ganga, Žlutá řeka, Jang-c’).
2. Přidej místa z podkladů do mista.yaml. Ságalu a Meng jen s ověřenou polohou.
3. Postav vloženou mapku nad MiniMapa.astro (pevný výřez, statické SVG, nejvýš čtyři místa a kotva, nepovinná spojnice) a oddíl Mezitím jinde na stránce období: mapka, scéna, jedna věc k vyzkoušení, odkaz. Dosavadní textové pole `jinde` musí dál fungovat, dokud okno nemá text.
4. Přidej příznak okno: hlavni do schématu osoby, s testem, a kartu ve dvou velikostech. Nikomu ho zatím nedávej: čeká na odpověď 2 v plánu.
5. Postav kresbu Rozeber vůz podle plánu a dej ji do dílny.
6. Testy dotčené, snímky 390 a 1440 px ve světlém i tmavém režimu, ovládání klávesnicí a omezený pohyb. Před commitem jednou celé npm test po částech.
7. Do plánu dopiš Po K1 a zadání T1.

Hranice: nové osoby do dat až po odpovědi autora na otázku 1. Obrázky nestahuj. Commit česky do větve, nic neslučuj ani neposílej na GitHub. Rozhodnutí pokládej jako kartičky.
```

## Zadání T1

Model a úsilí: Opus 5.5 · high, skilly `atlas-psani`, `atlas-data`, `atlas-cesta`.

```text
Pokračuj ve větvi jinde-asie: krok T1 (stránka Buddhismus, okno období 1 a 2, data, hlas na otázce 5).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Než začneš, převezmi main, jestli se posunul, a podívej se do plánu, jestli autor odpověděl na otázky 1 a 2.

Čti jen: CLAUDE.md, docs/styl.md, docs/pouceni.md, docs/plany/jinde-asie.md (celý, hlavně Tři stránky, Hranice a Po K1), docs/podklady/jinde-asie.md (Nejsilnější příběhy, oddíly a) a d), Citáty, Podvržené, Návrh dat, Čtení očima věřícího a nevěřícího), src/content/okna/_vzor.mdx a jednu hotovou stránku náboženství jako vzor stavby.

Udělej:
1. Data podle odpovědí autora. Buddha (a jeho místa, vztahy, prameny) jen když ho schválil; příznak okno: hlavni jen těm, které vybral. Bez odpovědi zůstane Buddha příběhem na stránce, do lide.yaml ho nedávej a v oknech ho neuváděj v poli lide.
2. Stránka Buddhismus (/nabozenstvi/buddhismus/, období 1): scéna prince se třemi paláci, oddíly Dva šípy, Čtyři pravdy jako u lékaře, Kdo je Nágaséna?, Král, který litoval, Kudy se to šířilo. Aktivity: kresba <RozeberVuz /> a Roztřiď „první, nebo druhý šíp?“. Student si odnese: bolest a to, co k ní přidám, jsou dvě věci.
3. Okno období 1 (src/content/okna/pocatky-a-klasicke-recko.mdx): otrávený šíp, Volba, na kterou otázku raněný opravdu potřebuje odpověď; odkaz na Buddhismus, Konfucius bez spojnice.
4. Okno období 2 (src/content/okna/helenismus-a-rim.mdx): král Milinda se ptá mnicha, Ašókův edikt a řečtí králové se spojnicí, Pyrrhón v Indii jednou větou. Student tipne, co je vůz, a na stránce Buddhismus ho rozebere.
5. Hlas Buddhy na otázce 5 (Kdo vlastně jsem?), jen když je v datech. Odkaz z cesty 2 (Théseova loď) na Rozeber vůz.
6. Mapa a čas: karta u Asie dostane odkaz na okno.
7. Revize očima buddhisty, nevěřícího a šestnáctiletého studenta (podklady, Čtení očima věřícího a nevěřícího) a oddíl Ať text nezní jako stroj ze skillu atlas-psani.
8. Testy dotčené (nove-stranky.spec.ts čeká starý text jinde na období 1 a 3 a žádný na období 2), snímky 390 a 1440 px ve světlém i tmavém režimu. Před commitem jednou celé npm test po částech.
9. Do plánu dopiš Po T1 a zadání T2 (Čínská tradice, medailonky Konfucia a schválených lidí).

Hranice: atlas o pravdivosti náboženství nerozhoduje. Dva šípy a stoikové jsou podobná myšlenka, ne vliv. Pyrrhón nebyl buddhista. Kandahárský nápis nepoužívej. Citáty jen z podkladů. Obrázky nestahuj, filmy ne. Commit česky do větve, nic neslučuj ani neposílej na GitHub. Rozhodnutí pokládej jako kartičky.
```

## Zadání T2

Model a úsilí: Opus 5.6 · high, v Claude Code (nové vlákno projektu), skilly `atlas-overeni`, `atlas-psani`, `atlas-data`, `atlas-osobnost`, `atlas-cesta`.

```text
Pokračuj ve větvi jinde-asie: krok T2 (stránka Čínská tradice, medailonky Konfucia, Čuang-c’a a Lao-c’, data).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Než začneš, převezmi main, jestli se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/pouceni.md, docs/plany/jinde-asie.md (Tři stránky, Hranice, Co rozhodnout před texty, Po T1), docs/podklady/jinde-asie.md (Nejsilnější příběhy 4 až 8 a 12, oddíl b), Citáty 4 až 9, Podvržené, Návrh dat, Rozpory, Čtení očima věřícího a nevěřícího), src/content/nabozenstvi/buddhismus.mdx jako vzor stavby a jeden hotový medailonek.

Udělej:
1. Podklady: ověř tradiční datum a místo Lao-c’ (návrh dat pro něj v podkladech není) a vztah Čuang-c’ a Konfucius na konkrétním místě knihy. Meng v místech chybí schválně, prameny se neshodnou.
2. Data: Čuang-c’ a Lao-c’ do lide.yaml bez příznaku okno (velkou kartu mají jen Buddha a Konfucius). Lao-c’ jen s tradičním datem. Mezi Lao-c’ a Čuang-c’ nedávej vztah učitel a žák.
3. Stránka Čínská tradice (/nabozenstvi/cinska-tradice/, pořadí 5): scéna a oddíly podle plánu, hra Dialog o radosti ryb s úplným závěrem, Spor Konfucius × Euthyfrón o otci a ovci se Změň jednu věc.
4. Medailonky Konfucia, Čuang-c’a a Lao-c’. U Lao-c’ text řekne, že není jisté, že žil. U bubnování na mísu zazní obojí: nejdřív truchlil, potom zpíval.
5. Hlasy: Konfucius na otázce 8 (Jak spolu máme žít?), když pro něj podklady mají případ; Čuang-c’ jen tam, kde má co říct.
6. Okno období 1: odkaz Čínská tradice dostane adresu (teď je „připravujeme“) a zkontroluj karty lidí.
7. Revize očima Číňana dnes, nevěřícího, šestnáctiletého studenta a studenta, kterému doma někdo ubližuje (ovce nesmí říct „o rodině se mlčí“), a oddíl Ať text nezní jako stroj ze skillu atlas-psani.
8. Testy dotčené, snímky 390 a 1440 px ve světlém i tmavém režimu. Před commitem jednou celé npm test po částech.
9. Do plánu dopiš Po T2 a zadání T3 (Hinduismus, medailonek Šankary a s ním medailonek Buddhy, okno středověku).

Hranice: atlas o pravdivosti náboženství nerozhoduje. Podobnost s Řeky není vliv. Citáty jen z podkladů. Obrázky nestahuj, filmy ne. Commit česky do větve, do main nic neslučuj ani neposílej na GitHub. Rozhodnutí pokládej jako kartičky.
```

## Zadání T3

Model a úsilí: Opus 5.6 · high, v Claude Code (nové vlákno projektu), skilly `atlas-overeni`, `atlas-psani`, `atlas-data`, `atlas-osobnost`, `atlas-cesta`.

```text
Pokračuj ve větvi jinde-asie: krok T3 (stránka Hinduismus, medailonky Šankary a Buddhy, okno středověku).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Než začneš, převezmi main, jestli se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/pouceni.md, docs/plany/jinde-asie.md (Co okno ukáže, Tři stránky, Hranice, Po T1, Po T2), docs/podklady/jinde-asie.md (Nejsilnější příběhy o hinduismu a Šankarovi, oddíl c), Citáty, Podvržené, Návrh dat, Rozpory, Čtení očima věřícího a nevěřícího), src/content/nabozenstvi/cinska-tradice.mdx a src/content/okna/helenismus-a-rim.mdx jako vzor stavby.

Udělej:
1. Podklady: ověř Šankarův komentář k Taittiríjópanišadě (kdo chybí při počítání), sůl ve vodě a provaz a hada přímo v prameni. Rozhodni místo Šankary: rodiště Kaladi zná jen pozdní legenda. Buď `kaladi` s `priblizne: true`, nebo jiné doložené místo.
2. Data: Šankara do medailonku (bez `okno: hlavni`), vztah Šankara a Buddha typu polemika s pramenem (komentář k Brahmasútrám II, 2, 32). Tím dostane medailonek i Buddha; zkontroluj, že okna a hlas na otázce 5 pak vedou na jeho medailonek.
3. Stránka Hinduismus (/nabozenstvi/hinduismus/, pořadí 6, období 3): scéna Sůl ve vodě a oddíly podle plánu. Aktivita Odkryj je pokus se solí po krocích, který jde udělat doma. Kasty jednou poctivou větou a otázkou.
4. Okno středověku src/content/okna/<období 3>.mdx: scéna Deset dětí u řeky (Desátý), kde student počítá sám a taky vynechá jedno. Mapa a čas ho dostane sama. Na stránce středověku už o Šankarovi něco stojí, neopakuj to.
5. Hlas: Šankara na otázce 5 (Kdo vlastně jsem?), jen když má co říct vedle Buddhy a osa hlasů to unese.
6. Propojení: Kam dál na stránkách Buddhismus a Čínská tradice, odkazy „připravujeme“ v oknech.
7. Revize očima hinduisty dnes, buddhisty (Šankarova ostrá slova o Buddhovi nepřebírej, jen věcný spor), nevěřícího, šestnáctiletého studenta a studenta, který zažil pohrdání kvůli původu. K tomu oddíl Ať text nezní jako stroj ze skillu atlas-psani.
8. Po medailoncích pusť npx tsx scripts/herna-k4-vypis.ts, hry u jiných lidí se mohly posunout. Testy dotčené, snímky 390 a 1440 px ve světlém i tmavém režimu. Před commitem jednou celé npm test po částech, s vlastním PW_PORT.
9. Do plánu dopiš Po T3 a zadání R (revize celé větve očima věřícího i nevěřícího, Opus 5.6 · high se skillem atlas-revize).

Hranice: atlas o pravdivosti náboženství nerozhoduje. Zrození a karma jsou „podle hinduistů“. Žádné „mnohobožství a posvátné krávy“. Podobnost s Řeky není vliv. Citáty jen z podkladů. Obrázky nestahuj, filmy ne. Commit česky do větve, do main nic neslučuj ani neposílej na GitHub. Rozhodnutí pokládej jako kartičky.
```

## Zadání R

Model a úsilí: Opus 5.6 · high, v Claude Code (nové vlákno projektu), skilly `atlas-revize`, `atlas-psani`.

```text
Pokračuj ve větvi jinde-asie: krok R (revize celé větve: tři stránky náboženství, tři okna, pět medailonků, hlasy a kresby).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Než začneš, převezmi main, jestli se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/pouceni.md, docs/plany/jinde-asie.md (Hranice, Po T1, Po T2, Po T3), docs/podklady/jinde-asie.md (Tvrzení, Citáty, Rozpory, Čtení očima věřícího a nevěřícího, Doplněno v krocích T1 až T3) a texty větve: src/content/nabozenstvi/{buddhismus,cinska-tradice,hinduismus}.mdx, src/content/okna/*.mdx, bloky, které používají, a záznamy Buddha, Konfucius, Lao-c’, Čuang-c’ a Šankara v lide.yaml.

Udělej:
1. Čti stránky očima buddhisty, hinduisty a Číňana dnes, nevěřícího, šestnáctiletého studenta, učitele a studenta, kterému někdo ubližuje nebo jím pohrdá kvůli původu. Pak očima historika a filozofa.
2. Zkontroluj každé tvrzení a citát proti podkladům. Hlídej, kde z podobnosti s Řeky vznikl vliv a kde text o pravdivosti víry rozhodl za studenta.
3. Porovnej tři stránky vedle sebe: začátky a konce oddílů, otázky na konci, první věty zpětných vazeb. Co se opakuje, přepiš. K tomu oddíl Ať text nezní jako stroj ze skillu atlas-psani.
4. Projdi větev v prohlížeči na 390 a 1440 px ve světlém i tmavém režimu, jen klávesnicí a s omezeným pohybem. Zvlášť kresbu Rozeber vůz, mapky oken a kresbu Lidé na břehu.
5. Drobnosti oprav rovnou. Zásadní nálezy seřaď podle dopadu s hotovým návrhem znění; co mění smysl, polož jako kartičku.
6. Testy dotčené, před commitem jednou celé npm test po částech s vlastním PW_PORT.
7. Do plánu dopiš Po R: co je opravené, co čeká na autora, a zadání sloučení do main (pořadí, konflikty, referenční snímky pro Linux).

Hranice: atlas o pravdivosti náboženství nerozhoduje. Citáty jen z podkladů. Obrázky nestahuj, filmy ne. Commit česky do větve, do main nic neslučuj ani neposílej na GitHub. Rozhodnutí pokládej jako kartičky.
```

## Zadání Uzavření

Model a úsilí: Opus 5.6 · medium, v Claude Code (nové vlákno projektu).

```text
Uzavři větev jinde-asie a po mém souhlasu ji sluč do main.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/jinde-asie. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj.

Čti jen: CLAUDE.md, docs/plany/jinde-asie.md (Hranice, Po R), docs/revize/jinde-asie-2026-12-26.md.

Udělej:
1. Zjisti, jestli jsem texty schválil a jak jsem odpověděl na kartičku o kastách. Bez schválení neslučuj a polož to jako kartičku.
2. Převezmi main do větve. Jestli se chystá sloučit i antika-dluh, jde první ta větev, která je schválená dřív; druhá pak převezme main. Čekej konflikty v docs/rozhodnuti.md a src/content.config.ts (nech obě strany), dál v lide.yaml, vztahy.yaml, zdroje.yaml, src/lib/kresby.ts, v dílně bloků a v počtech v testech (hlasy na otázkách 5 a 8, medailonky, místa).
3. Po medailoncích pusť npx tsx scripts/herna-k4-vypis.ts: hry u jiných lidí se mohly posunout.
4. Celé npm test po částech s vlastním PW_PORT a vitest s --testTimeout=60000.
5. Referenční snímky pro Linux: pošli větev snimky-linux-jinde-asie, převezmi commit bota a snímky si prohlédni. Hlídej hlavně obdobi-1440-den a hra-serad-1440-noc, protože okno je na stránce období 1. Když se nezměnil žádný, větev jen smaž.
6. Architektura, docs/plany/stredovek.md (řádek jinde-asie) a docs/plan-vetve.md: stav hotovo. Zadání kroků přesuň do docs/archiv/zadani/.
7. Poučení do skillů: karma a výčitka tomu, komu se ubližuje; obraz z pramene patří k otázce, na kterou v prameni odpovídá; „o tisíc let později“ počítej od posledního jmenovaného člověka.
8. Slouč do main s --no-ff, pošli na GitHub, počkej na nasazení a otevři na webu tři stránky náboženství a tři okna.

Hranice: na GitHub až po mém souhlasu. Rozhodnutí pokládej jako kartičky.
```
