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
