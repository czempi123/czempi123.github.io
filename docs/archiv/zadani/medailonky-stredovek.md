# Provedená zadání: medailonky středověku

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

## Zadání Uzavření

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie, až vlnu schválíš.

```text
Uzavření větve medailonky-stredovek (šest medailonků středověku, hlas Christine de Pizan na otázce 8, hra Dvě kupy sena).
Model a úsilí: Opus 5.5 · medium.

Kde: slučuje se v hlavní kopii /Users/vojtechczempka/Atlas (má být na main); worktree /Users/vojtechczempka/Atlas/.claude/worktrees/medailonky-stredovek jen čti. Git, npm a testy přes Desktop Commander, soubory piš přes device_bash. Jiné worktree neměň, `git worktree prune` nespouštěj.

Čti jen: `CLAUDE.md`, v `docs/plany/medailonky-stredovek.md` tabulku kroků a Po R + O.

Udělej:
0. V hlavní kopii `git status` a `git branch --show-current` (nesledované soubory a „Claude outputs/“ nech být; když tam pracuje jiné vlákno nebo kopie není na main, zastav se a napiš mi). Ve worktree nesmí být necommitnuté změny. Zjisti, co v main od posledního sloučení přibylo (`git log medailonky-stredovek..main --oneline`; mohla se sloučit větev `pruvodce`).
1. Bez mého výslovného souhlasu nic neslučuj a nic neposílej na GitHub. Když souhlas ve vláknu není, polož kartičku.
2. Se souhlasem: `git merge --no-ff medailonky-stredovek` s českou zprávou (konflikty ve výčtech dat a v počtech v testech: ponechat obojí a počty přepočítat), `npm run build` a celé `npm test`: Playwright na dvě poloviny (`--shard=1/2` a `2/2`, `--workers=2`, vlastní volný `PW_PORT` přes `lsof`, vlastní `--output`, `PW_BEZ_BUILDU=1`) na pozadí pod `caffeinate -i` s výstupem do souboru, asi 14 minut. Po pádu pusť znovu jen to, co spadlo.
3. `git push origin main`. Ověř, že na GitHubu doběhly kontroly i Pages (když padají jen snímky `*-linux.png`, obnov je větví `snimky-linux-*` a obrázky si prohlédni). Načti https://czempi123.github.io/osobnost/buridan/, /osobnost/christine-de-pizan/, /osobnost/eckhart/, /osobnost/duns-scotus/, /osobnost/roger-bacon/, /osobnost/eriugena/ a /otazka/jak-spolu-mame-zit/.
4. Archiv: plán do `docs/archiv/plany/`, tohle zadání do `docs/archiv/zadani/medailonky-stredovek.md`, revizi do `docs/archiv/revize/`; podklady zůstanou. V `docs/plan-vetve.md`, `docs/plan.md` a `docs/plany/stredovek.md` zapiš vlnu jako hotovou. Odkazy na přesunuté soubory oprav (`grep`). Nález o zaokrouhlení let v Dvou životech přenes do `docs/navraty.md`. Commit do main a push v rámci téhož souhlasu.
5. Poučení do skillů: změny ve `skills/` z větve (`git diff main~2..main --stat -- skills/`, rozsah uprav podle skutečných commitů) předej koordinátorovi k návrhu, každý skill zvlášť. Vlákno samo skilly nenavrhuje.
6. Na konci mi napiš krátce, co je nasazené, a hotové zadání dalšího kroku s modelem a úsilím. Podle `docs/plany/stredovek.md` přijde na řadu okno do Asie (`jinde-asie`) a souhrnná revize středověku; pořadí nabídni jako kartičku s doporučením.

Hranice: větev ani worktree nemaž bez mého souhlasu. Obrázky nestahuj.
```
