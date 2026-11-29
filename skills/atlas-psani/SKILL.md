---
name: atlas-psani
description: "Psaní a revize každého textu, který v Atlasu myšlení čte student: úvody cest a stránek, kroky, kapitoly, zpětné vazby, hlasy, popisky, věty kdo a proč. Příběh nese informaci, úvod řekne, o čem text je a co si student odnese, citát odpovídá na otázku textu a nic nezní jako stroj. Použij VŽDY při psaní a revizi obsahu atlasu (skilly atlas-cesta, atlas-osobnost, atlas-revize, atlas-data na něj odkazují) a když autor řekne „uprav text“, „ať to zní líp“, „přepiš úvod“, „zní to jako stroj“, „je to nudné“."
---

# Psaní textů Atlasu myšlení

Atlas se má číst jako dobrá kniha literatury faktu: student ji otevře dobrovolně, u každé stránky chce vědět, co bude dál, a zavře ji s tím, že ví víc, než čekal. Nemá to být povinnost, kterou si odškrtne. Tenhle skill je jediné místo, kde stojí pravidla čtivosti a lidského hlasu. Ostatní skilly na něj odkazují a nic z něj neopakují.

Co se píše (tón, tykání, konvence, prameny), drží `CLAUDE.md` a `docs/styl.md`. Tady je, jak to napsat, aby se to četlo samo.

## Kdy ho použít

- **Při psaní** jakéhokoli studentského textu: přečti ho před psaním a text pak projdi podle Postupu při psaní.
- **Při revizi** celku nebo období: perspektiva Lidský hlas a čtivost ve skillu `atlas-revize` se řídí tímhle skillem.
- **Samostatně,** když autor chce text vylepšit, přepsat úvod nebo když něco „zní jako stroj“.

## Reference

- `skills/atlas-psani/references/uvody.md`: přehled cesty a ostatní úvody s ukázkami a zakázanými otevírkami. Čti, když píšeš nebo reviduješ úvod, první větu kroku nebo zpětnou vazbu.
- `skills/atlas-psani/references/citaty-a-pribeh.md`: citát jako odpověď na otázku, zkouška zakrytím a fakta vpletená do děje. Čti, když text má citát nebo životopisné údaje.
- `skills/atlas-psani/references/jako-stroj.md`: znaky strojového textu a co znakem není. Čti při třetím čtení podle Postupu při psaní a při revizi hlasu.
- `skills/atlas-psani/references/prameny.md`: věrnost prameni ve shrnutí a spojovací větě. Čti, když text shrnuje pramen, dialog nebo studii.

## Co dělá dobrou knihu

1. **Otázka táhne čtenáře dál.** Každý text, i zpětná vazba o čtyřech větách, má otázku, na kterou čtenář chce znát odpověď. Odpověď přijde později než otázka. Mezi nimi je napětí, a to je důvod číst dál. Text, který otázku nepoloží, nebo ji hned sám zodpoví, se čte jako výklad.
2. **Informaci nese scéna.** Fakt stojí ve větě, ve které se něco děje. Datum, místo a role patří do děje jako vedlejší okolnost, ne do samostatných vět na začátku.
3. **Jedna konkrétní věc přebije deset obecných.** Chléb a voda řeknou o Epikúrovi víc než „skromný způsob života“. Hledej v podkladech věc, kterou si student zapamatuje a převypráví kamarádovi.
4. **Odstavec dělá jednu práci.** Scéna, nebo myšlenka, nebo protipříklad. Když odstavec dělá dvě, rozděl ho.
5. **Rytmus.** Za dlouhou větou krátká. Věty stejně dlouhé za sebou uspí; stroj je píše přesně takhle. Dvacet pět slov je strop, ne cíl.
   **Rytmus vět ve scéně.** Samé krátké věty jsou taky šablona: v cestách, portrétech a otázkách antiky má průměrná věta necelých deset slov a druhá hodina čtení zní jako telegram (`docs/revize/audit-2026-11-12.md`, nález 5). Ve scéně proto nese aspoň jedna věta odstavce důvod nebo souvislost a smí mít 15 až 25 slov. Hotový text si přečti nahlas.
6. **Sloveso nese větu.** Činný rod a konkrétní slovesa: „Diogenés bydlel v sudu“, ne „bydlení v sudu bylo pro Diogena charakteristické“. Podstatná jména na -ní a -ost a trpný rod („bylo zjištěno“, „je považován“) dělají z vyprávění úřední zápis.
7. **Čtenáři věř.** Pointu nevysvětluj a poslední slovo nech studentovi. Když scéna funguje, věta „Tím ukázal, že…“ ji jen pokazí.
8. **Vypravěč má hlas.** Atlas vypráví někdo, kdo filozofii miluje: smí se divit, smí být vtipný, když vtip vyrůstá z látky (Diogenés a Alexandr), a smí říct, že je něco zvláštní. Nesmí být zdvořilý průvodce, který všechno hodnotí jako zajímavé.

## Postup při psaní

1. **Než začneš:** napiš si pro sebe jednou větou, o čem text je, a otázku, na kterou bude čtenář chtít znát odpověď. Z podkladů vyber jednu konkrétní věc, kterou si student zapamatuje. Nic z toho do textu nekopíruj; je to kompas.
2. **Napiš text** podle skillu, který k němu patří (`atlas-cesta`, `atlas-osobnost`, `atlas-data`). Úvod napiš až nakonec, až víš, co si student opravdu odnese.
3. **Přečti ho třikrát,** pokaždé s jinou otázkou:
   - *Čtivost:* Čtu to jako šestnáctiletý člověk v autobuse. Kde bych to zavřel? Kde se nic neděje? Kde čtu totéž podruhé? Kde text vysvětluje, co scéna už ukázala?
   - *Úvody a citáty:* Říká úvod, o čem to je a co si odnesu, nebo jen osnovu? Odpovídá každý citát na otázku těsně před ním a vrací se text po něm k případu?
   - *Stroj:* Projdi `skills/atlas-psani/references/jako-stroj.md`. Dva nálezy v jednom odstavci znamenají přepsat celý odstavec.
4. **Oprava je vždy konkrétní věc z podkladů:** kdo, kde, co udělal, co řekl. Když v podkladech nic konkrétního není, věta do textu nepatří.
5. **Testy hlídají přesné znění.** Než změníš hotovou větu, najdi ji v `tests/` (`grep -rn`) a test uprav v tomtéž commitu.

## Postup při revizi

- **Čti po celcích, ne po větách.** Vypiš si vedle sebe všechny úvody cest a první větu každého kroku a hledej, co se opakuje:

  ```bash
  for f in src/content/cesty/*.mdx; do echo "## $f"; sed -n '/^---$/,/^---$/!p' "$f" | grep -v '^import\|^<\|^$' | head -3; done
  for f in src/content/cesty/*/*.mdx; do printf '%s: ' "$f"; sed -n '/^---$/,/^---$/!p' "$f" | grep -v '^import\|^<\|^$\|^</' | head -1 | cut -c1-120; done
  ```

- **Úvody** hodnoť podle `skills/atlas-psani/references/uvody.md`, **citáty** podle `skills/atlas-psani/references/citaty-a-pribeh.md` a zkoušky zakrytím, **hlas** podle `skills/atlas-psani/references/jako-stroj.md`.
- **Opravuj rovnou** ojedinělý obrat, který jde přepsat beze změny významu (navazovací vata, pochvala na úvod, pomlčka místo čárky, zbytek značky). **Navrhni** hotovým zněním všechno, co mění příběh, pořadí nebo pointu: nový úvod cesty, přepsanou kapitolu, přesunutý citát. Nové znění zkontroluj proti pravidlům, která hlídají testy a styl, než ho předložíš.
- **Nálezy** zapisuj ve formátu skillu `atlas-revize`. Shluk strojových obratů v jednom kroku, úvod, který shrnuje osnovu, a sbírka citátů bez otázky jsou nálezy „důležité“; ojedinělý obrat je „drobné“.

## Rychlá kontrola

- Má text otázku, na kterou chce čtenář znát odpověď, a přijde odpověď až po ní?
- Říká úvod, o čem to je a co si student odnese, místo osnovy kroků?
- Nese informace scéna, nebo stojí fakta v holých větách na začátku?
- Je v textu aspoň jedna konkrétní věc, kterou si student zapamatuje?
- Odpovídá každý citát na otázku těsně před ním, má uvozovací větu se situací a vrací se text po něm k případu? Nestojí víc citátů za sebou?
- Střídají se délky vět? Nese větu sloveso v činném rodě?
- Nese ve scéně aspoň jedna věta odstavce důvod nebo souvislost, klidně o 15 až 25 slovech? Zní text čtený nahlas jako vyprávění, ne jako telegram?
- Dala by se některá věta beze změny napsat o jiném filozofovi?
- Nezačínají všechny kroky, úvody nebo zpětné vazby stejně?
- Přečetl by to šestnáctiletý člověk dobrovolně až do konce a chtěl by pokračovat další stránkou?
