# Provedená zadání větve uklid-v1

Zadání kroků v pořadí, jak proběhly. Plán větve je v `docs/plany/uklid-v1.md`.

## Zadání S1 (provedeno 28. 11. 2026)

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok S1 větve uklid-v1: seznam pravidel před úklidem a skilly atlas-cesta a atlas-psani do 8 kB s referencemi.

0. git switch uklid-v1 a git status (čisté kromě nesledované složky Claude outputs/). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, S1 a Co rozhodnout (prázdná odpověď znamená souhlas s doporučením). Celé čti jen skills/atlas-cesta/SKILL.md a skills/atlas-psani/SKILL.md; v docs/plany/po-auditu.md jen Katalog aktivit a Pravidla pestrosti; v docs/revize/audit-2026-11-12.md jen nález 5. docs/pouceni.md, ostatní skilly a archiv nečti. Skilly ber z repozitáře, ne z účtu.
1. Seznam pravidel před: napiš scripts/pravidla.mjs podle plánu (S1, první odrážka) a ulož docs/revize/uklid-v1-pravidla-pred.tsv. Ověř, že --porovnej na nezměněném repozitáři nehlásí nic. Commit.
2. atlas-cesta: přesuň oddíly do skills/atlas-cesta/references/ podle plánu, doslova. Ve SKILL.md nech úvod, Postup s odkazy (cesta v repozitáři a kdy kterou referenci číst), krok výběru aktivit a kontroly pestrosti, odkaz na skills/atlas-obdobi/references/kontrola-kurikula.md (vznikne v S2) a Kdy je hotovo. aktivity.md poskládej z Katalogu aktivit a Pravidel pestrosti doslova. wc -c SKILL.md nejvýš 8000.
3. atlas-psani: totéž podle plánu; pravidlo rytmu vět podle nálezu 5 auditu krátce ve SKILL.md a jako řádek v Rychlé kontrole.
4. Kontrola: wc -c obou SKILL.md; každý odkaz vede na existující soubor; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv nehlásí nic kromě toho, co zapíšeš do Po S1 se zdůvodněním; git diff main --stat -- src public je prázdný. npm test pouštět netřeba, mění se jen skills/, docs/ a scripts/.
5. Do plánu Po S1 (co se přesunulo kam, velikosti před a po, nad čím jsi váhal, co by šlo jinak) a plné zadání S2 s modelem a úsilím; stav v docs/plan-vetve.md. Commit česky. V Projektu Claude nahraj docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku S2 s modelem a úsilím.
```

## Zadání S2 (provedeno 28. 11. 2026)

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok S2 větve uklid-v1: skilly atlas-obdobi a atlas-revize do 8 kB s referencemi; kontrola kurikula, rozpis aktivit, film v každém celku, tvar plánu celku a krátké plány větví.

0. git switch uklid-v1 a git status (čisté kromě nesledovaných Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, S2 a Po S1 i s otázkou 10 (prázdná odpověď znamená souhlas s doporučením). Celé čti jen skills/atlas-obdobi/SKILL.md, skills/atlas-obdobi/references/kontrola-planu.md a skills/atlas-revize/SKILL.md; ze skills/atlas-cesta jen SKILL.md a references/aktivity.md; v docs/plany/kurikulum.md jen Kontrola kurikula a Co se mění v plánu; v docs/plany/stredovek.md jen Po auditu; v docs/rozhodnuti.md jen záznam o filmu v každém celku z 28. 11. 2026. docs/pouceni.md, ostatní skilly a archiv nečti. Skilly ber z repozitáře, ne z účtu.
1. atlas-obdobi podle plánu (S2): oddíly doslova do skills/atlas-obdobi/references/obsah-obdobi.md; kontrola-kurikula.md doslova z docs/plany/kurikulum.md › Kontrola kurikula (zdroj tam zůstává); nová rozpis-aktivit.md (povinná část plánu období, vzor stredovek.md › Po auditu, katalog odkazem na skills/atlas-cesta/references/aktivity.md); kontrola-planu.md dostane otázky na rozpis aktivit a film. Do Tvaru plánu a Kdy je plán hotový: film v každém celku jako krok V mezi P6 a P8, tvar plánu celku podle kurikula a krátké plány větví. SKILL.md odkazuje cestou v repozitáři a říká, kdy kterou referenci číst; odkaz na Stránku velké otázky vede na skills/atlas-cesta/references/stranky.md. wc -c SKILL.md nejvýš 8000. Commit.
2. atlas-revize podle plánu: Kontrolní seznam revize doslova do skills/atlas-revize/references/kontrolni-seznam.md; Postup dostane tři kontroly s odkazem (sedm otázek kontroly kurikula, pravidla pestrosti, film celku: dvě části, prostor na zamyšlení, Video slovy). Odkaz na Ať text nezní jako stroj vede na skills/atlas-psani/references/jako-stroj.md. wc -c nejvýš 8000. Commit.
3. Když otázka 10 zůstala prázdná, ztučni v skills/atlas-cesta/references/aktivity.md hotové formáty podle Po S1, vlastním commitem.
4. Kontrola: wc -c obou SKILL.md; každá cesta v repozitáři zmíněná ve skillech atlas-obdobi, atlas-revize a atlas-cesta a v jejich references vede na existující soubor (i skills/atlas-obdobi/references/kontrola-kurikula.md z atlas-cesta); node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv nehlásí nic kromě sedmi řádků z Po S1 a toho, co zapíšeš do Po S2 se zdůvodněním; git diff main --stat -- src public je prázdný. npm test pouštět netřeba.
5. Do plánu Po S2 (co se přesunulo kam, velikosti před a po, nad čím jsi váhal, co by šlo jinak) a plné zadání S3 s modelem a úsilím; provedené zadání S2 přesuň za S1 do docs/archiv/zadani/uklid-v1.md, plán drž pod 35 kB; Po S1 v plánu nech, R ho potřebuje. Stav v docs/plan-vetve.md. Commit česky. V Projektu Claude nahraj docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku S3 s modelem a úsilím.
```

## Zadání S3 (provedeno 29. 11. 2026)

Model **Opus 5.5 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok S3 větve uklid-v1: atlas-komponenta, atlas-osobnost a atlas-data do 8 kB s referencemi, atlas-zkouska do repozitáře, atlas-overeni jen kontrola.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, S3 a Po S2, z Po S1 jen Co --porovnej hlásí a Odkazy na přesunuté oddíly. Celé čti jen SKILL.md skillů atlas-komponenta, atlas-osobnost a atlas-data ve skills/. Z účtu vezmi jen oddíl Graf kódu (Graphify) skillu atlas-komponenta a celý atlas-zkouska (nástroj Skill anthropic-skills:<skill>, nebo synchronizovaná kopie v sezení). docs/pouceni.md, ostatní skilly a archiv nečti.
1. atlas-komponenta podle plánu (S3), Graphify z účtu doslova do skills/atlas-komponenta/references/graphify.md; kontrolni-seznam.md a vzor-komponenty.md zůstávají. wc -c nejvýš 8000. Commit.
2. atlas-osobnost podle plánu; Čtivost a lidský hlas nahradí odkaz na atlas-psani jako v S1 u atlas-cesta; odkazy na oddíly atlas-psani (SKILL.md:51 a :102) vedou na skills/atlas-psani/references/citaty-a-pribeh.md a jako-stroj.md. wc -c nejvýš 8000. Commit.
3. atlas-data podle plánu, Testy do references jen tehdy, když se SKILL.md jinak nevejde; odkaz na Ať text nezní jako stroj (SKILL.md:36) vede na skills/atlas-psani/references/jako-stroj.md. wc -c nejvýš 8000. Commit.
4. atlas-zkouska z účtu do skills/atlas-zkouska/SKILL.md beze změny; atlas-overeni porovnej s účtem, beze změny. Commit.
5. Ve skills/ přesměruj odkazy na přesunuté oddíly těch tří skillů cestou v repozitáři (známé: skills/atlas-obdobi/references/obsah-obdobi.md › Stránka směru, skills/atlas-revize/references/kontrolni-seznam.md › Zkus to žít). Takové odkazy v docs/ a CLAUDE.md jen vypiš do Po S3 pro krok D.
6. Kontrola: wc -c skills/*/SKILL.md (všech devět nejvýš 8000); každá cesta v repozitáři ve čtyřech skillech kroku a jejich references existuje; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí jen 14 řádků z Po S1 a Po S2 a to, co zapíšeš do Po S3 se zdůvodněním; git diff main --stat -- src public je prázdný. npm test netřeba.
7. Do plánu Po S3 (přesuny, velikosti před a po, nad čím jsi váhal, co by šlo jinak, odkazy pro D) a plné zadání P s modelem a úsilím. Zadání S3 za S2 do docs/archiv/zadani/uklid-v1.md; Po S2 podle Tvaru plánu (skills/atlas-obdobi/SKILL.md, bod 10) do docs/archiv/plany/uklid-v1-po-S2.md s řádkem odkazu v plánu; Po S1 zůstává pro R; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku P s modelem a úsilím.
```

## Zadání P (provedeno 29. 11. 2026)

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok P větve uklid-v1: docs/pouceni.md na rozcestník a tři části, každé pravidlo i ve skillu, který ho uplatňuje.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, P a Po S3. Celý přečti docs/pouceni.md. Ve skills/ čti jen oddíly, se kterými pravidlo porovnáváš (nejdřív grep). Archiv a skilly v účtu nečti.
1. Rozděl docs/pouceni.md doslova podle plánu (P) na docs/pouceni/obsah.md, bloky-a-data.md a technika.md. Každá část začne nadpisem a větou, co v ní je a ke kterému kroku se čte. docs/pouceni.md zůstane jako rozcestník do 2 000 B. Commit.
2. Každé pravidlo porovnej se skillem, kam patří. Domov je reference (ls skills/*/references), ne SKILL.md: bloky mají od S1 tři soubory v atlas-cesta, technika caste-pasti.md, kontrolni-seznam.md nebo papir-a-pohyb.md v atlas-komponenta. Kde skill pravidlo nemá, přepiš ho do reference doslova; kde ho má jiným zněním, nepřepisuj a dvojici zapiš do Po P. Pravidlo v části dostane na konci značku domova cestou v repozitáři; pravidlo dvou skillů má domov v tom, který ho uplatní dřív. Reference nad 12 kB rozděl podle oddílů a ve SKILL.md řekni, kdy kterou číst. Commit po částech.
3. Odkazy na docs/pouceni.md ve skills/ a v CLAUDE.md přesměruj na novou část. Odkazy v docs/ mimo archiv jen vypiš do Po P pro krok D. Commit.
4. Kontrola: wc -c skills/*/SKILL.md (všech devět nejvýš 8000) a docs/pouceni.md (nejvýš 2000); každá cesta v repozitáři v dotčených souborech existuje (skriptem); node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí jen 28 řádků z Po S1 až Po S3 a to, co zapíšeš do Po P se zdůvodněním; git diff main --stat -- src public je prázdný. npm test netřeba.
5. Do plánu Po P (co kam šlo, počty pravidel po částech: přepsané, už ve skillu, s jiným zněním; velikosti, váhání, co jinak, odkazy pro D) a plné zadání D s modelem a úsilím. Zadání P za S3 do docs/archiv/zadani/uklid-v1.md, Po S3 do docs/archiv/plany/uklid-v1-po-S3.md s řádkem odkazu v plánu; Po S1 zůstává pro R; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku D s modelem a úsilím.
```

## Zadání D (provedeno 29. 11. 2026)

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu (filmy osobností jsou jen v Projektu, ten Claude Code nevidí).

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok D větve uklid-v1: CLAUDE.md, plány a docs/plan.md › Sada skillů po úklidu, filmy osobností do repozitáře, starší rozhodnutí do archivu, test skillů ve Vitestu.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník) a v docs/plany/uklid-v1.md oddíly Co platí, D a Po P i s odpověďmi na otázky 11 až 13. Části poučení, docs/revize/uklid-v1-P-domovy.md, archiv a skilly v účtu nečti; ve skills/ a v plánech jen oddíly, které měníš (nejdřív grep).
1. CLAUDE.md: v Co číst „Vždy“ jen rozcestník docs/pouceni.md, části jen ke kroku bez skillu; úvodní odstavec a „Archiv nečti“ tomu přizpůsob. Workflow a skilly: devět skillů včetně atlas-zkouska; references ve skills/<skill>/references/ a odkaz na ně cestou v repozitáři; změna skillu je změna ve skills/ a při Uzavření větve návrh do účtu nástrojem propose_skills; nové poučení rovnou do reference skillu a do části jednou větou se značkou domova. Řádky „Přečti … docs/pouceni.md“ v skills/atlas-cesta, atlas-data a atlas-obdobi (SKILL.md, krok 1) uprav, jen když to každý SKILL.md unese do 8 000 B; jinak je nech. Commit.
2. docs/plan.md › Sada skillů a CLAUDE.md: stav po úklidu (devět skillů a jejich velikost, references, poučení na rozcestník a tři části, test skillů); plán pod 35 kB. Commit.
3. docs/plany/po-auditu.md: oddíly Katalog aktivit a Pravidla pestrosti nahraď odkazem na skills/atlas-cesta/references/aktivity.md, Fáze 3 dostane „hotovo (uklid-v1)“. docs/plany/stredovek.md › Po auditu: kopii pravidel pestrosti nahraď odkazem, rozpis aktivit zůstává; v zadání Z (řádek 169) čte docs/pouceni.md jako rozcestník. docs/plany/kurikulum.md › Kontrola kurikula zůstává, připiš odkaz na skills/atlas-obdobi/references/kontrola-kurikula.md. Přesměruj odkazy z Po P (docs/plany/stredovek-obsah.md:102, docs/plan-vetve.md:69); záznamy v docs/podklady/, docs/revize/ a docs/rozhodnuti.md se nemění. Podle odpovědí 11 až 13 v Po P: odkaz v zdroje.md › Perseus na pasti-overeni.md, --update-snapshots=all v papir-a-pohyb.md, zdroje.md rozdělený podle oddílů s řádkem v SKILL.md atlas-overeni. Commit po souborech.
4. Z Projektu Claude (Projects › project_read) docs/plany/filmy-osobnosti.md a filmy-osobnosti-scenare.md do repozitáře beze změny (porovnej velikost); v docs/plan-vetve.md řádek, kde je hledat. Commit.
5. docs/rozhodnuti.md: záznamy před 12. 11. 2026 doslova do docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md (hlavička jako u docs/archiv/rozhodnuti-2026-09-29-az-2026-10-03.md, jen její první řádky), v úvodu rozhodnuti.md odkaz jako u záznamů 29. 9. až 3. 10. Skriptem ověř, že každý řádek původního souboru je v jednom z obou souborů a pořadí sedí. Commit.
6. Test tests/data/skilly.test.ts (Vitest): každý skills/*/SKILL.md má nejvýš 8 000 B; každý odkaz skills/…/references/….md ve skills/, v docs/pouceni.md a v docs/pouceni/ vede na existující soubor; každá reference má odkaz ze svého SKILL.md. Pusť npx vitest run tests/data/skilly.test.ts. Commit.
7. Kontrola: node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí jen 31 řádků z Po S1 až Po P a to, co zapíšeš do Po D se zdůvodněním (řádky CLAUDE.md, odkazy a odpověď 12); každá cesta v repozitáři v dotčených souborech existuje (skriptem); git diff main --stat -- src public je prázdný; soubory pro Projekt pod 35 kB (wc -c). npm test celé jednou, na pozadí s výstupem do souboru.
8. Do plánu Po D (co se změnilo kde, velikosti, výjimky z porovnání, váhání, co jinak) a plné zadání R s modelem a úsilím (Fable 5.2 · high, nový chat, aby kontrola nehodnotila vlastní práci; R dostane cesty k Po S1, Po P a docs/revize/uklid-v1-P-domovy.md). Zadání D za P do docs/archiv/zadani/uklid-v1.md, Po P do docs/archiv/plany/uklid-v1-po-P.md s řádkem odkazu v plánu; Po S1 zůstává pro R; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude ty z docs/plany/uklid-v1.md, docs/plan-vetve.md, docs/plan.md, docs/plany/kurikulum.md, docs/plany/stredovek.md a docs/plany/stredovek-obsah.md, které se změnily. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku R s modelem a úsilím.
```

## Zadání R (provedeno 29. 11. 2026)

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu, aby kontrola nehodnotila vlastní práci (D psal Opus 5.5).

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok R větve uklid-v1: kontrola úklidu skillů a plánů. Nic nepiš nově, jen ověř, drobnosti oprav a zbytek zapiš jako nálezy. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv jen v místech jmenovaných níž.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník) a v docs/plany/uklid-v1.md oddíly Co platí, R, Po S1 a Po D. Po P je v docs/archiv/plany/uklid-v1-po-P.md, tabulka domovů pravidel z poučení v docs/revize/uklid-v1-P-domovy.md, Po S2 a Po S3 v docs/archiv/plany/uklid-v1-po-S2.md a uklid-v1-po-S3.md. Záznam revize piš do docs/revize/uklid-v1-<datum>.md.

1. Pravidla před a po: node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv hlásí 41 řádků. Každý musí mít zdůvodnění v Po S1, Po S2, Po S3, Po P nebo Po D. U každého ověř, že nové znění drží totéž (najdi ho grepem a porovnej s řádkem ze seznamu před); kde ne, je to nález. Do záznamu tabulka: řádek ze seznamu před, kde je teď, verdikt (drží / drží se ztrátou / chybí). Pak počty pravidel před a po po souborech (skripty smíš napsat do Claude outputs/uklid-R/).

2. Jiným zněním: v docs/revize/uklid-v1-P-domovy.md je 71 dvojic „jiným zněním“ (pravidlo v části poučení a jeho domov ve skillu, co znění ve skillu chybí). Projdi všechny: drží domov jádro pravidla? Kde skillu chybí podstatná půlka (ne jen příklad), je to nález s návrhem doplnění. Kde jsou dvě znění téhož ve skillu (Po P, Nad čím jsem váhal 3), navrhni sloučení se záznamem; slučuj jen tam, kde je to jednoznačné, a zapiš to do Po R.

3. Velikosti a odkazy: npx vitest run tests/data/skilly.test.ts zelený; wc -c skills/*/SKILL.md nejvýš 8 000 B; každá reference začíná větou, co v ní je (projdi první tři řádky každé, ne celé). Ověř, že test opravdu chytá chybu: dočasně přidej do jednoho SKILL.md odkaz skills/atlas-cesta/references/neni.md, pusť test, vrať změnu (git diff prázdný).

4. Jediné domovy: katalog aktivit a pravidla pestrosti jen v skills/atlas-cesta/references/aktivity.md (docs/plany/po-auditu.md a docs/plany/stredovek.md › Po auditu jen odkazují), kontrola kurikula v skills/atlas-obdobi/references/kontrola-kurikula.md a shodně v docs/plany/kurikulum.md › Kontrola kurikula (porovnej sedm otázek doslova). Oddíl Graphify (skills/atlas-komponenta/references/graphify.md) a skills/atlas-zkouska jsou v repozitáři.

5. Zkouška čtení: představ si nové sezení se skillem atlas-cesta a zadáním „krok P8 celku 11: cesta 10 o Augustinovi podle rozpisu aktivit v docs/plany/stredovek.md“. Přečti jen skills/atlas-cesta/SKILL.md a zapiš, kterou referenci by sezení otevřelo v kterém kroku a jestli k ní SKILL.md říká kdy. Chybí-li něco, co krok potřebuje (pravidla pestrosti, citlivé téma, film jako krok V, kontrola kurikula), je to nález. Totéž krátce pro atlas-osobnost (portrét Augustina jako zpověď) a atlas-komponenta (nový blok Porota).

6. Tabulka účet × repozitář pro Uzavření: pro každý z devíti skillů jedna řádka: verze v účtu (z popisu skillu v seznamu skillů v tomto sezení: název a popis; SKILL.md z účtu nečti celé), verze v repozitáři (velikost, počet referencí), co návrh propose_skills v účtu změní (nový skill / úprava celým zněním SKILL.md) a že references karta nenese, zůstávají v repozitáři. Pořadí návrhů po třech do Uzavření.

7. Kontroly: git diff main --stat -- src public prázdný; každá cesta v repozitáři v souborech změněných ve větvi existuje (skript; staré cesty v záznamech rozhodnutí a soubory, které teprve vzniknou, vypiš zvlášť); soubory pro Projekt pod 35 kB (wc -c). npm test celé jednou, na pozadí s výstupem do souboru; tests/e2e/herna-k4.spec.ts:230 (Přehrát období) v D jednou selhal pod zátěží a samostatně prošel, když selže znovu, je to nález pro větev mimo úklid.

8. Záznam revize: verdikt (připraveno ke schválení / po opravách / zpět), nálezy podle dopadu s návrhem opravy, co jsi opravil rovnou (jen drobnosti: překlep v odkazu, chybějící úvodní věta reference). Do plánu Po R (verdikt, co se změnilo, nad čím jsi váhal, otázky na autora s doporučením a prázdnou odpovědí) a plné zadání dalšího kroku s modelem a úsilím: O (opravy), pokud jsou nálezy, jinak Uzavření (Opus 5.5 · medium, jen v chatu: otázka na schválení, sloučení, návrhy devíti skillů nástrojem propose_skills po třech, archiv plánu a zadání). Zadání R do docs/archiv/zadani/uklid-v1.md, Po D do docs/archiv/plany/uklid-v1-po-D.md s řádkem odkazu; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude (Projects › project_write) docs/plany/uklid-v1.md a docs/plan-vetve.md, pokud se změnily. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi verdikt, nálezy, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt dalšího kroku s modelem a úsilím.
```

## Zadání O (provedeno 29. 11. 2026)

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu. Opravy jsou krátké doplňky podle hotových návrhů; Claude Code by je zvládl taky, chat ale rovnou připraví Uzavření, které musí běžet v chatu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok O větve uklid-v1: opravy nálezů revize R. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md, docs/pouceni.md (rozcestník), v docs/plany/uklid-v1.md oddíly Co platí, Uzavření a Po R (odpovědi 14 a 15) a v docs/revize/uklid-v1-2026-11-29.md oddíly 6 a 8.

1. Oprav nálezy z oddílu 8 záznamu podle návrhů tam: při odpovědi 15 prázdné všech dvanáct, při „jen střední“ nálezy 1 až 5. Každou referenci a SKILL.md otevři jen v místě, které nález jmenuje (řádek, oddíl). Doplňuj doslova to, co chybí; pravidlo z části poučení vezmi z docs/pouceni/<část>.md (číslo řádku je v nálezu) a zkrať jen spojovací slova. Nález 1: odstavec čtyř otázek doslova z skills/atlas-obdobi/references/rozpis-aktivit.md:36 do skills/atlas-cesta/references/aktivity.md › Pravidla pestrosti, v rozpis-aktivit.md místo něj odkaz. Nález 4: SKILL.md atlas-osobnost musí zůstat do 8 000 B; když se řádek nevejde, zkrať spojovací slova v jiném řádku Reference, ne pravidlo. Kde návrh nesedí s tím, co v souboru najdeš, zvol nejlepší cestu a zapiš to do Po O.

2. Kontroly: npx vitest run tests/data/skilly.test.ts zelený; wc -c skills/*/SKILL.md nejvýš 8 000 B; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv a u každého řádku navíc proti 41 z R zapiš do Po O, co se změnilo; git diff main --stat -- src public prázdný; každá cesta v repozitáři v souborech změněných v O existuje. npm test celé jednou před posledním commitem, na pozadí s výstupem do souboru.

3. Do plánu Po O (co se změnilo kde, nad čím jsi váhal, otázky s doporučením a prázdnou odpovědí, jestli nějaké jsou) a plné zadání Uzavření s modelem a úsilím: Opus 5.5 · medium, jen v chatu projektu (karta propose_skills se ukáže jen tam), s Desktop Commanderem. Uzavření: otázka na schválení větve, kterou zodpoví jen autor; po schválení sloučení uklid-v1 do main (GitHub jen na pokyn autora); návrhy skillů nástrojem propose_skills po třech v pořadí z oddílu 6 záznamu revize (atlas-obdobi jako nový, ostatní jako úprava celým zněním SKILL.md z repozitáře; atlas-zkouska podle odpovědi 14); references karta nenese, zůstávají v repozitáři; plán do docs/archiv/plany/, provedená zadání do docs/archiv/zadani/uklid-v1.md, řádek v docs/plan.md a stav v docs/plan-vetve.md; další krok je Zadání Z v docs/plany/stredovek.md. Zadání O do docs/archiv/zadani/uklid-v1.md, Po R do docs/archiv/plany/uklid-v1-po-R.md s řádkem odkazu; plán pod 35 kB. Stav v docs/plan-vetve.md. Commit česky. Do Projektu Claude (Projects › project_write) docs/plany/uklid-v1.md a docs/plan-vetve.md, pokud se změnily. Projekt měl v R oba soubory ještě ve znění před D: porovnej project_read u docs/plan.md, docs/plany/kurikulum.md, docs/plany/stredovek.md, docs/plany/stredovek-obsah.md a docs/plany/po-auditu.md s repozitářem (stačí hledat větu, kterou D přidal) a nahraj ty, které se liší. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt Uzavření s modelem a úsilím.
```

## Zadání Uzavření (provedeno 29. 11. 2026)

Model **Opus 5.5 · medium**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu. Jen v chatu: karta `propose_skills` se v Claude Code neukáže.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Uzavření větve uklid-v1. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch uklid-v1 a git status (nesledované jen Claude outputs/ a „Atlas myšlení — kritika, architektura a plán vývoje.md“). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, Uzavření a Po O; v docs/revize/uklid-v1-2026-11-29.md oddíl 6.

1. Schválení: zeptej se mě, jestli větev schvaluji (odpovím jen já; bez schválení nic neslučuj, jen zapiš stav do plánu a skonči). Ve stejné otázce se zeptej, jestli smíš z Projektu Claude smazat docs/plany/uklid-v1.md (po archivaci podle něj už nikdo nepracuje). Po schválení: git switch main a git merge --no-ff uklid-v1 s českou zprávou. Na GitHub nic bez mého pokynu.

2. Návrhy skillů nástrojem propose_skills, tři volání po třech v pořadí z oddílu 6 záznamu revize: (1) atlas-obdobi, atlas-cesta, atlas-psani; (2) atlas-revize, atlas-osobnost, atlas-komponenta; (3) atlas-data, atlas-overeni. atlas-obdobi jako nový skill, ostatní jako úprava (improvement) celým zněním SKILL.md z repozitáře (skillMd, ne edits); název a popis z frontmatteru. atlas-zkouska ne (odpověď 14: v repozitáři je shodná s účtem). References karta nenese a zůstávají v repozitáři; SKILL.md na ně odkazuje cestou skills/<skill>/references/. Před voláním ověř wc -c skills/*/SKILL.md nejvýš 8 000 B.

3. Archiv a stav (v main po sloučení): git mv docs/plany/uklid-v1.md docs/archiv/plany/uklid-v1.md; zadání Uzavření jako provedené do docs/archiv/zadani/uklid-v1.md; v docs/plan.md › Stav po úklidu datum schválení a sloučení; v docs/plan-vetve.md řádek uklid-v1 „hotovo, schváleno, sloučeno“ s cestou do archivu a v Dalších větvích v pořadí na řadě středověk krokem Z (docs/plany/stredovek.md › Zadání Z). Odkazy na docs/plany/uklid-v1.md jinde v repozitáři (grep, mimo docs/archiv/) přepiš na archiv. Kontroly: npx vitest run tests/data/skilly.test.ts zelený, každá cesta v souborech změněných v Uzavření existuje. Commit česky.

4. Do Projektu Claude (Projects › project_write) docs/plan.md a docs/plan-vetve.md; docs/plany/uklid-v1.md z Projektu smaž jen po mém souhlasu z bodu 1. Do účtu nic kromě karet, na GitHub nic.

Pak se zastav a napiš mi, co se změnilo, kde jsi váhal, otázky (jestli nějaké jsou) a celé Zadání Z z docs/plany/stredovek.md s modelem a úsilím.
```
