# Okno do Asie

Větev `jinde-asie` (z `main`, b10eed1), worktree `.claude/worktrees/jinde-asie`. Založeno 24. 12. 2026, autor na kartičce vybral „Antika a Asie naráz“. Podklady: `docs/podklady/jinde-asie.md`. Odkud úkol pochází: `docs/plany/stredovek.md`, řádek `jinde-asie`.

**Proč teď.** Když Sókratés chodil po Athénách, učil v Indii Buddha a v Číně se předávala Konfuciova slova. Atlas o tom má tři věty. Buddhismus, čínská tradice a hinduismus navíc patří do úvodu do religionistiky a stránku zatím nemají.

## Co okno ukáže

Okno není další období ani vlastní svět. Je to **průhled z doby, ve které student právě je**: co ve stejném čase řešili lidé v Asii a na kterou jeho otázku odpovídali jinak.

**Kde stojí**

1. **Na stránce období**, v oddílu Mezitím jinde (dnes dvě věty): mapka, krátká scéna, jedna věc k vyzkoušení a odkaz dál.
2. **Na třech stránkách náboženství:** `/nabozenstvi/buddhismus/`, `/nabozenstvi/cinska-tradice/`, `/nabozenstvi/hinduismus/`. Tam je celý příběh.
3. **V Mapě a čase**, kde karta „Mezitím v Číně“ už funguje. Přibude v ní jen odkaz na okno.

Vlastní stránku „Asie“ okno nemá. Byla by to zastávka navíc mezi otázkou a příběhem.

| Období | Scéna v okně | Co student udělá | Kam vede |
| --- | --- | --- | --- |
| 1 Řecko | Otrávený šíp (Buddha, vrstevník Sókrata) | vybere, na kterou otázku by raněný opravdu potřeboval odpověď | Buddhismus, Konfucius |
| 2 Helenismus a Řím | Řecký král Milinda se ptá mnicha; Ašókův nápis se jmény řeckých králů | tipne, co je vůz: kola, náprava, nebo všechno dohromady? | kresba Rozeber vůz na stránce Buddhismus, Čuang-c’ |
| 3 Středověk | Deset dětí se po přebrodění řeky nemůže dopočítat (Šankara) | spočítá je sám a taky vynechá jedno | Hinduismus, Šankara |

## Jak vypadá vložená mapka

- **Jeden výřez pro všechna období:** od Říma a Athén po Luo-jang, asi 10–125° v. d. a 5–50° s. š. (K1 ho rozšířil na západ kvůli Římu). Student hned vidí, jak daleko od Řecka to je. Na telefonu tentýž výřez na výšku kratší, místa v seznamu pod ním.
- **Papír vložený do stránky období**, s okrajem a stínem jako výstřižek. Pole a tečky v barvě doby, ze které se student dívá; Asie nedostane vlastní barvu (pravidlo 1 v `docs/svety.md`: barva znamená dobu).
- **Místa jen ta, o kterých scéna mluví**, nejvýš čtyři a k nim Athény nebo Řím jako kotva. Velké řeky (Indus, Ganga, Žlutá řeka, Jang-c’) a dvě tři krajiny.
- **Jedna spojnice** tam, kde ji pramen má: Ašókův nápis a řečtí králové (období 2), buddhismus z Indie do Číny (období 3). V období 1 žádná, protože o sobě nevěděli.
- **Stavba:** `MiniMapa.astro` s pevným výřezem, statické SVG bez nového ostrovu. Řeky a města napřed ověřit do `docs/podklady/mapa-orientace.md`.

## Kdo je hlavní a kdo navíc

| Člověk | Role v okně | Co si z něj odnést |
| --- | --- | --- |
| **Buddha** | **znát** | První šíp nezastavíš, druhý po sobě střílet nemusíš. |
| **Konfucius** | **znát** | Co sám nechceš, nedělej druhým. A první otázka po neštěstí: stalo se něco lidem? |
| Čuang-c’ | navíc | Odkud víš, co cítí ten druhý? |
| Lao-c’ | navíc | Užitečné bývá i to, co tam není. |
| Šankara | navíc | Při počítání, kdo chybí, nezapomeň na sebe. |

Autor to 24. 12. 2026 potvrdil. Příznak `hlavni` se pro ně použít nedá: test povoluje nejvýš sedm hlavních postav na období (Řecko jich má šest) a hlavní nesmí být jen medailonek. Krok K1 proto přidá samostatný příznak `okno: hlavni`. V okně i na stránkách tradic pak dostanou velkou kartu, ostatní menší pod nadpisem Další lidé. Šestice Řeků se nezmění.

## Tři stránky

| Stránka | Scéna | Oddíly | Aktivita | Co si student odnese |
| --- | --- | --- | --- | --- |
| **Buddhismus** (období 1) | Princ se třemi paláci si uvědomí, že taky zestárne | Dva šípy; Čtyři pravdy jako u lékaře; Kdo je Nágaséna?; Král, který litoval; Kudy se to šířilo | kresba **Rozeber vůz** (nová) a Roztřiď „první, nebo druhý šíp?“ | Bolest a to, co k ní přidám, jsou dvě věci. |
| **Čínská tradice** (období 1 a 2) | Hoří stáj a Mistr se ptá na lidi | Co je ohled; Otec a ovce; Starý mistr a prázdno v nádobě; Motýl; Radost ryb | **Spor** Konfucius × Euthyfrón se **Změň jednu věc**, Dialog na mostě (hotový blok) | Věrnost a poctivost se můžou srazit a musíš vědět, kde je hranice. |
| **Hinduismus** (období 3) | Sůl ve vodě | Védy a otázka, na kterou nezná odpověď ani bůh; Karma je čin; Já a svět; Kasty; Hinduismus dnes | Odkryj: pokus se solí po krocích, dá se udělat doma | Že něco nevidíš, neznamená, že to tam není. |

**Vedle toho:** hlas Buddhy na otázce 5 (Kdo vlastně jsem?), jen když bude v datech; medailonky Konfucia, Šankary a schválených lidí; odkaz z cesty 2 (Théseova loď) na Rozeber vůz.

**Rozeber vůz.** Student odebírá z vozu kola, nápravu, oj a korbu a po každém kusu řekne, jestli je to pořád vůz. Pak totéž zkusí se sebou: jméno, tělo, vzpomínky, povaha. Od Théseovy lodi se liší tím, že se nic nevyměňuje. Ptá se, jestli kromě částí a jména ještě něco je.

## Kroky

Každá třetina se dá schválit a sloučit sama.

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6N | Tenhle plán a podklady | Opus 5.5 · high se skilly `atlas-obdobi` a `atlas-overeni` | hotovo 24. 12. 2026 |
| K1 | Vložená mapka, oddíl Mezitím jinde, příznak `okno`, kresba Rozeber vůz (zatím v dílně) | Opus 5.5 · high se skillem `atlas-komponenta` | hotovo 24. 12. 2026 |
| T1 | Buddhismus, okno období 1 a 2, data, hlas na otázce 5, revize | Opus 5.5 · high se skilly `atlas-psani`, `atlas-data`, `atlas-cesta` | hotovo 24. 12. 2026 |
| T2 | Čínská tradice, medailonky Konfucia, Čuang-c’a a Lao-c’, revize | Opus 5.6 · high, v Claude Code | **na řadě** |
| T3 | Hinduismus, Šankara, okno období 3, revize | jako T1 | čeká |
| R | Revize celé větve očima věřícího i nevěřícího, celé `npm test` | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| Uzavření | Architektura, plány, archiv, poučení do skillů; sloučení jen po souhlasu | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí.** Mapka a kresba jdou před texty, aby se psalo kolem hotové věci. Buddhismus je první, protože má nejsilnější příběhy a nejvíc vazeb na hotový atlas (Sókratés, stoikové, Théseova loď). Hinduismus je poslední, protože patří ke středověku a má nejcitlivější místa.

## Hranice

- Atlas o pravdivosti náboženství nerozhoduje (otázka 9). Zrození a karma jsou „podle hinduistů“ a „podle buddhistů“.
- **Ovce a rodina:** aktivita musí mít případ, kdy otec někomu ublížil, a říct, že o tom se mluvit má. Příběh nesmí radit k mlčení.
- **Bubnování na mísu** jen s větou, že Čuang-c’ napřed truchlil.
- Stoikové a dva šípy jsou podobná myšlenka, ne vliv. Vliv tvrdit jen tam, kde ho má pramen.
- Obrázky se nestahují bez souhlasu. Okno se bez nich obejde.
- Filmy ne (rozhodnutí 9. 12. 2026).

## Při sloučení

Souběžně běží `antika-dluh`. Obě větve sahají na `lide.yaml`, `vztahy.yaml`, `zdroje.yaml`, `src/lib/kresby.ts`, dílnu bloků a počty v testech. Kdo se slučuje druhý, převezme nejdřív `main`. Do cizího worktree nesahat.

## Nad čím jsem váhal

- **Vlastní stránka Asie, nebo okno v období.** Vyhrálo okno: student ho potká tam, kde čte o Sókratovi. Kdyby se později přidala Afrika nebo Amerika, dá se to změnit.
- **Kam s Buddhou v čase.** Novější bádání klade jeho smrt kolem roku 405 př. n. l., takže je to vrstevník Sókrata. Starší knihy ho dávají o osmdesát let dřív.
- **Která scéna otevře okno období 1.** Druhý šíp je užitečnější pro život, otrávený šíp se ale líp vypráví a je krátký. Druhý šíp proto nese stránku Buddhismus.
- **Konfucius a ovce.** Příběh jde proti tomu, co se učí o svědectví, a právě proto student začne přemýšlet. Hranice je výš.

## Co zůstává na později

- Wang Jang-ming v období 4 (plán renesance už s ním počítá). Okno je na něj připravené.
- Cesta o jáství napříč tradicemi (Buddha, Descartes, Hume) až s obdobím 5.
- České překlady pramenů: krok T zkusí nahradit vlastní převody tištěným zněním.

## Co rozhodnout před texty

Autor dostal obě otázky na kartičkách 24. 12. 2026. Krok K1 na nich nestojí. **Prázdná odpověď u otázky 1 souhlas není.**

1. **Nové osoby v datech: Buddha, Čuang-c’, Lao-c’?** Doporučuji Buddhu a Čuang-c’a. Lao-c’ zůstane příběhem a knihou na stránce čínské tradice, protože se neví jistě, jestli žil.

   Odpověď: Všechny tři, i Lao-c’ (24. 12. 2026). Lao-c’ jen s tradičním datem a text řekne, že není jisté, že žil.
2. **Koho z okna mají studenti opravdu znát?** Doporučuji Buddhu a Konfucia.

   Odpověď: Buddhu a Konfucia (24. 12. 2026).

## Po K1

Hotové je všechno, na čem budou stát texty. **Na stránkách období se zatím nic nezměnilo:** okno se ukáže, až vznikne jeho soubor. Ukázka všech tří oken a kresby je v dílně `/dilna/okno-jinde/`, kresba sama i na `/dilna/bloky/`.

- **Okno** je soubor `src/content/okna/<období>.mdx`, vzor `_vzor.mdx`. Jména: `pocatky-a-klasicke-recko`, `helenismus-a-rim`, `stredovek`. Pole hlídá `OknoJinde` v `src/lib/stranky-schema.ts`.
- **Odkaz bez hotové stránky** píš bez `href`: ukáže se jako „připravujeme“. Až stránka náboženství vznikne, `href` doplň.
- **Mapka** má místa z `mista.yaml`: Lumbiní, Bódhgaja, Sárnáth, Pátaliputra, Ságala, Kaladi, Luo-jang; Zou a Lu tam už byly. Meng chybí schválně.
- **Příznak `okno: hlavni`** je ve schématu a nemá ho nikdo. Čeká na odpověď 2.
- **Rozeber vůz** (`<RozeberVuz />`) stojí zatím jen v dílně. Až ho dostane stránka, přidej ho i do náhledů (`scripts/nahledy-kreseb.mjs`), když ho bude potřebovat herna.
- **Bloky uvnitř okna** nejsou zastavení v přípravě hodiny. Kdyby to učitel chtěl, je to samostatný úkol.
- **Texty v dílně jsou ukázkové.** Do okna je nepřebírej bez kontroly podle podkladů.
- **Testy, které se s texty změní:** `tests/e2e/nove-stranky.spec.ts` čeká staré dvě věty (`.jinde`) na období 1 a 3 a žádné na období 2. `tests/e2e/okno-jinde.spec.ts` se přizpůsobí sám.

**Nad čím jsem váhal.** Jestli má kresba rozhovor krále s mnichem ukázat hned: nemá, student by jen opsal odpověď. Jestli dát do pohledu Ty jen Nágasénu: nedal, bez Šankary by atlas vypadal, že buddhistům dává za pravdu.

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

## Po T1

Hotovo 24. 12. 2026:

- **Data:** `buddha` v období 1 (`okno: hlavni`, bez medailonku), `konfucius` má `okno: hlavni`. Medailonek Buddha dostane, až bude mít vztah: Šankarovu polemiku přidá T3.
- **Stránka** `/nabozenstvi/buddhismus/` (pořadí 4, období 1 a 2) s Roztřiď `buddhismus-dva-sipy` a kresbou `rozeber-vuz`. Schéma náboženství má nové volitelné pole `zdroje` pro prameny, které nenese citát, blok ani místo.
- **Okna** období 1 (Otrávený šíp) a 2 (Král a vůz). Volby v oknech se neukládají do deníku.
- **Kdo nemá vlastní stránku,** vede v okně a u hlasu velké otázky na stránku své tradice (`adresaNeboTradice` v `src/lib/stranky-osob.ts`). Konfucius v T2 dostane medailonek sám od sebe, stačí `medailonek: true`.
- **Otázka 5** má devátý hlas (Buddha), cesta 2 vede v posledním kroku na kresbu vozu.
- **Mapa a čas:** nadpis karty je společný (Mezitím v Asii, když žijí Konfucius i Buddha) a odkaz Co se tam dělo vede na okno období. Středověk ho dostane sám, až vznikne jeho okno.

Nad čím jsem váhal:

- Přirovnání k lékaři je až od pozdějších buddhistů. Nadpis zůstal, text to říká.
- Lítost krále Ašóky má na stránce i druhou stranu (hrozba lesním lidem). Bez ní by z něj byl svatý.
- Pyrrhón a Indie jen „vypráví se“. Podobnost myšlenek okno netvrdí.
- Volba v okně 1 neříká, co by odpověděl Buddha. Vazba se ptá jen na raněného.

Ověření: vitest 2 232 prošlo. Celá sada v prohlížeči (1 307) prošla až na tři testy; po opravě prošly i ty. Snímek `hra-serad-1440-noc` je o jeden pixel vyšší, protože okno posunulo hru na stránce níž. Přegenerovaný je jen pro Mac; při sloučení může na GitHubu chtít totéž snímek pro Linux.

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
