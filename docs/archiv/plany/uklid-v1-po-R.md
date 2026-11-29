# Plán větve uklid-v1: Po R

Oddíl z `docs/plany/uklid-v1.md`, přesunutý po kroku O (Tvar plánu, `skills/atlas-obdobi/SKILL.md`, bod 10).

## Po R

Hotovo 29. 11. 2026 (Opus 5.5 s Desktop Commanderem na Macu; zadání doporučovalo Fable 5.2 · high v novém chatu, R běžel v novém chatu). Záznam revize je v `docs/revize/uklid-v1-2026-11-29.md`, skripty v `Claude outputs/uklid-R/`. Zadání R je v `docs/archiv/zadani/uklid-v1.md`, Po S1 a Po D v `docs/archiv/plany/uklid-v1-po-S1.md` a `uklid-v1-po-D.md`.

**Verdikt: po opravách.** Úklid drží: všech 41 řádků, které `--porovnej` hlásí, drží totéž (jen odkaz nebo tučné písmo), všech 71 dvojic „jiným zněním“ drží jádro, test skillů chybu chytá, `src` a `public` beze změny, 27 neexistujících cest jsou staré cesty v záznamech, soubory, které vzniknou, nebo záměrné. `npm test`: 945 prošlo, i `herna-k4.spec.ts:230`. Dvanáct nálezů (pět středních, sedm nízkých) jsou doplňky ve `skills/`; střední se týkají toho, co skill podá sezení celku 11: čtyři otázky autora k aktivitám, blok Video a rozpis aktivit v `atlas-cesta`, forma portrétu podle života v `atlas-osobnost`, prvek k pohnutí na medailonku.

**Co se změnilo:**

- Úvodní věta v `skills/atlas-komponenta/references/kontrolni-seznam.md` a `vzor-komponenty.md` (jediné dvě reference bez ní).
- Sloučená dvě znění téhož: `skills/atlas-data/references/caste-pasti.md:24` odkazuje na Stejné jméno, jiný člověk (řádek 8) místo opakovaného Plútarcha; `skills/atlas-komponenta/references/pasti-ostrovu.md:18` odkazuje na `caste-pasti.md` › Přeskládání po hydrataci; `skills/atlas-cesta/references/stranky.md:20` bez dvou vět, které opakovaly řádky 11 a 12 (Nejdřív odpověď, Poznal by se v tom?). Pravidla v částech poučení zůstala doslova.
- Plán: Po S1 a Po D do archivu, Po R a Zadání O; `docs/plan-vetve.md` stav větve.

**Nad čím jsem váhal:**

1. **Verdikt „po opravách“, ne „připraveno“.** Žádné pravidlo nechybí a nálezy jsou krátké. Střední nálezy ale padnou hned na první krok celku 11 (cesta 10 začíná filmem, portrét Augustina má být zpověď), a návrhy do účtu by je nesly dál; opravit je před Uzavřením stojí jeden krátký krok.
2. **Hranice „podstatná půlka“.** Za nález jsem bral půlku, kterou sezení při psaní potřebuje k činu (ověř, zapiš, porovnej s), ne příklad nebo důvod. 57 dvojic drží celé pravidlo, 14 ne.
3. **Slučoval jsem jen opakování v témže skillu**, kde jedno znění celé obsahuje druhé. Pravidlo a jeho položka v seznamu chyb (`caste-chyby.md`) jsem nechal: seznam se čte před revizí jako kontrola.
4. **Po S1 do archivu.** Zadání ho nechávalo „pro R“; R ho přečetl, a plán tak klesl pod 35 kB i s Po R a zadáním O.
5. **`atlas-zkouska` bez návrhu do účtu.** S3 ji přenesl z účtu beze změny a větev ji nezměnila; karta by ukázala totéž (otázka 14).

**Otázky** (prázdná odpověď znamená souhlas s doporučením):

14. **Návrh `atlas-zkouska` do účtu vynechat?** V repozitáři je shodná s účtem. Doporučení: vynechat, návrhů bude osm (třetí karta `atlas-data` a `atlas-overeni`). Jinak napiš „i zkouška“.
    Odpověď:
15. **V O opravit všech dvanáct nálezů, i nízké?** Doporučení: ano; každý je jedna věta, do `SKILL.md` sahají nálezy 2, 3, 4 a 12 a těsně je jen u 4 (`atlas-osobnost`, rezerva 204 B). Jinak napiš „jen střední“ a nízké zůstanou v záznamu revize pro příští úpravu skillů.
    Odpověď:
