# Redesign v4 (větev `redesign-v4`)

Systematický redesign vzhledu po prvcích, ne po stránkách (zadání R6 v `docs/plany/redesign-v3.md` na větvi `redesign-v3`, autor 5. 12. 2026). Větev stojí na `design-pruchod`. Skilly v pořadí důležitosti: pravidla atlasu o přístupnosti a omezeném pohybu, `awwwards`, vizuální část B skillu `landing-page-design`, `motionsites-web-builder`; stavba podle `atlas-komponenta`.

| Krok | Co | Stav |
| --- | --- | --- |
| 1 | Soupis prvků se stavy a slabinami (`docs/revize/redesign-v4-soupis.md`) | hotovo 5. 12. 2026 |
| 2 | Design systém v `tokens.css` a `docs/design.md`, vzorník `/dilna/vzornik/` | hotovo 5. 12. 2026 |
| 3 | Komponenty po skupinách | hotovo 5. 12. 2026 |
| 4 | Stránky se snímky před a po | hotovo 5. 12. 2026 |
| 5 | Kontrola, testy, referenční snímky, zápis | hotovo 5. 12. 2026 |
| R7 | Dokončení redesignu celého webu: rám aktivity, profil, medailonek, období, otázka, deník, úvody, telefon | hotovo 5. 12. 2026 |
| 6 | Schválení autorem a sloučení | schváleno a sloučeno 7. 12. 2026 |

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

## Krok R7

- **Rám aktivity** (`global.css` › Rám aktivity jako pracovní list): samostatný blok je čtverečkovaný pracovní list (mřížka 22 px z tužky 19 %, plocha listu, ležící stín), rodina aktivit je štítek v papíru období přilepený přes horní hranu (Kalam), pata je oddělená perforací tužkou. Čte se na čistém listu, hraje na čtverečkovaném. Blok uvnitř jiného papíru zůstává rámem s rohy.
- **Profil:** lidé v Době a lidech jsou lístky s razítkem; kdo má stránku, má lístek celý klikací (odkaz se jménem roztažený přes lístek, `jmeno-odkaz` zůstává), kdo ji nemá, leží čárkovaně bez stínu. Řetěz Kdo navazoval má jména jako visačky.
- **Medailonek:** bez desky stojí lístek Kdo a proč vpravo vedle jména jako kartotéční karta (linky tužkou, okraj červenou tužkou).
- **Stránka období:** lístek období v hlavičce neopakuje název, když je stejný jako titulek.
- **Stránka otázky:** Proč takhle? u hlasů je visačka.
- **Deník:** obsah leží na listu kroužkového sešitu (kroužky vlevo, okraj červenou tužkou).
- **Úvody, tradice, směry:** úzký oddíl (`Oddil.astro`) leží celý na čistém listu, nadpis i text.
- **Telefon:** spodní lišta jako záložky rostoucí ze spodní hrany, zrcadlově k hlavičce.
- **Mapa a čas** (po připomínce autora, že ji redesign minul): posuvník roku je papírové pravítko z kartonu s ryskami, letopočet ve Fraunces.
- **Mapa a čas, druhá přestavba** (autor: „chce větší redesign, ne polish“): pás, mapa, posuvník a řeka leží na jednom listu stránky atlasu (pseudo-prvek v mřížce `MapaACas.svelte`), karta a výprava vedle jako lístky; kartuše s názvem a rozpětím období; mapa bez pásek. Měřené velikosti písma v mapě (`Mapa.svelte`, `Reka.svelte`, `PasObdobi.svelte`, `Posuvnik.svelte`) vrácené na pixely: lib je měří a se stupni se lístečky zkracovaly.
- **Mapa a čas, přehlednost** (autor: „ber hlavně funkční hledisko, je to nepřehledné“): rok jen jednou, velký u posuvníku (sloupec 260 px), obrysová číslice přes mapu pryč, název období bez rámečku, jména v řece celá.
- **Mapa a čas, třetí přestavba** (autor: proporce, velikost mapy, jak jsou tam osoby, vizuál): mapa nejvýš 56 % výšky okna (`MapaACas.svelte`, řádky mřížky při první návštěvě), moře klidným tónem bez šraf a pevnina světlá (`Mapa.svelte`), štítky míst jako rovné vlaječky z kartonu s názvem bezpatkovým písmem (14 px, vejde se do šířky z `sirkaListku`) a počtem lidí vedle. Užší stůl (max. šířka) rozbíjel řeku a posuvník, proto zůstal přes celou šířku.
- **Pojmy:** lístky pojmů z kartonu ve třech sloupcích, celé klikací, vlnovka pod slovem zůstává.
- **Prázdný deník, Tvoje antika, Co ti zůstalo:** pozvánka na cestu je visačka.

- **Po R7 (připomínky autora):** lístky cest menší a bez kroužků u perforace, velké otázky v hlavičce osoby jako visačky; všechno klikací je z kartonu (obrys a hrana), šipky z karet pryč, list otázky je celý klikací.

## Nad čím jsem váhal

- **Karton, nebo tisk:** redesign-v3 zkoušel tisk (obrys inkoustem a plný posunutý stín). Karton je tišší (obrys tužkou, hrana v barvě kartonu), drží papírový styl a stále dává hranici, kterou neumorfismus neměl. Tisk zůstal jen v hraně hlavního tlačítka.
- **Plovoucí lišta** z redesign-v3: nevzal jsem. Průsvitná lišta s rozostřením je sklo, ne papír; hlavička zůstává pruhem papíru a aktivní vstup je teď zřetelně zatlačený s obrysem.
- **Velké jméno v patě a obří čísla období:** nevzal jsem, autor nechtěl čísla atlasu; obrysovou číslici jsem použil jen u kroku cesty, kde říká, kde v cestě student je.
- **Profil:** hlavičku (jméno, deska, cesty jako lístky, otázky jako záložky) jsem nechal, už je koláží; přestavěl jsem Dobu a lidi a kapitoly (obrysová číslice).
- **Mapa a čas:** výstřižek mapy, pás období, karta člověka a řeka životů zůstaly; zkrácené popisky lístečků (Chalké…) jsou ze starší verze. Velký rok na mapě může u malé mapy (s řekou) zasáhnout popisek kraje; je jen obrysem, takže ho nezakryje.

## Průběh s autorem

- 5/10 po první verzi: úvod Domů, odkazy jako holý text, moc konzervativní, ale ne prodejní stránka. Odpověď: koláž, předměty, činy jako tlačítka, odvážnější přehled cesty, krok, Otázky, Lidé.
- 6/10 po druhé: slabé pozadí, divně překrytý Sókratés, titul „nic moc“, opakované grafické prvky. Odpověď: osa dějin v titulu, busta volně, sytější papír se světlem, vstupy s vlastními obrazy.
- „Můžeš změnit všechno krom funkčnosti“ a „cesta má vést k redesignu celé stránky“: písmo Fraunces, teplejší paleta, nový rám, titulky na papíře, visačky, dvojí proklik na Sókrata pryč, silnější papír.

## Co zůstává na později

- Převod velikostí písma na stupně (krok 3) narazil u komponent, které text měří v JavaScriptu (mapa). Před dalším podobným převodem zkontrolovat, kde knihovna počítá šířku textu (mini mapa, osy, hry).

- Test Přehrát období (`herna-k4.spec.ts:230`) občas padá na zaokrouhlení roku v historii přehrávání (−430 → −431); padal už před redesignem, s ním nesouvisí.

- Pořadí nadpisů h1 → h3 na 107 stránkách (bloky mají h3 bez h2 nad sebou) a malé cíle u jmen v razítkách Doby a lidí: stav před redesignem, strojová kontrola je hlásí (`node scripts/kontrola-stranek.mjs`).
- Popisky mini mapy v širokém pásu stránky období jsou větší než text (z designového průchodu).

## Zadání dalšího kroku

Opus 5.5 · medium.

```text
Redesign v4: sloučení po schválení autorem. Pracuj v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Přečti CLAUDE.md a docs/plany/redesign-v4.md › Krok R7 a Co zůstává na později; archiv nečti. Nejdřív se zeptej, zda mám schválený i design-pruchod (redesign-v4 na něm stojí). Po mém ano: git switch main, git merge --no-ff design-pruchod (zpráva „Sloučení větve design-pruchod: designový průchod“), git merge --no-ff redesign-v4 (zpráva „Sloučení větve redesign-v4: redesign celého webu“), celé npm test po částech, v docs/plan-vetve.md u obou větví „schváleno a sloučeno“ s datem, docs/plany/design-pruchod.md, docs/plany/redesign-v3.md (z větve redesign-v3, jen plán) a docs/plany/redesign-v4.md do docs/archiv/plany/, commit a git push origin main. Větev redesign-v3 nesmaž bez mého pokynu. Pak mi napiš, co je na webu nového, a prompt dalšího kroku (Z12 podle docs/plany/stredovek.md).
```
