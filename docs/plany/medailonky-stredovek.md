# Medailonky středověku

Větev `medailonky-stredovek` (z `main`, d1bc638), worktree `.claude/worktrees/medailonky-stredovek`. Založeno 22. 12. 2026. Podklady: `docs/podklady/medailonky-stredovek.md`. Plán období: `docs/plany/stredovek.md`.

Šest lidí, kteří ve středověku ještě chybí, dostane stránku z dat: Jan Scotus Eriugena, Roger Bacon, Jan Duns Scotus, Mistr Eckhart, Jan Buridan s oslem a Christine de Pizan. Christine k tomu dostane hlas na otázce 8. Vlna uzavírá lidi středověku; zbude jen Šankara (`jinde-asie`).

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Ověřené podklady k šesti lidem, návrh hlasu, tenhle plán | Opus 5.5 · high se skillem `atlas-overeni` | hotovo 22. 12. 2026 |
| D | Data a medailonky: lidé, místa, vztahy, zdroje, citáty | Sonnet 5.5 · medium se skillem `atlas-data` | hotovo 22. 12. 2026 |
| H | Hlas Christine de Pizan na otázce 8, osa hlasů s osmi hlasy, počty v testech | Opus 5.5 · high se skillem `atlas-psani` | hotovo 23. 12. 2026 |
| K | Prvek „Dvě kupy sena“ na Buridanově stránce (autor schválil 22. 12. 2026) | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | na řadě |
| R + O | Revize očima filozofa, historika, studenta, učitele a uživatele; opravy; celé `npm test` | Opus 5.5 · high se skillem `atlas-revize` | po H a K |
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

## Zadání kroku K

```text
Pokračuj ve větvi `medailonky-stredovek`: krok K, malá hra „Dvě kupy sena“ na stránce Jana Buridana.
Model a úsilí: Opus 5.5 · high, skilly `atlas-komponenta` a `atlas-psani`.

Kde: worktree `/Users/vojtechczempka/Atlas/.claude/worktrees/medailonky-stredovek`. Git, npm a testy přes Desktop Commander, soubory piš přes device_bash. `node_modules` už tam jsou. Jiné worktree neměň, `git worktree prune` nespouštěj.

Čti jen: `CLAUDE.md`, `docs/styl.md`, `docs/svety.md` (pravidla vzhledu), v `docs/plany/medailonky-stredovek.md` tabulku kroků a oddíl Po H, v `docs/podklady/medailonky-stredovek.md` oddíl 5 (Jan Buridan a osel).

Udělej:
1. Zjisti, jestli se `main` posunul, a případně ho slouč do větve.
2. Postav hru podle návrhu v podkladech, oddíl 5. Osel stojí mezi dvěma stejnými kupami. Student vybere levou, pravou, nebo počkat. Po „počkat“ se hra zeptá „Co ještě zjišťuješ?“: „nic, jsou stejné“ nechá osla hladového, „která je čerstvější“ jednu kupu odliší.
3. Rozuzlení: osla Buridan nikdy nenapsal, příběh mu připsali jiní. Psal, že počkat má smysl, dokud rozum něco zjišťuje. Připoj al-Ghazálího dvě datle s odkazem na jeho stránku. Na konec otázku pro studenta: odklad je taky volba (výběr školy, dvě stejně dobré možnosti).
4. Stránka medailonku vzniká z dat a na hru nemá místo. Najdi nejmenší řešení, které půjde použít i u jiného medailonku, a neudělej z Buridana profil.
5. Z Avignonu citát nedávej: Buridan tam podává názor druhých. Legendy o Seině a papeži nepoužívej.
6. Ovládání klávesnicí, omezený pohyb, stránka srozumitelná i bez JavaScriptu, 390 a 1440 px, světle i tmavě. Obrázky nestahuj, osla a seno nakresli v SVG ve stylu výstřižků.
7. Dotčené testy při práci, celé `npm test` jednou na konci. Playwright s vlastním `PW_PORT`, port ověř přes `lsof`, dlouhý běh pod `caffeinate -i`.
8. Doplň do plánu Po K a zadání kroku R + O (Opus 5.5 · high, `atlas-revize`).

Hranice: commit česky do větve, nic neslučuj do main a neposílej na GitHub. Co má autor rozhodnout, polož jako kartičku s doporučením.

Na konci: co je hotové, snímky, nad čím jsi váhal, a zadání dalšího kroku.
```
