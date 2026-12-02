# Plán větve celek-11: „Proč dělám, co nechci?“

Celek 11 otevírá středověk. Staví cestu 10 z katalogu (`docs/architektura.md`): šestnáctiletý Augustin s kamarády v noci otrhá hrušky, které ani nechtěl jíst, a v zahradě v Miláně se pak přetahuje sám se sebou. Hlavní otázka je 4 „Jsem svobodný?“. K cestě patří portrét Augustina, stránka období Středověk, stránka křesťanství a nový blok Úryvek s otázkou. Augustin je první člověk středověku v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 11. Větev založena z hlavní větve 29. 11. 2026 v kroku Z plánu středověku.

**Proč teď.** Augustin stojí v čase první (Milán 386) a ostatní celky středověku na něm staví: Boëthius, Anselm i Tomáš ho četli. Stránka období a výřez mapy musí vzniknout s prvním celkem, aby měly kam přibývat další.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: převzetí `docs/podklady/film-0-hrusky.md`, Augustinova data, místa a vztahy, příběhy a citáty, úryvky z Vyznání pro Úryvek s otázkou, Spor s Epiktétem, současný případ, scéna a kotvy stránky období, návrh cesty a portrétu | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 29. 11. 2026 (`docs/podklady/celek-11.md`) |
| P6N | Křesťanství: podklady a text stránky `/nabozenstvi/krestanstvi/` ze šablony tradice (Ježíš, církev, rozdělení 1054, výhled k reformaci; vazba Augustin) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani` | hotovo 29. 11. 2026 (`docs/podklady/krestanstvi.md`, `src/content/nabozenstvi/krestanstvi.mdx`) |
| K1 | Blok Úryvek s otázkou: student v úryvku označí větu, která odpovídá na otázku, a dostane zpětnou vazbu s důvodem (požadavky: podklady, oddíl d); podle odpovědi 5 po P6 i kresba Řetěz pro krok 4 cesty; Volba bez ukládání do deníku (odpověď 8); ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 2. 12. 2026 (`src/components/ostrovy/Uryvek.svelte`, `Retez.svelte`, Volba s `ukladat: false`; ukázky v dílně) |
| K2 | Stránka období 3 ze šablony období (`src/pages/obdobi/[obdobi].astro`), kotvy do `udalosti.yaml` ze zdrojů P6, výřez `stav: schvaleny` po snímku mapy na 390 a 1440 px, Kam dál z Helenismu a Říma bez čárkování | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-data` | hotovo 2. 12. 2026 (`src/content/obdobi/stredovek.mdx` s pracovními texty, sedm kotev v `udalosti.yaml`, výřez `stav: schvaleny`) |
| P7 | Augustin do dat (`lide.yaml`, místa s rolí a časem, vztahy, citát bloku Video do `zdroje.yaml`), portrét jako zpověď, Přehrát život Augustina; pole `nabozenstvi` u osoby a komponenta `LideTradice` na stránce tradice (podklady křesťanství, oddíl f; Co rozhodnout po P6N, bod 1) | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | čeká |
| P8 | Cesta 10 s blokem Video v prvním kroku, Úryvkem s otázkou, Sporem a Návratem; hlasy Augustina na otázkách 4 a 8; texty stránky období (scéna, perex, otázky doby, Mezitím jinde); list pro učitele | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů nástrojem `propose_skills`, plán a zadání do archivu | Opus 5.5 · medium | čeká |

Krok V (film) v celku není: video Augustinovy hrušky je hotové a na kanálu z větve `film-0`, blok `src/content/bloky/augustin-hrusky.yaml` stojí. P8 ho jen vloží (`<Video id="augustin-hrusky" />`).

**Proč v tomhle pořadí**

- **Podklady před vším**, i před blokem: K1 potřebuje skutečné úryvky z Vyznání, aby se blok nestavěl na vymyšleném textu.
- **P6N hned po P6:** stránka křesťanství je krátká a stojí na hotové šabloně tradice (judaismus). Když vznikne dřív než portrét, portrét i stránka období na ni mohou rovnou odkázat.
- **Bloky a šablony před texty** (plán období, Proč v tomhle pořadí): Úryvek s otázkou v K1 a stránka období v K2, pak teprve portrét a cesta.
- **Data v P7, ne v K2:** Augustin vstoupí do dat spolu s portrétem, protože místa s časem a vztahy vycházejí ze stejných podkladů jako jeho kapitoly. Kotvy období do K2 patří, protože je šablona stránky potřebuje.
- **Texty stránky období v P8**, až bude hotová cesta: odstavec k otázce 4 má odkazovat na hotovou cestu 10.

## Co už atlas má (29. 11. 2026)

Výpis z repozitáře:

- **Video:** blok `src/content/bloky/augustin-hrusky.yaml`, komponenty `src/components/bloky/Video.astro` a `src/components/ostrovy/Video.svelte`, náhledy `augustin-hrusky-1` a `-2` v `src/data/zdroje.yaml`, ukázka v `src/pages/dilna/bloky/index.mdx`. Podklady filmu `docs/podklady/film-0-hrusky.md` (překlad, fakta scény, titulky a citát, volba „Proč to udělali?“, citlivá místa, návrh dat).
- **Bloky** (`src/components/bloky/`): mimo jiné Příběh, Volba, Odkryj, Roztřiď, Spor, Slož argument, Kdo by to řekl?, Najdi slabé místo, Tipni si, Páry, Do hodiny, Návrat, Závěr cesty. **Úryvek s otázkou chybí.**
- **Období 3** v `src/data/obdobi.yaml`: okno 400–1450, lapis lazuli, ornament gotická okna a rozeta, výřez `stav: navrh` (střed 16° v. d. a 40° s. š., měřítko 720). Stránky období jsou zatím dvě (`src/content/obdobi/`), šablona `src/pages/obdobi/[obdobi].astro`.
- **Náboženství:** jen `src/content/nabozenstvi/judaismus.mdx` (šablona tradice).
- **Otázky:** `jsem-svobodny.mdx` (otázka 4, čtyři hlasy, cesta 5 Epiktéta a Marca), `jak-spolu-mame-zit.md` (otázka 8, šest hlasů), `proc-nas-neco-dojima.md` (otázka 10, zatím záhlaví; stránka v celku 12).
- **Lidé:** ze středověku nikdo. Augustin naváže na Cicerona a Plótína (medailonky) a na Epiktéta (portrét, cesta 5).
- **Prvky z dat:** Přehrát život, Kdo žil dřív?, osa hlasů, Dva životy.

## Obsah větve

### Cesta 10 „Proč dělám, co nechci?“ (P6, K1, P8)

- **Vstup:** blok Video Augustinovy hrušky místo Příběhu v prvním kroku. Odhad mezi částmi („Proč to udělali?“) je první čin cesty.
- **Jádro cesty je čtení:** Úryvek s otázkou nad Vyznáními II (proč to udělal: kvůli partě, „sám bych to neudělal“) a VIII (rozdělená vůle v zahradě v Miláně, „Vezmi, čti“). Scénu „Vezmi, čti“ vypráví celá portrét; cesta ji vypráví krátce s odkazem (plán období, oddíl 8).
- **Odlišit od cesty 5** (otázka 4, Epiktétos a Marcus): tam je svoboda v tom, co mám ve své moci. Tady vůle chce právě to zakázané a parta jí pomáhá. Názvy kroků a první bloky se s cestou 5 neopakují.
- **Spor:** Augustin × Epiktétos. Epiktétos: vůle je jediné, co mám ve své moci. Augustin: chci a nemůžu, vůle je rozdělená sama v sobě. Opora: Augustin zná stoiky i Epiktétův výrok z Gellia (Boží obec IX, 4; Gellius, Attické noci XIX, 1); ověří P6. Pelagius zůstane jen v textu, do dat nepřijde.
- **Současný případ** (návrh pro P6): něco zakázaného ve skupině, co by člověk sám neudělal (zpráva do skupiny, drobná krádež „na odvahu“).
- **Student, kterého se téma bolestně týká:** otázka na vlastní selhání je Volba bez pole na psaní.
- **Úvod a závěr** se píšou naposledy a porovnají se s cestou 5; závěr se ptá na první tah cesty (odhad z videa).

### Portrét Augustina (P6, P7)

Forma podle života (pravidlo pestrosti 11): **zpověď**. Kapitoly vede Augustinova otázka z Vyznání, odpověď nesou jeho vlastní citáty; vymyšlené výroky ani myšlenky ne. Hrušky, Kartágo a Hortensius, manichejci, Milán a zahrada, Ostia s Monikou, Hippo a vyplenění Říma 410 s Boží obcí. **Přehrát život:** Thagaste, Madaura, Kartágo, Řím, Milán, Cassiciacum, Ostia, Hippo (*po P6 bez Cassiciaca, podklady, oddíl b*). Hlavička se fotí (plán období, Kontrola). Vztahy: Cicero → Augustin (Hortensius, vliv textem), Plótínos → Augustin (knihy platoniků, vliv textem); vztahy dopředu (Boëthius, Anselm) přidají jejich celky.

### Hlasy (P8)

- **Otázka 4 Jsem svobodný?:** Augustin vedle Epiktéta: rozdělená vůle.
- **Otázka 8 Jak spolu máme žít?:** dvě obce, dvě lásky (Boží obec XIV, 28; ověří P6).
- **Otázka 10** až se stránkou v celku 12.
- Nový hlas mění testy (`otazka.spec.ts`, hlavičky, katalog hodin): celé `npm test` po přidání.

### Stránka období Středověk (P6, K2, P8)

- **Scéna:** překladatelé v bagdádském Domě moudrosti převádějí Aristotela do arabštiny (bez jmen; neopakuje scénu žádného portrétu). *Po P6: otec a syn překládají v Bagdádu přes syrštinu, Dům moudrosti jen jako knihovna (Po P6, otázka 2).*
- **Perex a odstavce k otázkám doby** 4, 3, 10, 9, 7 a 2; **Mezitím jinde:** Šankara dvěma větami bez odkazu.
- **Mapa a čas:** rok a osoba z toho, kdo je v datech (Augustin).
- **Kotvy** (`udalosti.yaml`, `druh: kotva`, každá se zdrojem): vyplenění Říma 410, korunovace Karla Velikého 800, Dům moudrosti (9. století), velké schizma 1054, křížové výpravy 1096–1291, první univerzity, černá smrt 1347–1351. *Po P6: návrh záznamů v podkladech, oddíl h (křížové výpravy od 1095, Dům moudrosti 813–833).* Hidžra přijde s islámem v celku 14, Kostnický koncil v celku 15.
- **Výřez** dostane `stav: schvaleny` (odpověď 6 plánu období); telefon pro východ se rozhodne v celku 14.

### Křesťanství (P6N)

Šablona tradice jako judaismus: Ježíš, církev, rozdělení 1054 a výhled k reformaci; vazba Augustin (pole `tradice`), další lidé přibudou s celky. Čtení očima věřícího i nevěřícího. *Po P6N: stránka stojí (scéna Pavel na Areopagu, Volba, Roztřiď historik a víra, pět oddílů). Lidi k ní nepřipojí pole `tradice` (to je civilizace), ale nové pole `nabozenstvi` u osoby v P7 (Po P6N).*

### Rozpis aktivit (plán období › Rozpis aktivit, kostra čtení)

Úryvek s otázkou (nový, K1), Parta (současný případ ve skupině), Přehrát život, Kdo by to řekl? (Augustin, nebo Epiktétos), blok Video (hotový). P6 rozpis smí změnit, ne zrušit; R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (plán období bod 7, `skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** k řešení problémů (Spor: je vůle ve mé moci?), komunikativní (Úryvek s otázkou: najít v textu větu, která odpovídá, a obhájit volbu), sociální a personální (Parta: co dělám ve skupině, co bych sám neudělal).
- **Společná aktivita:** Do hodiny ve dvojici: „Udělal bys to sám?“ nad současným případem; otázka pro třídu po videu.
- **Jádro** (stačí na hodinu): video, Úryvek z Vyznání II, Parta. **Rozšíření:** zahrada v Miláně, Spor s Epiktétem, portrét.
- **List pro učitele** s Otázkami do hodiny vznikne v P8 (`ucitel/`).
- **Sedm otázek (návrh, P8 a R je doplní):** 1. „Když jdu s partou, chci někdy to, co bych sám nechtěl; dá se s tím něco dělat.“ 2. viz Kompetence. 3. Do hodiny ve dvojici. 4. Úvod řekne, o čem cesta je; sebehodnocení na konci se vrací k odhadu z videa. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (úvod do filozofie a religionistiky, přesné znění P6 dohledá v `docs/plany/kurikulum.md`); křesťanství slouží religionistice. 7. Úryvek s otázkou je práce s pramenem: kdo to píše, kdy a komu (Vyznání psal biskup o čtvrt století později).

## Nad čím jsem váhal

- **Text stránky křesťanství v P6N, ne v P8.** P8 už nese cestu, dva hlasy, texty stránky období a list pro učitele. Šablona tradice je hotová, takže P6N stránku napíše rovnou z vlastních podkladů. Druhá možnost je samostatný krok T po P8.
- **Augustin do dat v P7, ne v K2.** K2 by stránce období mohl dát Augustina pro Mapu a čas hned, ale místa s časem a vztahy patří ke stejné práci jako kapitoly portrétu. Šablona období v K2 počítá s tím, že osoba přibude v P7.
- **Hlas na otázce 8:** dvě obce jsou spíš o dějinách a politice než o tom, jak spolu žít v partě. Jsou ale Augustinovou nejvlivnější odpovědí na tu otázku, a otázka 8 ve středověku jiný hlas mít nebude (Christine de Pizan přijde až s medailonky).
- **Spor s Epiktétem místo Pelagia:** Pelagius je historicky přesnější protivník, ale není v Kostře. Když P6 oporu (Boží obec IX, 4) nenajde, navrhne jiného ze stávajících lidí.
- **Úryvek s otázkou jako jediná nová komponenta.** Kresbu celek nepotřebuje: pohyblivou myšlenku nese Přehrát život a film.

## Co zůstává na později

- Hlas Augustina na otázce 10 (celek 12 se stránkou otázky).
- Vztahy Augustin → Boëthius a Anselm (celky 12 a 13).
- Mapa a čas na stránce období s Córdobou a Averroem (po celku 14); výřez na telefonu pro východ (celek 14).
- Tvoje středověk (celek 15).
- Ambrož, Monika, Alypius a Pelagius zůstávají jen v textu, do dat nepřijdou.

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 5 ne. **Stav po P6:** body 1 až 4 zůstaly prázdné (souhlas); P6 je podle nich vypracoval a body 1 a 4 zpřesnil (Po P6). Bod 5 se přesunul do Co rozhodnout po P6, bod 12.

1. **Spor Augustin × Epiktétos?** Doporučuji ano; P6 ověří oporu (Boží obec IX, 4 a Gellius XIX, 1) a když ji nenajde, navrhne jiného protivníka z lidí v datech.
   Odpověď:

2. **Text stránky křesťanství už v P6N?** Doporučuji ano (šablona je hotová, P8 je i tak plný). Když ne, přibude krok T po P8.
   Odpověď:

3. **Portrét jako zpověď** (kapitoly vedené Augustinovými otázkami z Vyznání, odpovědi jeho citáty)? Doporučuji ano.
   Odpověď:

4. **Hlas Augustina na otázce 8** (dvě obce, Boží obec XIV, 28)? Doporučuji ano.
   Odpověď:

5. **Obrázky:** P6 navrhne obraz Augustina pro portrét (doporučuji nejstarší dochované zobrazení, fresku z Lateránu ze 6. století, nebo Botticelliho Augustina ve studovně, 1480) a případně obraz pro stránku období a křesťanství, každý se zdrojem a licencí. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď:

## Po P6 a P6N

Oddíly Po P6, Co rozhodnout po P6, Po P6N a Co rozhodnout po P6N jsou v `docs/plany/celek-11-podklady.md` (plán přerostl 35 kB, CLAUDE.md › Co číst a jak šetřit). Odpovědi v nich platí dál.

## Po K1

V dílně (`/dilna/bloky/`) stojí Úryvek s otázkou se třemi úryvky z Vyznání, Volba bez ukládání a kresba Řetěz. Testy jsou v `tests/e2e/uryvek.spec.ts` (390 a 1440 px ve světlém i tmavém režimu, axe, klávesnice, deník, obnovení stránky, pohyb Řetězu) a ve `tests/data/uryvek.test.ts` a `retez.test.ts`; snímky jsem prošel (`Claude outputs/k1/`, montáže `montaz-uryvek-390.jpg` a `montaz-ostatni.jpg`). Celé `npm test` prošlo před posledním commitem. Co jsem zvažoval:

- **Věty jako prvky s rolí button, ne `<button>`.** Tlačítko se přes řádek nezalomí, věta má ale téct jako text. Tab jde po větách, Enter a mezerník větu označí; výpustka „…“ stojí mezi větami jako text.
- **Průběh bloku:** klepnutí větu jen označí (dá se změnit), **Tohle je moje věta** ji potvrdí a zapíše do deníku. Teprve pak přijde **Proč zrovna tahle?** se třemi důvody: kdyby stály před potvrzením, napovídaly by, které věty odpovídají. Během otázky na důvod věty zamknu; **Pokračovat** funguje s důvodem i bez něj. Pak zpětná vazba k větě (titulek je začátek věty, pod ním Tvůj důvod), další věty dál, každá s vlastní zpětnou vazbou. **Ukázat odpovídající věty** zvýrazní odpovídající věty barvou období, přidá Co z toho plyne a sbalené Co říká každá věta?.
- **Místo v díle** po odkrytí píšu jen u první věty každého místa („II, 8, 16“ by jinak stálo pětkrát po sobě). Podklady chtěly u každé věty (otázka 2).
- **Důvody** jsou obecné způsoby čtení („Mění, co tvrdil předtím.“, „Vyřadí jiné vysvětlení.“), ne vázané na jednotlivé věty; nemají vlastní zpětnou vazbu, jen se ukážou jako Tvůj důvod. Pracovní jako zpětné vazby; P8 je dopíše skillem `atlas-psani`.
- **Zpětné vazby:** úryvky 1 a 2 podle podkladů, jen u úryvku 2 jsem větám 6 a 7 dal každé vlastní text. Úryvek 3 podklady zpětné vazby neměl: napsal jsem pracovní, ověřené jen proti latinskému místu z oddílu d.
- **Pramen `augustin-vyznani`** (Vyznání I a III–XI) jsem přidal do `zdroje.yaml` už teď, protože ho úryvky 2 a 3 potřebují; poznámku s místy portrétu a cesty doplní P7.
- **Volba s `ukladat: false` neukládá vůbec nic**, ani stav bloku: ten je také v exportu deníku. Po obnovení stránky proto blok začne znovu, i když pravidlo bloků jinak chce, aby zastavení obnovení vydrželo (otázka 4). Pod zpětnou vazbou stojí „Tahle odpověď se nikam neukládá.“ Blok Strany takovou Volbu odmítne (`popisStran` vrátí null), aby se k ní nedal přiřadit oddíl zastánců.
- **Řetěz:** posuvník Přidávej články (1 až 4), výchozí jeden článek; až nutnost se zachytí o kůl a řetěz drží. Sám se hýbe jen člověk, který se natahuje ke dveřím „kam chce“. Zastavená kresba i kresba při omezeném pohybu stojí v klidové poloze, nakloněná ke dveřím. Zadání chtělo „po zastavení konečný stav“: konečný stav pohybu je tahle poloha, počet článků volí student (otázka 1). Popisky článků leží pod řetězem na zemi; uvnitř článků se překrývaly s kroužky.
- **Nadtitulek Úryvku** „Najdi to v textu“ (otázka 3).
- **Celé `npm test` napoprvé spadlo ve 40 testech:** Volba přestala ukládat všude, protože mezipaměť obsahu držela staré YAML bez nového pole `ukladat` a ostrov četl `if (blok.ukladat)`. Teď čte `blok.ukladat !== false`; poučení je v `skills/atlas-komponenta/references/caste-pasti.md`. Snímek videa v dílně se posunul o pixel (nové oddíly nad ním), obnovil jsem ho.
- **Průchod cest** (`tests/e2e/pruchod.spec.ts`, `scripts/slova-cesta.mjs`, `scripts/snimky-cesta.mjs`) už nový blok zná: označí první větu, důvod přeskočí a odkryje.
- **Na později (P8):** Řetěz zatím v žádné cestě není, takže ho Co ti zůstalo? nebere. Až bude v kroku 4, potřebuje náhled (`node scripts/nahledy-kreseb.mjs`), případně `VETY_KRESEB`, `PROC_KRESEB` a `BLIZKE_OTAZKY_KRESEB` v `src/lib/kresby.ts`. Test cesty 10 musí počítat s tím, že citlivá Volba kroku 3 do deníku nic nezapíše.
- **Projekt Claude:** plán jsem do knihovny projektu poslal jako `celek-11.md` (v kořeni knihovny, ne v `knowledge/docs/plany/`: cestu ve sdílené složce z Macu zvolit nejde).

## Co rozhodnout po K1

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování K1 nenavrhuje. Body 5, 8 a 12 z Co rozhodnout po P6 a bod 2 z Co rozhodnout po P6N platí dál. Snímky jsou v `Claude outputs/k1/`; Řetěz si prosím prohlédni (kresba, která má vyvolat dojem, se ukazuje dřív, než se popíše jako hotová).

1. **Řetěz začíná jedním článkem** a student přidává další posuvníkem; zastavený pohyb ukáže člověka nakloněného ke dveřím. Doporučuji ano.
   Odpověď:
2. **Místo v díle jen u první věty každého místa**, ne u každé věty. Doporučuji ano.
   Odpověď:
3. **Nadtitulek Úryvku „Najdi to v textu“.** Doporučuji ano.
   Odpověď:
4. **Volba bez ukládání po obnovení stránky začne znovu** (neukládá ani stav bloku). Doporučuji ano.
   Odpověď:
5. **Důvody u Úryvku obecné** (způsob čtení, bez vlastní zpětné vazby). Doporučuji ano.
   Odpověď:

## Po K2

Stránka `/obdobi/stredovek/` stojí ze šablony: hlavička, scéna Bagdád, Co se dělo s osmi kotvami (410 až 1351, s rokem 476 z období 2), Mezitím jinde se Šankarou a Otázky doby (4, 3, 10, 9, 7, 2). Lidé a směry, Cesty a Na mapě se zatím neukážou, protože období nemá lidi ani cestu; objeví se samy s Augustinem (P7) a cestou 10 (P8). Testy: `tests/e2e/nove-stranky.spec.ts` (stránka na 390 a 1440 px ve světlém i tmavém režimu, axe, klávesnice; kotvy, Mezitím jinde, Kam dál na období 4 „připravujeme“), `tests/data/stranky.test.ts` (adresa období 3), katalog hodin `Chyb: 0`. Snímky jsou v `Claude outputs/k2/`. Co jsem zvažoval:

- **Pracovní texty pro P8** (vše ve frontmatteru a těle `src/content/obdobi/stredovek.mdx`, v hlavičce souboru označené jako pracovní): perex; scéna „Aristotelés třetím jazykem“ (Příběh `obdobi={3}`, bez osoby a bez obrazu, ornament) a dva odstavce za ní; šest odstavců k otázkám doby podle podkladů › h, u otázek 10 a 2 jen jedna věta, víc podklady nedovolily; Mezitím jinde. Větu „Za tři sta let se Aristotelés z arabštiny dostane do latiny“ jsem nenapsal, podklady ji nemají; místo ní „Do Evropy se později vrátí i přes tyhle arabské překlady“ (podklady › h, otázka 7).
- **Univerzity od 1088:** doklad dává sama boloňská univerzita (unibo.it, „Nine centuries of history“): 1088 je konvenční rok založení, stanovený v 19. století komisí historiků. Kotva má proto zdroj `unibo-historie` (nový pramen, přes WebSearch), `do: 1200` podle Britanniky (Oxford ustálený do konce 12. století) zůstává v poznámce pramene `britannica-university`.
- **Kotvy bez místa:** Dům moudrosti, křížové výpravy, univerzity a černá smrt. Bagdád v `mista.yaml` není a kvůli kotvě jsem ho nepřidal; přibude s Averroem a al-Ghazálím (celek 14), pak mu kotva dostane `misto`. Rozkol má `misto: konstantinopol` a `zdroj: vatican-1965` (odpověď 4 po P6N); pramen `britannica-schism-1054` jsem do dat nedal, kotva nese jen jeden zdroj.
- **Výřez mapy:** Mapa a čas období 3 neotevře, dokud v něm nežije nikdo z dat (`mapa-vstup-build.ts`, `otevrene`). Pro snímky jsem období 3 otevřel jen dočasně v náhledu, bez commitu. Na 1440 px se vejde Al-Andalus, Británie, Paříž, Konstantinopol, Egypt i Bagdád u pravého okraje; na 390 px je Bagdád na samém okraji, Persie a Buchara mimo (jak čekal plán období, rozhodne celek 14). Proto `stav: schvaleny`. **Výřez nemá žádné popisky krajin a moří** (`krajiny.yaml` je má jen pro období 1 a 2): patří k celku 14 nebo ke kroku P7, až bude na mapě první člověk (Co rozhodnout, bod 2).
- **Kam dál a pás období:** odkaz z Helenismu a Říma na Středověk se objevil sám (`adresaObdobi`), bez čárkování. Stejně tak pás období na Domů a v drobečcích: Středověk je teď třetí odkaz. Test na Domů jsem upravil (tři odkazy).
- **Kam dál stránky Středověk** ukazuje zatím jen Období 4 · připravujeme. Karty Lidé a směry a Mapa a čas šablona u období bez lidí vynechá (`[obdobi].astro`): kotva `#obdobi-3` na `/lide/` neexistuje (padal `odkazy.spec.ts`) a Mapa a čas období 3 neotevře. Obě karty se objeví samy s Augustinem v P7. `mapa: { rok: 386 }` je bez osoby; `osoba: augustin` doplní P7 (poznámka v hlavičce souboru).
- **Celé `npm test`:** napoprvé dva pády, `odkazy.spec.ts` (výše, opraveno) a `fokus-lista.spec.ts` na 1440 px v cestě 3. Napodruhé prošlo všech 1725 testů dat a 964 z 965 v Playwrightu; spadl `hodina-podoby.spec.ts` (timeout tlačítka Promítat hodinu). Oba padající testy s K2 nesouvisí a samostatně prošly; v plném běhu na Macu kolísají, stojí za pozornost v kroku O.
- **Komentář schématu:** `jinde` v `src/lib/stranky-schema.ts` platil „jen pro období 1“, teď „období 1 a 3“.

## Co rozhodnout po K2

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování K2 nenavrhuje. Body 12 z Co rozhodnout po P6 a 2 z Co rozhodnout po P6N (obrázky) čekají dál na tvou odpověď. Snímky stránky a mapy jsou v `Claude outputs/k2/`.

1. **Kotva prvních univerzit od 1088 se zdrojem boloňské univerzity** (konvenční rok, který univerzita sama slaví). Doporučuji ano.
   Odpověď:
2. **Popisky krajin a moří pro výřez středověku** (`krajiny.yaml`: Středozemní moře, Černé moře, Al-Andalus, Byzanc, Frankové…) přidá P7 spolu s Augustinem, s prameny podle `docs/podklady/mapa-a-cas.md`. Doporučuji ano, jen moře a pět až šest krajin, které nesou celky 11 až 15.
   Odpověď:
3. **Stránka Středověk zůstává do P7 bez lidí, cest a mapy** (oddíly se objeví samy). Větev do hlavní nejde, studenti to neuvidí. Doporučuji ano.
   Odpověď:

## Zadání P7: Augustin do dat, portrét a Přehrát život

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo nebo přes Desktop Commander). **Opus 5.5 · high**, skilly `atlas-data`, `atlas-osobnost` a `atlas-psani`. Testy a snímky běží na Macu.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok P7 celku 11 „Proč dělám, co nechci?“: Augustin do dat, portrét jako zpověď, Přehrát život Augustina, pole nabozenstvi u osoby a komponenta LideTradice na stránce tradice. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po K2 a Co rozhodnout po K1 a po K2 s mými odpověďmi) a docs/plany/celek-11-podklady.md (Co rozhodnout po P6 a po P6N; prázdná odpověď = souhlas s doporučením, u stahování obrázků ne). Postup ve skillech atlas-data, atlas-osobnost a atlas-psani; komponentu LideTradice stav podle atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md a v plánu celku tabulku kroků, Po K2, Co rozhodnout po K1 a po K2, v docs/plany/celek-11-podklady.md Co rozhodnout po P6 a po P6N. Z docs/podklady/celek-11.md čti oddíly b, c a f (a z oddílu a jen citát bloku Video); z docs/podklady/krestanstvi.md oddíl f. Nadpisy vypíše grep -n '^## '.

1. Augustin do src/data/lide.yaml podle podklady › b (Návrh záznamu osoby): roky, místa s rolí a časem (Thagaste, Madaura, Kartágo, Řím, Milán, Ostie, Hippo; Cassiciacum ne, odpověď 3 po P6; smrt Moniky 387, odpověď 4), atribut „nepokojné srdce“ (ikona heart, odpověď 13), věty kdo a proč, tradice: zapadni. Nová místa do mista.yaml, vztahy do vztahy.yaml (Cicero, Plótínos s poznámkou „knihy platoniků“; s Epiktétem žádný vztah, odpověď 1), nové prameny a citáty do zdroje.yaml (oddíly b, c a f; citát bloku Video Vyznání II, 9, 17 jako citát s osobou augustin; poznámku pramene augustin-vyznani doplň o místa, která portrét použije). Testy dat podle atlas-data (data.test.ts, medailonky.test.ts), pak npm run build, node scripts/doba-odkazy-vypis.mjs (Chyb: 0) a mini-mapa.spec.ts (Thagaste, Madaura a Hippo leží do 90 km). Ve stránce src/content/obdobi/stredovek.mdx doplň mapa.osoba: augustin a smaž poznámku o tom z hlavičky. Commit.

2. Popisky krajin a moří pro výřez středověku do src/data/krajiny.yaml (Co rozhodnout po K2, bod 2): moře a pět až šest krajin, které nesou celky 11 až 15, s prameny podle docs/podklady/mapa-a-cas.md; snímky Mapy a času v roce 386 s Augustinem na 390 a 1440 px ve světlém i tmavém režimu (node scripts/revize-mapa.mjs "386:augustin"), prohlédni je. Commit.

3. Pole nabozenstvi u osoby (schéma v src/lib/schema.ts, Augustin nabozenstvi: [krestanstvi]) a komponenta LideTradice, která stránce tradice vypíše její lidi z dat (podklady krestanstvi › f; Co rozhodnout po P6N, bod 1). Vlož ji na stránku křesťanství; Kam dál medailonku a portrétu ať vede na stránku tradice z pole nabozenstvi, ne z pole tradice. Testy (Vitest pro logiku, Playwright pro stránku křesťanství na 390 a 1440 px ve světlém i tmavém režimu, axe). Commit.

4. Portrét Augustina jako zpověď (src/content/osobnosti/augustin.mdx) podle podklady › c (Návrh kapitol portrétu; P7 smí spojit kapitoly 3 a 4) se skillem atlas-osobnost, text se skillem atlas-psani. Žena poslaná zpět do Afriky dvěma větami bez jména (odpověď 6), chlubení se před vrstevníky obecně (odpověď 7), vlastní převody citátů (odpověď 11). Bez obrázku, dokud neodpovím na bod 12 po P6: deska s mincí s atributem. Přehrát život Augustina z míst s časem. Odkaz z textu stránky křesťanství na portrét doplň tam, kde stránka Augustina jmenuje. Testy podle atlas-osobnost, snímky celé stránky (node scripts/snimky-listy.mjs) na 390 a 1440 px ve světlém i tmavém režimu a projdi je. Commit.

5. npm run build, dotčené testy s PW_BEZ_BUILDU=1, restart náhledu (npx astro dev stop, pak nohup npm run dev > /tmp/atlas-dev.log 2>&1 &). Celé npm test jednou před posledním commitem, na pozadí s výstupem do souboru. Do plánu celku zapiš stav P7, oddíl „Po P7“ (co jsi zvažoval), „Co rozhodnout po P7“ a zadání P8 (cesta 10 s blokem Video v prvním kroku, Úryvkem s otázkou, Řetězem v kroku 4, Sporem a Návratem; hlasy Augustina na otázkách 4 a 8; texty stránky období podle Po K2 přepsané skillem atlas-psani; list pro učitele; Opus 5.5 · high, skilly atlas-cesta a atlas-psani). Zadání P7 přesuň do docs/archiv/zadani/celek-11.md. Plán celku nahraj do knihovny projektu jako celek-11.md a celek-11-podklady.md (každý pod 35 kB), pokud k ní máš přístup; jinak to napiš. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```
