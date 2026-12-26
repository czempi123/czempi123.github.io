# Provedená zadání: antika-dluh

Plán větve: `docs/archiv/plany/antika-dluh.md`. Zadání níž jsou doslova, cesty v nich platily v době kroku.

## K1 (provedeno 24. 12. 2026)

```text
Pokračuj ve větvi antika-dluh: krok K1, čtyři kresby (Závod s želvou, Zastav šíp, Stejná písmena, Váhy).
Model a úsilí: Opus 5.5 · high, skilly atlas-komponenta a atlas-psani.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git a npm přes Desktop Commander, soubory piš přes device_bash. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md, v docs/podklady/antika-dluh.md oddíly b) až d) a tvrzení 3 a 4 z a), docs/svety.md. Vzor: kresba StinPyramidy a její zápis v src/lib/kresby.ts.

Udělej:
1. Závod s želvou: doběh po doběhu podle tabulky v oddílu b), potom spuštěný čas (10 sekund, 100 metrů).
2. Zastav šíp: student zastavuje letící šíp a zkouší najít okamžik, kdy se hýbe.
3. Stejná písmena: z týchž čtyř písmen kost, skot a stok; tvar, pořadí a poloha jako u Aristotela.
4. Váhy: důvody na dvou miskách, jeden případ, který se vyrovná, a jeden, kde někdo ubližuje a vyrovnat se nemá.
5. Každá kresba: klávesnice, omezený pohyb, 390 a 1440 px, světlý i tmavý režim, záznam v dílně bloků, testy dotčených částí. Snímky přilož.
6. Kresby zatím stojí jen v dílně. Do stránek je dá P7a.
7. Zapiš stav a zadání P7a do plánu.

Hranice: commit česky do větve, nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej. Rozhodnutí pokládej jako kartičky.
```

## R1

```text
Pokračuj ve větvi antika-dluh: krok R1, revize první třetiny (profily Zénóna z Eleje, Démokrita a Pyrrhóna, pokus Achilles a želva, hlas Pyrrhóna na otázce 7 a čtyři kresby).
Model a úsilí: Opus 5.5 · high, skill atlas-revize (texty atlas-psani, prameny atlas-overeni).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git a npm přes Desktop Commander, soubory piš přes device_bash. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main, pokud se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md (hlavně Po P7a), docs/podklady/antika-dluh.md, čtyři nové stránky v src/content/ a jejich bloky.

Udělej:
1. Projdi stránky očima filozofa, historika, studenta, učitele a uživatele, na 390 a 1440 px, ve světlém i tmavém režimu.
2. Otevři znovu dvě místa, která stojí jen na podkladech: Sextos, Základy pyrrhónismu I, 28–30, a Diogenés Laertios IX, 36. Co nesedí, oprav nebo vynech.
3. Zkontroluj, že student, kterému někdo ubližuje, nenajde u Pyrrhóna radu mlčet a u Zénóna radu si toho nevšímat.
4. Zkontroluj, že se stránky neopakují mezi sebou ani s Parmenidem, Epikúrem a otázkami 6 a 7.
5. Drobnosti oprav rovnou. Zásadní nálezy seřaď podle dopadu s návrhem a polož je jako kartičky.
6. Po opravách spusť celé npm test, po částech a na pozadí s výstupem do souboru.
7. Zapiš revizi do docs/revize/, stav do plánu a plné zadání P6b. Potom polož kartičku, jestli první třetinu sloučit do main a zveřejnit.

Hranice: commit česky do větve. Bez výslovného souhlasu nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej.
```

## P7b (provedeno 24. 12. 2026)

```text
Pokračuj ve větvi antika-dluh: krok P7b, profily Zénóna z Kitia, Chrýsippa a Cicerona, stránka pokusu Karneadova deska a opravy hotových stránek.
Model a úsilí: Opus 5.5 · high, skilly atlas-osobnost, atlas-cesta a atlas-psani (data atlas-data).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git a npm přes Desktop Commander, soubory piš přes device_bash. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main, pokud se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md (Po P6b, Po K2), docs/podklady/antika-dluh-2.md. Vzory: src/content/osobnosti/pyrrhon.mdx pro profil, src/content/pokusy/achilles-a-zelva.mdx pro pokus. Celek je velký: po každé stránce commit.

Udělej:
1. Data: prameny a citáty z podkladů do zdroje.yaml. Nejdřív ověř, že tam nejsou pod jiným id; dl-vii-4 a cicero-de-re-publica-iii přidal K2. Větu Lactantia porovnej s vydáním CSEL 19; co ověřit nejde, vynech. Vztah chrysippos → cicero (vliv-textem) přidej, jen když ho unese pramen.
2. Profil Zénóna z Kitia: PribehVObrazech zenon-ztroskotani, za uši a ne za plášť, poznání jako dlaň a pěst, Seřaď na ose. Citát o ztroskotání dej za obrazy, ne před ně. Hrnec polévky jen odkazem. Věk ani smrt neuváděj. Stránka řekne, že přišel o náklad, ne o blízkého člověka.
3. Profil Chrýsippa: Valec, závod (vyhrávat ano, podrážet ne; O povinnostech III, 42) jako hlavní citát, Kdo je na tvé straně. Citát o válci nese otázka 4, sem jen odkaz. Krychli mu nepřipisuj, smrt vynech. Stránka musí říct, že komu někdo ublíží, ten za to nemůže.
4. Profil Cicerona: ObhajOpak cicero-telefony, obě strany podle Lucullu a Tuskulských hovorů, Doplň citát. Smrt jednou větou.
5. Pokus Karneadova deska: Změň jednu věc se čtyřmi změnami z podkladů (někdo se dívá, deska je tvoje, doplavali jste oba naráz, drží ji ten, kdo loď potopil), potom hlasy (Karneadés podle Lactantia, Hekatón u Cicerona, Lactantiova odpověď) a Kdo by to řekl?. Příběh s deskou připisuje Karneadovi až Lactantius a název je pozdější. Hekatónovo „ustoupí ten, na jehož životě záleží míň“ nesmí být volba ani rada, nanejvýš jeho názor s námitkou: kdo to má určit? Utonutí bez líčení, na konci žádný verdikt. Most k poslednímu místu, které chtějí dva, je náš a lehčí než deska; přiznej to.
6. Opravy hotových stránek: ve src/content/smery/stoicismus.mdx a v profilu Kratéta a Hipparchie četl knihkupec a Zénón poslouchal; na stránce stoicismu vynech „asi třicet“. Oprav i poznámku u pramene dl-vii-2.
7. U všech tří smaž příznak medailonek a oprav počty v testech. Hlavní postava zůstává u Zénóna. Zkontroluj katalog hodin a docs/design.md.
8. Obě šířky, oba režimy, klávesnice, testy dotčených částí, snímky přilož. Zapiš stav a zadání R2 do plánu.

Hranice: commit česky do větve, nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej (Hekatón, Philus, Laelius a Lactantius se popíšou tím, kým jsou). V Playwrightu piš filtr antika-dluh.spec, ne antika-dluh. Rozhodnutí pokládej jako kartičky.
```

## R2 (provedeno 24. 12. 2026)

```text
Pokračuj ve větvi antika-dluh: krok R2, revize druhé třetiny (profily Zénóna z Kitia, Chrýsippa a Cicerona, pokus Karneadova deska, kresba Válec a formáty Příběh v obrazech a Obhaj opak).
Model a úsilí: Opus 5.5 · high, skill atlas-revize (texty atlas-psani, prameny atlas-overeni).

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git, npm i zápis souborů přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main, pokud se posunul (vedle běží jinde-asie).

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md (hlavně Po P7b), docs/podklady/antika-dluh-2.md, čtyři nové stránky v src/content/ a jejich bloky.

Udělej:
1. Projdi stránky očima filozofa, historika, studenta, učitele a uživatele, na 390 a 1440 px, ve světlém i tmavém režimu.
2. Otevři znovu, co P7b vzal jen z podkladů: Cicero, O státě III, 8 (Laelius a Philus), Diogenés Laertios VII, 179–181 (Kleanthés, pět set řádků) a Plútarchos, Cicero 4 (mlčení na Rhodu). Co nesedí, oprav nebo vynech.
3. Zkontroluj citlivá místa: Válec a závod u Chrýsippa (kdo je zraněný, za to nemůže), Zénónova ztráta (náklad, ne člověk), Tullia bez rady, jak truchlit, a deska bez chvály sebeobětování, bez líčení utonutí a bez verdiktu.
4. Zkontroluj, že se stránky neopakují mezi sebou, se směrem stoicismus, s otázkami 2, 4 a 8 a s profilem Kratéta a Hipparchie.
5. Vyzkoušej Kdo je na tvé straně pod blokem u Chrýsippa: před odpovědí, po ní, po změně odpovědi, po obnovení stránky, bez JavaScriptu a se čtečkou.
6. Drobnosti oprav rovnou. Zásadní nálezy seřaď podle dopadu s návrhem a polož je jako kartičky.
7. Po opravách spusť celé npm test, po částech a na pozadí s výstupem do souboru.
8. Zapiš revizi do docs/revize/, stav do plánu a plné zadání P6c. Potom polož kartičku, jestli druhou třetinu sloučit do main a zveřejnit.

Hranice: commit česky do větve. Bez výslovného souhlasu nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej. V Playwrightu piš filtr antika-dluh.spec, ne antika-dluh.
```

## P7c (provedeno 24. 12. 2026)

```text
Pokračuj ve větvi antika-dluh: krok P7c, profily Plótína a Hypatie a opravy hotových míst.
Model a úsilí: Opus 5.5 · high se skilly atlas-osobnost, atlas-data a atlas-psani.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git, npm i zápis souborů přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív ověř, že v něm nepracuje jiné vlákno, a převezmi do větve main, pokud se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md (tabulky, Po P6c, Po K3), docs/podklady/antika-dluh-3.md, jako vzor src/content/osobnosti/chrysippos.mdx, v src/data záznamy plotinos a hypatia a v src/content/osobnosti/augustin.mdx místo o knihách platoniků.

Udělej:
1. Data podle oddílu Návrh dat: nové prameny a citáty s originálem, zpřesněná poznámka u vztahu Plótínos a Hypatia. Příznak medailonek u obou smaž, až vznikne MDX.
2. Profil Plótína: úvodní scéna s malířem, který kreslil zpaměti (Porfyrios 1). Kapitola o práci na sobě s kresbou <Socha id="socha" /> a Úryvkem s otázkou (enn-i-6-9-socha), kapitola o Jednom a světle ze slunce, protiváha s domem plným dětí (Porfyrios 9). Na Augustina naváže jednou větou a odkazem.
3. Profil Hypatie: úvodní scéna učitelka, za kterou se jezdilo. Kapitola o učení s těmi, kdo věří něčemu jinému (Synésiovy listy 16, 81 a 154), kresba <Astrolab id="astrolab" /> uvedená tím, že s její pomocí Synésios astroláb navrhl, a blok Kde to bylo? postavený na otázce, odkud k ní jezdili. Stránka řekne, že její vlastní slova se nedochovala.
4. Hypatiina smrt přesně podle doporučeného znění v podkladech, dvě věty a hned protihlas křesťana. Nic z oddílu Do textu nesmí.
5. Opravy z oddílu Opravy hotových míst: proc u Hypatie v lide.yaml, nadpis její scény v prehravani.yaml („Komu věří celé město?“), poznámka o Guthrieho chybě v zdroje.yaml. Znění, která hlídají testy, uprav v tomtéž commitu.
6. Zkus to žít u obou: Plótínos „takový prostě jsem“, Hypatia třída nebo rodina, kde se neshodnete.
7. Průchod klávesnicí v tests/e2e/antika-dluh.spec.ts, stránky do STRANKY v prohlidka.spec.ts, počty medailonků a profilů v testech, katalog hodin, docs/design.md. Spusť jednotkové testy a dotčené testy v prohlížeči; celá sada čeká na R3.
8. Snímky obou stránek (390 a 1440 px, světlý i tmavý režim) do souborů projektu antika-dluh/p7c-snimky/. Do plánu zapiš Po P7c a plné zadání R3.

Hranice: commit česky do větve. Bez výslovného souhlasu nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu, zaručená podoba Plótína ani Hypatie není. Nové osoby nepřidávej (Synésios, Porfyrios a Ammónios se popíšou tím, kým jsou). Porfyriovy myšlenky na smrt a Plótínovo odříkání v jídle a spánku vynech. Rozhodnutí pokládej jako kartičky. V Playwrightu piš filtr antika-dluh.spec, ne antika-dluh.
```

## Uzavření (provedeno 26. 12. 2026)

```text
Uzavři větev antika-dluh. Model a úsilí: Opus 5.5 · medium.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git, npm i zápis souborů přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív ověř, že třetí třetinu autor schválil a že je v hlavní větvi; když ne, zeptej se kartičkou a nic neslučuj. Pak do větve převezmi main.

Čti jen: CLAUDE.md, docs/plany/antika-dluh.md (Kroky a oddíly „Po …“), tři záznamy docs/revize/antika-dluh-r*.md a řádky o větvi v docs/plan-vetve.md, docs/plany/stredovek.md a docs/architektura.md.

Udělej:
1. docs/architektura.md: období 1 a 2 odpovídají návrhu až na vědomé výjimky (Pýthagorás a Lucretius bez stránky). Dopiš pokusy Achilles a želva a Karneadova deska.
2. docs/plan-vetve.md a docs/plany/stredovek.md: řádek antika-dluh jako hotový se třemi záznamy revizí; na řadě jsou jinde-asie a revize-stredoveku.
3. Přesuň plán do docs/archiv/plany/antika-dluh.md a záznamy revizí do docs/archiv/revize/, oprav odkazy na ně (grep -rn "antika-dluh" docs skills CLAUDE.md). Podklady zůstávají v docs/podklady/.
4. Poučení z R1 až R3 zapiš do referencí skillů, které je uplatní, a jednou větou se značkou domova do docs/pouceni/: první odstavec úvodu nekončí dvojtečkou a popisek atributu neříká citát předem (atlas-osobnost); slova a „opravdové“ ublížení se nestaví proti sobě, „slyšet obě strany“ se neučí na kamarádovi, který se svěřil, a výzva, která sbírá věty o sobě, vynechá ty, kterými se student shazuje (atlas-revize, atlas-osobnost); vlastní věta u Kde to bylo? (atlas-komponenta). Nejdřív ověř, co z toho tam už je. SKILL.md drž pod 8 000 B.
5. Zbylé drobné nálezy z R1 až R3 (hlava Chrýsippa na profilu, pokyn „Kdo by tu větu podepsal?“, hlas Plótína na otázce 6, trojí hlášení her) zapiš do docs/navraty.md.
6. Spusť npx vitest run --testTimeout=30000 (hlídá skilly a odkazy) a npm run build. Playwright jen tehdy, když se změnil web.

Hranice: commit česky do větve. Sloučení a poslání na GitHub až po souhlasu autora na kartičce. Worktree ani větev nemaž bez souhlasu. Změny SKILL.md navrhne do účtu koordinátor projektu.
```
