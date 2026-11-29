# Plán větve uklid-v1: Po S3

Oddíl z `docs/plany/uklid-v1.md`, přesunutý po kroku P (Tvar plánu, `skills/atlas-obdobi/SKILL.md`, bod 10).

## Po S3

Hotovo 29. 11. 2026 (Opus 5.5 · high s Desktop Commanderem). Zadání S3 je v `docs/archiv/zadani/uklid-v1.md`. **Po S2 je v `docs/archiv/plany/uklid-v1-po-S2.md`.**

**Přesuny** doslova do `skills/<skill>/references/`:

- `atlas-komponenta` 24 622 → 6 190 B: Papír a Pohyb → `papir-a-pohyb.md`, Časté pasti → `caste-pasti.md` (9,9 kB), Video → `video.md`, Stránky skládané z dat → `stranky-z-dat.md`, Graf kódu (Graphify) z účtu → `graphify.md` (otisk textu shodný s účtem). Nový oddíl Reference.
- `atlas-osobnost` 24 138 → 7 590 B: Stránka směru → `smer.md`, Jak najít a vyprávět příběh a Blok pro studenta v kapitole → `pribeh.md`, Výběr velkých myšlenek a Zkus to žít → `velke-myslenky.md`, Šablona MDX → `sablona-mdx.md`, Ukázky z hotových stránek → `ukazky.md`. Z Čtivosti a lidského hlasu je druhý odstavec doslova v úvodu, první sloučený s větou úvodu o `atlas-psani` (na které texty platí, cesty ke třem referencím). Nový oddíl Reference.
- `atlas-data` 13 328 → 7 839 B: Prvky z dat a Místa pro Přehrát život → `prvky-z-dat.md`, Časté pasti → `caste-pasti.md`. Testy zůstaly.
- `atlas-zkouska` (3 334 B) z účtu bajt po bajtu; `atlas-overeni` má s účtem shodné otisky `SKILL.md` i obou references.

**`--porovnej` navíc 14 řádků** (celkem 28): `atlas-komponenta/SKILL.md:12`, `:15`, `:17`, `:84`; `atlas-osobnost/SKILL.md:41`, `:51`; `atlas-data/SKILL.md:14`, `:16`, `:17`, `:18`, `:36`; z kroku 5 `atlas-cesta/SKILL.md:99`, `atlas-obdobi/SKILL.md:63`, `atlas-revize/SKILL.md:108`. Ve všech se změnil jen odkaz („níž“, „› oddíl“ nebo `references/…` → cesta v repozitáři); `atlas-data:14` a `:17` mají navíc větu, kdy číst novou referenci. Mimo seznam: úvod `atlas-osobnost` a věta o stránce směru v Tři hloubky.

**Kontroly:** devět `SKILL.md` nejvýš 7 916 B; 170 cest existuje, kromě zástupného `Jmeno.svelte` v nezměněném `vzor-komponenty.md`; `src` a `public` beze změny.

**Nad čím jsem váhal:** (1) `atlas-data` nemá oddíl Reference; kdy číst nové soubory, říkají kroky 3 a 6. Oddíl by `SKILL.md` posunul přes 8 000 B a vyhnal Testy. (2) `smer.md` se čte navíc k ostatním referencím, ne místo nich. (3) `atlas-zkouska` je bez nového řádku na konci, jako v účtu. (4) Účet má v `atlas-komponenta` starší Časté pasti a Minci; vzal jsem jen Graphify, rozdíl řeší Uzavření.

**Co by šlo jinak:** `caste-pasti.md` komponenty rozdělit na pasti stavby a testů; nechávám to na P, který do něj přidá Techniku.

**Odkazy pro D:** `docs/plan-vetve.md:69` (`atlas-komponenta` › Video → `skills/atlas-komponenta/references/video.md`). `docs/rozhodnuti.md:571` je záznam rozhodnutí, nemění se. V `CLAUDE.md` žádný.
