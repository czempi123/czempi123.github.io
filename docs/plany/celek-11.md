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
| P7 | Augustin do dat (`lide.yaml`, místa s rolí a časem, vztahy, citát bloku Video do `zdroje.yaml`), portrét jako zpověď, Přehrát život Augustina; pole `nabozenstvi` u osoby a komponenta `LideTradice` na stránce tradice (podklady křesťanství, oddíl f; Co rozhodnout po P6N, bod 1) | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 2. 12. 2026 (`src/content/osobnosti/augustin.mdx`, Augustin v `lide.yaml`, `LideTradice.astro` na stránce křesťanství, popisky krajin období 3) |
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

## Po P6, P6N, K1 a K2

Oddíly Po P6, P6N, K1 a K2 a Co rozhodnout po každém z nich jsou v `docs/plany/celek-11-podklady.md` (plán přerostl 35 kB, CLAUDE.md › Co číst a jak šetřit). Odpovědi v nich platí dál; prázdné odpovědi po K1 a K2 jsou souhlas a P7 podle nich pracoval.

## Po P7

Augustin je v datech (`lide.yaml`, šest nových míst, vztahy s Ciceronem a Plótínem, prameny a sedmnáct citátů), má portrét `/osobnost/augustin/` jako zpověď v šesti kapitolách s Přehrát život a stránka křesťanství vypisuje lidi tradice z nového pole `nabozenstvi` (oddíl Lidé v atlasu). Stránka Středověk má Lidi a směry a mapu. Testy: `tests/data/lide-tradice.test.ts`, `tests/data/shluky-mist.test.ts`, v `nove-stranky.spec.ts` křesťanství s Augustinem a období 3 s lidmi, portrét v `prohlidka.spec.ts` (390 a 1440 px, světlý i tmavý režim, axe) a `mini-mapa.spec.ts`. Snímky jsou v `Claude outputs/p7/` (celá stránka `augustin-*`, mini mapa `minimapa-*`, Mapa a čas `mapa-*` a montáže `montaz-mapa-*`). Co jsem zvažoval:

- **Kapitoly:** šest místo osmi. Kartágo nese Hortensia, manichejce, Moničiny slzy i lež v přístavu (kapitoly 2 a 3 podkladů), Milán Ambrože, žebráka a ženu (kapitola 4), zahrada je celá v kapitole 04. Otázka „Co je čas?“ není kapitola, ale Myšlenka 2 (SEP, oddíl 10). Myšlenka 1 je jistota proti skeptikům (SEP, oddíl 5.1): rozdělenou vůli nese cesta, portrét ji neopakuje. Hrušky jsou v kapitole 01 krátce, video a úryvek je vyprávějí v cestě.
- **Bloky:** Odkryj „Proč by si někdo vymýšlel horší věc?“ před citátem II, 3, 7; Volba v přístavu (`augustin-pristav`, odpověď Augustina je čtvrtá možnost); Odkryj u opilého žebráka; Změň jednu věc po vyplenění Říma (`augustin-rim`: tvoje víra, neštěstí potkalo všechny, dav chce viníka hned); Kdo žil dřív? Augustin × Hypatia (žili současně); dvě Moje stanovisko; Zkus to žít „Tři zastavení“ (vzpomínka, pozornost, očekávání).
- **Co jsem vynechal, protože to podklady nemají:** že Hortensius neměl Kristovo jméno, Milán jako sídlo císaře, „osm set let nedobytý Řím“, že Augustin nevěděl o dětské hře se slovy „Vezmi, čti“, „dál už nečetl“, věk Moniky (její 56. rok je 55 let) a že se knězem stal proti své vůli. Žena dvěma větami bez jména (odpověď 6), chlubení obecně (odpověď 7). Monika a Ambrož jsou jménem, protože nesou příběh; Alypius ne.
- **Bez přímé řeči:** slova biskupa k Monice a Possidiova věta mudrce jsou nepřímou řečí; Augustinovy myšlenky o jistotě ve třetí osobě.
- **Mini mapa:** Thagaste, Madaura a Hippo (a Řím s Ostií) se popisky nevešly při žádném výřezu. Nové pravidlo (`popiskyMist` v `src/lib/mapa.ts`, rozhodnutí 2. 12. 2026): místa, jejichž popisky se potkají i po rozmístění a leží blíž než 60 jednotek výřezu, mají jeden popisek se jmény od severu k jihu, bez rolí a roků; výřez s tím počítá. Hippo Regius zůstal samostatně s rolemi nad bodem. Stránky antiky se nezměnily (shluk má jen Augustin), body se teď kreslí pod všemi popisky. Trasy Přehrát život popisky místy kříží jako u ostatních portrétů.
- **Stránka Středověk otevírala Mapu a čas v Helenismu a Římě:** rok 386 v okně období 3 (400–1450) neleží. Mapa stránky je teď v roce 410 a šablona `[obdobi].astro` přidá `obdobi=3`, když rok leží i v okně jiného období.
- **Krajiny:** Britannica vracela 403, prameny popisků jsou hesla SEP (Ibn Rushd, Byzantine Philosophy, Anselm, Abelard) a `sep-augustine`; Itálie je společná s obdobím 2. Na 1440 px jsou vidět všechny; na 390 px jsou Al-Andalus, Anglie a Byzantská říše u okraje useknuté a Afrika se Středozemním mořem se skryjí za popisek Hippa (výřez na telefonu řeší celek 14). Čechy pro Husa nejsou (bod 3).
- **Data:** Madaura `do: 369` bez `od` funguje (Přehrát život: „asi 369, asi 15 let“). „M'Daourouch“ jsem přes Pleiady nedoložil (heslo má jen Madauros), převzal jsem ho z podkladů. Filón dostal `nabozenstvi: [judaismus]`; stará vazba přes `tradice` zůstala jako záloha (`tradiceOsoby`). Portrét vede na křesťanství z Kam dál ručně, stejně jako ostatní portréty; test hlídá, že odkaz je.
- **Dvojice:** Dva životy Augustina → Plótínos (četl). Kdo žil dřív? na medailonku Plútarcha a Filóna se změnil z Diogena na Augustina: id bloků `kdo-plutarchos-augustin-poradi` a `kdo-filon-alexandrijsky-augustin-poradi` místo `…-diogenes-poradi` (hodiny uložené se starým id je ztratí). Katalog hodin `Chyb: 0`, `doba-odkazy-vypis.mjs` `Chyb: 0`.
- **Nástroj:** `scripts/revize-mapa.mjs` umí `REZIM=dark` a období v argumentu (`410:augustin:3`).
- **Celé `npm test`:** před posledním commitem prošlo 1740 testů dat, kontrola typů a 965 z 970 testů v Playwrightu. Pět testů hledání (`prohlidka.spec.ts` a `herna-k5.spec.ts`) spadlo na timeout, protože jsem předtím sestavil web jen `npx astro build` bez Pagefindu a běžel ještě starý server na portu 4322; po `npm run build` prošly všechny samostatně. První běh našel chybu typu v `tests/data/medailonky.test.ts` (testovací osoba bez pole `nabozenstvi`), opraveno. Padání `hodina-podoby` a `fokus-lista` z K2 se tentokrát neukázalo.
- **Projekt Claude:** plán jsem poslal do knihovny projektu jako `celek-11.md` a `celek-11-podklady.md` (oba pod 35 kB); pod jakým jménem soubory skončily, říká hlášení kroku.

## Co rozhodnout po P7

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování P7 nenavrhuje. Bod 12 z Co rozhodnout po P6 a bod 2 z Co rozhodnout po P6N (obrázky) čekají dál na tvou odpověď: portrét má zatím desku s mincí. Snímky jsou v `Claude outputs/p7/`; mini mapu si prosím prohlédni (`minimapa-390-390-light.png`).

1. **Blízká místa na mini mapě s jedním popiskem jen se jmény** (Thagaste a Madaura, Řím a Ostia). Doporučuji ano.
   Odpověď:
2. **Mapa stránky Středověk v roce 410 s obdobím 3** místo 386 (v roce 386 by se otevřel Helenismus a Řím). Doporučuji ano.
   Odpověď:
3. **Krajiny výřezu středověku:** Afrika, Itálie, Al-Andalus, Byzantská říše, Francie, Anglie a dvě moře, Čechy přidá celek 15 s Husem. Doporučuji ano.
   Odpověď:
4. **Myšlenky portrétu jistota a čas,** rozdělenou vůli nechat cestě. Doporučuji ano.
   Odpověď:
5. **Kdo žil dřív? Augustin × Hypatia** (žili současně, každý na jiném konci Středomoří). Doporučuji ano.
   Odpověď:
6. **Lidé v atlasu i na stránce judaismu** (zatím by tam stál Filón). Doporučuji ano, v kroku O jedním řádkem v MDX.
   Odpověď:

## Zadání P8: cesta 10, hlasy, texty stránky období a list pro učitele

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo nebo přes Desktop Commander). **Opus 5.5 · high** (xhigh při zaseknutí), skilly `atlas-cesta` a `atlas-psani`. Testy a snímky běží na Macu.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok P8 celku 11 „Proč dělám, co nechci?“: cesta 10, hlasy Augustina na otázkách 4 a 8, texty stránky období Středověk a list pro učitele. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po P7 a Co rozhodnout po P7 s mými odpověďmi) a docs/plany/celek-11-podklady.md (Po P6 až K2 a odpovědi; prázdná odpověď = souhlas s doporučením, u stahování obrázků ne). Postup ve skillech atlas-cesta a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu celku tabulku kroků, Po P7 a Co rozhodnout po P7. Z docs/podklady/celek-11.md čti oddíly a (jen co platí z filmu), d, e, f, g, h a i (nadpisy vypíše grep -n '^## '). Jako vzor jedné cesty stačí src/content/cesty/co-mam-ve-svych-rukou.mdx a jeden její krok.

1. Cesta 10 (src/content/cesty/proc-delam-co-nechci.mdx a kroky) podle podklady › i (osm kroků): krok 1 <Video id="augustin-hrusky" /> s úvodem nejvýš dvou vět; krok 2 Úryvek s otázkou augustin-uryvek-oprava; krok 3 Parta: Volba a citlivá Volba s ukladat: false bez pole na psaní (podklady › g); krok 4 Úryvek augustin-uryvek-retez a kresba Řetěz (náhled node scripts/nahledy-kreseb.mjs, případně VETY_KRESEB, PROC_KRESEB a BLIZKE_OTAZKY_KRESEB v src/lib/kresby.ts); krok 5 Spor Augustin × Epiktétos (podklady › e) a zahrada dvěma až třemi větami s odkazem na portrét /osobnost/augustin/#zahrada; krok 6 aréna: Příběh, Kdo by to řekl? (Augustin, nebo Epiktétos) a Odkryj; krok 7 Změň jednu věc s novým případem; krok 8 Kdo je na tvé straně, věta na odchod jako závěr, Zkus to žít a Do hodiny; Návrat se třemi případy. Citáty nejvýš dvakrát v celku (podklady › i, tabulka; portrét už použil II, 9, 17, VIII, 12, 28 a XIV, 28, video II, 9, 17: cesta II, 9, 17 necituje). Pracovní zpětné vazby a důvody bloků Úryvek přepiš skillem atlas-psani. Úvod a závěr naposled; porovnej je s cestou 5. Do portrétu Augustina doplň v kapitole 01 odkaz na cestu a v Kam dál kartu cesty. Testy podle atlas-cesta (pruchod.spec.ts, slova-cesta.mjs, snimky-cesta.mjs; test cesty počítá s tím, že citlivá Volba nic nezapíše). Commit.

2. Hlasy Augustina na otázkách 4 a 8 podle podklady › f (citáty vyznani-viii-11-25 a bozi-obec-xiv-28 už jsou v zdroje.yaml), text skillem atlas-psani; osa hlasů na 390 px (npx vite-node scripts/osa-hlasu-rady.ts) a snímky stránek otázek. Celé npm test hned po hlasech (otazka.spec.ts, hlavičky, katalog hodin). Commit.

3. Texty stránky období Středověk (src/content/obdobi/stredovek.mdx: perex, scéna, dva odstavce za ní, šest odstavců k otázkám doby, Mezitím jinde) podle Po K2 v celek-11-podklady.md přepiš skillem atlas-psani; odstavec k otázce 4 ať vede na cestu 10. Smaž z hlavičky souboru poznámku o pracovním znění. Snímky celé stránky na 390 a 1440 px ve světlém i tmavém režimu a projdi je. Commit.

4. List pro učitele ucitel/celek-11.md podle vzoru ucitel/celek-8.md (jádro na hodinu, rozšíření, Do hodiny, otázky pro třídu, citlivé místo kroku 3, sedm otázek kontroly kurikula z podklady › i). Commit.

5. npm run build, dotčené testy s PW_BEZ_BUILDU=1, restart náhledu (npx astro dev stop, pak nohup npm run dev > /tmp/atlas-dev.log 2>&1 &). Celé npm test jednou před posledním commitem, na pozadí s výstupem do souboru. Do plánu celku zapiš stav P8, oddíl „Po P8“, „Co rozhodnout po P8“ a zadání R (revize celku očima filozofa, historika, studenta, učitele a uživatele, kontrola kurikula a pravidel pestrosti; Opus 5.5 · high, skill atlas-revize). Zadání P8 přesuň do docs/archiv/zadani/celek-11.md; když plán přeroste 35 kB, přesuň Po P7 a Co rozhodnout po P7 do docs/plany/celek-11-podklady.md. Plán celku nahraj do knihovny projektu jako celek-11.md a celek-11-podklady.md (každý pod 35 kB), pokud k ní máš přístup, a napiš, pod jakým jménem soubory skončily. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```
