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
- **Písmo a barvy** (autor: „můžeš změnit všechno krom funkčnosti“): nadpisy ve Fraunces (variabilní, opsz a wght, OFL, lokálně z `@fontsource-variable/fraunces`), čtení zůstává v Newsreaderu, ovládání v Instrument Sans, ruka v Kalamu. Den má teplejší krémový papír (`#EEE8DA`, list `#FCF9F1`); kontrast drží `tests/data/kontrast.test.ts`.
- **Papír:** tečka, pod ní zrno (`--zrno`, SVG šum, v noci tmavý) a světlo lampy (`--svetlo`: u horního okraje světlejší, k okrajům okna tmavne, pevně k oknu); v tisku nic.
- **Odkazy v textu:** podtržení tužkou 1,5 px, po najetí inkoustem 2 px. Šipka `dal` se po najetí posune o 3 px (ne při omezeném pohybu a v Klidném režimu).
- **Karty, které vedou jinam,** jsou všude `.lezi-odkaz` (nově tradice, odpovědi na stránce otázky, karty v Lidé a směry); hry bez přechodu `box-shadow`.

## Stránky

Po první verzi (autor 5. 12. 2026: „takový 5/10“, úvod Domů se mu nelíbil, odkazy jsou jen zvýrazněný text, jsem moc konzervativní) šel druhý průchod odvážněji ve skladbě, ne jen v prvcích:

- **Domů:** úvod jako koláž na stole. Titul vysázený přímo na papír ve stupni display (bez vytrženého listu); mezi „dlouhé“ a „dějiny.“ se natáhne čárkovaná osa s osmi tečkami období (jednou se protáhne zleva, při omezeném pohybu a v Klidném režimu stojí). Pruh období pod titulem. Pod ním perex se začátkem a vedle busta Sókrata na listu s páskou (vede na Sókrata) a lístek první cesty, vedle sebe a bez překrytí. Pod úvodem čtyři vstupy jako předměty s vlastním obrazem (pravítko let s jezdcem, otazník, tři busty jako výstřižky, linky deníku), na telefonu dlaždice 2 × 2. Oddíl Na stole má nadpis s poznámkou rukou jako Osm období. Licence obrázků pod lístky na začátek.
- **Činy na kartách** („Vyzkoušet na sobě“, „Dočíst, jak to bylo“, „Rozložit mapu“, „Vydat se na cestu“) jsou malá tlačítka z kartonu (`.cin` v `global.css`); karta celá vede jinam, čin ukazuje, že se dá vzít.
- **Přehled cesty:** na notebooku dva sloupce, vlevo obálka cesty, vpravo trasa kroků na listu (lepí se pod hlavičkou); kroky jsou zastávky na čárkované linii tužkou. Kam dál přes celou šířku.
- **Krok cesty:** nadpis ve stupni h1 a za ním velká obrysová číslice kroku tužkou v barvě období.
- **Otázky:** každá otázka je list na stole, otázka velkým písmem se šipkou, cesty k ní jako lístky; otázka bez stránky leží čárkovaně.
- **Lidé a směry:** název období na pruhu papíru období s vytrženým okrajem; směry se stránkou a úvodní odkazy jako tlačítka z kartonu.
- **Rám (po pokynu „redesign celého webu, ne maličkosti“):** vstupy v hlavičce jsou záložky zápisníku visící od horního okraje (aktuální delší, v papíru lístku s proužkem období a obrysem inkoustu); hlavička má zrno a světlo jako stránka. Pata je tiráž na vytrženém listu s poznámkou rukou „Ptej se dál.“ a visačkami Pojmy a Pro učitele.
- **Titulky všech stránek** se tisknou přímo na papír (bez vytrženého listu), pruh v papíru období se přelepí pod ně. List zůstává jen pro čtení.
- **Činy** („Vydat se na cestu“, „Vyzkoušet na sobě“, „Pokračuj“) jsou visačky z kartonu s dírkou (`.cin`); po najetí se zhoupnou.
- **Profil:** jedna velká obrysová číslice kapitoly na levém okraji (od 1100 px), jako číslo kroku cesty.
- **Domů:** jeden proklik na Sókrata (busta s názvem Poznat Sókrata), tlačítko Poznat Sókrata zmizelo.
- **Kam dál:** na telefonu nízké lístky se šipkou vpravo.
- **404:** Domů a tři vstupy jako tlačítka.
- Profil, medailonek, období, otázka, Mapa a čas, deník a úvody převzaly systém z tokenů beze změny skladby.

## Nad čím jsem váhal

- **Karton, nebo tisk:** redesign-v3 zkoušel tisk (obrys inkoustem a plný posunutý stín). Karton je tišší (obrys tužkou, hrana v barvě kartonu), drží papírový styl a stále dává hranici, kterou neumorfismus neměl. Tisk zůstal jen v hraně hlavního tlačítka.
- **Plovoucí lišta** z redesign-v3: nevzal jsem. Průsvitná lišta s rozostřením je sklo, ne papír; hlavička zůstává pruhem papíru a aktivní vstup je teď zřetelně zatlačený s obrysem.
- **Velké jméno v patě a obří čísla období:** nevzal jsem, autor nechtěl čísla atlasu; obrysovou číslici jsem použil jen u kroku cesty, kde říká, kde v cestě student je.
- **Profil** jsem skladbou nechal: titulek s pruhem a deska jsou už koláž. Silný moment profilu nese větší jméno na listu; odvážnější profil by stál za samostatný krok.

## Průběh s autorem

- 5/10 po první verzi: úvod Domů, odkazy jako holý text, moc konzervativní, ale ne prodejní stránka. Odpověď: koláž, předměty, činy jako tlačítka, odvážnější přehled cesty, krok, Otázky, Lidé.
- 6/10 po druhé: slabé pozadí, divně překrytý Sókratés, titul „nic moc“, opakované grafické prvky. Odpověď: osa dějin v titulu, busta volně, sytější papír se světlem, vstupy s vlastními obrazy.
- „Můžeš změnit všechno krom funkčnosti“ a „cesta má vést k redesignu celé stránky“: písmo Fraunces, teplejší paleta, nový rám, titulky na papíře, visačky, dvojí proklik na Sókrata pryč, silnější papír.

## Co zůstává na později

- Pořadí nadpisů h1 → h3 na 107 stránkách (bloky mají h3 bez h2 nad sebou) a malé cíle u jmen v razítkách Doby a lidí: stav před redesignem, strojová kontrola je hlásí (`node scripts/kontrola-stranek.mjs`).
- Popisky mini mapy v širokém pásu stránky období jsou větší než text (z designového průchodu).

## Zadání dalšího kroku

Opus 5.5 · high.

```text
Redesign v4, krok R7: dokončit redesign celého webu. Pracuj v repozitáři na mém Macu (/Users/vojtechczempka/Atlas) na větvi redesign-v4. Přečti CLAUDE.md, docs/styl.md, docs/plany/redesign-v4.md (celý, hlavně Průběh s autorem) a v docs/design.md oddíly Tokeny, Papír a Rozvržení; archiv nečti. Nic neposílej na GitHub. Skilly awwwards, landing-page-design (jen vizuální část B), motionsites-web-builder a atlas-komponenta.

Měřítko: atlas má z konceptu (papír, inkoust, páska, barvy období, stůl s věcmi) vyrůst v opravdu uhlazený web, ne v drobné úpravy; funkce bloků a stránek zůstávají, měnit se smí vše ostatní (písmo, barvy, překryvy, skladba). Nikdy prodejní stránka, žádná čísla atlasu, žádné tabulkové oddíly, nic nepřekrývá tvář, žádný grafický prvek dvakrát na jedné obrazovce, každý odkaz jako předmět nebo visačka, ne holý text.

Hotové jsou: rám (záložky v hlavičce, tiráž), Domů, přehled a krok cesty, Otázky, Lidé a směry, titulky na papíře, visačky, Fraunces. Zbývá stejně odvážně: rám aktivity a bloky v kroku (pata, zpětná vazba, hlava bloku), profil celý (hlavička: cesty a otázky jako předměty, Doba a lidé, Kam dál), medailonek, stránka období (dvakrát „Středověk“ v hlavičce), stránka otázky (hlasy), Mapa a čas, deník, úvody a tradice, hlavička a spodní lišta na telefonu. U každé snímky před a po (node scripts/snimky-listy.mjs) na 390 a 1440 px ve dne i v noci, po každé stránce krátkou zprávu se snímky. Pak node scripts/kontrola-stranek.mjs (žádný nový nález), dotčené testy, celé npm test jednou na pozadí, referenční snímky obnov a prohlédni. Zapiš do docs/plany/redesign-v4.md a pošli mi snímky před a po, nad čím jsi váhal a prompt dalšího kroku (sloučení po mém schválení).
```
