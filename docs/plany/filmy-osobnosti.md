# Větev filmy-osobnosti: filmy na stránkách osobností

Stav, kroky a zadání větve `filmy-osobnosti`. Vzniklo 26. 11. 2026 na přání autora: každý významný filozof má mít vlastní film, nahraný na autorův kanál YouTube a nabídnutý na své stránce. Začíná se Marcem Aureliem, Senecou a Sókratem; další osobnosti přibudou stejným postupem.

## Proč

Autor 26. 11. 2026: video je skvělá forma předání informací, a tihle tři mají největší potenciál. Navazuje na Zásadu z 12. 11. 2026 (atlas má hlavně bavit a cvičit různé druhy paměti) a na rozhodnutí z 26. 11. 2026 (`docs/rozhodnuti.md`, film-0 K2): vlastní video vyrobené pro atlas smí být na autorově kanálu YouTube.

## Jak se postupuje (autor 26. 11. 2026)

1. **Náměty:** Claude nabídne ke každé osobnosti několik scén se stylem. Scény nevybírá Claude, ale autor.
2. **Scénář:** autor a Claude ho rozpracují spolu, film po filmu.
3. **Zadání:** teprve hotový scénář jde jako zadání do Lemo-Opuscar.

**Styl podle scény:** každý film má výtvarný jazyk, tempo a hudbu podle energie své scény (autor 26. 11. 2026). Nejde o jednotnou řadu; dřevoryt z videa hrušek je jen jedna z možností.

## Co platí

- **Video je doplněk stránky, ne náhrada.** Text stránky řeší tmavý režim, čtečku i omezený pohyb; film nesmí říct nic podstatného, co stránka neříká.
- **Soukromí jako u film-0 › Video na YouTube:** přehrávač až na klepnutí, do té doby žádný požadavek na YouTube (ani náhled z `i.ytimg.com`), `youtube-nocookie.com`, `rel=0`. Přehrávač postaví krok V větve `film-0`; tahle větev ho použije.
- **Hlas:** zatím bez hlasu, s titulky, hudbou a ruchy (Poslechni si je odložené 12. 11. 2026; autor ho možná namluví sám). Zdroj videa zůstává v `Claude outputs/`, hlas jde přidat později. Kdyby scénář hlas potřeboval, rozhodne autor u scénáře.
- **Zásada aktivit:** film končí otevřenou otázkou a po něm přijde čin (věta do deníku jako u bloku Film).
- **Prameny:** titulky a citáty jen z podkladů a pramenů (`atlas-overeni`), vlastní převody jako u ostatních citátů; u každého námětu se rozliší jisté a tradované.
- **Hotový obsah se mění jen přidáním**, nic se nestahuje, videa nejdou do repozitáře (jen id videa), na GitHub nic bez schválení v Uzavření.

## Náměty

Výběr čeká na autora. Ověření pramenů přijde až se scénářem.

**Marcus Aurelius**
- M1 Noc ve stanu u Dunaje: císař si po dni války píše jen pro sebe, že ráno potká nevděčné a zlé lidi a nemá se na ně zlobit (Hovory II, 1; kniha I končí „u Kvádů na Hronu“). Tiché a soukromé: tuš a písmo rukou na papyru, světlo svíčky, pomalé tempo, sólový nástroj.
- M2 Vzpoura Avidia Cassia (175): na falešnou zprávu o Markově smrti se vojevůdce prohlásí císařem a Marcus chce odpustit; dopisy spiklenců prý spálil nepřečtené (Cassius Dio, kniha 71/72; s tradovanými místy). Politický thriller: ostrý kontrast, mince a busty jako plakát, rychlý střih, bubny.
- M3 Pohled shora: od stanu se obraz vzdaluje přes vojsko, říši a moře až k hvězdám, a pak zpátky k jednomu člověku (Hovory VII, 48; IX, 30). Velkolepé, ale klidné: plynulý zoom po mapě, kosmická hudba.
- M4 Děkovná kniha: Hovory I je seznam, co se naučil od koho (děda, matka, učitelé). Teplé: mozaika, kamínek po kamínku, každý člověk jeden kamínek, a na konci z nich vznikne Marcus.

**Seneca**
- S1 Večerní zkouška dne: zhasne lampa, žena ztichne a Seneca si projde den, kde se rozčílil a co příště jinak (O hněvu III, 36). Intimní: stínohra, jedna lampa, ticho a pár tónů.
- S2 Turranius: devadesátiletý správce, kterého Caligula pošle do výslužby, si lehne a nechá se celým domem oplakávat jako mrtvý, dokud nedostane úřad zpátky (O krátkosti života 20, 3). Groteska: němý film, titulkové karty, zrychlené tempo, klavír.
- S3 Vyhnanství na Korsice: vyhnaný syn píše útěchu matce Helvii, ne ona jemu (Útěcha Helvii). Dojemné: akvarel, moře, vlny, dopis se píše před očima.
- S4 Vychovatel Nerona: Seneca vychovává nejnebezpečnějšího žáka Říma a nakonec mu chce vrátit celé bohatství, aby mohl odejít (Tacitus, Letopisy XIV, 53–56). Napjaté: divadelní scéna, masky, šachovnice; film končí před Senekovou smrtí.

**Sókratés**
- Ó1 Delfská věštba: Chairefón přinese odpověď, že nikdo není moudřejší než Sókratés, a Sókratés jde zkoušet politika, básníka a řemeslníka (Obrana 21a–22e). Pátrání: detektivka v komiksových panelech, svižné tempo, každý vyslýchaný jeden panel.
- Ó2 Noc v Potidaji: Sókratés stojí v táboře zamyšlený celou noc, vojáci si k němu vynesou rohože a pozorují ho; ráno se pomodlí ke slunci a odejde (Symposion 220c–d, vypráví Alkibiadés). Snové: časosběr od soumraku k úsvitu, hvězdy putují nad postavou, ambient.
- Ó3 Euthyfrón před soudem: muž, který jde žalovat vlastního otce, ví přesně, co je zbožné, dokud se ho Sókratés nezeptá (Euthyfrón). Hravé: slova se odrážejí jako míček, typografie v pohybu, rychlé střídání replik.
- Ó4 Kritón ve vězení: přítel má podplacené stráže a útěk připravený, Sókratés nechá promluvit zákony (Kritón). Vážné: šero, mříže, světlo úsvitu. Pozor: blízko smrti a cesta 7 Kritóna už používá (krok 7, blok Útěk z vězení).

## Kroky

| Krok | Co | Model · úsilí · kde | Stav |
| --- | --- | --- | --- |
| Náměty | Náměty scén se stylem pro tři osobnosti | Opus 5.5 · high · chat | hotovo 26. 11. 2026 |
| Volba | Autor vybere scénu (a případně upraví styl) u každé osobnosti | — | **čeká na autora** |
| S1–S3 | Scénář filmu, společně s autorem, film po filmu: záběry, titulky, citát, styl, hudba, otázka na konci, věta do deníku; ověření pramenů (`atlas-overeni`, `atlas-psani`), podkladový list `docs/podklady/film-<osoba>.md` | Opus 5.5 · high s vyhledáváním · chat | čeká |
| Z | Zadání pro Lemo-Opuscar ze schváleného scénáře | Opus 5.5 · medium · chat | čeká |
| F | Výroba filmu, render, kontaktní list, snímek na 390 px, `.srt`, návrh názvu a popisu na YouTube | Opus 5.5 · high · Claude Code | čeká |
| — | Autor zhlédne, případně oprava; nahraje na YouTube jako neveřejné a pošle id | — | čeká |
| K | Po uzavření `film-0`: přehrávač z kroku V na stránkách osobností, věta do deníku, testy (bez klepnutí žádný požadavek na YouTube), snímky (`atlas-komponenta`) | Opus 5.5 · high · Claude Code | čeká na film-0 |
| R | Revize očima studenta, učitele a filozofa; titulky proti podkladům; Zásada aktivit (`atlas-revize`) | Opus 5.5 · high · chat | čeká |
| O a Uzavření | Opravy, `npm test`, zápis do rozhodnutí a do skillu `atlas-osobnost`, postup pro další osobnosti; sloučení a GitHub jen se schválením | Opus 5.5 · high · Claude Code | čeká |

**Souběh s film-0.** Větev bude žít ve vlastní složce `/Users/vojtechczempka/Atlas-filmy` (git worktree z `main`), aby se nepletla s `film-0` v `/Users/vojtechczempka/Atlas`. Založí ji první krok, který zapisuje do repozitáře (S1).
