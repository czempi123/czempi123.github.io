# Redesign v4 (větev `redesign-v4`)

Systematický redesign vzhledu po prvcích, ne po stránkách (zadání R6 v `docs/plany/redesign-v3.md` na větvi `redesign-v3`, autor 5. 12. 2026). Větev stojí na `design-pruchod`. Skilly v pořadí důležitosti: pravidla atlasu o přístupnosti a omezeném pohybu, `awwwards`, vizuální část B skillu `landing-page-design`, `motionsites-web-builder`; stavba podle `atlas-komponenta`.

| Krok | Co | Stav |
| --- | --- | --- |
| 1 | Soupis prvků se stavy a slabinami (`docs/revize/redesign-v4-soupis.md`) | hotovo 5. 12. 2026 |
| 2 | Design systém v `tokens.css` a `docs/design.md`, vzorník `/dilna/vzornik/` | hotovo 5. 12. 2026 |
| 3 | Komponenty po skupinách | hotovo 5. 12. 2026 |
| 4 | Stránky se snímky před a po | hotovo 5. 12. 2026 |
| 5 | Kontrola, testy, referenční snímky, zápis | hotovo 5. 12. 2026 |
| 6 | Schválení autorem a sloučení | čeká na autora |

## Vizuální jazyk

- **Ovládání je výřez z tužšího papíru (karton).** Obrys tužkou (hranice 3 : 1 i bez stínu), pod hranou ostrý stín jako tloušťka kartonu (`--karton`), pod ním měkký stín. Najetí: obrys inkoustem a vyšší hrana, −1 px. Stisk: hrana zmizí, výřez přitisknutý. Zvolené: zatlačené s obrysem inkoustu 2 px a ✓, kroužkem nebo tečkou. Drážky a pole: obrys tužkou (`--vtla-mele`).
- **Hlavní tlačítko** zůstává inkoustové, hranu má v barvě období (`--hrana-p` v `global.css`, protože `--p` se vyhodnocuje až na prvku).
- **Sazba:** větší titulky (h1 42–72 px, h2 31–48 px, jméno 56–108 px, nový stupeň display 54–128 px pro titul Domů) s těsnějším prostrkáním; stupně titulek (20–24), lístek (17–19), malý (16), drobný (14); ovládání 16 px. 212 velikostí v pixelech v komponentách převedeno na stupně. Verzálky jedním prostrkáním `.1em`.
- **Papír:** tišší tečka, pod ní zrno (`--zrno`, SVG šum, v noci tmavý), v tisku nic.
- **Odkazy v textu:** podtržení tužkou 1,5 px, po najetí inkoustem 2 px. Šipka `dal` se po najetí posune o 3 px (ne při omezeném pohybu a v Klidném režimu).
- **Karty, které vedou jinam,** jsou všude `.lezi-odkaz` (nově tradice, odpovědi na stránce otázky, karty v Lidé a směry); hry bez přechodu `box-shadow`.

## Stránky

Po první verzi (autor 5. 12. 2026: „takový 5/10“, úvod Domů se mu nelíbil, odkazy jsou jen zvýrazněný text, jsem moc konzervativní) šel druhý průchod odvážněji ve skladbě, ne jen v prvcích:

- **Domů:** úvod jako koláž na stole. Titul vysázený přímo na papír ve stupni display (bez vytrženého listu), „otázky“ zakroužkované tužkou (tah se dokreslí jednou při příchodu, při omezeném pohybu a v Klidném režimu je hned celý), pruh období přelepený přes konec titulu. Vpravo busta Sókrata na listu s páskou a razítkem (vede na Sókrata) a přes ni lístek první cesty. Pod úvodem čtyři vstupy jako předměty s obrazem (výřez mapy, otazník, razítka lidí, linky deníku), na telefonu dlaždice 2 × 2. Poznat Sókrata je vedlejší tlačítko.
- **Činy na kartách** („Vyzkoušet na sobě“, „Dočíst, jak to bylo“, „Rozložit mapu“, „Vydat se na cestu“) jsou malá tlačítka z kartonu (`.cin` v `global.css`); karta celá vede jinam, čin ukazuje, že se dá vzít.
- **Přehled cesty:** na notebooku dva sloupce, vlevo obálka cesty, vpravo trasa kroků na listu (lepí se pod hlavičkou); kroky jsou zastávky na čárkované linii tužkou. Kam dál přes celou šířku.
- **Krok cesty:** nadpis ve stupni h1 a za ním velká obrysová číslice kroku tužkou v barvě období.
- **Otázky:** každá otázka je list na stole, otázka velkým písmem se šipkou, cesty k ní jako lístky; otázka bez stránky leží čárkovaně.
- **Lidé a směry:** název období na pruhu papíru období s vytrženým okrajem; směry se stránkou a úvodní odkazy jako tlačítka z kartonu.
- **Kam dál:** na telefonu nízké lístky se šipkou vpravo.
- **404:** Domů a tři vstupy jako tlačítka.
- Profil, medailonek, období, otázka, Mapa a čas, deník a úvody převzaly systém z tokenů beze změny skladby.

## Nad čím jsem váhal

- **Karton, nebo tisk:** redesign-v3 zkoušel tisk (obrys inkoustem a plný posunutý stín). Karton je tišší (obrys tužkou, hrana v barvě kartonu), drží papírový styl a stále dává hranici, kterou neumorfismus neměl. Tisk zůstal jen v hraně hlavního tlačítka.
- **Plovoucí lišta** z redesign-v3: nevzal jsem. Průsvitná lišta s rozostřením je sklo, ne papír; hlavička zůstává pruhem papíru a aktivní vstup je teď zřetelně zatlačený s obrysem.
- **Velké jméno v patě a obří čísla období:** nevzal jsem, autor nechtěl čísla atlasu; obrysovou číslici jsem použil jen u kroku cesty, kde říká, kde v cestě student je.
- **Profil** jsem skladbou nechal: titulek s pruhem a deska jsou už koláž. Silný moment profilu nese větší jméno na listu; odvážnější profil by stál za samostatný krok.

## Co zůstává na později

- Pořadí nadpisů h1 → h3 na 107 stránkách (bloky mají h3 bez h2 nad sebou) a malé cíle u jmen v razítkách Doby a lidí: stav před redesignem, strojová kontrola je hlásí (`node scripts/kontrola-stranek.mjs`).
- Popisky mini mapy v širokém pásu stránky období jsou větší než text (z designového průchodu).
