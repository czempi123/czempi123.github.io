# Celek 15: provedená zadání

Zadání kroků celku 15, které už proběhly, přesunutá z `docs/archiv/plany/celek-15.md`.

## Zadání Sloučení 2

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až bude celek 14 uzavřený a sloučený do hlavní větve. Dřív K3 nejde.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: Sloučení 2 celku 15, hlavní větev do celek-15 po uzavření celku 14.

0. git status čistý, git log main ukazuje sloučený a uzavřený celek 14 (cesta 36, islám, falsafa, Avicenna, Averroes, Maimonides). Přečti CLAUDE.md, v docs/plany/celek-15.md tabulku kroků, Po P8 a Co rozhodnout po P8; v docs/plany/celek-15-po-krocich.md Po Sloučení 1.
1. git merge main do celek-15. Konflikty čekám v seznamech, kam obě větve přidaly své: src/components/bloky/index.ts a dílna bloků (Cesta knihy, Minuta × Porota), src/lib/bloky-schema.ts (union Blok; ZmenJednuVec má z P8 pole ukladat), src/lib/denik.ts, src/lib/zaver.ts a content.config.ts (druhy závěru: dopis z cesty 36 i prohlaseni z cesty 11), src/data/lide.yaml (smery, otazky), zdroje.yaml (citáty a připsání), mista.yaml, udalosti.yaml, docs/rozhodnuti.md a docs/podklady/k-overeni.md. Spoj obě strany, nic nezahazuj. V testech sečti počty obou větví: tests/data/data.test.ts (počet připsání), tests/data/stranky.test.ts (směry se stránkou: falsafa i scholastika), tests/data/osa-hlasu.test.ts (řádky, když celek 14 přidal hlasy na otázku 2), tests/e2e/domu.spec.ts (zbývá N cest: o jednu méně než v každé větvi zvlášť), otazka.spec, stranky-osob.spec, hodina.spec, nove-stranky.spec (křesťanství, islám, středověk).
2. npm run build a celé npm test po třetinách (awk 'NR%3==k', pole v zsh, volný PW_PORT přes lsof, PW_BEZ_BUILDU=1), stav po každé třetině. Opravy jen toho, co rozbilo sloučení. Co padá jen pod zátěží, pusť samotné.
3. Do plánu Po Sloučení 2, v tabulce hotovo s datem, Zadání K3 (Opus 5.5 · high, skilly atlas-komponenta a atlas-psani); Po P8 a Co rozhodnout po P8 přesuň do celek-15-po-krocich.md, Zadání Sloučení 2 do celek-15-zadani.md. Commit sloučení česky. Na GitHub nic neposílej.
4. Napiš mi krátce, co se sloučilo, co padalo a jak jsi to spravil, a hotové zadání K3 s modelem a úsilím.
```

## Zadání P8

Opus 5.5 · high (xhigh při zaseknutí), skilly `atlas-cesta` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok P8 celku 15 (cesta 11 „Smím neposlechnout, když mi to zakazuje svědomí?“, směr scholastika, hlasy Husa a Héloïsy na otázce 2, stránka období a list pro učitele) se skilly atlas-cesta a atlas-psani. Čti jen to, co krok potřebuje.

0. git status čistý. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md, skilly atlas-cesta (s referencemi aktivity.md a citlive-tema.md) a atlas-psani; skill atlas-osobnost jen references/smer.md pro scholastiku. V docs/plany/celek-15.md tabulku kroků, oddíl Cesta 11, Hlasy, Kurikulum a Po P7b; v docs/plany/celek-15-po-krocich.md Po K1 (Porota) a Po P7a (co P8 dluží Husovi). Z podkladů docs/podklady/celek-15.md oddíly a, b, e (Spor) a Rozpory, docs/podklady/celek-15-data.md oddíly f až h a docs/podklady/celek-15-navrh.md oddíly j, k, l (Směr scholastika), n a o. Vzor cesty: src/content/cesty/muze-rozum-dokazat-boha.mdx a její kroky; Porota v dílně (/dilna/bloky/#h-porota, src/content/bloky/kostnice.yaml).
1. Cesta 11 podle oddílu k: vstup Kostnice 1415 s prvním činem do 120 slov, případ na brigádě (trenér nebo šéf, bez party), Porota „Má Hus odvolat?“ z kostnice.yaml (bez kOvereni, prameny z P7a), Spor Abelárd × Tomáš „Stačí jednat podle svědomí?“ v nejsilnější verzi obou (portrét ho nemá; jen kapitola 04 portrétu na něj pak odkáže), Páry s dnešními situacemi (sluhu s mečem už má portrét v Změň jednu věc, v Párech ho nahraď), Pravý, nebo podvržený? s Husovými citáty, krok 7 citlivý (Volba bez psaní, ukladat: false), závěr jinou formou než cesty 10, 12, 9 a 36. Úvod a závěr naposledy. Upálení jen jednou větou ve výsledku Poroty.
2. Odkazy na cestu 11: v hus.mdx kapitola Glejt a Kam dál (dluh z P7a), v abelard-a-heloisa.mdx kapitola 04 („Jak mu o sto let později odpověděl Tomáš, najdeš v cestě…“) a Kam dál; tomas-akvinsky.mdx Kam dál.
3. Hlasy na otázce 2: Hus a Héloïsa (otazky: [2] v lide.yaml u obou), Héloïsa s citátem heloisa-srdce, který už je v zdroje.yaml; každá možnost případu „Vrátíš mu ho?“ má zastánce. npx vite-node scripts/osa-hlasu-rady.ts vypiš rozvržení osy a ověř ji na 390 px.
4. Směr scholastika src/content/smery/scholastika.mdx podle references/smer.md a oddílu l: metoda otázky, námitek a odpovědi (navazuje na Článek), Ano a ne (citát abelard-pochybovani už je), univerzity; lidé Anselm, Abelárd, Tomáš, Ockham; neopakuj scény jejich stránek. Odstavec stránky období k otázce 2 a Kam dál. List pro učitele ucitel/celek-15.md (třída věřících i nevěřících, student, jehož svědomí jde proti rodičům, porota celé třídy).
5. npm run build, dotčené testy (cesta, pruchod, otazka, stranky-osob, hodina, domu, nove-stranky, prohlidka, porota, doba-odkazy) a celé npm test po třetinách (awk 'NR%3==k', pole v zsh, volný PW_PORT přes lsof, PW_BEZ_BUILDU=1) se stavem po každé třetině; nové hlasy mění počty v otazka.spec, stranky-osob.spec, hodina.spec a domu.spec. Co padá jen pod zátěží, pusť samotné.
6. Snímky cesty (scripts/snimky-cesta.mjs), Poroty, Sporu, osy hlasů otázky 2 a scholastiky na 390 a 1440 px ve světlém i tmavém režimu; prohlédni je.
7. Do plánu Po P8, Co rozhodnout po P8 jen když je co, tabulka P8 hotovo s datem a Zadání Sloučení 2 (běží až po uzavření celku 14; dřív K3 nejde); Po P7b do celek-15-po-krocich.md, Zadání P8 do celek-15-zadani.md. Zápis do docs/rozhodnuti.md. Commit v celek-15 česky, soubory jménem. Na GitHub nic neposílej.
8. Zastav se a napiš mi krátce, co přibylo, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové další zadání s modelem a úsilím.
```

## Zadání P7b

Opus 5.5 · high, skilly `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok P7b celku 15 (společný portrét Petra Abelárda a Héloïsy jako dopisy) se skilly atlas-osobnost a atlas-psani. Čti jen to, co krok potřebuje.

0. git status čistý. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md, skilly atlas-osobnost a atlas-psani a reference pro portrét. V docs/plany/celek-15.md tabulku kroků, Po P7a a Co rozhodnout po P7a (prázdná odpověď = souhlas); v docs/plany/celek-15-po-krocich.md Po K2 (Pro P7b). Z podkladů docs/podklady/celek-15.md oddíly c (Abelárd) a d (Héloïsa) a docs/podklady/celek-15-navrh.md oddíl l (Společný portrét jako dopisy). Vzor: src/content/osobnosti/krates-a-hipparchia.mdx a dílna /dilna/spolecny-portret/.
1. Portrét src/content/osobnosti/abelard-a-heloisa.mdx: osoba abelard, dalsi [heloisa], rovnocenni true; šest kapitol jako dopisy, po třech od každého (první od Abelárda s adresat „příteli“: Příběh mých útrap). Héloïsa jako plný hlas se svou etikou úmyslu (soudí podle srdce i sebe; kdo se vdává pro majetek, chce věci, ne člověka), ne jako Abelárdova žačka. Bloky v kapitolách podle pravidla pestrosti 11. Kdo žil dřív? ne. Spor Abelárd × Tomáš a Kostnici nech cestě 11 (P8). Obraz abelard-heloisa-ruze podle Co rozhodnout po P7a bod 2. Citáty jen ze zdroje.yaml; chybějící přidej s dílem, místem a vlastním převodem z latiny podle podkladů. Odkazy na portrét: Kam dál Husa, křesťanství, Tomáš.
2. Do STRANKY v tests/e2e/prohlidka.spec.ts přidej portrét; v nove-stranky.spec.ts u křesťanství počet odkazů 7 → 9 s kotvami #abelard a #heloisa. npm run build, pak dotčené testy (spolecny-portret, dvojice-portret, prohlidka, nove-stranky, doba-odkazy, mini-mapa, stranky-osob, medailonky, osobnosti.test) a celé npm test po třetinách (awk 'NR%3==k', pole v zsh, volný PW_PORT přes lsof, PW_BEZ_BUILDU=1) se stavem po každé třetině. Co padá jen pod zátěží, pusť samotné.
3. Snímky portrétu 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs, náhled npx astro preview na volném portu) a mapa Kde žili na 390 px; prohlédni je.
4. Do plánu Po P7b, Co rozhodnout po P7b jen když je co, tabulka P7b hotovo s datem a Zadání P8; Po P7a a Co rozhodnout po P7a přesuň do celek-15-po-krocich.md, Zadání P7b do celek-15-zadani.md. Zápis do docs/rozhodnuti.md. Commit v celek-15 česky, soubory jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co přibylo, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání P8 s modelem a úsilím.
```

## Zadání P7a

Opus 5.5 · high, skilly `atlas-data`, `atlas-osobnost` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s kroky celku 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok P7a celku 15 (tři lidé do dat a profil Jana Husa) se skilly atlas-data, atlas-osobnost a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status čistý. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-data, atlas-osobnost a atlas-psani a reference, které pro data a profil jmenují; v docs/plany/celek-15.md tabulku kroků, Co rozhodnout před prvním krokem (odpověď 6), Co rozhodnout po P6 (prázdná odpověď = souhlas s doporučením), Po K2 (Pro P7a) a Po Sloučení 1. Z podkladů: docs/podklady/celek-15-data.md oddíly h a i, docs/podklady/celek-15.md oddíly a až d a docs/podklady/celek-15-navrh.md oddíly l (Profil Jana Husa) a m (Obrázky). Vzor profilu: src/content/osobnosti/ockham.mdx, jen části, které potřebuješ.
1. Data podle oddílu i: Hus, Abelárd a Héloïsa do src/data/lide.yaml (Abelárd a Héloïsa hloubka portret, nabozenstvi: [krestanstvi]), místa s rolí a časem do mista.yaml (Paříž tam už je; ostatní s ověřenými souřadnicemi a tvarem kde), vztahy do vztahy.yaml, prameny a citáty s dílem, místem a překladem do zdroje.yaml, kotva Kostnický koncil 1414–1418 a události ze životů do udalosti.yaml. Sens v datech 1141 (bod 5 po P6).
2. Hned po přidání lidí npm run build a celé npm test po třetinách (seznam e2e souborů přes awk 'NR%3==k', v zsh rozděl seznam do pole, PW_PORT na volném portu přes lsof, PW_BEZ_BUILDU=1), stav po každé třetině. Kde něco porovnává adresu osoby s adresou stránky, použij bezKotvy (Po K2). Pak smaž src/lib/dilna-dvojice.ts a ukázková data z dílny společného portrétu (dvojiceDilny → osoba()) a pusť znovu tests/data/dvojice-portret.test.ts a tests/e2e/spolecny-portret.spec.ts. Co padá jen pod zátěží (celek13-profily.spec.ts:93, spor-reflexe.spec.ts:77) nebo jen na Macu (video-390-den), pusť samotné.
3. Obrázky (souhlas z odpovědi 6 a bodu 1 po P6): kázající Hus do hlavičky profilu (když se nenajde, hlavička bez obrázku), upálení z Richentalovy kroniky jen do textu o Kostnici, Abelárd a Héloïsa z Románu o růži pro portrét (P7b). Každý se zdrojem a licencí ověřenou na stránce souboru; nic jiného nestahuj.
4. Profil Jana Husa src/content/osobnosti/hus.mdx podle skillu atlas-osobnost a oddílu l: scéna, velké myšlenky s vlastním pokusem, Zkus to žít; Kostnice kratší s odkazem na cestu 11 (celou ji vypráví P8). Staročeské znění Výkladu a listu z 10. 6. 1415 ověř v Novotného nebo Daňhelkově edici; kde to nejde, citát podle podkladů s údajem o překladu. Odkazy z křesťanství na Husa. Text projdi skillem atlas-psani.
5. Snímky profilu 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs) a mapa dílny společného portrétu na 390 px se skutečnými místy; prohlédni je. Dotčené testy znovu.
6. Do plánu oddíl Po P7a (hotovo, nad čím jsi váhal, co šlo jinak), Co rozhodnout po P7a jen když je co, tabulka kroků P7a hotovo s datem a Zadání P7b. Commit v celek-15 česky, soubory jménem. Na GitHub nic neposílej.
7. Zastav se a napiš mi krátce, co přibylo, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání P7b s modelem a úsilím.
```

## Zadání Sloučení 1

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až bude celek 13 sloučený do hlavní větve a K1 i K2 commitnuté.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Git, npm a testy přes Desktop Commander. Úkol: Sloučení 1 celku 15, hlavní větev do celek-15 po uzavření celku 13.

0. git status čistý (K1 i K2 commitnuté), git log main ukazuje sloučený celek 13. Přečti CLAUDE.md, v docs/plany/celek-15.md tabulku kroků a oddíly Po K1 a Po K2.
1. git merge main do celek-15. Konflikty čekám nejvýš v src/components/bloky/index.ts, src/pages/dilna/bloky/index.mdx (importy a oddíly dílny: nech oba bloky, Článek i Porotu), src/lib/bloky-schema.ts (union Blok), src/lib/denik.ts (druhy bloků), tests/data/bloky.test.ts (seznam druhů) a playwright.config.ts (PW_PORT je v obou stejný). Ze šablony společného portrétu (K2) možná v src/components/osobnost/ (Kapitola, DobaALide, StrankaProfilu, MiniMapa), src/lib/osobnost-schema.ts a src/lib/adresa-osoby.ts, když je změnil portrét Tomáše. Spoj obě strany, nic nezahazuj; po sloučení musí projít tests/data/dvojice-portret.test.ts a tests/e2e/spolecny-portret.spec.ts. Když main přinese Paříž do mista.yaml, dílna společného portrétu si ji vezme sama.
2. npm run build a celé npm test po dávkách (awk na seznam e2e souborů, PW_PORT na volném portu přes lsof), se stavem po každé dávce. Opravy jen toho, co rozbilo sloučení.
3. Do plánu oddíl Po Sloučení 1 a v tabulce hotovo s datem. Commit sloučení česky. Na GitHub nic neposílej.
4. Napiš mi krátce, co se sloučilo, co padalo a jak jsi to spravil, a hotové zadání P7a (je v plánu v tabulce kroků) s modelem a úsilím.
```

## Zadání K1

Opus 5.5 · high (xhigh při zaseknutí), skill `atlas-komponenta`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s K2 a s kroky celků 13 a 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a worktree celek-13 a celek-14 patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok K1 celku 15, nový blok Porota, se skillem atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, v docs/plany/celek-15.md tabulku kroků, Po P6 a Co rozhodnout po P6 a z docs/podklady/celek-15-data.md oddíl f (data Poroty). Jako vzor bloku s volbou a deníkem stačí jeden hotový blok (Volba nebo Spor) a jeho test.
1. Blok Porota (Svelte ostrov, data v YAML ze schématu): otázka a dvě možnosti, svědectví žaloby a obhajoby po jednom (kdo, text, pramen v rozbalení), hlas před prvním svědectvím a po každém, změna hlasu vidět jako stopa (bez známkování), bez časovače. Na konci výsledek a proč; volitelně „kdo by hlasoval jako ty“ jen ze zastánců v datech (žádné vymyšlené statistiky). Uložení do deníku (první a poslední hlas). Znovupoužitelný: jiný soud je jen jiný YAML.
2. Dílna s instancí kostnice z oddílu f a s druhou ukázkovou instancí (Sókratés, Obrana, tři svědectví), ať je vidět, že blok není jen pro Husa. Texty jsou pracovní, napíše je P8.
3. Přístupnost: celé ovládání klávesnicí, čtečka oznámí změnu hlasu a výsledek, zmenšený pohyb. Testy v Playwrightu (jen dotčené; PW_PORT na volném portu, lsof), snímky 390 a 1440 px ve světlém i tmavém režimu přes scripts/snimky-prvek.mjs; prohlédni je.
4. Do plánu oddíl Po K1 (co je hotové, nad čím jsi váhal, co šlo jinak), tabulka kroků K1 hotovo s datem. Commit v celek-15 česky a stručně, soubory přidávej jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co blok umí, odkaz na snímky a co je k rozhodnutí (jako kartičky), a hotové zadání dalšího kroku s modelem a úsilím.
```

## Zadání K2

Opus 5.5 · high, skill `atlas-komponenta`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas). Může běžet souběžně s K1; s K1 se potká nejvýš v `src/components/bloky/index.ts` a v testech dílny, commitujte soubory jménem.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a worktree celek-13 a celek-14 patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Souběžně může běžet K1 (blok Porota) ve stejném worktree: necommituj jeho soubory a přidávej jen své jménem. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander. Úkol: krok K2 celku 15, šablona společného portrétu dvou osob, se skillem atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit).

0. git status (cizí necommitnuté soubory K1 nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-komponenta a jeho reference, v docs/plany/celek-15.md tabulku kroků, Po P6 a Co rozhodnout po P6 a z docs/podklady/celek-15-navrh.md oddíl l (Společný portrét jako dopisy). Vzor: šablona portrétu jedné osoby (jedna hotová stránka portrétu, jen části, které potřebuješ) a skills/atlas-cesta/references/aktivity.md › pravidlo pestrosti 11.
1. Šablona společného portrétu: hlavička se dvěma jmény a daty, dva životy na mapě, Dva životy s jedním párem, kapitoly jako dopisy (hlavička „kdo komu“, střídání hlasů, oba hlasy rovnocenné), kotvy #abelard a #heloisa, odkazy z hlasů a z dat obou osob (stránka osoby jedné z dvojice vede na společnou stránku s kotvou). Héloïsa ani Abelárd nesmějí být v šabloně „hlavní“ a „vedlejší“.
2. Abelárd a Héloïsa v datech ještě nejsou (přijdou v P7a): dílna s ukázkovými daty dvou osob, bez textu portrétu. Navrhni, jak šablona pozná dvojici z dat (např. pole v lide.yaml), a zapiš to do Po K2 pro P7a.
3. Přístupnost, klávesnice, zmenšený pohyb. Testy v Playwrightu (jen dotčené; PW_PORT na volném portu), snímky 390 a 1440 px ve světlém i tmavém režimu (scripts/snimky-listy.mjs nebo snimky-prvek.mjs); prohlédni je.
4. Do plánu oddíl Po K2, tabulka kroků K2 hotovo s datem. Commit v celek-15 česky a stručně, soubory jménem. Na GitHub nic neposílej.
5. Zastav se a napiš mi krátce, co šablona umí, odkaz na snímky, co je k rozhodnutí (jako kartičky) a hotové zadání dalšího kroku s modelem a úsilím (Sloučení 1 čeká na uzavření celku 13).
```

## Zadání P6

Opus 5.5 · high s vyhledáváním. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až vyplníš odpovědi; může běžet souběžně s kroky celků 13 a 14.

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie /Users/vojtechczempka/Atlas je na main a worktree .claude/worktrees/celek-13 a celek-14 patří celkům 13 a 14: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git a commit přes Desktop Commander (zsh na Macu). Webové prameny (SEP, Britannica, ...) stahuj přes curl v Desktop Commanderu do /tmp. Úkol: krok P6 celku 15, podklady se skillem atlas-overeni. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. Ve worktree git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skill atlas-overeni a jeho reference, z docs/plany/celek-15.md body 1 až 6 s mými odpověďmi a toto zadání, z docs/plany/stredovek-obsah.md oddíly 2 (řádky Hus, Abelárd a Héloïsa), 3 (celek 15), 4 (otázka 2), 5, 7 (Scholastika, Tvoje středověk) a 8. Když odpovědi v repozitáři nejsou, vezmi je z projektu (celek-15/celek-15.md). Vzor podkladového listu: jen tabulka obsahu a jeden oddíl z docs/podklady/celek-11.md.

1. Podkladový list docs/podklady/celek-15.md (když přeroste 35 kB, rozděl ho podle oddílů jako celek 14: -data.md, -navrh.md). Ověř se zdroji, s českým překladem a místem v díle (český překlad dohledej; kde není, přelož sám a napiš to):
   a) Hus: data, místa s rolí a časem (Husinec, Praha, Kozí Hrádek, Kostnice), glejt a uvěznění, slyšení 5., 7. a 8. 6. 1415, proč odmítl odvolat (články, které neučil, by odvolal křivě; ostatní, až mu je vyvrátí Písmo), listy z Kostnice a zpráva Petra z Mladoňovic (přesná místa a český text), 6. 7. 1415; citáty k Pravý, nebo podvržený? („Pravda vítězí“, „Hledej pravdu, slyš pravdu…“: odkud, co je doložené, co připisované); vyjádření Jana Pavla II. 1999.
   b) Koncil: proč žaloba (jednota církve, schizma tří papežů, Wyclif), její nejsilnější verze; jen ověřené.
   c) Abelárd: data a místa (Le Pallet, Paříž, Saint-Denis, Paraclet, Cluny), Příběh mých útrap, Poznej sám sebe (hřích je v souhlasu, ne v činu; příklad s přesným místem), Ano a ne (předmluva), odsouzení v Soissons 1121 a Sens 1141.
   d) Héloïsa: data, místa (Argenteuil, Paraclet), dopisy a její vlastní etika úmyslu, v čem šla jinam než Abelárd; spor o pravost dopisů (jen kde to má dopad na text).
   e) Tomáš: Summa I-II, q. 19, a. 5 a 6 (mylné svědomí zavazuje, ale ne vždy omlouvá), přesné znění a český překlad; nejsilnější verze Sporu Abelárd × Tomáš.
   f) Porota v Kostnici: návrh dat bloku (svědectví žaloby a obhajoby, každé s pramenem, výsledek a proč).
   g) Páry z Ano a ne a etiky úmyslu: situace a pojem, ne pojem a definice.
   h) Hlasy Husa a Héloïsy na otázce 2 (případ „Vrátíš mu ho?“): citát s místem a věta kdo a proč; každá možnost případu má zastánce.
   i) Vztahy se zdrojem a typem (Abelárd a Héloïsa, Augustin → Hus, Augustin → Abelárd, Abelárd → Tomáš jen s oporou); kotva Kostnický koncil 1414–1418 a události ze životů se zdroji.
   j) Současný případ (trenér nebo šéf na brigádě, podle mé odpovědi 2) a nový případ pro Návrat; zastánci odpovědí ze všech Voleb.
   k) Návrh cesty 11 krok po kroku (kostra soud: vstup v Kostnici, Porota, Spor Abelárd × Tomáš, Páry, Pravý, nebo podvržený?, osa hlasů, závěr jinou formou než cesty 10, 12, 9 a 36), kontrola pravidel pestrosti 1, 5, 6 a 7; odlišení od cest 4 a 10.
   l) Návrh profilu Husa (malá aktivita z dat podle pravidla 4), společného portrétu jako dopisů a stránky směru scholastika (lidé, metoda, spor o univerzálie).
   m) Obrázky Husa a dvojice: návrh se zdrojem a licencí (iluminace: Jenský kodex, Richentalova kronika, Román o růži). V P6 nic nestahuj; souhlas se stažením po P6 jsem dal 13. 12. 2026 (odpověď 6), stáhne je P7a.
   n) Odpovědi na sedm otázek kontroly kurikula (skills/atlas-obdobi/references/kontrola-kurikula.md); výstupy RVP G (ZSV i dějepis) dohledej v docs/plany/kurikulum.md.
   o) Čtení očima katolíka, evangelíka i nevěřícího a studenta, jehož svědomí jde proti rodičům: které obrazovky to potřebují a jak; jak mluvit o upálení.
   p) Co z oddílu 8 plánu období platí pro celek 15.

2. Do plánu celku 15 přidej oddíl Po P6 (co je hotové, nad čím jsi váhal, co šlo jinak) a Co rozhodnout po P6 (obrázky, sporné prameny, změny rozpisu). Tabulka kroků: P6 hotovo s datem. Commit v celek-15, česky a stručně. Na GitHub nic neposílej.

3. Pak se zastav a napiš mi krátce, co jsi ověřil, co se nedalo ověřit, co je k rozhodnutí a hotová zadání K1 a K2 s modelem a úsilím.
```

## Zadání K3

Opus 5.5 · high, skilly `atlas-komponenta` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok K3 celku 15 (deník Tvoje středověk) se skilly atlas-komponenta a atlas-psani. Čti jen to, co krok potřebuje.

0. git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md a oba skilly. V docs/plany/celek-15.md tabulku kroků, oddíl Tvoje středověk a Po Sloučení 2; v docs/plany/stredovek-obsah.md oddíl 7 (Tvoje středověk). Vzor: src/pages/denik/antika.astro, src/lib/tvoje-obdobi.ts (TVOJE_ANTIKA), src/components/denik/_katalog-obdobi.ts, src/components/ostrovy/TvojeObdobi.svelte, src/lib/herna/zustalo.ts a zustalo-data.ts, src/components/denik/CoTiZustalo.astro, testy tvoje-antika.spec.ts, co-ti-zustalo.spec.ts a karticky.spec.ts.
1. Stránka /denik/stredovek/ podle Tvoje antika: katalogObdobi([3]), odpovědi po velkých otázkách z pěti cest středověku (10, 12, 9, 36, 11) a myslitelé, kteří to viděli podobně. Texty období vyveď z TVOJE_ANTIKA tak, aby šablona sloužila oběma obdobím (TvojeObdobi.svelte bere větu o ose hlasů z TVOJE_ANTIKA přímo) a hodila se i pro další; antika se nesmí změnit. Chybové hlášky katalogu nesmějí mluvit jen o antice.
2. Závěry cest středověku mají různé formy (věta, odpověď, otázka, dopis, prohlášení; src/lib/zaver.ts › SLOVA_ZAVERU): stránka jim nesmí říkat pravidlo. Bloky s ukladat: false (cesta 11 krok 7, Volba „Jen pro tebe“ v cestě 36) nic neukládají a v přehledu nesmějí po studentovi nic chtít. Porota (kostnice) a Cesta knihy v katalogu zastánců nejsou (blokyZMdx bere Volbu, Spor a Změň jednu věc); posuď, jestli hlas z Poroty do přehledu patří, a rozhodnutí zapiš.
3. Co ti zůstalo? z období 3 (klic co-ti-zustalo/stredovek): ověř, že kvíz má z pojmů, hlasů a kreseb středověku dost otázek na kolo; když ne, řekni kolik chybí a kolo zkrať, nic nevymýšlej mimo hotová data. Kartičky s rozestupem berou otázky středověku stejně jako antiky.
4. Vstupy: Můj deník (src/pages/denik/index.astro, konecObdobi dnes zná jen antiku) a Kam dál stránky středověku (src/pages/obdobi/[obdobi].astro, dnes jen období 2). Student, který má jen antiku, nebo jen středověk, vidí jen to, co k němu patří.
5. Ikony atributů Husa (kazatelna, pulpit), Abelárda (dvě knihy proti sobě, books) a Héloïsy (dopis, letter), schválené autorem 18. 12. 2026: dokresli je podle docs/podklady/atributy.md › Celek 15, dej atributy do lide.yaml a osoby vyřaď z src/lib/cekajici.ts.
6. Texty stránky se skillem atlas-psani: úvod řekne, co tu student najde a co si odnese; věta u Co ti zůstalo? stojí na lidech středověku, ne na antice.
7. Testy: nový tvoje-stredovek.spec.ts podle tvoje-antika.spec.ts (prázdný deník, deník s několika cestami, všech pět cest, klávesnice, 390 a 1440 px, světlý i tmavý režim), stránka do STRANKY v prohlidka.spec.ts, testy antiky beze změny. V nove-stranky.spec.ts se u středověku změní počet odkazů v Kam dál. Snímky 390 a 1440 px ve světlém i tmavém režimu do Claude outputs/stredovek-k3/ a do souborů projektu celek-15/snimky-k3/.
8. npm run build a celé npm test: astro check a sestavení nikdy zároveň; Playwright na dvě poloviny souběžně (--shard=1/2 a 2/2, --workers=2, každá svůj volný PW_PORT přes lsof a svůj --output, PW_BEZ_BUILDU=1), spuštěné odpojeně (perl POSIX::setsid). Co padá jen pod zátěží, pusť samotné.
9. Do plánu Po K3, Co rozhodnout po K3 jen když je co, tabulka K3 hotovo s datem a Zadání R (Opus 5.5 · high, skill atlas-revize, podle řádku R v tabulce); Po Sloučení 2 do celek-15-po-krocich.md, Zadání K3 do celek-15-zadani.md, rozhodnutí do docs/rozhodnuti.md. Commit česky. Na GitHub nic neposílej.
10. Napiš mi krátce, co je hotové, nad čím jsi váhal a co by šlo jinak, přilož snímky a hotové zadání R s modelem a úsilím.
```

## Zadání R

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok R celku 15, revize celku „Smím neposlechnout, když mi to zakazuje svědomí?“. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, skilly atlas-revize a atlas-psani, v docs/plany/celek-15.md tabulku kroků, Obsah větve a Po K3; v docs/plany/celek-15-po-krocich.md Po P8 a Nad čím jsem váhal u Po P7a a Po P7b. Podklady docs/podklady/celek-15*.md čti jen tam, kde ověřuješ konkrétní tvrzení (nejdřív grep -n '^## ').
1. Projdi celek: cesta 11 (8 kroků), profil Jana Husa, společný portrét Abelárda a Héloïsy, směr scholastika, hlasy Husa a Héloïsy na otázce 2, čtyři nové stránky pojmů (svědomí, úmysl, souhlas, nevědomost), odstavec středověku k otázce 2, list ucitel/celek-15.md a deník Tvoje středověk. Pět perspektiv skillu atlas-revize (filozof, historik, student, učitel, uživatel) a Lidský hlas podle atlas-psani.
2. Zvlášť: čtení očima katolíka, evangelíka i nevěřícího (Hus není národní svatý ani kacíř, o kterém je rozhodnuto; koncil nejsou „ti zlí“ a žaloba v Porotě má svůj nejsilnější důvod) a studenta, jehož svědomí jde proti rodičům (kroky 1, 3 a 7, podmínka „někdo, koho máš rád“, zpětné vazby); upálení jen věcně a ne na první obrazovce; Héloïsa jako plný hlas, ne postava Abelárdova příběhu; kontrola kurikula (7 otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) a pravidel pestrosti (skills/atlas-cesta/references/aktivity.md); opakování scén a citátů v celku (nejvýš dvakrát); osa hlasů otázky 2 na 390 px (pět řádků, autor 21. 12. 2026 nechal).
3. Tvoje středověk se všemi pěti cestami (vzorový deník tests/e2e/denik-stredovek.json): čti odstavce Kdo to viděl podobně jako ty tak, jak je student uvidí o týdny později a bez kroku cesty. Věty, které ukazují na něco v kroku (např. „z konce videa“ u Augustina v cestě 10), uprav tak, aby seděly na obou místech. Projdi i Moje filozofie a kvíz Co ti zůstalo? (výpis: npx vite-node scripts/zustalo-vypis.ts stredovek).
4. Prohlídka v prohlížeči: cesta, profil, portrét, scholastika a deník na 390 a 1440 px ve světlém i tmavém režimu, jen klávesnicí a jednou bez odkrytí bloků. Snímky do Claude outputs/c15-r/ (node scripts/staticky-server.mjs na volném portu, ZAKLAD; snimky-cesta.mjs, snimky-tvoje-stredovek.mjs). Playwright s PW_PORT na volném portu (lsof) a PW_BEZ_BUILDU=1 po npm run build; astro check a sestavení nikdy zároveň.
5. Drobnosti oprav rovnou (s dotčenými testy), zásadní nálezy seřaď podle dopadu s návrhem opravy do plánu jako oddíl Po R s „Co rozhodnout po R“ (prázdná odpověď = souhlas s doporučením) a hotové zadání O (Opus 5.5 · high; celé npm test, poučení do referencí skillů). Do zadání O dej i ikony tablets (Anselm), straw (Tomáš) a razor (Ockham), schválené autorem 13. 12. 2026 v celku 13 a dosud nenakreslené (docs/podklady/atributy.md, src/lib/cekajici.ts). Revizi ulož do docs/revize/celek-15-<datum>.md. Tabulka kroků: R hotovo s datem; Zadání R přesuň do docs/plany/celek-15-zadani.md, Po K3 do docs/plany/celek-15-po-krocich.md; plán drž pod 35 kB. Commit v celek-15, česky a stručně. Na GitHub nic neposílej.
6. Pak se zastav a napiš mi krátce, co jsi opravil, nálezy k rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání O s modelem a úsilím.
```
