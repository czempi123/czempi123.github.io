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
