# Plán větve uklid-v1: Po D

Oddíl z `docs/plany/uklid-v1.md`, přesunutý po kroku R (Tvar plánu, `skills/atlas-obdobi/SKILL.md`, bod 10).

## Po D

Hotovo 29. 11. 2026 (Opus 5.5 s Desktop Commanderem na Macu, jak zadání doporučovalo). Odpovědi 11 až 13 v Po P zůstaly prázdné: platí doporučení. Zadání D je v `docs/archiv/zadani/uklid-v1.md`, Po P v `docs/archiv/plany/uklid-v1-po-P.md`. Po S1 zůstává níž pro R.

**Co se změnilo kde:**

- `CLAUDE.md` (11 085 → 11 986 B): v úvodu a v Co číst „Vždy“ jen rozcestník `docs/pouceni.md`; část poučení jen ke kroku bez skillu; Archiv nečti odkazuje na reference a rozcestník. Workflow a skilly: devět skillů včetně `atlas-zkouska`, `SKILL.md` do 8 000 B s testem, references ve `skills/<skill>/references/` s odkazem cestou v repozitáři, změna skillu ve `skills/` a při Uzavření návrh do účtu nástrojem `propose_skills`, nové poučení rovnou do reference a do části se značkou domova.
- Krok 1 v `skills/atlas-cesta`, `atlas-data` a `atlas-obdobi`: „rozcestník `docs/pouceni.md`“ (u `atlas-cesta` se závorkou, že pravidla z revizí nese skill v references). Vešlo se: 6 410, 7 851 a 7 928 B.
- `docs/plan.md` (31 487 → 32 319 B): oddíl Sada skillů a CLAUDE.md popisuje stav po úklidu (tabulka Devět skillů s velikostí `SKILL.md` a references, jediné domovy katalogu aktivit a kontroly kurikula, rozcestník a tři části, test); v Shrnutí „devět skillů“.
- `docs/plany/po-auditu.md` (14 784 → 10 902 B): Katalog aktivit a Pravidla pestrosti jsou odkazy na `skills/atlas-cesta/references/aktivity.md`; Fáze 3 „Hotovo (uklid-v1)“. Hračky podle období a Větve zůstaly.
- `docs/plany/stredovek.md` (23 689 → 21 865 B): Po auditu › Pravidla pestrosti je odkaz, rozpis aktivit a věta o čtyřech otázkách zůstaly; zadání Z čte rozcestník poučení.
- `docs/plany/kurikulum.md` (12 869 → 13 015 B): Kontrola kurikula zůstává jako schválený zdroj, pod úvodní větou odkaz na `skills/atlas-obdobi/references/kontrola-kurikula.md`.
- Odkazy z Po P: `docs/plany/stredovek-obsah.md:102` vede na `skills/atlas-cesta/references/stranky.md` › Stránka velké otázky, `docs/plan-vetve.md:69` (film-0) má cestu k `skills/atlas-komponenta/references/video.md`.
- Odpovědi 11 až 13: `zdroje.md` › Perseus má pod větou o robotech řádek o `curl` na Macu s odkazem na `pasti-overeni.md`; `papir-a-pohyb.md` radí `--update-snapshots=all`; `zdroje.md` (14 332 → 9 392 B) a nový `podvrzene-citaty.md` (5 470 B) s úvodní větou; Reference v `skills/atlas-overeni/SKILL.md` (4 437 → 4 902 B) jmenuje celými cestami `zdroje.md`, `podvrzene-citaty.md` a `podkladovy-list.md`.
- `docs/plany/filmy-osobnosti.md` (7 329 B) a `filmy-osobnosti-scenare.md` (3 213 B) z Projektu beze změny; v `docs/plan-vetve.md` řádek `filmy-osobnosti` v Plánech větví.
- `docs/rozhodnuti.md` (237 527 → 46 158 B): 93 záznamů před 12. 11. 2026 doslova v `docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md` (191 980 B), v úvodu nový odstavec s odkazem. Skript (`Claude outputs/uklid-D/over-rozhodnuti.py`): všech 1 407 řádků původního souboru je v pořadí v jednom z obou souborů, navíc jen hlavička archivu a odstavec s odkazem.
- `tests/data/skilly.test.ts`: devět skillů, každý `SKILL.md` nejvýš 8 000 B, každý odkaz `skills/…/references/….md` ve `skills/`, v `docs/pouceni.md` a v `docs/pouceni/` vede na soubor, každá reference má celou cestou odkaz ze svého `SKILL.md`. 12 testů prošlo.

**Velikosti `SKILL.md`** (B): `atlas-psani` 7 954, `atlas-obdobi` 7 928, `atlas-revize` 7 852, `atlas-data` 7 851, `atlas-osobnost` 7 796, `atlas-komponenta` 6 932, `atlas-cesta` 6 410, `atlas-overeni` 4 902, `atlas-zkouska` 3 334. Reference: 44 souborů.

**`--porovnej` hlásí 41 řádků:** 31 z Po S1 až Po P a deset z D:

- `skills/atlas-cesta/SKILL.md:14`, `atlas-data/SKILL.md:12` (seznam před) a `CLAUDE.md:25`, `:27`: změnil se jen odkaz na poučení (rozcestník, reference). `atlas-obdobi/SKILL.md:14` byl mezi 31 už po S2.
- `skills/atlas-komponenta/SKILL.md:43` (dnes `references/papir-a-pohyb.md:17`): `--update-snapshots=all` podle odpovědi 12.
- `docs/plany/po-auditu.md:47` až `:51` (Katalog aktivit, řádky Vybavení z paměti, Odhad a překvapení, Čas, Prostor, Stavba myšlenky): v `skills/atlas-cesta/references/aktivity.md` jsou od S2 s tučně vyznačenými hotovými formáty (herna-v1). Text je stejný, liší se jen tučné písmo; dokud stál katalog i v po-auditu, `--porovnej` je našel tam.

**Kontroly:** 514 cest v repozitáři v 18 souborech změněných v D; 20 neexistuje a všechny jsou buď v záznamech rozhodnutí (staré cesty, záznamy se nemění), nebo soubor teprve vznikne (`docs/plany/trida-v1.md`, `celek-11.md`, `docs/archiv/plany/stredovek.md`); D žádnou mrtvou cestu nepřidal (`Claude outputs/uklid-D/cesty.py`). `git diff main --stat -- src public` je prázdný. Soubory pro Projekt (B): `docs/plany/uklid-v1.md` 34 110, `docs/plan.md` 32 319, `docs/plan-vetve.md` 23 834, `docs/plany/stredovek.md` 21 865, `docs/plany/stredovek-obsah.md` 17 414, `docs/plany/kurikulum.md` 13 015, `docs/plany/po-auditu.md` 10 902. `npm test`: 944 prošlo, 1 selhal: `tests/e2e/herna-k4.spec.ts:230` (Přehrát období, časový průběh pod zátěží celé sady); samostatně s `--repeat-each=3` prošel 12×, D se `src` ani testu nedotkl. Zapsat do R jako nestabilní test.

**Nad čím jsem váhal:**

1. **Čtyři záznamy z 3. 10. 2026 v archivu „od 4. 10.“** V `docs/rozhodnuti.md` zůstaly čtyři pozdější záznamy z 3. 10. (Podklady celku 4, Rozhraní v2 R1 a R2, Celek 4 a skilly), které první archiv nemá. Šly do nového archivu s názvem ze zadání; hlavička i odkaz to říkají.
2. **Odkaz v úvodu `rozhodnuti.md` jako nový odstavec**, ne rozšíření prvního: kontrola „každý původní řádek doslova“ by jinak hlásila změněný řádek.
3. **Reference `atlas-overeni` celými cestami.** Kroky 2 a 6 jmenovaly `references/zdroje.md` a `references/podkladovy-list.md` krátce; test chce celou cestu. Místo změny kroků (dvě další výjimky v `--porovnej`) jsem obě reference připsal do oddílu Reference.
4. **Dělení `zdroje.md` v jednom commitu se `SKILL.md`**, ne po souborech: obojí dohromady je jedna změna a test by mezi nimi neprošel.
5. **Katalog v po-auditu nahrazený odkazem**, i když pět řádků v referenci má jiné tučné písmo: domov je reference (Co platí 4), starší znění je v gitu.

**Co by šlo jinak:** krok 1 skillů bez poučení vůbec (skill ho nepotřebuje, `CLAUDE.md` ho čte stejně); archiv rozhodnutí pojmenovaný `…-2026-10-03-az-…`; test, který vezme i krátký odkaz `references/<soubor>.md`.
