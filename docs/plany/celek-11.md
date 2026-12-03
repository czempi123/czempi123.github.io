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
| P8 | Cesta 10 s blokem Video v prvním kroku, Úryvkem s otázkou, Sporem a Návratem; hlasy Augustina na otázkách 4 a 8; texty stránky období (scéna, perex, otázky doby, Mezitím jinde); list pro učitele | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | hotovo 3. 12. 2026 (`src/content/cesty/proc-delam-co-nechci*`, hlasy v `jsem-svobodny.mdx` a `jak-spolu-mame-zit.md`, `stredovek.mdx`, `ucitel/celek-11.md`) |
| P9 | Augustinův portrét jako jeden příběh s ústřední myšlenkou „chtěl, a nemohl“: podklady k obratu (co ho drželo a co ho pustilo), přepis kapitol tak, aby každá posunula tentýž vnitřní spor; kapitoly dostanou místo, rok a náladu pro K3 (připomínky autora 3. 12. 2026) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni`, `atlas-osobnost` a `atlas-psani` | čeká na odpověď (Co rozhodnout po připomínkách) |
| K3 | Mapa při čtení (mini mapa po boku textu, která jde s kapitolami a kreslí přesuny) pro všechny portréty a profily s místy kapitol; nálada stránky (papír tmavne a světlá podle kapitol) jako volitelný prvek, zapnutý u Augustina | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | čeká na odpověď |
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

## Po P6, P6N, K1, K2 a P7

Oddíly Po P6, P6N, K1, K2 a P7 a Co rozhodnout po každém z nich jsou v `docs/plany/celek-11-podklady.md` (plán přerostl 35 kB, CLAUDE.md › Co číst a jak šetřit). Odpovědi v nich platí dál; prázdné odpovědi po K1, K2 a P7 jsou souhlas.

## Po P8

Cesta 10 „Proč dělám, co nechci?“ stojí v osmi krocích (asi 26 minut, 2783 slov): video Augustinovy hrušky, Úryvek „Kde se opraví“ (Vyznání II), Parta u benzinky se citlivou Volbou bez ukládání, Úryvek s Řetězem (Vyznání VIII, 5), Spor Epiktétos × Augustin se zahradou třemi větami a odkazem na portrét, aréna (Příběh, Kdo by to řekl?, Odkryj), propiska v 10:15 (Změň jednu věc) a Věta na odchod se zastánci, Zkus to žít „Ještě chvilku“ a Do hodiny. Návrat je „Spím u kamaráda“. Augustin má hlasy na otázkách 4 (VIII, 11, 25) a 8 (dvě lásky, XIV, 28), stránka Středověk přepsané texty a učitel list `ucitel/celek-11.md`. Portrét odkazuje na cestu z kapitoly 01 a z Kam dál. Do `zdroje.yaml` přibyly citáty `rozpravy-i-28-6`, `vyznani-viii-9-21`, `o-svobodne-vuli-iii-3-7` a pramen `augustin-o-svobodne-vuli`. Co jsem zvažoval:

- **Začátek cesty je Volba u benzinky (krok 3), ne video.** `ZaverCesty` bere jako začátek jen Volbu, Odkryj, Roztřiď, Změň jednu věc, Spor a Slož argument. Panel Na začátku proto ukáže odpověď u benzinky; ta má schválně tytéž čtyři důvody jako tip pod videem, a závěrečný odstavec se ptá na obojí (bod 1).
- **Návrat má jeden případ,** protože deník nabízí ke každé cestě jen jeden (`chybyNavratu`). Vybral jsem „Výmluvu doma“ (lež rodičům kvůli koncertu): je nejdál od benzinky i od propisky. „Ještě jedno video“ a „Komentáře“ jsou v listu pro učitele (bod 2).
- **Změň jednu věc má tři podmínky** (víc schéma nedovolí): parta chybí, učitelka ti pomohla, nikdo by nepoznal. Čtvrtá (věrnost tomu, kdo ti pomohl) je v listu pro učitele.
- **Chronologie Sporu:** podklady navrhovaly „Sám jako mladý psal skoro jako on. Pak přišla zahrada v Miláně.“ To neplatí: O svobodné vůli Augustin začal psát roku 388, dva roky po zahradě. Krok 5 to říká správně: dva roky po zahradě psal jako Epiktétos, o deset let později ve Vyznáních zahradu vyložil jinak.
- **Citáty:** Spor sám citáty nenese (schéma Sporu je nemá), stojí v textu kroku 5: Epiktétos I, 28, 6, mladý Augustin III, 3, 7 a Vyznání VIII, 9, 21. Kdo by to řekl? má Epiktéta I, 1, 23 a Augustina VIII, 11, 25 (podruhé v celku, poprvé hlas na otázce 4). Cesta necituje II, 9, 17 ani VIII, 12, 28. Řetěz VIII, 5, 10 je v Úryvku a ve Sporu převyprávěný, ne citovaný.
- **Aréna** vypráví Alypia bez jména, jen s tím, co mají podklady (kamarádi ho dotáhli, tělo ano, mysl ne, zavřel oči, při výkřiku je otevřel, odcházel jako jeden z davu).
- **Citlivá Volba brzdila krok.** Lišta čeká na poslední blok s odpovědí a Volba s `ukladat: false` do deníku nic nezapíše, takže Další krok v kroku 3 nikdy nezesílil a lístek nedostal dírku. `blokKroku` teď bloky bez ukládání přeskočí (`src/lib/postup.ts`, test v `tests/data/postup.test.ts`).
- **Osa hlasů na telefonu:** s Augustinem sahá otázka 4 od roku 384 př. n. l. do 430 a vedle „1 n. l.“ se nevešel žádný rok př. n. l. Záložní hledání teď smí zmenšit mezeru mezi popisky na jedno písmeno („300 př. n. l. | 1 n. l.“).
- **Řetěz** má náhled (`public/kresby/nahled/Retez-*.webp`) a věty pro Co ti zůstalo?; blízká otázka je 1 Jak mám žít?. Test `zustalo.test.ts` teď bere období 1 až 3.
- **Stránka Středověk:** perex „Přes tisíc let od vyplenění Říma po upálení Jana Husa“ (knihtisk podklady nemají). U otázek 10 a 2 jsem k jediné doložené větě přidal otázku, víc podklady nedovolují. Cesta 10 se k otázce 4 připojí kartou sama.
- **Testy:** celé `npm test` jsem pustil po připomínkách 3. 12.: kontrola typů bez chyb, 1751 testů dat a 966 z 971 testů v Playwrightu. Pět pádů šlo na vrub nových hlasů a cesty (otazka.spec.ts: Augustin na otázkách 4 a 8, druhá karta cesty u otázky 4; domu.spec.ts: zbývá 10 cest) a odebraného řádku pod videem (snímek `video-390-den.png`); testy jsem upravil a snímek obnovil, samostatně procházejí.

## Co rozhodnout po P8

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování P8 nenavrhuje. Bod 12 z Co rozhodnout po P6 a bod 2 z Co rozhodnout po P6N (obrázky) čekají dál na tvou odpověď. Snímky jsou v `Claude outputs/p8/`.

1. **Začátek cesty Volba u benzinky** (panel Na začátku), video zůstává prvním tahem jen v textu závěru. Druhá možnost: v kroku K naučit `ZaverCesty` brát jako začátek i tip z videa. Doporučuji zatím takhle, úpravu zvážit v kroku O.
   Odpověď:
2. **Jeden Návrat „Spím u kamaráda“**, další dva případy v listu pro učitele. Doporučuji ano.
   Odpověď:
3. **Tři podmínky u propisky,** čtvrtá v listu pro učitele. Doporučuji ano.
   Odpověď:
4. **Krok bez ukládání nečeká na citlivou Volbu** (lišta zesílí po Volbě u benzinky). Doporučuji ano.
   Odpověď:
5. **Přítel v aréně bez jména** (Alypius jen v listu pro učitele). Doporučuji ano.
   Odpověď:
6. **„Zeptej se tří lidí“ v posledním kroku jako věta v textu,** ne jako blok. Doporučuji ano.
   Odpověď:

## Připomínky autora po P8 (3. 12. 2026)

Opraveno hned: Moničina slova v Ostii jsou v textu nepřímou řečí, ne citát bokem po dvojtečce; pod videem už není návod („Video běží na YouTube…“); věta v aréně zní „Klidně jdi s nimi. Co si myslíš, ti nikdo neporučí.“ (dřív „Hlavu ti nikdo nevezme“, četlo se jako „nic se nestane“), Augustinova odpověď „Zvenku ti možná nikdo neporučí, ale zevnitř poroučí zvyk“.

Návrhy autora, které mění podobu stránek osobností:

- **Portrét jako jeden příběh.** Profil je dnes řada příběhů, ale chybí mu ústřední myšlenka a u Augustina kontext obratu: proč roky odkládal a co ho nakonec pustilo. Každý portrét a profil by mohl mít jednu ústřední myšlenku, kterou vyslovuje úvod a kterou každá kapitola posune. U Augustina „chtěl, a nemohl“: kariéra, výhodná svatba a zvyk ho drží; knihy platoniků, Ambrož a příběhy lidí, kteří už odešli (Marius Victorinus, dva úředníci v Trevíru u Antoniova životopisu, Vyznání VIII, 2 a VIII, 6), ho tlačí; zahrada je zlom. Ty příběhy podklady zatím nemají, P9 je ověří.
- **Stránka, která prožívá s ním.** Volitelný prvek pro osobnost, kde to nese příběh: papír stránky plynule tmavne v kapitolách vnitřního boje a světlá po proměně (Augustin: Kartágo a Milán tmavší, zahrada zlom, Ostia nejsvětlejší). Ne pravidlo; další profily ho dostanou, jen když to unese jejich život (podobné prvky, které profil ozvláštní).
- **Mapa při čtení.** Mini mapa je dnes až v Době a lidech na konci. Na notebooku by stála po boku textu a šla s kapitolami: bod kapitoly se rozsvítí a z předchozího místa vede trasa s animací (Přehrát život při čtení). Na telefonu malá lišta s místem a rokem, která mapu na klepnutí rozbalí. Pro všechny portréty a profily, jakmile mají kapitoly místo a rok.

Postup: **P9** napíše Augustinův příběh a kapitolám dá místo, rok a náladu; **K3** postaví Mapu při čtení a náladu stránky a zapne je u Augustina; R pak reviduje celek i s nimi. Místa kapitol ostatních portrétů a profilů (Sókratés až Marcus Aurelius a profily antiky) doplní samostatná větev po celku 11, aby celek 11 nerostl.

## Co rozhodnout po připomínkách

1. **Zařadit P9 a K3 do celku 11 před revizi R** (Augustin jako první portrét s ústřední myšlenkou, Mapou při čtení a náladou). Doporučuji ano. Druhá možnost: celek 11 dokončit (R, O, Uzavření) a obojí udělat ve vlastní větvi pro všechny osobnosti najednou.
   Odpověď:
2. **Mapa při čtení pro všechny portréty a profily, nálada stránky jen tam, kde ji nese příběh.** Doporučuji ano.
   Odpověď:
3. **Ústřední myšlenka jako pole ve frontmatteru** (`myslenka`, jedna věta pro úvod a pro kontrolu revize), u hotových osobností doplněná v té samostatné větvi. Doporučuji ano.
   Odpověď:

## Zadání P9: Augustinův portrét jako jeden příběh

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo). **Opus 5.5 · high** s vyhledáváním, skilly `atlas-overeni`, `atlas-osobnost` a `atlas-psani`.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok P9 celku 11 „Proč dělám, co nechci?“: Augustinův portrét jako jeden příběh s ústřední myšlenkou. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po P8, Připomínky autora po P8 a Co rozhodnout po připomínkách s mými odpověďmi); prázdná odpověď = souhlas s doporučením, u stahování obrázků ne. Postup ve skillech atlas-overeni, atlas-osobnost a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu tabulku kroků, Po P8 a Připomínky autora po P8; src/content/osobnosti/augustin.mdx celý; z docs/podklady/celek-11.md oddíly b a c (nadpisy vypíše grep -n '^## ').

1. Podklady k obratu do docs/podklady/celek-11.md jako nový oddíl l: co Augustina drželo (kariéra, výhodná svatba, zvyk: Vyznání VI, 11–15 a VIII, 5) a co ho tlačilo k proměně (knihy platoniků VII, 9–10 a 20; Ambrožův výklad V, 14 a VI, 4; Simplicianus a obrácení Maria Victorina VIII, 2, 3–5; Ponticianus, Antoniův životopis a dva úředníci v Trevíru VIII, 6, 14–15), s latinským místem, vlastním převodem citátů a typem tvrzení. Nové citáty a poznámku pramene augustin-vyznani do src/data/zdroje.yaml. Commit.

2. Ústřední myšlenka „chtěl, a nemohl“: úvod ji vysloví jako otázku, každá kapitola posune tentýž vnitřní spor (co ho drží, co ho tlačí) a zahrada je zlom, Ostia a Hippo ukážou, co z proměny zbylo. Kapitoly přepiš skillem atlas-osobnost a atlas-psani; bloky, citáty a myšlenky drž, kde slouží příběhu, a hlídej citáty nejvýš dvakrát v celku (podklady › i a Po P8). Ve frontmatteru přidej pole myslenka (jedna věta) a u každé kapitoly misto (id z mista.yaml), rok a nalada (0 světlá až 1 nejtemnější; schéma v src/lib/schema.ts nebo kde je schéma osobností, s testem). Odkazy z cesty na kotvy portrétu (#zahrada) zachovej. Commit.

3. npm run build, dotčené testy s PW_BEZ_BUILDU=1 (prohlidka.spec.ts, nove-stranky.spec.ts, mini-mapa.spec.ts), snímky celé stránky na 390 a 1440 px ve světlém i tmavém režimu (node scripts/snimky-listy.mjs) a projdi je. Celé npm test jednou před posledním commitem, na pozadí s výstupem do souboru. Do plánu zapiš stav P9, Po P9, Co rozhodnout po P9 a zadání K3 (je v plánu, uprav ho podle toho, co P9 zjistil). Zadání P9 přesuň do docs/archiv/zadani/celek-11.md. Plán nahraj do knihovny projektu jako celek-11.md a celek-11-podklady.md (každý pod 35 kB) a napiš, pod jakým jménem skončily. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```

## Zadání K3: Mapa při čtení a nálada stránky

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo). **Opus 5.5 · high** (xhigh při zaseknutí), skill `atlas-komponenta`.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok K3 celku 11: Mapa při čtení a nálada stránky osobnosti. Plán celku je docs/plany/celek-11.md (Připomínky autora po P8, Co rozhodnout po připomínkách a Po P9 s mými odpověďmi). Postup ve skillu atlas-komponenta. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn. Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu Připomínky autora po P8 a Po P9; docs/design.md (Tokeny, Papír, Pohyb, Komponenty, Přístupnost) a reference atlas-komponenta papir-a-pohyb.md, vzor-komponenty.md, caste-pasti.md, pasti-stylu.md. Hotové části, které použiješ: src/components/osobnost/MiniMapa.astro, src/lib/mapa.ts (popiskyMist), src/lib/zivot-na-mape.ts (zastavkyZivota), src/lib/trasy-mapy.ts, src/components/osobnost/Kapitola.astro a stránka osobnosti src/pages/osobnost/.

1. Mapa při čtení: na šířce od 1100 px stojí mini mapa osoby lepkavě po boku čtenářského sloupce; kapitola s polem misto a rok rozsvítí svůj bod, když vjede do pohledu, a z místa předchozí kapitoly vede trasa s animací (při omezeném pohybu bez animace, stav je pořád čitelný i bez pohybu). Na telefonu dole malá lišta s místem a rokem kapitoly, klepnutím rozbalí mapu; nesmí zakrýt lištu cesty ani tlačítka bloků. Bez míst v kapitolách se nic neukáže a Doba a lidé zůstává, jak je. Logiku (která kapitola je aktivní, trasa mezi místy) odděl do src/lib/ s testy ve Vitestu. Zapni ji u Augustina. Commit.

2. Nálada stránky: pole nalada u kapitoly (0 až 1) plynule tmaví a zesvětluje papír stránky podle kapitoly, kterou student čte; ve tmavém režimu se mění jas obráceně; při omezeném pohybu skokem. Kontrast textu a bloků drží WCAG AA v každém stupni (axe na nejtemnějším i nejsvětlejším stupni v obou režimech). Jen u stránek, které náladu mají (zatím Augustin). Commit.

3. Testy podle reference kontrolni-seznam.md (Playwright: Augustin na 390 a 1440 px ve světlém i tmavém režimu, klávesnice, axe, posun stránky mění aktivní kapitolu, omezený pohyb), snímky prvků a celé stránky a projdi je; aspoň jeden posun stránky natoč jako sérii snímků. Celé npm test jednou před posledním commitem, na pozadí s výstupem do souboru. Řádek do docs/design.md (Komponenty), zásadní volby do docs/rozhodnuti.md. Do plánu zapiš stav K3, Po K3, Co rozhodnout po K3 a uprav zadání R tak, aby revidovalo i Mapu při čtení a náladu. Zadání K3 přesuň do docs/archiv/zadani/celek-11.md. Plán nahraj do knihovny projektu jako celek-11.md a celek-11-podklady.md (každý pod 35 kB) a napiš, pod jakým jménem skončily. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```

## Zadání R: revize celku 11

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo). **Opus 5.5 · high**, skill `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas a čtivost).

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok R celku 11 „Proč dělám, co nechci?“: revize celku očima filozofa, historika, studenta, učitele a uživatele, kontrola kurikula a pravidel pestrosti. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po P8 a Co rozhodnout po P8 s mými odpověďmi; prázdná odpověď = souhlas s doporučením, u stahování obrázků ne) a docs/plany/celek-11-podklady.md (Po P6 až P7). Postup ve skillu atlas-revize. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu celku tabulku kroků, Po P8 a Co rozhodnout po P8.

1. Reviduj celek: cesta 10 (src/content/cesty/proc-delam-co-nechci*, bloky cesta10-*, augustin-uryvek-oprava, augustin-uryvek-retez, augustin-hrusky), portrét Augustina, hlasy Augustina na otázkách 4 a 8, stránky Středověk a Křesťanství, list ucitel/celek-11.md. Historická tvrzení a citáty proti docs/podklady/celek-11.md a docs/podklady/krestanstvi.md (oddíly podle nadpisů, grep -n '^## '). Perspektivy filozofa (nejsilnější verze Epiktéta i Augustina, Spor jako dvě odpovědi, ne polemika), historika, studenta (i ten, kterého se krok 3 bolestně týká, a ten, kdo s Augustinem nesouhlasí), učitele (jádro na hodinu, Do hodiny, list) a uživatele (390 a 1440 px, světlý i tmavý režim, klávesnice; snímky přes node scripts/snimky-cesta.mjs a node scripts/snimky-listy.mjs). Kontrola kurikula (sedm otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) a pravidel pestrosti (skills/atlas-cesta/references/aktivity.md), citáty nejvýš dvakrát v celku.

2. Drobnosti oprav rovnou; zásadní nálezy seřaď podle dopadu s návrhem opravy (formát skillu atlas-revize) do docs/revize/celek-11.md. Dotčené testy po npm run build s PW_BEZ_BUILDU=1; když něco měníš, celé npm test jednou před posledním commitem (na pozadí s výstupem do souboru). Commit.

3. Do plánu celku zapiš stav R, oddíl „Po R“, „Co rozhodnout po R“ a zadání O (opravy po revizi, poučení do referencí skillů, celé npm test; Opus 5.5 · high). Zadání R přesuň do docs/archiv/zadani/celek-11.md; když plán přeroste 35 kB, přesuň Po P8 a Co rozhodnout po P8 do docs/plany/celek-11-podklady.md. Plán nahraj do knihovny projektu jako celek-11.md a celek-11-podklady.md (každý pod 35 kB), pokud k ní máš přístup, a napiš, pod jakým jménem soubory skončily. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```
