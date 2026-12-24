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

- **Jeden výřez pro všechna období:** od Athén po Luo-jang, 20–125° v. d. a 5–50° s. š. Student hned vidí, jak daleko od Řecka to je. Na telefonu tentýž výřez na výšku kratší, místa v seznamu pod ním.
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

Je to návrh; rozhodne autor. Příznak `hlavni` se pro ně použít nedá: test povoluje nejvýš sedm hlavních postav na období (Řecko jich má šest) a hlavní nesmí být jen medailonek. Krok K1 proto přidá samostatný příznak `okno: hlavni`. V okně i na stránkách tradic pak dostanou velkou kartu, ostatní menší pod nadpisem Další lidé. Šestice Řeků se nezmění.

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
| K1 | Vložená mapka, oddíl Mezitím jinde, příznak `okno`, kresba Rozeber vůz (zatím v dílně) | Opus 5.5 · high se skillem `atlas-komponenta` | na řadě |
| T1 | Buddhismus, okno období 1 a 2, data, hlas na otázce 5, revize | Opus 5.5 · high se skilly `atlas-psani`, `atlas-data`, `atlas-cesta` | čeká |
| T2 | Čínská tradice, medailonky Konfucia a schválených, revize | jako T1 | čeká |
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

   Odpověď:
2. **Koho z okna mají studenti opravdu znát?** Doporučuji Buddhu a Konfucia.

   Odpověď:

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
