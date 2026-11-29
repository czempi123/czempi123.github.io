# Papír a pohyb

Z jakých tříd a tokenů se komponenta staví a kdy a jak se smí hýbat.

## Papír

Vzhled Spojení (`docs/design.md` › Papír). Komponenta se staví z tříd a tokenů, které už jsou; vlastní barvu, stín ani písmo nezakládá.

- **Co vystupuje, jde zmáčknout; co je vtlačené, je zvolené; co leží, se čte.** Tlačítka třídami `.blok__tl--hlavni` (plný `--ink`, `--vyst-ink`), `--vedlejsi` (vystouplé, `.vystouple`), `--tiche` (podtržené `--tuzka`); karta `.lezi-odkaz`; zpětná vazba `.listek-paska`; souvislý text `.cisty-list`; aktivita v rámu na tečkách (`RamAktivity.svelte`). Starší jména (`--paper`, `--surface`, `--rule`, `--pc*`, tinty období) už v tokenech nejsou; když je ukazuje starší vzor, vezmi nové jméno.
- **Barvy:** plochy `--papir`, `--list`, `--plocha`, `--listek`; inkousty `--ink`, `--ink-2`, `--ink-3`, `--ruka`; období přes třídu `.obdobi-N` na předkovi (`--p` inkoust, `--pp` papír, text na papíru období `--na-papiru`); co student napíše nebo zvolí, je v `--pero` Kalamem.
- **Pravidlo střídmosti:** na obrazovce nejvýš jedna ozdoba, která nic nenese, a nejvýš jedna páska; další papír drží sponka (`--sponka`), ohyb nebo nic. Text delší než dvě věty se nenatáčí. Kalamem nic delšího než poznámka; zpětná vazba a vysvětlení jsou tiskem.
- **Natočení vždy přes `--natoceni`:** `rotate: calc(-.6deg * var(--natoceni))`, ne holé `rotate: -.6deg`. Klidný režim dá `--natoceni` na 0; holé natočení by v něm zůstalo. Natočení, které nese význam (šipka, otočený znak rozbalení), násobit nesmí.
- **Tečky jen přes `--tecka`** (`radial-gradient(circle at 1px 1px, var(--tecka) …)`), aby je Klidný režim i tisk mohly vypnout jedním tokenem.
- **Stav nestojí jen na stínu:** zvolené má kroužek, tečku, ✓ nebo tučný řez, zakázané čárkovaný okraj tužkou (tabulka Stavy prvků v `docs/design.md`). Najetí mění průhlednost vrstev stínu (`::before`, `::after`) a `transform`, ne `box-shadow`.
- **Deska bez obrazu a bez osoby** nese ornament období, nikdy prázdný rámeček. Popisky a kredity z dat projdou `nezlomitelne()` (letopočty hlídá `tests/e2e/letopocty-dist.spec.ts`).
- **Data, která se opakují na mnoha stránkách** (obrys pobřeží, jména a roky všech lidí), patří do jednoho sdíleného souboru (`/podklad/<klíč>.svg`, `/dva-zivoty.json`), ne do vlastností ostrovu na každé stránce.
- **Po záměrné změně vzhledu** obnov referenční snímky (`tests/e2e/snimky.spec.ts --update-snapshots=all`) a prohlédni si je.

## Pohyb

Tokeny a přechody v `docs/design.md` › Pohyb. Pro komponentu platí:

- **Pohyb jen po činu studenta** (stisk, volba, odkrytí, pojem, posun) a v kresbách, které ho mají v sobě. Nic se samo nehýbe, nebliká ani nevyjíždí při posouvání.
- **Délky a křivky jen z tokenů:** `--d-stisk` s `--k-stisk` pro stavy, `--d-listek` s `--k-papir` pro lístek, `--d-presun` pro přesun karty nebo mince, `--k-dopad` pro razítko a pásku. Žádné vlastní milisekundy.
- **Jen `transform` a `opacity`;** výjimka je tah tužky v malém SVG.
- **Omezený pohyb:** klidový stav je konec pohybu. Animace, která začíná průhledností 0, dostane v `prefers-reduced-motion` `animation: none`; skryté do připravení skrývej přes `display`.
- **Klidný režim** (`data-klidny` na `<html>`, `KlidnyRezim.astro`): přechody mezi stránkami jsou krátké samy (typ `kratky`) a papír je čistý přes tokeny výš. Komponenta s vlastním dlouhým pohybem, který student nespustil (příchod, samovolná animace), se pod `:root[data-klidny]` vypne stejně jako při omezeném pohybu.
- **Přechody mezi stránkami** řeší skript v hlavičce `Zakladni.astro` a `global.css` › Přechody; komponenta do nich nesahá. Nový typ přechodu potřebuje i pojistku plynulosti (`src/scripts/plynulost-prechodu.ts`) a výjimku pro Klidný režim.
- **Testy pohybu:** měř až pár snímků po činu (při omezeném pohybu se poloha změní o snímek později) a počítej jen animace delší než 1 ms.
