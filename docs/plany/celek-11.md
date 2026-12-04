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
| P9 | Augustinův portrét jako jeden příběh s ústřední myšlenkou „chtěl, a nemohl“: podklady k obratu (co ho drželo a co ho pustilo), přepis kapitol tak, aby každá posunula tentýž vnitřní spor; kapitoly dostanou místo, rok a náladu pro K3 (připomínky autora 3. 12. 2026) | Opus 5.5 · high s vyhledáváním, skilly `atlas-overeni`, `atlas-osobnost` a `atlas-psani` | hotovo 4. 12. 2026 (`docs/podklady/celek-11.md` › l, `src/content/osobnosti/augustin.mdx`, `src/lib/osobnost-schema.ts`) |
| K3 | Mapa při čtení (mini mapa po boku textu, která jde s kapitolami a kreslí přesuny) pro všechny portréty a profily s místy kapitol; nálada stránky (papír tmavne a světlá podle kapitol) jako volitelný prvek, zapnutý u Augustina | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 4. 12. 2026 (`osobnost/MapaPriCteni.astro`, `osobnost/NaladaStranky.astro`, `src/lib/mapa-pri-cteni.ts`, tokeny nálady) |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti | Opus 5.5 · high se skillem `atlas-revize` | hotovo 4. 12. 2026 (`docs/revize/celek-11.md`) |
| O | Opravy po revizi (nálezy 1 až 8 v `docs/revize/celek-11.md`), poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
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

## Po P6 až P8

Oddíly Po P6, P6N, K1, K2, P7 a P8 a Co rozhodnout po každém z nich jsou v `docs/plany/celek-11-podklady.md`, Po P9 a Co rozhodnout po P9 v `docs/plany/celek-11-podklady-2.md` (plán přerostl 35 kB, CLAUDE.md › Co číst a jak šetřit). Odpovědi v nich platí dál; prázdné odpovědi po K1, K2 a P7 jsou souhlas, odpovědi po P8 čekají.

## Připomínky autora po P8 (3. 12. 2026)

Opraveno hned: Moničina slova v Ostii jsou v textu nepřímou řečí, ne citát bokem po dvojtečce; pod videem už není návod („Video běží na YouTube…“); věta v aréně zní „Klidně jdi s nimi. Co si myslíš, ti nikdo neporučí.“ (dřív „Hlavu ti nikdo nevezme“, četlo se jako „nic se nestane“), Augustinova odpověď „Zvenku ti možná nikdo neporučí, ale zevnitř poroučí zvyk“.

Návrhy autora, které mění podobu stránek osobností:

- **Portrét jako jeden příběh.** Profil je dnes řada příběhů, ale chybí mu ústřední myšlenka a u Augustina kontext obratu: proč roky odkládal a co ho nakonec pustilo. Každý portrét a profil by mohl mít jednu ústřední myšlenku, kterou vyslovuje úvod a kterou každá kapitola posune. U Augustina „chtěl, a nemohl“: kariéra, výhodná svatba a zvyk ho drží; knihy platoniků, Ambrož a příběhy lidí, kteří už odešli (Marius Victorinus, dva úředníci v Trevíru u Antoniova životopisu, Vyznání VIII, 2 a VIII, 6), ho tlačí; zahrada je zlom. Ty příběhy podklady zatím nemají, P9 je ověří.
- **Stránka, která prožívá s ním.** Volitelný prvek pro osobnost, kde to nese příběh: papír stránky plynule tmavne v kapitolách vnitřního boje a světlá po proměně (Augustin: Kartágo a Milán tmavší, zahrada zlom, Ostia nejsvětlejší). Ne pravidlo; další profily ho dostanou, jen když to unese jejich život (podobné prvky, které profil ozvláštní).
- **Mapa při čtení.** Mini mapa je dnes až v Době a lidech na konci. Na notebooku by stála po boku textu a šla s kapitolami: bod kapitoly se rozsvítí a z předchozího místa vede trasa s animací (Přehrát život při čtení). Na telefonu malá lišta s místem a rokem, která mapu na klepnutí rozbalí. Pro všechny portréty a profily, jakmile mají kapitoly místo a rok.

Postup: **P9** napíše Augustinův příběh a kapitolám dá místo, rok a náladu; **K3** postaví Mapu při čtení a náladu stránky a zapne je u Augustina; R pak reviduje celek i s nimi. Místa kapitol ostatních portrétů a profilů (Sókratés až Marcus Aurelius a profily antiky) doplní samostatná větev po celku 11, aby celek 11 nerostl.

## Co rozhodnout po připomínkách

1. **Zařadit P9 a K3 do celku 11 před revizi R** (Augustin jako první portrét s ústřední myšlenkou, Mapou při čtení a náladou). Doporučuji ano. Druhá možnost: celek 11 dokončit (R, O, Uzavření) a obojí udělat ve vlastní větvi pro všechny osobnosti najednou.
   Odpověď (4. 12. 2026): ano, zařadit; pro všechny osobnosti se to udělá potom.
2. **Mapa při čtení pro všechny portréty a profily, nálada stránky jen tam, kde ji nese příběh.** Doporučuji ano.
   Odpověď (4. 12. 2026): všechny. Navíc: lidé, o kterých máme jen odstavec a nejsou podstatní (medailonky), můžou být standardně schovaní a ukáže je zaškrtávátko; hlavní je ukázat ty, ke kterým máme opravdu obsah. *Čtu to jako pravidlo pro Mapu a čas a seznamy lidí (Lidé a směry, Lidé období): výchozí pohled ukáže portréty a profily, medailonky přidá přepínač „Ukázat všechny lidi“. Patří do větve pro všechny osobnosti po celku 11; K3 s ním počítá jen tak, že Mapa při čtení ukazuje místa osoby stránky, ne cizí lidi.*
3. **Ústřední myšlenka jako pole ve frontmatteru** (`myslenka`, jedna věta pro úvod a pro kontrolu revize), u hotových osobností doplněná v té samostatné větvi. Doporučuji ano.
   Odpověď (4. 12. 2026): ano.

## Po K3

Mapa při čtení stojí u Augustina a ukáže se u každého portrétu a profilu jedné osoby, jakmile má aspoň dvě napsané kapitoly s místem a rokem. Je to režim mini mapy (`MiniMapa.astro`, vlastnost `cteni`): stejný výřez a sdílený obrys jako v Době a lidech, jen místa kapitol, která přibývají s příběhem (před první kapitolou je mapa prázdná), název u čteného místa a oblouky mezi kapitolami (geometrie `obloukTrasy` je teď sdílená s trasami v Době a lidech). Na notebooku od 1100 px stojí lepkavě vpravo vedle sloupce (268 px), do asi 1300 px se kvůli ní sloupec posune doleva, a s koncem poslední kapitoly odjede nahoru. Na telefonu a v užším okně je dole nad spodní lištou malá lišta „03 Milán, 384“; klepnutí rozbalí mapu, Escape a klepnutí jinam ji zavřou, a když pod lištou leží blok nebo kresba, lišta ustoupí. Tužka dotáhne trasu jen při čtení dopředu, při omezeném pohybu stojí hotová. Nálada (`NaladaStranky.astro`) míchá papír, list a tužku mezi čistou hodnotou a hodnotou nálady podle polohy čtení (prolnutí v pásu asi třetiny okna kolem hranic kapitol, při omezeném pohybu skokem), před první a za poslední kapitolou je papír obyčejný (bez míchání, atribut `data-nalada` jen v kapitolách). Na notebooku navíc ztmavnou okraje okna kolem textu: vrstva nad stránkou (pod lištami a mapou), která barvu pod sebou násobí, v noci rozjasní (`--nalada-okraj`, `--nalada-mix`); uprostřed je průhledná a skript jí plynule mění jen průhlednost, takže nic neproblikává (připomínka autora 4. 12. 2026: u něj to dřív skákalo a problikávalo). Citát rukou na okraji jde na stránce s mapou do levého okraje (do 1400 px zůstává v textu). Po připomínce autora 4. 12. 2026 („tmavnutí nevidím, místa nenačítají postupně“): skript mapy a nálady v náhledu `npm run dev` padal (klientský modul táhl `src/lib/mapa.ts` s `node:fs`, sestavení to vytřáslo), opraveno přesunem `obloukyCteni` do `trasy-mapy.ts`; místa teď přibývají a okraje tmavnou. Náhled na 4321 nesl starou mezipaměť obsahu bez míst kapitol; po smazání `.astro/data-store.json` už mapu ukazuje (poučení v `pasti-nastroju.md`). Co jsem zvažoval:

- **Noc obráceně.** Ve dne papír tmavne (nejvýš `#E5DFD3`), v noci se zesvětlí (nejvýš `#322D27`, list `#3A342C`): tmavší noční papír by nebyl vidět. Druhá možnost: v noci nálada nic (bod 1).
- **Ve dne papír jen o stupeň, okraje víc.** Tmavší papír pod textem nedovolí kontrast popisků (`--ink-3`), inkoustů období 1 a 4 a per; tužka v náladě ztmavne s papírem, aby hranice ovládání držely 3 : 1. Viditelnost proto nesou okraje okna na notebooku, kde text neleží; na telefonu je nálada jemná (bod 2).
- **Lišta dole, ne v liště Obsah.** Obsah nahoře už číslo a název kapitoly ukazuje; lišta dole přidává místo, rok a mapu. Šlo by obojí spojit do lišty Obsah (ikona mapy vedle „Obsah“), pak by dole nic nebylo (bod 3).
- **Klidný režim:** nálada vypnutá (čistý papír), Mapa při čtení zůstává (nehýbe se sama).
- **Bez stálých popisků.** V mapě široké 268 px by názvy všech míst nešly přečíst; název stojí jen u čteného místa a pod mapou je „03 Milán, 384“.
- **Testy:** `tests/data/mapa-pri-cteni.test.ts` (kroky, trasy, čtená kapitola, nálada s prolnutím i skokem), `tests/data/kontrast.test.ts` (všechny inkousty na papíře a listu nálady, tužka 3 : 1), `tests/e2e/mapa-pri-cteni.spec.ts` (390 a 1440 px, den a noc, posun mění kapitolu, bod, trasy a náladu, axe na nejtemnějším i nejsvětlejším stupni, klávesnice a Escape, lišta nad spodní lištou a ustoupí bloku, mapa nepřekrývá sloupec na 1100, 1280 a 1440 px a s koncem kapitol odjede, tah trasy jen dopředu, omezený pohyb, Klidný režim, Sókratés bez mapy). Celé `npm test` 4. 12. 2026 po předělání okrajů: kontrola typů bez chyb, 1850 testů dat a 983 z 984 testů v Playwrightu; jediný pád byl časový závod v novém testu (čekal na náladu Ostie hodnotou, kterou splnil ještě Milán), opravený a třikrát po sobě zelený (předtím dva starší testy počítaly s jednou mini mapou na stránce a s papírem bez míchání; upravené). Snímky ve `Claude outputs/k3/` (kapitoly na 390 a 1440 px v obou režimech, série posunu přes hranici Kartága a Milána `serie-1440.jpg`, rozbalená mapa na telefonu); nový skript `node scripts/snimky-mapa-cteni.mjs <šířka> <light|dark> <složka> [kapitoly|serie]`.

## Co rozhodnout po K3

Prázdná odpověď znamená souhlas s doporučením. Odpovědi po P9 zůstaly prázdné, K3 je bral jako souhlas (šest kapitol, nálady 0.45 až 0.3 s plynulým prolínáním, Hippo 410).

1. **V noci se papír v náladě zesvětlí** (obráceně než ve dne). Doporučuji ano. Druhá možnost: v noci nálada nic.
   Odpověď:
2. **Ve dne papír pod textem jen o stupeň tmavší, okraje okna na notebooku výrazně** (telefon jemně). Doporučuji nechat. Druhá možnost: tmavší papír i na telefonu a v náladě tmavší popisky, inkousty období a pera.
   Odpověď:
3. **Lišta Mapy při čtení dole nad spodní lištou** (ustoupí bloku). Doporučuji nechat. Druhá možnost: ikona mapy v liště Obsah nahoře, dole nic.
   Odpověď:
4. **Mapa při čtení i v Klidném režimu, nálada ne.** Doporučuji ano.
   Odpověď:


## Po R

Revize je v `docs/revize/celek-11.md`, verdikt **po opravách**. Celek drží: obsah sedí s Vyznáními a podklady v každém čteném detailu (portrét kapitolu po kapitole, místo a rok kapitol Mapy při čtení proti datům), citáty jsou nejvýš dvakrát, kurikulum i pravidla pestrosti platí až na pravidlo 9, citlivá otázka v kroku 3 nic neukládá a nikoho nesoudí. Rovnou opraveno: shoda „kdyby byl sám, zakázané by ho nelákalo“ na třech místech, opakovaný výčet řetězu v kroku 4, věta hlasu na otázce 8, která opakovala portrét, a `scripts/kontrola-fokus.mjs`, který hlásil vrstvu okrajů nálady (`pointer-events: none`) jako lištu přes 63 prvků. Snímky jsou v `Claude outputs/r/` (kroky cesty, `mapa/`, `serie/`, montáže `m-1440.jpg` a `m-390-1100.jpg`). Celé `npm test` 4. 12. 2026: kontrola typů bez chyb, 1850 testů dat a 980 z 984 testů v Playwrightu. Tři pády v `bloky.spec.ts` byly vypršení času po deseti minutách (zatížený stroj), samostatně prošly; čtvrtý byl závod v testu okrajů nálady, opravený (`expect.poll`, deset opakování bez pádu). Test „mapa s koncem kapitol odjede“ spadl při opakování jednou z pěti: nález 8 pro O. Co jsem zvažoval:

- **Aréna (nález 1)** je nejcennější: Augustin příteli vyčítá, že spoléhal na sebe, ne na Boha (VI, 8, 13), a to míří přímo na Epiktétovu sázku. Text mu teď vkládá výklad z knihy VIII. Opravu jsem nenapsal rovnou, protože mění význam a latinu chci mít v podkladech dřív než v textu.
- **Datace O svobodné vůli (nález 2):** knihy II a III vznikly 391–395, Augustin už byl knězem. Obrat „mladší proti staršímu“ proto přepisuji na „Augustin proti vlastní knize“; drží týž spor bez nepřesné chronologie.
- **Závěr (nález 3):** šlo by nechat pravidlo a jen přidat větu (jak to dnes dělá poslední odstavec), ale pravidlo pestrosti 9 a podklady › i chtěly větu na odchod. Doporučuji větu.
- **Augustin u šesti z jedenácti Stran** je drobnost: stojí u odpovědí, které jeho text opravdu nese, až na „řeknu jí předem“.

## Co rozhodnout po R

Prázdná odpověď znamená souhlas s doporučením.

1. **Aréna:** poslední věta Odkryj podle Augustinova vlastního výkladu („odvážnější, než byl silný; spoléhal jen sám na sebe“), po ověření latiny v O. Doporučuji ano.
   Odpověď:
2. **Datace:** „mladý Augustin“ → „Augustin proti vlastní knize“ v kroku 5, scéně Sporu, Straně „uprostřed“ a listu pro učitele. Doporučuji ano.
   Odpověď:
3. **Závěr jako věta na odchod** („Parta řekne „Pojďme!“ a ty nechceš. Jakou větou odejdeš?“), s úpravou Návratu a mezititulku. Doporučuji ano. Druhá možnost: nechat pravidlo, jako mají všechny cesty.
   Odpověď:
4. **Úvod cesty** bez Augustinovy odpovědi („Na konci se rozhodneš, jestli máš vlastní vůli v moci…“). Doporučuji ano.
   Odpověď:
5. **Lišta Mapy při čtení na telefonu** s pásem papíru pod sebou, aby neusekávala řádek. Doporučuji ano.
   Odpověď:
6. **Mezititulek v kroku 5** před „Proč ruka poslechne hned“. Doporučuji ano, ale je to vkus.
   Odpověď:

## Zadání O: opravy po revizi

V novém sezení na Macu v repozitáři (`/Users/vojtechczempka/Atlas`, terminál přímo). **Opus 5.5 · high**, skilly `atlas-overeni` (latina arény), `atlas-psani` a `atlas-komponenta` (lišta).

```text
Pracuješ v repozitáři atlas na mém Macu (/Users/vojtechczempka/Atlas), přímo v repozitáři, ne v kopii. Krok O celku 11 „Proč dělám, co nechci?“: opravy po revizi (nálezy 1 až 8), poučení do referencí skillů, celé npm test. Plán celku je docs/plany/celek-11.md (tabulka kroků, Po R a Co rozhodnout po R s odpověďmi; prázdná odpověď = souhlas s doporučením), záznam revize docs/revize/celek-11.md. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit); archiv nečti.

0. git switch celek-11, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, v plánu tabulku kroků, Po R a Co rozhodnout po R a celý záznam revize.

1. Ověř latinu Vyznání VI, 8, 13 (Alypius v aréně: „audacior quam valentior … praesumpserat de se“) skillem atlas-overeni a zapiš ji do docs/podklady/celek-11.md › e (řádek 7). Pak oprav nálezy 1 až 7 podle odpovědí v Co rozhodnout po R a nález 8 (test mapy měří v expect.poll; ověř --repeat-each 5), se skillem atlas-psani (věty do 25 slov). U nálezu 3 zjisti, kde ZaverCesty, Návrat a deník říkají „pravidlo“ napevno, a uprav jen to, co patří k cestě 10. Lištu Mapy při čtení (nález 6) se skillem atlas-komponenta: snímky 390 px ve světlém i tmavém režimu (node scripts/snimky-mapa-cteni.mjs 390 light "Claude outputs/o"). Než změníš větu, najdi ji v tests/.

2. Poučení: aréna a datace patří do skills/atlas-overeni/references (výklad historické osoby ber z jejího textu u téže scény; datum citátu, ne začátku díla), závěr do skills/atlas-cesta/references/aktivity.md (pravidlo 9 zkontrolovat proti ZaverCesty všech cest), vrstva s pointer-events: none do skills/atlas-komponenta/references; každé jednou větou i do části poučení se značkou domova.

3. Dotčené testy po npm run build s PW_BEZ_BUILDU=1, pak celé npm test jednou na pozadí s výstupem do souboru. Commit. Do plánu stav O, oddíl „Po O“, „Co rozhodnout po O“ a zadání Uzavření (schválení autorem, sloučení do hlavní větve a hlavní větev na GitHub až na můj pokyn, návrh skillů nástrojem propose_skills, plán a zadání do archivu; Opus 5.5 · medium). Zadání O přesuň do docs/archiv/zadani/celek-11.md, plán drž pod 35 kB (starší oddíly Po… do docs/plany/celek-11-podklady-2.md) a nahraj ho do knihovny projektu, pokud k ní máš přístup. Nic neposílej na GitHub a nic nesluč. Pak se zastav a krátce mi napiš, co jsi udělal a co je potřeba rozhodnout; přilož hotový prompt dalšího kroku.
```
