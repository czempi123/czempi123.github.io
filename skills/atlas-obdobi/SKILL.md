---
name: atlas-obdobi
description: Plán jednoho období Atlasu myšlení (P12) podle docs/architektura.md — výběr lidí a hloubek, velké otázky doby, cesty a pořadí celků, výřez mapy a dějinné kotvy, náboženství doby a Mezitím jinde, stránky období, směrů, pokusů a tradic, Tvoje [období] v deníku, hlasy pro osu hlasů a místa s časem pro Přehrát život. Použij VŽDY, když se plánuje další období (středověk, renesance, osvícenství…), když uživatel řekne „naplánuj období“, „plán středověku“, „P12“, „co bude v dalším období“, a když se v rozpracovaném období mění výběr lidí nebo pořadí celků.
---

# Plán období v Atlasu myšlení

Období jsou podklady, stránky, cesty a revize v osmi až deseti větvích za šest až osm týdnů. Plán období rozhodne předem, co z architektury vznikne, v jakém pořadí a z jakých šablon. Nic se pak nedodělává na konci (antika potřebovala celou větev `antika-doplnky`) a deset cest nevyjde jako jeden formulář (souhrnná revize antiky). Plán nepíše studentský text a nemění kód ani data: je to rozhodnutí pro autora a zadání pro další kroky.

**Výstup:** `docs/plany/<slug>.md` (slug období z `src/data/obdobi.yaml`, třeba `stredovek`) v tvaru plánu větve (oddíl Tvar plánu), řádek v `docs/plan.md` › Plány větví a Další větve v pořadí, po odpovědích autora záznam v `docs/rozhodnuti.md`. Každý celek pak dostane vlastní větev a plán `docs/plany/<větev>.md`; plán období mu dává obsah a místo v pořadí.

## Postup

1. **Přečti** `CLAUDE.md`, `docs/styl.md`, rozcestník `docs/pouceni.md` a `skills/atlas-obdobi/references/kontrola-planu.md`. V `docs/architektura.md` jen řádek období v Osm období a v Kostře osobností, cesty období z Katalogu cest a z Mapy otázek a období, zastavení období v Průřezových liniích, tradice období v Náboženství světa a řádek fáze v Pořadí výroby. Hotové stránky nečti; co atlas má, vypiš z repozitáře (`kontrola-planu.md` › Jak spočítat, co atlas má).
   **Dluh předchozího období.** Porovnej předchozí období s jeho řádky v Kostře osobností, Náboženství světa, Myšlenkových pokusech a Pořadí výroby (výpis stránek, ne čtení). Co chybí, vypiš v plánu jako první otázku pro autora: dodělat před prvním celkem, souběžně, nebo později. Pro antiku je dluh v `kontrola-planu.md` › Co antika proti architektuře ještě nemá.
2. **Lidé a hloubky**, pak **otázky doby, cesty a celky**. Kroky 2 až 6 rozvádí `skills/atlas-obdobi/references/obsah-obdobi.md`; přečti ji před tímto krokem.
3. **Mapa, čas a data:** výřez, kotvy, místa s časem, hlasy na ose.
4. **Náboženství doby a Mezitím jinde.**
5. **Stránky ze šablon:** období, směry, pokusy, tradice, Tvoje <období>.
6. **Pohyblivá myšlenka** ke každému celku.
7. **Rozpis aktivit a film** ke každému celku, povinná část plánu: `skills/atlas-obdobi/references/rozpis-aktivit.md`. Zadání každého celku předepíše **kontrolu kurikula** (`skills/atlas-obdobi/references/kontrola-kurikula.md`); odpovědi patří do plánu celku (Tvar plánu, bod 8).
8. **Pořadí větví a kroky.** Plán napiš v ustáleném tvaru a projdi ho `kontrola-planu.md`.
9. **Zastav se** u otázek pro autora. Po odpovědích zapiš rozhodnutí do `docs/rozhodnuti.md`, uprav plán a `docs/plan.md` v repozitáři i v Projektu Claude.

## Kdy je plán hotový

- Každá osoba z Kostry má hloubku a celek; nové osoby jsou otázkou pro autora.
- Každá cesta období má celek, otázku a pohyblivou myšlenku; aspoň jedna má jinou stavbu a nový blok je naplánovaný před ní; etika nejvýš třetina cest.
- Stránka období, směry se stránkou, pokusy, tradice a Tvoje <období> mají krok nejpozději v celku, který je poprvé potřebuje.
- Výřez, kotvy, místa s časem a hlasy na ose mají krok v datech se zdrojem.
- Na konci stojí souhrnná revize období (P11, Fable 5.1 · high), úprava skillů (P13) a jedna skutečná hodina nebo průchody se studenty. P13 zobecňuje opakované chyby ze záznamu task-observer (`skill-observations/`), pokud je k dispozici, ne z paměti sezení.
- Každý celek má rozpis aktivit s návrhem scény filmu a krok V mezi P6 a P8; pestrost napříč celky drží. Zadání celků předepisují tvar plánu celku a krátký plán větve (Tvar plánu, body 8 až 10).
- Plán prošel `skills/atlas-obdobi/references/kontrola-planu.md` a každý otevřený bod je otázkou pro autora.

## Tvar plánu

Plán období i plán každé větve mají tvar, jak se ustálil v `antika-doplnky` a `interaktivita-v2`:

1. **Nadpis a úvod:** co větev udělá, odkud zadání přišlo, kdy a z čeho byla založená; pod tím „Proč teď“ jednou dvěma větami.
2. **Tabulka kroků** `| Krok | Co | Model | Stav |`: P6 podklady (P6N náboženství), K komponenty a šablony, T texty, R revize, O opravy po revizi a úprava skillů, Uzavření. U modelu úsilí a skilly („Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta`“), stav „čeká“, „hotovo <datum>“ nebo „čeká na odpovědi po <krok>“. Pod tabulkou „Proč v tomhle pořadí“.
3. **Co už atlas má:** soubory a funkce, na kterých větev staví, s cestami v repozitáři.
4. **Obsah větve** po oddílech s kroky v závorce, **Nad čím jsem váhal**, **Co zůstává na později**.
5. **Co rozhodnout před prvním krokem:** „Prázdná odpověď znamená souhlas s doporučením.“ a číslované otázky s tučným jádrem a doporučením, pod každou prázdné `Odpověď:`. Sloučení, GitHub, nové osoby, stahování obrázků a mazání mají otázku, u které prázdná odpověď souhlas není.
6. **Po <krok>** za každým hotovým krokem: co je hotové, nad čím jsem váhal a co jsem zvolil, co by šlo jinak, výsledek testů; případně „Co rozhodnout po <krok>“ ve stejném tvaru otázek.
7. **Zadání <další krok>** v plném znění: model a úsilí, kde ho pustit, blok `text` s kroky od 0 (větev, co číst a co ne) po „pak se zastav a napiš mi…“. Provedené zadání se přesune do `docs/archiv/zadani/<větev>.md`; v plánu zůstává jen to další.
8. **Plán celku** navíc (`docs/plany/kurikulum.md` › Co se mění v plánu): řádek kompetencí (dvě až tři a kterou aktivitou), jedna společná aktivita, vyznačené jádro a rozšíření, list pro učitele s Otázkami do hodiny, odpovědi na sedm otázek kontroly kurikula a rozpis aktivit celku.
9. **Film celku, krok V** mezi P6 a P8: Claude navrhne dvě až tři scény, autor vybere, scénář napíšou spolu, video vyrobí autor. Blok Video vloží P8; když video ještě není hotové, vloží ho krátký krok před revizí P10. Podoba filmu: `rozpis-aktivit.md` › Film v každém celku.
10. **Krátký plán větve.** Když přibude Po …, předchozí delší než 3 kB jde do `docs/archiv/plany/<větev>-po-<krok>.md`; provedené zadání do `docs/archiv/zadani/<větev>.md` (bod 7). V plánu zůstanou body 1 až 5, poslední Po … a další zadání.
11. **Uzavření:** otázka na schválení, kterou zodpoví jen autor; po ní plán a zadání do `docs/archiv/` a řádek v `docs/plan.md`.

## Na které skilly plán navazuje

- `atlas-overeni`: podklady P6 a P6N ke každému celku a k náboženství.
- `atlas-data`: nové osoby po souhlasu autora, místa s časem, vztahy, kotvy, vlna medailonků období.
- `atlas-osobnost`: portréty, profily, stránky směrů.
- `atlas-cesta`: cesty, stránky otázek, myšlenkové pokusy.
- `atlas-komponenta`: nové bloky a kresby, šablony stránek, Tvoje <období>.
- `atlas-psani`: každý text pro studenty, i texty stránky období.
- `atlas-revize`: revize celků a souhrnná revize období.

Model: Opus 5.5 · high (`docs/plan.md` › Katalog promptů, P12).
