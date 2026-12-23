# Medailonky středověku

Větev `medailonky-stredovek` (z `main`, d1bc638), worktree `.claude/worktrees/medailonky-stredovek`. Založeno 22. 12. 2026. Podklady: `docs/podklady/medailonky-stredovek.md`. Plán období: `docs/plany/stredovek.md`.

Šest lidí, kteří ve středověku ještě chybí, dostane stránku z dat: Jan Scotus Eriugena, Roger Bacon, Jan Duns Scotus, Mistr Eckhart, Jan Buridan s oslem a Christine de Pizan. Christine k tomu dostane hlas na otázce 8. Vlna uzavírá lidi středověku; zbude jen Šankara (`jinde-asie`).

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Ověřené podklady k šesti lidem, návrh hlasu, tenhle plán | Opus 5.5 · high se skillem `atlas-overeni` | hotovo 22. 12. 2026 |
| D | Data a medailonky: lidé, místa, vztahy, zdroje, citáty | Sonnet 5.5 · medium se skillem `atlas-data` | hotovo 22. 12. 2026 |
| H | Hlas Christine de Pizan na otázce 8, osa hlasů s osmi hlasy, počty v testech | Opus 5.5 · high se skillem `atlas-psani` | hotovo 23. 12. 2026 |
| K | Prvek „Dvě kupy sena“ na Buridanově stránce (autor schválil 22. 12. 2026) | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | hotovo 23. 12. 2026 |
| R + O | Revize očima filozofa, historika, studenta, učitele a uživatele; opravy; celé `npm test` | Opus 5.5 · high se skillem `atlas-revize` | na řadě |
| Uzavření | Schválení autorem, sloučení do hlavní větve, GitHub, archiv | Opus 5.5 · medium | nakonec, jen s výslovným souhlasem |

**Proč v tomhle pořadí.** Hlas i osel potřebují osobu v datech. H a K se dotýkají jiných souborů, ale oba mění testy, proto jdou za sebou. Revize vidí všechno najednou.

**Souběh.** Ve worktree `revize-atlasu` běží nová podoba celého atlasu. Tahle větev mění hlavně data, takže se potkají nejspíš u počtů v testech a v kroku K u stránky medailonku. Kdo se sloučí druhý, srovná konflikty.

## Co si student odnese do života

| Člověk | Myšlenka | Kdy se mu hodí |
| --- | --- | --- |
| Eriugena | Ptej se na důvod, ne na to, kdo to řekl | „Říkal to učitel“, „má to milion zhlédnutí“ |
| Roger Bacon | Co všichni opakují, se dá zkusit | rada, kterou každý přeposílá a nikdo nezkusil |
| Duns Scotus | Nejsi kus z řady a věci mohly být i jinak | srovnávání s ostatními; „to se muselo stát“ |
| Eckhart | Nejdřív jaký jsem, pak co dělám; pomoc má přednost před vlastním zážitkem | seznam úkolů místo člověka; kamarád volá v nevhodnou chvíli |
| Buridan | Odklad je taky volba a má smysl, jen když ještě něco zjišťuješ | výběr školy, dvě stejně dobré možnosti |
| Christine de Pizan | „Nerozumí tomu“ často znamená „nikdo ho to neučil“ | skupinová práce, kde mluví pořád titíž |

## Co jsem v podkladech zjistil

- **Osel není Buridanův.** V jeho spisech není a jméno je doložené až z roku 1597. Buridan psal, že rozhodnutí jde odložit, dokud rozum něco zjišťuje.
- **Cesta do Avignonu** je v jeho výkladu Etiky (III, 1), ale jako názor, který uvádí za druhé. Proto z ní není citát.
- **Eckhartova věta o modlitbě „děkuji“ je podvržená.** Místo ní je pravý citát z Poučných rozhovorů.
- **Baconovo vězení, Eriugenova smrt pod pisátky a Buridan v pytli v Seině** jsou legendy nebo dohady. Na stránky nejdou.
- **Christine nežádala volební právo.** V téže kapitole, ze které je citát, Rozum říká opak. Hlas proto mluví jen o učení.

## Nad čím jsem váhal

- **Duns Scotus a citát o mučení.** Je zapamatovatelný a pravý, ale bez vysvětlení zní krutě. Nechal jsem ho s popiskem, že jde o nadsázku. Když v kroku D nebude působit dobře, stránka obstojí i bez citátu.
- **Eckhart bez směru.** Ke scholastice patří školou, ne kázáním, kvůli kterému ho lidé čtou.
- **Eriugena jen s jedním místem.** Dvůr se stěhoval; vybral jsem Laon jako přibližný.
- **Christine a osm hlasů.** Otázka 8 bude nejplnější v atlasu. Její myšlenka tam ale chybí a jako jediná žena tam otevírá, kdo se vůbec směl učit.
- **Zkrácený citát Christine.** Vypadl konec o „jemnostech umění a věd“, aby se věta vešla do hry Kdo to řekl? Hlas může použít plné znění.

## Co rozhodnout

1. **Buridanův osel: hrát, nebo jen zmínit?** Plán období s prvkem počítá, ale stránka z dat na něj nemá místo a chce krok K navíc. Doporučuji postavit malý prvek. **Odpověď autora 22. 12. 2026: postavit malou hru (krok K).**
2. **Obrázky.** Doporučuji jediný: Christine podává knihu královně (Harley MS 4431, volné dílo, Wikimedia Commons, 1500 × 1159). Stažení potřebuje výslovný souhlas. **Odpověď autora 22. 12. 2026: ano, jen tenhle jeden.** Staženo v kroku D, ostatních pět zůstává bez obrázku.

## Zůstává na později

- Česká stopa Eckharta (generální vikář pro Čechy) pro stránku období nebo Husův profil.
- Christine čte Boëthia do půlnoci: možný odkaz z cesty 12.
- Srovnání citátu Christine s překladem V. Soukupové (Argo 2018).

## Po P6 (22. 12. 2026)

Podklady k šesti lidem jsou ověřené v heslech SEP a IEP a v pramenech; pět citátů má originál a místo. Hlas Christine je navržený. Do skillu `atlas-overeni` přibyl podvržený citát Eckharta. Data, stránky ani obrázky se nezměnily, testy proto neběžely. Neověřené věci jsou v podkladech v posledním oddílu.

## Po D (22. 12. 2026)

Šest lidí je v datech a má stránku `/osobnost/<id>/`: medailonků je teď 41. Přibylo šest míst (Laon, Duns, Erfurt, Štrasburk, Béthune, Benátky), třináct vztahů, patnáct pramenů a pět citátů. Hlavní větev se od založení neposunula, slučovat nebylo co.

**Co se proti podkladům změnilo:**

- **Tambach a Poissy** na mini mapě překrývaly Erfurt a Paříž, proto v datech nejsou. Eckhart tak nemá rodiště a Erfurt je bez roků.
- **Přehrát život** posílal Eckharta a Buridana na konci „zpátky domů“, protože jejich poslední pobyt končil před smrtí. Pobyty teď sahají do konce života. Duns Scotus je v Kolíně od roku 1307.
- **Roger Bacon** měl narození z jedné chronologie SEP a studium z druhé (studoval by v osmi letech). Platí druhá, s narozením 1220.
- **Věty kdo** u Bacona a Christine jsou jiné než v podkladech, aby neopakovaly atribut (čočka, pero).
- **Malá hra u Christine** vybrala Boëthiovu větu o hudbě, která s ní nesouvisí. Vztah proto může nést nepovinné pole `citat` (`src/lib/schema.ts`, `src/lib/herna/aktivity.ts`) a hra ho vezme přednostně. Christine má „Je čas na lék, ne na nářek.“ z Útěchy, kterou četla. Eckhart má Tomášovu větu o slámě.
- **Aristotelova věta o kameni** (`etika-1114a`) dostala `oCem`, protože ji nově vybrala hra u al-Fárábího.

- **Obrázek Christine** autor schválil během kroku D, takže už je na stránce (`christine-kralovna-harley`, výřez s královnou, Christine a knihou). V datech souboru je starší copyrightová poznámka British Library; Commons ho vede jako volné dílo a dodala ho sama knihovna.

**Citát Dunse Scota o mučení** na jeho stránce není (medailonek vlastní citáty neukazuje) a žádná hra ho teď nebere. Když ho některá vezme, rub řekne, že jde o nadsázku. Totéž platí pro ostatní čtyři citáty; Christinin použije hlas v kroku H.

**Nad čím jsem váhal:** Poissy je pěkný konec života (klášter, báseň o Janě z Arku), ale dva body přes sebe na telefonu nejdou rozeznat. Vrátit se může, až mapu změní větev `revize-atlasu`.

**Testy:** kontrola typů bez chyb, 2127 testů dat, 1185 testů stránek v prohlížeči ve dvou částech. Neprošly dva a oba kvůli počtu lidí: křesťanství má místo devíti odkazů patnáct a skladatel hodiny má o šest medailonků víc, takže test ke klávesnicovému cíli potřebuje víc tabulátorů (strop 160 → 200). Po opravě prošly oba; celý běh jsem kvůli nim neopakoval. `scripts/doba-odkazy-vypis.mjs` hlásil chybu už na hlavní větvi, protože neznal odkaz s kotvou na společný portrét. Teď končí „Chyb: 0“.

Snímky: `Claude outputs/medailonky-d/`, v projektu `medailonky-stredovek/snimky-d/` (šest stránek, 390 a 1280 px, světle i tmavě).

## Po H (23. 12. 2026)

**Převzatá hlavní větev** (7e71071, nový vzhled „Každá doba má svůj svět“). Jediný konflikt byl v `mini-mapa.spec.ts`; test hlídá lidi z obou větví. `npm run obrazky` přidal tři menší velikosti obrázku Christine.

**Hlas Christine de Pizan je na otázce 8**, takže tam mluví osm lidí. Platónovi odpovídá jinak než Prótagorás: neříká, že se vyzná každý, ale ptá se, jestli to ostatní někdo učil. O hlasování ani úřadech nemluví.

**Co se proti podkladům změnilo:**

- **Odpověď** je celá na případu výletu (kdo ví, kolik co stojí). Věta „zeptej se i jeho samotného“ vypadla, protože nesla druhou myšlenku.
- **Uvození citátu** jsem opravil podle rukopisu (Harley MS 4431, kap. 27). Citát odpovídá na otázku Christine, jestli mají muži pravdu, že ženy chápou hůř. Že ženy vědí méně, protože zůstávají doma, říká Rozum až potom, o tom citát není.

**Osa hlasů:** pět antických hlasů z jednoho století potřebuje pět řádků, stejně jako otázky 2, 5 a 7 (výjimka v `osa-hlasu.test.ts`). Popisky na 390 a 1440 px nekolidují. **Co ti zůstalo?** záznam navíc nepotřebuje: vysvětlení se složí z prvního odstavce a citátu.

**Šest map** (autor 23. 12. 2026: „je to jak prázdná mapa“): všechny mají řeky a města doby, popisky se nepřekrývají ani u Eckharta. Žádné město se přidávat nemuselo. Obrázek Christine má v novém vzhledu dobrý výřez, vidět je královna, Christine i kniha.

**Pro revizi R:** v tmavém režimu je v Současnících pruh vybraného člověka tmavě modrý na tmavém pozadí a hůř se čte. Patří k novému vzhledu, ne k tomuhle kroku.

**Testy:** kontrola typů bez chyb, 2153 testů dat, 1207 z 1208 testů stránek v prohlížeči. Neprošel „omezený pohyb: karta skočí bez animace“ (`sloz-argument.spec.ts`): čeká na začátek krátké animace nejvýš 200 ms a na Macu zároveň běžely testy jiné větve. Kód bloku se tu nemění a samostatně prošel celý soubor třikrát po sobě.

Snímky: `Claude outputs/medailonky-h/`, v projektu `medailonky-stredovek/snimky-h/`.

## Po K (23. 12. 2026)

**Hra Dvě kupy sena je na stránce Jana Buridana** mezi hlavičkou a Dobou a lidmi. Osel stojí mezi dvěma stejnými kupami a student vybere tlačítkem nebo klepnutím na kupu. Hlavní větev se od kroku H neposunula, slučovat nebylo co.

| Tah | Co se stane |
| --- | --- |
| Levá nebo pravá | osel žere; text se ptá, proč zrovna tahle, když každý důvod platí i pro druhou |
| Počkat → Nic, jsou stejné | setmí se a osel zůstane o hladu: nevybral, a přece o večeři rozhodl |
| Počkat → Která je čerstvější | levé seno je loňské, pravé letošní s chrpami; student vybírá znovu, teď s důvodem |

Po rozhodnutí se pod kresbou odkryje **Čí je ten osel?**: v Buridanových knihách není, připsali mu ho jiní; Buridan psal, že počkat má smysl, dokud rozum něco zjišťuje; al-Ghazálího dvě datle s odkazem na jeho stránku; nakonec otázka o dvou stejně dobrých školách a přihlášce do pátku.

**Jak se kresba dostane na medailonek:** nepovinné pole `kresba` v `lide.yaml`. Vykreslí ho `osobnost/KresbaOsoby.astro`, povolené kresby drží `KRESBY_MEDAILONKU` (`src/lib/kresby.ts`). Další medailonek potřebuje jeden řádek v datech a svou komponentu. Buridan zůstal medailonkem.

**Bez JavaScriptu** je vidět kresba, úvodní věta a celé rozuzlení, tlačítka zmizí. Nic se neukládá. Samo se nehýbe nic, osel jen odpovídá na tah a při omezeném pohybu stojí rovnou na místě.

**Nad čím jsem váhal:**

- **Dvě hry na jedné stránce.** Nahoře zůstalo Tipni si z dat (kolik životů dělí Buridana od Aristotela). Osel by ho mohl nahradit; nechal jsem obojí, protože se ptají na jiné věci.
- **Konec s loňským senem.** Podklady ho nemají. Kdo zná lepší důvod, a přesto jde vlevo, dostane otázku, jestli stačí důvod znát. Je to náš obraz, ne tvrzení o Buridanovi.
- **Averroova námitka** proti datlím v rozuzlení není. Podklady říkají jen, že nesouhlasil, a důvod by se musel ověřit.
- **Rok 1597** (první doklad jména) na stránce není: studentovi stačí, že příběh připsali jiní.

**Testy:** kontrola typů bez chyb, 2161 testů dat, 1216 z 1217 testů stránek v prohlížeči. Neprošel test, který v dílně počítá kresby (sedmnáct, teď osmnáct); po opravě prošel a celý běh jsem kvůli němu neopakoval. Nové testy: `tests/data/dve-kupy.test.ts` a `tests/e2e/dve-kupy.spec.ts`.

Snímky: `Claude outputs/medailonky-k/`, v projektu `medailonky-stredovek/snimky-k/`. Provedené zadání: `docs/archiv/zadani/medailonky-stredovek.md`.

## Zadání kroku R + O

```text
Pokračuj ve větvi `medailonky-stredovek`: krok R + O, revize šesti medailonků středověku a opravy.
Model a úsilí: Opus 5.5 · high, skilly `atlas-revize` a `atlas-psani`.

Kde: worktree `/Users/vojtechczempka/Atlas/.claude/worktrees/medailonky-stredovek`. Git, npm a testy přes Desktop Commander, soubory piš přes device_bash. `node_modules` už tam jsou. Jiné worktree neměň, `git worktree prune` nespouštěj.

Čti jen: `CLAUDE.md`, `docs/styl.md`, `docs/svety.md` (pravidla vzhledu), v `docs/plany/medailonky-stredovek.md` tabulku kroků, Co jsem v podkladech zjistil, Po D, Po H a Po K. Podklady `docs/podklady/medailonky-stredovek.md` čti po oddílech a jen tam, kde ověřuješ konkrétní tvrzení.

Udělej:
1. Zjisti, jestli se `main` posunul, a případně ho slouč do větve.
2. Projdi šest stránek (Eriugena, Roger Bacon, Duns Scotus, Mistr Eckhart, Buridan, Christine de Pizan), hlas Christine na otázce 8 a hru Dvě kupy sena očima filozofa, historika, studenta, učitele a uživatele. K tomu Lidský hlas podle `atlas-psani`.
3. Zvlášť ověř: věty kdo a proč proti podkladům; že osel není připsaný Buridanovi; že Christine nežádá volební právo ani úřady; že na stránkách není podvržený citát Eckharta ani legendy (Baconovo vězení, pisátka, Seina); že malé hry z dat neprozrazují odpověď o kus výš a sousední stránky se neopakují.
4. Rozhodni, jestli na Buridanově stránce mají být dvě hry (Tipni si a Dvě kupy sena), a jestli do rozuzlení patří Averroova námitka proti datlím (nejdřív ji ověř v Nesoudržnosti Nesoudržnosti, první rozprava).
5. Vzhled: v tmavém režimu je v Současnících pruh vybraného člověka tmavě modrý na tmavém pozadí a hůř se čte. Oprav ho pro všechny doby a zkontroluj na jedné stránce z každé doby.
6. Prohlídka na 390 a 1440 px, světle i tmavě, jen klávesnicí, hra i bez JavaScriptu a s omezeným pohybem.
7. Drobnosti oprav rovnou. Zásadní nálezy seřaď podle dopadu s návrhem opravy. Revizi ulož do `docs/revize/medailonky-stredovek-<datum>.md`.
8. Dotčené testy při práci, celé `npm test` jednou na konci. Playwright s vlastním `PW_PORT`, port ověř přes `lsof`, dlouhý běh pod `caffeinate -i`.
9. Doplň do plánu Po R + O a zadání Uzavření (Opus 5.5 · medium): schválení autorem, sloučení do `main`, GitHub, archiv, návrh poučení do skillů.

Hranice: commit česky do větve, nic neslučuj do main a neposílej na GitHub. Obrázky nestahuj. Co má autor rozhodnout, polož jako kartičku s krátkým vysvětlením, 2 až 4 možnostmi s důsledkem a doporučením.

Na konci: co je opravené, nálezy k rozhodnutí, snímky a zadání Uzavření.
```
