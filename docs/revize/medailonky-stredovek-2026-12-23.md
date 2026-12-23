# Revize: medailonky středověku (23. 12. 2026)

Šest stránek (Jan Scotus Eriugena, Roger Bacon, Jan Duns Scotus, Mistr Eckhart, Jan Buridan, Christine de Pizan), hlas Christine de Pizan na otázce 8 a hra Dvě kupy sena. Podklady: `docs/podklady/medailonky-stredovek.md`.

**Verdikt: připraveno ke schválení.** Žádný blokující nález nezůstal. Všechny důležité jsou opravené, jeden drobný se týká celého atlasu a je navržený na později.

## Co jsem ověřil zvlášť

| Otázka | Výsledek |
| --- | --- |
| Sedí věty kdo a proč s podklady? | Ano. Dvě jsem upřesnil (Bacon, Christine), viz níž. |
| Je osel připsaný Buridanovi? | Ne. Karta i rozuzlení říkají, že mu ho připsali jiní. |
| Žádá Christine volební právo nebo úřady? | Ne, hlas i stránka mluví jen o učení. |
| Podvržený Eckhart, Baconovo vězení, pisátka, Seina? | Nikde na stránkách ani ve hře. |
| Prozrazuje hra odpověď o kus výš? | Ne. |
| Opakují se sousední stránky? | Bacon a Buridan měli tutéž otázku o Aristotelovi. Opraveno (nález 1). |
| Averroova námitka proti datlím | Ověřená v překladu S. van den Bergha, Nesoudržnost nesoudržnosti, první rozprava. Doplněná do rozuzlení. |

## Nálezy podle dopadu

### 1. [důležité, opraveno] Dvě hry na Buridanově stránce
- **Kde:** `StrankaMedailonku.astro`, `stranky-osob.ts`
- **Co bylo špatně:** Tipni si se ptalo na totéž jako u Rogera Bacona (kolik životů dělí člověka od Aristotela) a osel, kvůli kterému stránka vznikla, stál až pod ním.
- **Proč to vadilo studentovi:** Nejdřív potkal hru, kterou už znal, a k oslovi nemusel dojít.
- **Oprava:** Kresba z pole `kresba` hru z dat nahradí a stojí vedle karty, takže je na počítači celá na první obrazovce. Nabídne se i učiteli při přípravě hodiny.

### 2. [důležité, opraveno] Spor lidí, kteří se nejspíš nepotkali
- **Kde:** Ockham a Duns Scotus na obou stránkách a v Mapě a čase
- **Co bylo špatně:** Protože žili zároveň, stránka tvrdila, že se přeli. Setkání doložené není, Ockham odpovídal na Scotovo učení.
- **Proč to vadilo studentovi:** Odnesl by si osobní hádku, která se nestala.
- **Oprava:** Vztah má nové nepovinné pole `naDalku`. Teď stojí „přel se s jeho učením“.

### 3. [důležité, opraveno] Pruh vybraného člověka v tmavém režimu
- **Kde:** Současníci, `MiniOsa.astro`
- **Co bylo špatně:** Pruh bral barvu pole doby, která je tmavá v obou režimech.
- **Proč to vadilo studentovi:** Neviděl, kdy žil člověk, kvůli kterému přišel.
- **Oprava:** Pruh bere barvu písma doby, která má denní a noční podobu. Změřeno na stránkách ze všech tří hotových dob (Sókratés, Anaxagorás, Epiktétos, Musonius Rufus, Duns Scotus).

### 4. [důležité, opraveno] Christine „působila“ v Paříži ve čtyřech letech
- **Kde:** `lide.yaml`, mini mapa a Přehrát život
- **Oprava:** Paříž je rozdělená na pobyt od roku 1368 a působení od roku 1390, kdy začala psát.

### 5. [drobné, opraveno] Rozuzlení hry s oslem
- Titulek „Čí je ten osel?“ se ptal na to, co karta nahoře už řekla. Teď stojí „Vybrat, nebo počkat?“.
- Přibyla Averroova odpověď: hladový člověk mezi datlemi nevybírá, protože ho nasytí kterákoli; vybírá, jestli si vezme, nebo odejde s prázdnou.
- Chrpy v seně mají pevnou barvu a jsou vidět i v tmavém režimu. Proužek štítku nad hrou už nesplývá s modrým polem.

### 6. [drobné, opraveno] Věty a tvary
- **Roger Bacon:** nová věta proč říká, co četl (diamant rozbije jen kozlí krev) a co viděl na vlastní oči.
- **Christine:** „ukázala, že dívky se naučí totéž“ je „hájila“. Je to její stanovisko, ne pokus.
- **Duns Scotus:** třetí a sedmý pád je Dunsovi a Dunsem (bylo Dunsi a Dunsí).

### 7. [drobné, k rozhodnutí později] Přesná čísla u přibližných let
- **Kde:** Dva životy, celý atlas („Dělí je asi 183 let“, „asi 839 let“)
- **Co je špatně:** Roky narození a smrti jsou jen přibližné, rozdíl vychází na rok přesně.
- **Proč to vadí studentovi:** Vypadá to jako doložený údaj.
- **Oprava:** Když je kterýkoli rok přibližný, zaokrouhlit na desítky („asi 180 let“, „asi 840 let“). Mění to stránky všech dob a jejich testy, proto to nepatří do téhle větve.

## Technická kontrola

- Všech šest stránek na 390 a 1440 px, světle i tmavě: nic nepřetéká, konzole bez chyb.
- Klávesnice: `scripts/kontrola-fokus.mjs` na šesti stránkách a otázce 8 bez nálezu. Hra jde dohrát jen klávesnicí, fokus po každém tahu přejde na další volbu a není schovaný pod spodní lištou (výšky 700, 844, 900 a 920 px).
- Omezený pohyb: hra dojde do stejného konce. Bez JavaScriptu zůstane kresba, úvodní věta a celé rozuzlení.
- Testy: kontrola typů bez chyb, 2163 testů dat, 1216 z 1218 testů stránek v prohlížeči. Dva neprošly kvůli časování pod zátěží (`klidny-rezim.spec.ts:13` kontrast štítku, `minuta.spec.ts:45` o sekundu jiný čas); zopakované třikrát prošly pokaždé a kódu této větve se netýkají.

Snímky: `Claude outputs/medailonky-r/`, výběr v projektu `medailonky-stredovek/snimky-r/`.
