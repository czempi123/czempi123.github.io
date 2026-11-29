---
name: "atlas-cesta"
description: "Psaní cesty, kroku cesty, myšlenkového pokusu, případu pro Návrat nebo stránky velké otázky v Atlasu myšlení z bloků knihovny (Příběh, Volba, Odkryj, Roztřiď, Změň jednu věc, Spor, Slož argument, Kdo žil dřív?, Kdo je na tvé straně)."
---

# Cesta Atlasu myšlení

Cesta je vedený průchod jednou velkou otázkou, v antice 14 až 35 minut (průměrně 27). Student nejdřív sám zkusí odpovědět, pak potká filozofa, narazí na silnou námitku, vyzkouší myšlenku na novém případu a zapíše si vlastní pravidlo. Je hotová, když ji šestnáctiletý člověk projde na telefonu bez nápovědy, dostane zpětnou vazbu k důvodům (ne ke shodě s filozofem) a na konci ví víc, než si myslel.

Tón a pravidla obsahu jsou v `CLAUDE.md` a `docs/styl.md`; platí i pro texty uvnitř bloků. Jak psát, aby se cesta četla jako dobrá kniha a nezněla jako stroj (úvody, citáty, rytmus, strojové obraty), drží skill `atlas-psani`: načti ho před psaním.

V cestě hlídej hlavně dvě věci, které se v ní opakují deset kroků za sebou: aby kroky nezačínaly pořád stejně (vždy „Představ si…“, vždy citát) a aby zpětné vazby nebyly psané podle jedné formy.

## Postup

1. **Přečti** `CLAUDE.md`, `docs/styl.md`, skill `atlas-psani`, rozcestník `docs/pouceni.md` (pravidla z revizí nese tento skill v references), v `docs/architektura.md` řádek cesty v Katalogu cest, v `docs/design.md` oddíly **Bloky**, **Cesta** a **Velká otázka** (API a stavba) a ukázkovou cestu 1 (`src/content/cesty/kdy-mam-dobry-duvod-verit*`). Záznam revize hotového celku (`docs/archiv/revize/`) otevři, jen když upravuješ jeho cestu.
2. **Podklady nejdřív.** Každé historické tvrzení, citát a příběh musí být v podkladovém listu (`docs/podklady/`, skill `atlas-overeni`). Co ověřené není, do cesty nepiš; zapiš to do `docs/podklady/k-overeni.md`. Vymyšlené situace uváděj „Představ si…“ a nevkládej do nich historické osoby.
3. **Vyber aktivity a zkontroluj pestrost.** Z katalogu v `skills/atlas-cesta/references/aktivity.md` vyber aktivity, které nesou myšlenku cesty, a kostru, kterou z nich složíš, zkontroluj podle Pravidel pestrosti tamtéž (platí od celku 11). Má-li plán období pro celek rozpis aktivit (`docs/plany/<období>.md` › Rozpis aktivit), vyjdi z něj; katalog a pravidla pestrosti jím jen zkontroluj. Nový celek projde i sedmi otázkami kontroly kurikula: `skills/atlas-obdobi/references/kontrola-kurikula.md`.
4. **Navrhni si osnovu** (6–8 kroků). Autorovi ji předem neposílej: kde váháš, zvol nejlepší cestu a na konci napiš, nad čím jsi váhal a co by šlo jinak. Každý krok má jeden úkol pro studenta. Osvědčené pořadí kroků a stavba podle látky jsou v `skills/atlas-cesta/references/osnova.md`; přečti ji před osnovou.
5. **Napiš soubory** (návod v `docs/design.md` › Cesta a › Bloky):
   - přehled, kroky, bloky v YAML, závěr, zastánci odpovědí, Návrat a krok se dvěma bloky: `skills/atlas-cesta/references/soubory.md`, než založíš první soubor;
   - text kroků (pramen, citáty, jména, „Kde jsme“, citlivá místa, sazba): `skills/atlas-cesta/references/jak-psat.md`, před prvním krokem;
   - cesta o smrti, nemoci, křivdě, strachu nebo víře: `skills/atlas-cesta/references/citlive-tema.md`, před prvním krokem a znovu u první obrazovky každého kroku;
   - blok, který právě píšeš: `skills/atlas-cesta/references/bloky-uvazovani.md` (Volba, Odkryj, Změň jednu věc, Spor, Roztřiď, Slož argument), `skills/atlas-cesta/references/bloky-obraz-a-hry.md` (studie a graf, kresba s pohybem, Kdo žil dřív?, hry herny) nebo `skills/atlas-cesta/references/bloky-konec.md` (Zkus to žít, Do hodiny, sebehodnocení, Návrat); blok Video (film celku z kroku V): `skills/atlas-komponenta/references/video.md`;
   - stránka velké otázky nebo myšlenkového pokusu: `skills/atlas-cesta/references/stranky.md`.
6. **Vstupy do cesty:** karta a Kam dál u filozofa cesty, odkaz u velké otázky, na Domů jen jedna doporučená cesta; kam kartu nedávat a kdy použít `nenabizet`, je v `skills/atlas-cesta/references/soubory.md` › Vstupy do cesty.
7. **Ověř** `npm test` celé, projdi cestu v prohlížeči na 390 a 1440 px ve světlém i tmavém režimu a jen klávesnicí, snímky si prohlédni. Fotí je `scripts/snimky-cesta.mjs` (kroky s odpověďmi i bez nich) a `scripts/snimky-prvek.mjs` (jeden blok nebo kresba). Projdi ji jednou i bez odkrytí bloků (viz `skills/atlas-cesta/references/jak-psat.md`). Projdi ji i očima studenta, který s filozofem cesty nesouhlasí. Všechny texty cesty včetně zpětných vazeb v YAML přečti třikrát podle Postupu při psaní ve skillu `atlas-psani` (čtivost, úvody a citáty, stroj). Pak projdi `skills/atlas-cesta/references/caste-chyby.md` a spusť skill `atlas-revize`.
8. **Zapiš** stav do plánu větve (`docs/plany/<větev>.md`), do `docs/rozhodnuti.md` zásadní volby, potřeby ověření do `k-overeni.md`. Commituj česky po ucelených krocích ve vlastní větvi.

## Kdy je hotovo

- Každé historické tvrzení má podklad; ve zprávě autorovi stojí, nad čím jsi u osnovy váhal.
- Kroky 1…n fungují na telefonu i notebooku, lišta Další vede až k Dokončit cestu a přehled cesty ukáže prošlé kroky.
- Text dává smysl i tomu, kdo bloky neodkryje.
- Každá zpětná vazba vysvětluje důvod a ptá se dál; nic se neboduje.
- Texty prošly třemi čteními podle skillu `atlas-psani`; přehled cesty říká, o čem cesta je a co si student odnese. Úvod a závěrečný odstavec jsou porovnané s ostatními cestami období; krok se zastánci má mezititulky.
- Na konci se student vrátí ke svému prvnímu tahu a zapíše si vlastní pravidlo do deníku; přehled cesty má `zacatek` a poslední krok `ZaverCesty`.
- Cesta má případ pro Návrat: jiný než její nové případy, s jednou větou po každé ze tří odpovědí.
- Student, který s filozofem cesty nesouhlasí, najde v cestě nebo na jejím konci myslitele, který mu dává za pravdu.
- Student, kterému někdo ubližuje, projde cestou, aniž by četl, že se má smířit.
- Kresba s pohybem, pokud v cestě je, jde zastavit a zastavená hned po načtení ukáže obsah, při omezeném pohybu stojí a text pod ní i text kroku říkají totéž co ona.
- Poslední krok končí kartou Do hodiny (`<DoHodiny />` a soubor v `src/content/do-hodiny/`).
- `npm test` prošlo celé, snímky jsou prohlédnuté, revize (`atlas-revize`) bez zásadních nálezů.