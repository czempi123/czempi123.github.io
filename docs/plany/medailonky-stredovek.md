# Medailonky středověku

Větev `medailonky-stredovek` (z `main`, d1bc638), worktree `.claude/worktrees/medailonky-stredovek`. Založeno 22. 12. 2026. Podklady: `docs/podklady/medailonky-stredovek.md`. Plán období: `docs/plany/stredovek.md`.

Šest lidí, kteří ve středověku ještě chybí, dostane stránku z dat: Jan Scotus Eriugena, Roger Bacon, Jan Duns Scotus, Mistr Eckhart, Jan Buridan s oslem a Christine de Pizan. Christine k tomu dostane hlas na otázce 8. Vlna uzavírá lidi středověku; zbude jen Šankara (`jinde-asie`).

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Ověřené podklady k šesti lidem, návrh hlasu, tenhle plán | Opus 5.5 · high se skillem `atlas-overeni` | hotovo 22. 12. 2026 |
| D | Data a medailonky: lidé, místa, vztahy, zdroje, citáty | Sonnet 5.5 · medium se skillem `atlas-data` | na řadě |
| H | Hlas Christine de Pizan na otázce 8, osa hlasů s osmi hlasy, počty v testech | Opus 5.5 · high se skillem `atlas-psani` | po D |
| K | Prvek „Dvě kupy sena“ na Buridanově stránce (jen když ho autor schválí, bod 1) | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | po D |
| R + O | Revize očima filozofa, historika, studenta, učitele a uživatele; opravy; celé `npm test` | Opus 5.5 · high se skillem `atlas-revize` | po H a K |
| Uzavření | Schválení autorem, sloučení do hlavní větve, GitHub, archiv | Opus 5.5 · medium | nakonec, jen s výslovným souhlasem |

**Proč v tomhle pořadí.** Hlas i osel potřebují osobu v datech. H a K se dotýkají jiných souborů, ale oba mění testy, proto jdou za sebou. Revize vidí všechno najednou.

**Souběh.** Ve worktree `revize-atlasu` běží nová podoba celého atlasu. Tahle větev mění hlavně data, takže se potkají nejspíš u počtů v testech a v kroku K u stránky medailonku. Kdo se sloučí druhý, srovná konflikty.

## Co si student odnese do života

| Člověk | Myšlenka | Kdy se mu hodí |
| --- | --- | --- |
| Eriugena | Ptej se na důvod, ne na to, kdo to řekl | „Říkal to učitel“, „má to milion zhlédnutí“ |
| Roger Bacon | Co všichni opakují, se dá zkusit | rada, kterou každý přeposílá a nikdo nezkusil |
| Duns Scotus | Nejsi kus z řady a věci mohly být i jinak | srovnávání s ostatními; „to se muselo stát“ |
| Eckhart | Nejdřív jaký jsem, pak co dělám; pomoc má přednost před vlastním zážitkem | seznam úkolů místo člověka; kamarád volá v nevhodnou chvíli |
| Buridan | Odklad je taky volba a má smysl, jen když ještě něco zjišťuješ | výběr školy, dvě stejně dobré možnosti |
| Christine de Pizan | „Nerozumí tomu“ často znamená „nikdo ho to neučil“ | skupinová práce, kde mluví pořád titíž |

## Co jsem v podkladech zjistil

- **Osel není Buridanův.** V jeho spisech není a jméno je doložené až z roku 1597. Buridan psal, že rozhodnutí jde odložit, dokud rozum něco zjišťuje.
- **Cesta do Avignonu** je v jeho výkladu Etiky (III, 1), ale jako názor, který uvádí za druhé. Proto z ní není citát.
- **Eckhartova věta o modlitbě „děkuji“ je podvržená.** Místo ní je pravý citát z Poučných rozhovorů.
- **Baconovo vězení, Eriugenova smrt pod pisátky a Buridan v pytli v Seině** jsou legendy nebo dohady. Na stránky nejdou.
- **Christine nežádala volební právo.** V téže kapitole, ze které je citát, Rozum říká opak. Hlas proto mluví jen o učení.

## Nad čím jsem váhal

- **Duns Scotus a citát o mučení.** Je zapamatovatelný a pravý, ale bez vysvětlení zní krutě. Nechal jsem ho s popiskem, že jde o nadsázku. Když v kroku D nebude působit dobře, stránka obstojí i bez citátu.
- **Eckhart bez směru.** Ke scholastice patří školou, ne kázáním, kvůli kterému ho lidé čtou.
- **Eriugena jen s jedním místem.** Dvůr se stěhoval; vybral jsem Laon jako přibližný.
- **Christine a osm hlasů.** Otázka 8 bude nejplnější v atlasu. Její myšlenka tam ale chybí a jako jediná žena tam otevírá, kdo se vůbec směl učit.
- **Zkrácený citát Christine.** Vypadl konec o „jemnostech umění a věd“, aby se věta vešla do hry Kdo to řekl? Hlas může použít plné znění.

## Co rozhodnout

1. **Buridanův osel: hrát, nebo jen zmínit?** Plán období s prvkem počítá, ale stránka z dat na něj nemá místo a chce krok K navíc. Doporučuji postavit malý prvek.
2. **Obrázky.** Doporučuji jediný: Christine podává knihu královně (Harley MS 4431, volné dílo, Wikimedia Commons, 1500 × 1159). Stažení potřebuje výslovný souhlas.

## Zůstává na později

- Česká stopa Eckharta (generální vikář pro Čechy) pro stránku období nebo Husův profil.
- Christine čte Boëthia do půlnoci: možný odkaz z cesty 12.
- Srovnání citátu Christine s překladem V. Soukupové (Argo 2018).

## Po P6 (22. 12. 2026)

Podklady k šesti lidem jsou ověřené v heslech SEP a IEP a v pramenech; pět citátů má originál a místo. Hlas Christine je navržený. Do skillu `atlas-overeni` přibyl podvržený citát Eckharta. Data, stránky ani obrázky se nezměnily, testy proto neběžely. Neověřené věci jsou v podkladech v posledním oddílu.

## Zadání kroku D

```text
Pokračuj ve větvi `medailonky-stredovek`: krok D, šest lidí do dat a jejich medailonky.
Model a úsilí: Sonnet 5.5 · medium, skill `atlas-data`; věty kdo a proč podle `atlas-psani`.

Kde: worktree `/Users/vojtechczempka/Atlas/.claude/worktrees/medailonky-stredovek`. Git, npm a testy přes Desktop Commander. Vzdálené nástroje na soubory pod `.claude/` nezapisují, piš přes device_bash. Jiné worktree neměň, `git worktree prune` nespouštěj.

Čti jen: `CLAUDE.md`, `docs/plany/medailonky-stredovek.md`, `docs/podklady/medailonky-stredovek.md` a v `src/data/` vzory al-Fárábí, al-Ghazálí a Ockham.

Udělej:
1. Podívej se, jestli se hlavní větev od založení větve posunula. Když ano, slouč ji nejdřív do `medailonky-stredovek`.
2. Přenes z podkladů šest lidí do `lide.yaml`, osm míst do `mista.yaml`, vztahy do `vztahy.yaml` a zdroje a pět citátů do `zdroje.yaml` (`preklad.druh: vlastni`, u každého originál a místo). Návrhy YAML srovnej se schématem (`src/lib/schema.ts`), hlavně rozmezí roku narození Rogera Bacona.
3. `otazky: [8]` u Christine de Pizan zatím vynech, přijde s hlasem v dalším kroku.
4. Projdi šest stránek `/osobnost/<id>/` na 390 a 1280 px, světle i tmavě: mapa bez překryvu bodů (Poissy u Paříže, Tambach u Erfurtu; když se kryjí, vypusť menší místo), smysluplná malá hra a u Dunse Scota jasné, že věta o mučení je nadsázka. Ulož snímky.
5. Spusť testy dat a testy, kterých se změna týká (počty lidí a medailonků, stránky křesťanství a scholastiky, mapa). Celé `npm test` jednou na konci. Playwright s vlastním `PW_PORT`, port nejdřív ověř přes `lsof`.
6. Doplň do plánu Po D a hotové zadání dalšího kroku H s modelem a úsilím.

Hranice: obrázky nestahuj bez výslovného souhlasu autora. Buridanova osla jen zmiň ve větě `proc`, prvek „Dvě kupy sena“ staví krok K. Commit česky do větve, nic neslučuj do main a neposílej na GitHub. Co má autor rozhodnout, polož jako kartičku s doporučením.

Na konci: co je hotové, snímky, nad čím jsi váhal, a zadání dalšího kroku.
```
