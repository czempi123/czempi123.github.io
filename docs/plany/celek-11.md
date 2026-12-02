# Plán větve celek-11: „Proč dělám, co nechci?“

Celek 11 otevírá středověk. Staví cestu 10 z katalogu (`docs/architektura.md`): šestnáctiletý Augustin s kamarády v noci otrhá hrušky, které ani nechtěl jíst, a v zahradě v Miláně se pak přetahuje sám se sebou. Hlavní otázka je 4 „Jsem svobodný?“. K cestě patří portrét Augustina, stránka období Středověk, stránka křesťanství a nový blok Úryvek s otázkou. Augustin je první člověk středověku v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 11. Větev založena z hlavní větve 29. 11. 2026 v kroku Z plánu středověku.

**Proč teď.** Augustin stojí v čase první (Milán 386) a ostatní celky středověku na něm staví: Boëthius, Anselm i Tomáš ho četli. Stránka období a výřez mapy musí vzniknout s prvním celkem, aby měly kam přibývat další.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: převzetí `docs/podklady/film-0-hrusky.md`, Augustinova data, místa a vztahy, příběhy a citáty, úryvky z Vyznání pro Úryvek s otázkou, Spor s Epiktétem, současný případ, scéna a kotvy stránky období, návrh cesty a portrétu | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 29. 11. 2026 (`docs/podklady/celek-11.md`) |
| P6N | Křesťanství: podklady a text stránky `/nabozenstvi/krestanstvi/` ze šablony tradice (Ježíš, církev, rozdělení 1054, výhled k reformaci; vazba Augustin) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni` a `atlas-psani` | hotovo 29. 11. 2026 (`docs/podklady/krestanstvi.md`, `src/content/nabozenstvi/krestanstvi.mdx`) |
| K1 | Blok Úryvek s otázkou: student v úryvku označí větu, která odpovídá na otázku, a dostane zpětnou vazbu s důvodem (požadavky: podklady, oddíl d); podle odpovědi 5 po P6 i kresba Řetěz pro krok 4 cesty; Volba bez ukládání do deníku (odpověď 8); ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 2. 12. 2026 (`src/components/ostrovy/Uryvek.svelte`, `Retez.svelte`, Volba s `ukladat: false`; ukázky v dílně) |
| K2 | Stránka období 3 ze šablony období (`src/pages/obdobi/[obdobi].astro`), kotvy do `udalosti.yaml` ze zdrojů P6, výřez `stav: schvaleny` po snímku mapy na 390 a 1440 px, Kam dál z Helenismu a Říma bez čárkování | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-data` | čeká |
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

## Po P6

Podklady jsou v `docs/podklady/celek-11.md` (oddíly a až k, všechny hotové). Latinský text Vyznání II až XI, Boží obce IX, XIV a XIX, O svobodné vůli III, Retractationes II a Possidia jsem četl sám; Epiktéta I, 28 řecky a anglicky. Převody jsou vlastní. Co jsem zvažoval a co se proti plánu změnilo:

- **Spor Augustin × Epiktétos obstojí, ale jinak.** Boží obec IX, 4 dokládá, že Augustin Epiktétovo učení znal jen z Gellia, a v tom místě s ním dokonce souhlasí. Polemiku nese něco lepšího: mladý Augustin sám psal po epiktétovsku („nic není tolik v naší moci jako vůle sama“, O svobodné vůli III, 3, 7) a ve Vyznáních VIII to vyvrací vlastní zkušeností. Epiktétos dostane i odpověď (Rozpravy I, 28, 6: kdo ví, co je mu k užitku, to zvolí). Vztah do dat nepíšu. (Otázka 1.)
- **Scéna stránky Středověk se mění.** „Překladatelé v Domě moudrosti“ neobstojí: SEP (D'Ancona) píše, že dvorní knihovna nebyla střediskem překladů. Navrhuji otce a syna, křesťanského lékaře a jeho syna, kteří převádějí Aristotela z řečtiny přes syrštinu do arabštiny; Dům moudrosti zůstává jako knihovna chalífů a kotva 813–833. (Otázka 2.)
- **Nejsilnější nový příběh pro cestu:** Augustinův přítel v Římě, kterého kamarádi dotáhnou do arény a který prohlásí, že tělo tam dotáhnout můžou, mysl ne. Zavře oči, při výkřiku je otevře a odchází jako jeden z davu (Vyznání VI, 8, 13). Je to epiktétovské předsevzetí, které nevydrží, a proto stojí v cestě hned za Sporem jako jeho zkouška (krok 6).
- **Kostra cesty:** cesta 33 končí Sporem, Změň jednu věc a Kdo je na tvé straně v krocích 6 až 8. Aby cesta 10 neměla stejnou kostru (pravidlo pestrosti 2), je Spor v kroku 5 a aréna s Kdo by to řekl? v kroku 6.
- **Hračka.** Cesta bez ní nesplní pravidlo pestrosti 1; video je formát, ne hračka. Navrhuji kresbu Řetěz v kroku 4 (VIII, 5, 10: chtění, touha, zvyk, nutnost) a postavit ji v K1. Plán ji výslovně nechtěl, proto je to otázka 5.
- **Úryvek s otázkou:** tři úryvky (II, 8–9; VIII, 5; VIII, 8–9), do cesty dva. První učí najít místo, kde se autor sám opraví, takže blok neopakuje volbu z videa. Co musí blok umět, je v oddílu d.
- **Hlas na otázce 4** nebere řetěz VIII, 5, 10 (v celku už dvakrát), ale VIII, 11, 25 („víc ve mně zmohlo horší, na které jsem byl zvyklý“). **Hlas na otázce 8:** výhrada z plánu (dvě obce jsou spíš o dějinách) padá, protože druhá věta Boží obce XIV, 28 mluví přímo o tom, kdo má vést.
- **Data:** Cassiciacum do `mista.yaml` nedávám (poloha nejistá, splyne s Milánem; otázka 3). Smrt Moniky 387 podle Vyznání proti 388 v SEP (otázka 4). Plótínos → Augustin s poznámkou „knihy platoniků“: šlo o Plótína i Porfyria, ale Porfyrios v datech není a nepřibude. Atribut „nepokojné srdce“ (I, 1, 1; otázka 13).
- **Kotvy:** křížové výpravy od 1095 (Britannica), ne 1096; univerzity od 1088, jen když K2 rok doloží (otázky 9 a 10). Rozkol 1054: podrobnost o legátech jsem neověřil, ověří P6N.
- **Možné obtíže:** portrét má osm kapitol a vyjde dlouhý; P7 smí spojit kapitoly 3 a 4. Thagaste, Madaura a Hippo leží do 90 km od sebe: P7 pustí `mini-mapa.spec.ts`. Věty k otázkám doby 3, 10, 9, 7 a 2 stojí na hesle SEP nebo Britanniky otevřeném dnes, ne na plném ověření; celky 12 až 15 je mohou zpřesnit.
- **Opravy podkladů filmu:** žádné. Dohledal jsem jen, že překlad M. Levého vychází od roku 1926 a vydání z roku 2015 vydalo Karmelitánské nakladatelství.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. **U bodu 12 (stahování obrázků) ne.** Nové osoby P6 nenavrhuje. Podrobnosti ke každému bodu jsou v `docs/podklady/celek-11.md` › k.

1. **Spor Augustin × Epiktétos jako spor dvou odpovědí, ne jako jejich polemika**, bez vztahu v datech. Doporučuji ano.
   Odpověď:
2. **Scéna stránky Středověk:** otec a syn překládají v Bagdádu Aristotela přes syrštinu do arabštiny; Dům moudrosti jen jako knihovna chalífů. Doporučuji ano.
   Odpověď:
3. **Cassiciacum do dat nedávat**; v portrétu „venkovský statek nedaleko Milána“. Doporučuji ano.
   Odpověď:
4. **Smrt Moniky v Ostii rokem 387** (Vyznání IX, 11, 28; SEP má 388). Doporučuji 387.
   Odpověď:
5. **Hračka Řetěz v kroku 4** (kresba s pohybem, jde zastavit; postaví ji K1, uvidíš ji dřív, než se popíše jako hotová). Doporučuji ano.
   Odpověď:
6. **Žena, kterou Augustin poslal zpět do Afriky**: dvě věty v kapitole 4 portrétu, bez jména. Doporučuji ano.
   Odpověď:
7. **Chlubení se před vrstevníky** (II, 3, 7) v kapitole 1 obecně, bez sexuální souvislosti. Doporučuji ano.
   Odpověď:
8. **Citlivá Volba v kroku 3 se neukládá do deníku** a nikde se nesčítá. Doporučuji ano.
   Odpověď:
9. **Kotva prvních univerzit od roku 1088**, když ho K2 doloží, jinak 1100. Doporučuji 1088 s dokladem.
   Odpověď:
10. **Křížové výpravy 1095–1291.** Doporučuji 1095.
    Odpověď:
11. **Vlastní převody** všech citátů a úryvků, jako ve filmu. Doporučuji ano.
    Odpověď:
12. **Stáhnout dva obrázky** (oba public domain, Wikimedia Commons): fresku Augustina z Lateránu, 6. století, 777 × 1143 px, 457 kB, pro portrét; iluminaci knihovny z Hariríových Maqám (BnF, 1237), 974 × 989 px, 446 kB, pro stránku období. Druhá volba pro portrét: Botticelli (WGA, 725 × 1165 px, 166 kB). **Prázdná odpověď tady souhlas není.**
    Odpověď:
13. **Atribut Augustina „nepokojné srdce“** (ikona `heart`, Vyznání I, 1, 1). Doporučuji ano.
    Odpověď:
14. **Hlas na otázce 8:** citát o dvou láskách (Boží obec XIV, 28), v odpovědi druhá věta téhož místa (kdo vede, radí, ostatní poslouchají). Doporučuji ano.
    Odpověď:

## Po P6N

Podklady jsou v `docs/podklady/krestanstvi.md` (oddíly a až i, všechny hotové), stránka v `src/content/nabozenstvi/krestanstvi.mdx` s bloky `krestanstvi-areopag` (Volba) a `krestanstvi-historik-a-vira` (Roztřiď). Sám jsem četl ČEP v celých kapitolách (Mk 1, 12, 15; Mt 5; L 10; J 1; Sk 17; 1 K 15), Tacita XV, 44 a Vyznání VII, 9 latinsky a společnou deklaraci z roku 1965; Britannicu přes WebFetch nebo jen ve výpisu (co je odkud, říká list). Co jsem zvažoval:

- **Rozkol 1054 obstojí, ale jinak, než ho zkracuje Britannica.** Vyslanci papeže Lva IX. položili 16. 7. 1054 klatbu na oltář Hagie Sofie, když byl papež od 19. 4. mrtvý; patriarcha se synodou pak vyloučil vyslance, ne papeže. Že klatby mířily na osoby, ne na církve, říkají obě církve samy (deklarace 7. 12. 1965). Kotva `velke-schizma` proto dostane zdroj `vatican-1965` (otázka 4).
- **Scéna:** Pavel na Areopagu (Sk 17) místo Plinia nebo Milvijského mostu. Student zná epikurejce i stoiky a scéna sama nese čtení věřícího i nevěřícího: smích, „až někdy jindy“, pár lidí se přidá. Rozuzlení řekne citát Sk 17, 32 až po Volbě (otázka 6).
- **Lidé na stránce tradice:** pole `tradice` u osoby je civilizace (`zapadni`) a nese ho i herna; stránka křesťanství ho proto ve frontmatteru nemá, jinak by na ni z Kam dál vedla každá západní osoba. Navrhuji nové pole `nabozenstvi` u osoby a komponentu `LideTradice`, která stránce tradice vypíše její lidi z dat; vydrží Boëthia, Anselma, Tomáše, Abelárda, Hildegardu i Husa a Maimonides do něj v celku 14 dostane `[judaismus]`. Postaví ho P7 s Augustinem (otázka 1). Do té doby stránka jmenuje Augustina jen v textu (Boží obec, knihy platoniků z Vyznání VII, 9, 13–14) a na portrét neodkazuje.
- **Aktivity:** Volba po scéně a Roztřiď „Doloží historik / Věc víry“ v oddílu o Ježíšovi; jádrem je karta „Jeho žáci byli přesvědčení, že vstal“, která patří historikovi (otázka 3). Dál nesou místo k činu otázky studentovi jako na stránce judaismu, zhruba po 150 až 200 slovech. Úsek od Roztřiď do konce má ale asi 650 slov bez dalšího bloku; R zváží třetí blok, třeba Volbu v rozkolu („Co uděláš jako patriarcha?“).
- **Citát z Lukáše** jsem zkrátil na verš 36: blok Citát dává kolem textu uvozovky a citát, který začíná přímou řečí, vyšel s dvojitými („„Kdo…“). Verš 37 text převypráví nepřímou řečí. Poučení je v `skills/atlas-overeni/references/pasti-overeni.md`.
- **Barva stránky** `obdobi: [3, 2]`: stránka patří k náboženství doby středověku, scéna (Příběh `obdobi={2}`) je z období 2 (otázka 5).
- **Konstantinopol** jsem přidal do `mista.yaml` (místo, ne osoba): stránka ji potřebuje na mapce a K2 pro kotvu 1054. Souřadnice přibližné, Pleiady nedohledané.
- **Co jsem do textu nedal, protože jsem to neověřil:** rok 1517 u Luthera (jen „o sto let později“), Decia, Pavla z Tarsu, Konstantinův křest, zákazy pohanských kultů 391–392 a Pilátův úřední titul (v textu „místodržitel“).
- **Obraz:** Raffaelův karton Pavel káže v Athénách (Commons, public domain). Nestažený; Příběh má zatím ornament (otázka 2).
- **Testy a snímky:** stránka je v `tests/e2e/nove-stranky.spec.ts` (nadpis, šest oddílů, bez posouvání do strany, axe na 390 a 1440 px ve světlém i tmavém režimu); snímky celé stránky jsem prošel. Celé `npm test` prošlo před posledním commitem.

## Co rozhodnout po P6N

Prázdná odpověď znamená souhlas s doporučením. **U bodu 2 (stažení obrázku) ne.** Nové osoby P6N nenavrhuje. Podrobnosti jsou v `docs/podklady/krestanstvi.md` › i. Body 5, 8 a 12 z Co rozhodnout po P6 platí dál (bod 12, obrázky Augustina, čeká na tvou odpověď).

1. **Pole `nabozenstvi` u osoby a komponenta `LideTradice`** (Augustin `tradice: zapadni`, `nabozenstvi: [krestanstvi]`), postaví P7. Doporučuji ano.
   Odpověď:
2. **Stáhnout Raffaelův karton Pavel káže v Athénách** (Commons, public domain, 1536 × 1182 px, 1,3 MB, Royal Collection), zmenšit na šířku 1200 px a dát ho do scény. **Prázdná odpověď tady souhlas není.**
   Odpověď:
3. **Roztřiď „Doloží historik / Věc víry“** s kartou o přesvědčení žáků. Doporučuji ano.
   Odpověď:
4. **Kotva `velke-schizma` se zdrojem `vatican-1965` a místem `konstantinopol`** (K2). Doporučuji ano.
   Odpověď:
5. **Barva stránky křesťanství `[3, 2]`** (středověk). Doporučuji ano.
   Odpověď:
6. **Scéna Pavel na Areopagu.** Doporučuji ano.
   Odpověď:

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

## Zadání K2: stránka období Středověk, kotvy, výřez mapy a Kam dál

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo nebo přes Desktop Commander). **Opus 5.5 · high**, skilly `atlas-komponenta` a `atlas-data`. Testy a snímky běží na Macu.

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok K2 celku 11 „Proč dělám, co nechci?“: stránka období 3 Středověk ze šablony období, kotvy do udalosti.yaml, schválení výřezu mapy a Kam dál z Helenismu a Říma. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po K1, Co rozhodnout po P6, po P6N a po K1 s mými odpověďmi), postup ve skillech atlas-komponenta a atlas-data. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md a v plánu celku tabulku kroků, Po K1 a tři Co rozhodnout (prázdná odpověď = souhlas s doporučením, u stahování obrázků ne). Ze skillu atlas-komponenta čti references/stranky-z-dat.md. Z docs/podklady/celek-11.md čti jen oddíl h a v oddílu k body 2, 9 a 10; z docs/podklady/krestanstvi.md jen oddíl c; z docs/plany/stredovek.md jen řádek o období 3 v oddílu Co atlas má a bod 6 Co rozhodnout (výřez). Nadpisy vypíše grep -n '^## '.

1. Kotvy období 3 do src/data/udalosti.yaml podle podklady › h (oddíl Kotvy) a krestanstvi › c, nové prameny do zdroje.yaml podle oddílu h › Nové prameny. Kotva velke-schizma se zdrojem vatican-1965 a místem konstantinopol (odpověď 4 po P6N), křížové výpravy 1095–1291 (odpověď 10 po P6), první univerzity od 1088 jen s dokladem, jinak 1100 (odpověď 9). Dům moudrosti jako knihovna chalífů 813–833, ne překladatelská akademie (odpověď 2). Testy dat (npx vitest run). Commit.

2. Stránka období 3 ze šablony src/pages/obdobi/[obdobi].astro: doplň, co šablona potřebuje z dat a z obsahu, aby /obdobi/stredovek/ stála. Texty pro studenty (scéna, perex, otázky doby, Mezitím jinde) píše P8: kde šablona text vyžaduje, napiš jen nejnutnější pracovní znění podle podkladů › h a v Po K2 ho vyjmenuj, ať ho P8 přepíše skillem atlas-psani. Obrázek ne (bod 12 po P6 čeká na mou odpověď). Stránku přidej do STRANKY v tests/e2e/nove-stranky.spec.ts a ověř katalog hodin (scripts/hodiny-katalog.mjs proti dist/). Commit.

3. Výřez mapy středověku: snímky mapy období 3 na 390 a 1440 px ve světlém i tmavém režimu, prohlédni je. Když sedí (na telefonu smí Bagdád, Persie a Buchara zůstat štítkem u okraje, rozhodne celek 14), dej v src/data/obdobi.yaml stav: schvaleny; jinak oprav a v Po K2 napiš proč. Commit.

4. Kam dál ze stránek Helenismus a Řím na Středověk bez čárkování (odkaz se má objevit sám, jakmile stránka existuje: stranky-z-dat.md); ověř testem. Snímky celé stránky (node scripts/snimky-listy.mjs) na 390 a 1440 px ve světlém i tmavém režimu a projdi je. npm run build, dotčené testy s PW_BEZ_BUILDU=1, restart náhledu (npx astro dev stop, pak nohup npm run dev > /tmp/atlas-dev.log 2>&1 &). Celé npm test jednou před posledním commitem, na pozadí s výstupem do souboru. Commit.

5. Do plánu celku zapiš stav K2, oddíl „Po K2“ (co jsi zvažoval), „Co rozhodnout po K2“ a zadání P7 (Augustin do dat: lide.yaml, místa s rolí a časem, vztahy, citát bloku Video do zdroje.yaml, poznámka pramene augustin-vyznani; portrét jako zpověď; Přehrát život Augustina; pole nabozenstvi u osoby a komponenta LideTradice na stránce tradice podle Co rozhodnout po P6N, bod 1; Opus 5.5 · high, skilly atlas-data, atlas-osobnost a atlas-psani). Zadání K2 přesuň do docs/archiv/zadani/celek-11.md. Plán celku nahraj do Projektu Claude (docs/plany/celek-11.md), pokud k němu máš přístup; jinak to napiš. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```
