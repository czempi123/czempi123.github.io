# Plán větve uklid-v1: Po P

Oddíl z `docs/plany/uklid-v1.md`, přesunutý po kroku D (Tvar plánu, `skills/atlas-obdobi/SKILL.md`, bod 10).

## Po P

Hotovo 29. 11. 2026 (Opus 5.5 · high s Desktop Commanderem, zadání doporučovalo Fable 5.2 · high). Zadání P je v `docs/archiv/zadani/uklid-v1.md`. **Po S2 a Po S3 jsou v `docs/archiv/plany/uklid-v1-po-S2.md` a `docs/archiv/plany/uklid-v1-po-S3.md`.**

**Části.** `docs/pouceni.md` 50 306 → 1 062 B: rozcestník s tabulkou částí, ke kterému kroku se která čte (jen ke kroku bez skillu), a jak zapsat nové poučení. Oddíly šly doslova do `docs/pouceni/obsah.md` (Prameny a formulace, Celek, Student, kterého se téma bolestně týká; 17 138 B se značkami), `docs/pouceni/bloky-a-data.md` (Bloky, Co se skládá z dat; 14 806 B) a `docs/pouceni/technika.md` (Technika; 30 660 B). Každá začíná nadpisem a větou, co v ní je a ke kterému kroku se čte.

**Domov každého pravidla:**

| Část | Pravidel | Přepsané doslova | Už ve skillu doslova | Jiným zněním |
| --- | --- | --- | --- | --- |
| `obsah.md` | 66 | 37 | 1 | 28 |
| `bloky-a-data.md` | 51 | 30 | 0 | 21 |
| `technika.md` | 90 | 68 | 0 | 22 |
| celkem | 207 | 135 | 1 | 71 |

Pravidlo po pravidle (řádek v části, domov s číslem řádku, co znění ve skillu nemá) je v `docs/revize/uklid-v1-P-domovy.md`; tam jsou i všechny dvojice „jiným zněním“ pro R. V plánu by se nevešla (34 kB).

**Kam šla přepsaná pravidla** (počet; velikost reference po P):

- `atlas-psani`: nová `prameny.md` (8; 1 788 B: shrnutí, dialog, spojovací věta, závěr podle pramene), `citaty-a-pribeh.md` (1; 3 954 B). `SKILL.md` ji jmenuje v Reference.
- `atlas-overeni`: nová `pasti-overeni.md` (11; 2 857 B: záporná tvrzení, hotové věty z revize, studie s několika pokusy, SEP, IEP, Britannica, Perseus). `SKILL.md` dostal oddíl Reference.
- `atlas-cesta`: nová `citlive-tema.md` (11; 3 012 B; `SKILL.md` krok 5 ji jmenuje), `jak-psat.md` (2; 6 979 B), `stranky.md` (4; 7 067 B), `soubory.md` (5; 6 907 B), `bloky-uvazovani.md` (3; 8 483 B), `bloky-obraz-a-hry.md` (5; 7 099 B).
- `atlas-osobnost`: `sablona-mdx.md` (1; 4 569 B); Reference v `SKILL.md` jmenuje `citlive-tema.md` z `atlas-cesta`.
- `atlas-data`: `caste-pasti.md` (11; 4 046 B), `prvky-z-dat.md` (2; 4 792 B).
- `atlas-komponenta`: `caste-pasti.md` (1; 10 553 B), nové `pasti-stylu.md` (10; 2 704 B), `pasti-ostrovu.md` (21; 6 432 B), `pasti-testu.md` (24; 7 153 B) a `pasti-nastroju.md` (8; 2 350 B), `video.md` (5; 4 720 B), `stranky-z-dat.md` (2; 3 103 B). Reference v `SKILL.md` říká, kdy kterou číst.

Pravidla v referenci stojí na konci souboru, nebo na konci oddílu, kam patří (`stranky.md` › Stránka velké otázky, `citaty-a-pribeh.md` › Citáty, `prvky-z-dat.md` › Prvky z dat). Nové reference začínají nadpisem a větou, co v nich je.

**Značka domova** je pokračovací řádek pod pravidlem, odsazený dvěma mezerami: „→ `skills/<skill>/references/<soubor>.md`“. V Markdownu se vykreslí na konci pravidla. Řádek pravidla tak zůstal doslova a `--porovnej` ho najde.

**Velikosti `SKILL.md`** (B): `atlas-psani` 7 805 → 7 954, `atlas-cesta` 6 224 → 6 397, `atlas-osobnost` 7 590 → 7 796, `atlas-komponenta` 6 190 → 6 932, `atlas-overeni` 4 186 → 4 437; ostatní beze změny (`atlas-obdobi` 7 916, `atlas-revize` 7 852, `atlas-data` 7 839, `atlas-zkouska` 3 334). Nové jsou jen řádky v Reference, staré se neměnily.

**Odkazy (krok 3):** `skills/atlas-obdobi/references/obsah-obdobi.md:30` (› Co se skládá z dat → `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky), `skills/atlas-cesta/references/stranky.md:28` (→ `skills/atlas-cesta/references/citlive-tema.md`), `skills/atlas-psani/references/citaty-a-pribeh.md:13` (→ `docs/pouceni/obsah.md`). Řádky „Přečti … `docs/pouceni.md`“ v `atlas-cesta/SKILL.md:16`, `atlas-data/SKILL.md:12`, `atlas-obdobi/SKILL.md:14` a v `CLAUDE.md:7`, `:25`, `:27` míří na celé poučení, tedy na rozcestník, který na tom místě zůstal; nechal jsem je pro D.

**`--porovnej` hlásí 31 řádků:** 28 z Po S1 až Po S3 a tři odkazy z kroku 3 (v seznamu před `atlas-cesta/SKILL.md:154`, `atlas-obdobi/SKILL.md:49` a `atlas-psani/SKILL.md:77`); změnil se v nich jen odkaz.

**Kontroly:** devět `SKILL.md` nejvýš 7 954 B, `docs/pouceni.md` 1 062 B; 466 cest v repozitáři ve 49 dotčených souborech existuje (skript); žádná dotčená reference nemá přes 12 kB; `git diff main --stat -- src public` je prázdný. `npm test` se nepouštěl.

**Nad čím jsem váhal:**

1. **Značka na pokračovacím řádku, ne na konci téhož řádku.** Na konci řádku by `--porovnej` hlásil 72 pravidel (už ve skillu a jiným zněním), i když se jejich text v poučení nezměnil.
2. **Domov podle toho, kdo pravidlo uplatní při psaní.** Kde ho měla jen `atlas-revize` jako otázku (obsah 14, 15, 17, 56; bloky 33, 38), přepsal jsem ho do psacího skillu a poznámka v tabulce ukazuje na otázku v revizi.
3. **Částečná shoda.** Kde skill drží jádro, je to „jiným zněním“ a tabulka říká, co mu chybí (třeba „bez ‚co vědci změnili‘“). Kde chybí samostatný pokyn (bloky 11, technika 11, 15, 29, 44, 46, 92, 95), přepsal jsem pravidlo celé a poznámka ukazuje na půlku, která už ve skillu je. Sloučit je smí až R se záznamem.
4. **Technika ve čtyřech nových souborech** podle druhu chyby: v `caste-pasti.md` by měla 30 kB. Citlivé téma má vlastní soubor v `atlas-cesta`: `atlas-psani` by s dalším řádkem v Reference přetekl 8 000 B; `atlas-osobnost` na soubor odkazuje.
5. **Ověřování do `atlas-overeni`, nástroje do `atlas-komponenta`.** SEP, Perseus a záporná tvrzení se uplatní při podkladech, ne až při psaní. zsh a Desktop Commander vlastní skill nemají; nejčastěji je pouští `atlas-komponenta`.
6. **Odkaz ve skillu na oddíl poučení vede na domov, ne na část.** Skill se čte bez částí (Co platí 3). Jen `citaty-a-pribeh.md:13` ukazuje na část: pravidlo stojí v tomtéž řádku.
7. **`skills/atlas-overeni/references/zdroje.md` má 14 332 B.** P ho neměnil (otázka 13).

**Co by šlo jinak:** citlivé téma v `atlas-psani` (jen se zkrácenými spojovacími větami v Reference); technika ve dvou souborech místo čtyř; značka na konci řádku a 72 výjimek v Po P.

**Odkazy na `docs/pouceni.md` v `docs/` pro krok D** (mimo archiv):

- Mění se v D: `CLAUDE.md:7`, `:25`, `:27` (Co číst; celé poučení → rozcestník a části), `docs/plany/stredovek.md:169` (zadání Z: Přečti … `docs/pouceni.md`), `docs/plany/stredovek-obsah.md:102` (› Co se skládá z dat → `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky), `docs/plan-vetve.md:69` (`atlas-komponenta` › Video → `skills/atlas-komponenta/references/video.md`, z Po S3).
- Popis úklidu, nemění se: `docs/plany/po-auditu.md:101`, `docs/plan-vetve.md:70`, `docs/plany/uklid-v1.md`.
- Záznamy v `docs/rozhodnuti.md`, `docs/podklady/` a `docs/revize/` se nemění; výpis je na konci `docs/revize/uklid-v1-P-domovy.md`.

**Otázky** (prázdná odpověď znamená souhlas s doporučením):

11. **Perseus: dvě rady proti sobě.** `skills/atlas-overeni/references/zdroje.md` › Primární texty říká, že web Persea roboty nepustí, a posílá na repozitář PerseusDL na GitHubu. Poučení z design-v2 (teď `pasti-overeni.md`) říká, že Perseus Hopper přes `curl` na Macu jde (dvakrát kvůli cookie) a text Diogena Laertia je tak lepší než XML z GitHubu. Doporučení: v D připsat do `zdroje.md` › Perseus větu s odkazem na `pasti-overeni.md`; GitHub zůstává pro WebFetch, `curl` pro Mac.
    Odpověď:
12. **Obnova referenčních snímků.** `papir-a-pohyb.md` › Po záměrné změně vzhledu radí `--update-snapshots`, poučení z denik-v2 (teď `pasti-testu.md`) `--update-snapshots=all`, protože bez `=all` zůstane starý snímek, který prošel tolerancí. Doporučení: v D v `papir-a-pohyb.md` napsat `--update-snapshots=all` (novější zjištění) a zapsat řádek do Po D.
    Odpověď:
13. **`zdroje.md` (14,3 kB) rozdělit v D** podle oddílů na `zdroje.md` (Primární texty až Rozcestníky) a `podvrzene-citaty.md` (Známé podvržené nebo zkreslené citáty), s řádkem v `SKILL.md`? Doporučení: ano.
    Odpověď:
