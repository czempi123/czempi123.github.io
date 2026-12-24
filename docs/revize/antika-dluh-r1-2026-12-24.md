# Revize první třetiny dluhu antiky

24. 12. 2026 · R1 · skilly `atlas-revize` a `atlas-psani` · větev `antika-dluh`

Předmět: profily Zénóna z Eleje, Démokrita a Pyrrhóna, pokus Achilles a želva, Pyrrhónův hlas na otázce 7 a čtyři kresby (Závod s želvou, Zastav šíp, Stejná písmena, Váhy).

**Verdikt: připraveno ke schválení.** Žádný blokující ani důležitý nález. Drobnosti jsou opravené, dvě zůstávají zapsané níž.

## Co bylo ověřeno

- **Prameny.** Sextos, Základy pyrrhónismu I, 25–30, a Diogenés Laertios IX, 36–37, čteny znovu řecky i anglicky (First1KGreek, PerseusDL). Apellés a houba, zdvojené trápení i Démokritova cesta do Athén sedí.
- **Student, kterému někdo ubližuje.** U Pyrrhóna druhé váhy, text pod nimi i výzva říkají, že u křivdy mlčení pomáhá silnějšímu, a jmenují, komu to říct. U Zénóna druhá myšlenka radu „nevšímej si toho“ sama zpochybňuje.
- **Opakování.** Proti Parmenidovi, Epikúrovi a otázkám 6 a 7: med má jen Pyrrhón, písmena jen Démokritos, šíp a želva stojí na dvou různých stránkách.
- **Prohlížeč.** Čtyři stránky a otázka 7 na 390 a 1440 px, snímky ve světlém i tmavém režimu, bloky projeté klávesnicí až do posledního stavu, konzole bez chyb. `scripts/kontrola-fokus.mjs` hlásí u Zénóna a Pyrrhóna na 390 px překryv obsahu se spodní lištou; stejně ho hlásí i u hotového Parmenida a na snímku konce stránky není.

## Opraveno rovnou

- **Achilles, ne Achilleus** (přání autora 24. 12. 2026): v textech, kresbě, datech, testech, podkladech i v adrese `/pokus/achilles-a-zelva/`. Stránka ještě nebyla zveřejněná, přesměrování není potřeba.
- **Démokritos, úvod:** vůl „přímo přede dveřmi“ v prameni není. Otec ho uvázal hned vedle domku.
- **Démokritos, myšlenka 2:** „Kdo ji ruší? Závist.“ → „Co ji ruší? Třeba závist.“ Zlomek B191 jmenuje i jiné příčiny.
- **Zénón, tyran:** „nikoho neprozradil“ → „své spojence neprozradil“. Podle jedné verze naschvál jmenoval tyranovy přátele (IX, 26).
- **Zénón, stanovisko k urážce:** místo „A kdy si to necháš pro sebe?“ se ptá „A komu bys to řekl?“
- **Pyrrhón, srázy:** „odpůrci“ je výklad SEP, Diogenés jmenuje Antigona z Karystu. Nově „O Pyrrhónovi se vyprávělo“ a „Pozdější skeptik to popřel“.
- **Pyrrhón, prasátko:** text tvrdil, že skeptikové takhle vysvětlovali prasátko. Sextos píše o zimě a žízni; k bouři to teď vztahuje stránka sama.
- **Pyrrhón, otázka po bouři:** nesrozumitelná věta o příběhu, který se bál víc, nahrazená dvěma otázkami. Druhá („A kdy měl tvůj strach pravdu?“) dává slovo i oprávněnému strachu.
- **Pyrrhón, myšlenka 1:** snímek ve skupině už mají Váhy; nově rozchod dvou spolužáků.
- **Pyrrhón, výzva:** výjimka platí, „když někdo ubližuje někomu jinému nebo tobě“.
- **Otázka 7:** odpověď vážila důvody, a to je metoda až jeho pokračovatelů. Nově stojí na větě, kterou má pod sebou („Nic není spíš takové než onaké“).
- **Pokus:** „Zénón o ní nemluvil, je naše“ mluvilo o práci autorů; druhá půlka škrtnutá.

## Nálezy

### [drobné] Pojem atom opakuje první větu kapitoly Písmena
- **Kde:** `src/content/pojmy/atom.md`, `priklad`, a `demokritos.mdx`, kapitola 01.
- **Co je špatně:** chléb i jablko se krájejí na půlky, dokud to jde.
- **Proč to vadí studentovi:** kdo z profilu otevře celý pojem, čte skoro totéž.
- **Oprava:** nechat do revize obsahu. Pojem slouží i cestě Proč se bát smrti?, kde příklad chybět nesmí.

### [drobné] Dialog smyslů s rozumem nejde přidat do hodiny samostatně
- **Kde:** katalog hodin, blok Dialog obecně.
- **Co je špatně:** katalog blok Dialog nenabízí u žádné stránky.
- **Proč to vadí:** učitel přidá jen celou kapitolu.
- **Oprava:** rozhodnout pro všechny Dialogy najednou ve větvi `trida-v1`.
