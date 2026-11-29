---
name: "atlas-osobnost"
description: "Psaní stránky osobnosti v Atlasu myšlení (portrét, profil, medailonek), stránky směru nebo pojmu: příběh scénou, velké myšlenky s vlastním pokusem, Zkus to žít, šablona MDX, rychlá kontrola."
---

# Osobnost v Atlasu myšlení

Stránka osobnosti má studentovi ukázat živého člověka při práci: scénu, ve které se rozhoduje nebo ptá, myšlenku v nejsilnější verzi a jeden pokus, který si student vyzkouší sám. Je hotová, když ji šestnáctiletý člověk dočte dobrovolně, na konci ví, co ten člověk myslel a proč, a aspoň jednou sám odpověděl dřív, než si přečetl filozofa.

Tón a pravidla obsahu jsou v `CLAUDE.md` a `docs/styl.md`. Jak psát, aby se stránka četla jako dobrá kniha a nezněla jako stroj (úvody, citáty, rytmus, strojové obraty), drží skill `atlas-psani`: načti ho před psaním. Platí pro každý text stránky včetně scén a zpětných vazeb v YAML, titulků, popisku pod deskou a vět `kdo` a `proc`; úvody, citáty s fakty v ději a strojové obraty jsou v `skills/atlas-psani/references/uvody.md`, `skills/atlas-psani/references/citaty-a-pribeh.md` a `skills/atlas-psani/references/jako-stroj.md`. Bloky a jejich API v `docs/design.md` › Bloky, rozvržení stránky v › Mezery, mřížka, tvary (středová osa stránky osobnosti). Hotové vzory: `src/content/osobnosti/sokrates.mdx` (portrét) a `protagoras.mdx` (profil).

Ve stránce osobnosti hlídej hlavně úvod (scéna a proč toho člověka poznat, dřív než místa a data) a výklad velkých myšlenek (nejdřív problém, na který myšlenka odpovídá, pak myšlenka).

## Tři hloubky

| Hloubka | Pro koho | Co stránka má | Kde vzniká |
| --- | --- | --- | --- |
| **Medailonek** | každý na mapě | jméno, roky, místa, směr, věta „kdo to byl“ (`kdo`), věta „proč si ho pamatujeme“ (`proc`), vztahy | jen data v `src/data/lide.yaml`, bez MDX |
| **Profil** | důležití lidé období | úvod scénou, velký citát, 1–2 kapitoly s blokem, Doba a lidé, dvě velké myšlenky s vlastním pokusem, Zkus to žít, Kam dál | `src/content/osobnosti/<id>.mdx`, `hloubka: profil` |
| **Portrét** | 1–3 klíčové postavy období | totéž, ale celý život ve 4–6 kapitolách, každá s blokem pro studenta; navíc Spor nebo Změň jednu věc | `src/content/osobnosti/<id>.mdx`, `hloubka: portret` |

Hloubku určuje `docs/architektura.md` a pole `hloubka` v `lide.yaml`. Doba a lidé, mini osa, mapa a vztahy se generují z dat; ručně se do nich píšou jen dvě až tři věty (místo narození, konec života).

Stránka směru a pojmu se řídí stejnými zásadami (scéna, nejsilnější verze, vlastní pokus), jen místo životního příběhu vypráví okamžik, kdy směr nebo pojem vznikl. Co je u stránky směru navíc, je v `skills/atlas-osobnost/references/smer.md`.

## Postup

1. **Přečti** `CLAUDE.md`, `docs/styl.md`, skill `atlas-psani`, podkladový list celku (`docs/podklady/…`: Nejsilnější příběhy, Tvrzení s doporučenými formulacemi, Citáty, Rozpory a rozhodnutí), poslední záznamy v `docs/rozhodnuti.md`, osobu v `lide.yaml` a citáty osoby v `zdroje.yaml`.
2. **Podklady nejdřív.** Každé historické tvrzení musí být v podkladovém listu nebo v datech. Když příběh něco potřebuje a v podkladech to není, nepiš to a zapiš to do `docs/podklady/k-overeni.md` (co, kde by se hodilo, co udělat). Když podklady chybějí úplně, nejdřív skill `atlas-overeni`.
3. **Rozvrhni si** v pár bodech, jakou scénou otevřeš úvod a každou kapitolu, jaký blok v ní bude a které dvě myšlenky vybereš. Autorovi osnovu předem neposílej: kde váháš, zvol nejlepší cestu a na konci napiš, nad čím jsi váhal a co by šlo jinak.
4. **Piš** podle šablony (`skills/atlas-osobnost/references/sablona-mdx.md`). Obsah Volby, Změň jednu věc a Sporu patří do `src/content/bloky/<id>.yaml`, do MDX jen `<Volba id="…" />`. Odkryj a Moje stanovisko se píšou přímo do MDX.
5. **Data:** pramen, ze kterého stránka čerpá a v osobě chybí, přidej do `zdroje` osoby v `lide.yaml`. Na novou stránku odkaž z Kam dál souvisejících osob.
6. **Ověř:** `npm test` celé (testy v prohlížeči běží na portu 4322). Novou stránku přidej do `STRANKY` v `tests/e2e/prohlidka.spec.ts`, ať se kontroluje axe, přesah a snímky na 390 a 1440 px ve světlém i tmavém režimu. Snímky si prohlédni a aspoň jeden blok vyzkoušej v prohlížeči. Text přečti třikrát podle Postupu při psaní ve skillu `atlas-psani` (čtivost, úvody a citáty, stroj). Projdi rychlou kontrolu níže.
7. **Zapiš** zásadní volby do `docs/rozhodnuti.md`, vynechané a neověřené do `k-overeni.md`. Commituj česky po ucelených krocích (portrét, profil, kontrola); na GitHub nic bez pokynu autora.

## Reference

- `skills/atlas-osobnost/references/pribeh.md`: jak najít a vyprávět scénu a jaký blok dát do kapitoly. Čti v kroku 3, než si rozvrhneš scény a bloky.
- `skills/atlas-osobnost/references/velke-myslenky.md`: výběr dvou velkých myšlenek a výzva Zkus to žít. Čti v kroku 3 a znovu, když píšeš Myšlenky a výzvu.
- `skills/atlas-osobnost/references/sablona-mdx.md`: kostra souboru s komponentami a poznámky k ní. Čti v kroku 4.
- `skills/atlas-osobnost/references/ukazky.md`: úryvky z hotových stránek a jak to nepsat. Čti v kroku 4, když nevíš, jak má scéna nebo nejsilnější verze vypadat.
- `skills/atlas-osobnost/references/smer.md`: co má navíc stránka směru. Čti navíc k ostatním, když píšeš stránku směru.
- `skills/atlas-cesta/references/aktivity.md`: katalog aktivit a pravidla pestrosti (11: forma portrétu podle života). Čti v kroku 3.
- `skills/atlas-cesta/references/citlive-tema.md`: student, kterého se téma bolestně týká (domov v `atlas-cesta`). Čti v kroku 3, když stránka mluví o smrti, nemoci, křivdě, strachu nebo víře.

## Rychlá kontrola před odevzdáním

- Začíná úvod i každá kapitola scénou, člověkem nebo otázkou?
- Nese každé jméno a každý detail příběh nebo myšlenku? Ostatní popsat, nebo vynechat.
- Má každé historické tvrzení podklad, a co chybělo, je v `k-overeni.md`?
- Je přímá řeč skutečných osob jen v `<Citat />`? Má scéna z dialogu „Platón vypráví…“ a tradovaný příběh „Vypráví se…“?
- Stojí blok před tím, co udělal filozof? Má každá volba vlastní zpětnou vazbu s důvodem?
- Dostal protivník i filozof svou nejsilnější verzi?
- Přečetl by stránku student, kterému někdo ubližuje, aniž by v ní našel radu smířit se (scéna, kde silnější nepomůže; výzva Zkus to žít; citát o snášení bez otázky za ním)?
- Sedí oddíl Doba a lidé a popisek pod deskou na to, co říká text (nikdo se „neznal“ jen proto, že četl; obraz neodporuje vyprávění)?
- Je ve stránce věta, která mluví o naší práci, o pramenech nebo o tom, proč je něco zpracované takhle? Smazat.
- Dala by se některá věta beze změny napsat o jiném filozofovi? Prošel text třemi čteními podle skillu `atlas-psani`? Odpovídá každý citát na otázku před ním?
- Věty do 25 slov, odstavce do 4 vět, tykání, jména a skloňování podle `lide.yaml`, letopočty s nezlomitelnými mezerami?
- Je-li ve stránce kresba s pohybem: říká text totéž i bez ní, jde pohyb zastavit a neopakuje kresbu z cesty?
- Neopakuje kapitola scénu nebo citát, které nese cesta celku? Zeptal ses u každé myšlenky, jestli by jí student mohl pohnout?
- Stránka směru: neopakuje scénu profilu zakladatele ani větu sousedního směru a je každá anekdota v atlasu nejvýš dvakrát?
- Prošlo `npm test` celé a jsou snímky na 390 a 1440 px ve světlém i tmavém režimu prohlédnuté?
- Přečetl by to šestnáctiletý člověk dobrovolně až do konce?
