# Plán větve celek-11: Po P6 až K3

Druhá část podkladů plánu `docs/archiv/plany/celek-11.md` (rozdělený, aby šel nahrát do Projektu; první část je `docs/archiv/plany/celek-11-podklady.md`): co kroky P6 až K3 zvažovaly a co bylo po nich potřeba rozhodnout (Po P9 nahoře, starší oddíly přesunuté v kroku O pod ním). Odpovědi autora tu platí dál.

## Po P9

Augustinův portrét je jeden příběh s ústřední myšlenkou „chtěl, a nemohl“ (pole `myslenka`). Úvod ji vysloví otázkou („Jak můžeš něco chtít celým srdcem, a roky to neudělat? A co tě nakonec pustí?“) a citát VIII, 11, 27 pojmenuje protivníka. Hrušky: poprvé udělá, co nechce („Ne naposledy.“). Kartágo (nový titulek „Dej mi to, ale ještě ne.“): Hortensius, modlitba „ale ještě ne“ (VIII, 7, 17) a výmluva manichejců, že nehřeší člověk, ale něco cizího v něm. Milán („Vidět cíl, nevidět cestu.“): Ambrož, žebrák, kariéra až k místodržiteli, nevěsta, poslaná družka, řetěz, který táhne sám, a knihy platoniků (VII, 21, 27). Zahrada: Victorinus a dva úředníci v Trevíru, „před vlastní tvář“ (VIII, 7, 16), hlasy zvyku a zlom; výmluva manichejců dostane odpověď. Ostia a Hippo ukážou, co z proměny zbylo. Podklady jsou v `docs/podklady/celek-11.md` › l (18 tvrzení s latinským místem), tři nové citáty v `zdroje.yaml`. Co jsem zvažoval:

- **Šest kapitol, ne sedm.** Obrat (Victorinus, Trevír) nese kapitola Zahrada: Augustin oba příběhy slyšel těsně před zahradou, Ponticianus přišel týž den. Skill `atlas-osobnost` dává portrétu 4 až 6 kapitol. Zahrada je proto nejdelší (12 odstavců a tři citáty); kdyby byla moc dlouhá, šla by rozdělit na „Ti, kdo odešli“ a „Zahrada“, obě v Miláně (bod 1).
- **Co vypadlo:** Ambrož čte potichu (posouval jen zvědavost, ne spor) a citát „pravda, pravda“ (III, 6, 10; ustoupil výmluvě manichejců, která na zahradu navazuje). Obojí zůstává v podkladech a v datech (bod 2).
- **Přímá řeč:** Victorinus („Copak dělají křesťany zdi?“), úředník v Trevíru („přítelem Boha se stanu hned teď“) a hlasy zvyku jsou nepřímou řečí. Nová osoba do dat nepřibyla; Victorinus a Antonius jsou jen jména v textu, Simplicianus „starý kněz, kterého měl Ambrož rád jako otce“, Ponticianus „krajan z Afriky“, Alypius „přítel“.
- **Nevěsta:** věk (asi deset let, VI, 13, 23) v textu není, jen „na svatbu byla ještě mladá a čekalo se na ni dva roky“.
- **Místo, rok a nálada kapitol** (pro K3): Hrušky Thagaste 370, 0.45; Kartágo 373, 0.6; Milán 384, 0.85; Zahrada Milán 386, 0.7; Ostia 387, 0.05; Hippo Regius 410, 0.3. Milán je ve dvou kapitolách za sebou, takže Mapa při čtení mezi nimi trasu nekreslí. Rok Hippa je 410 (pád Říma a Boží obec), ne 391 (bod 4). Zahrada má jednu hodnotu jako zlom mezi Milánem a Ostií; K3 může náladu mezi kapitolami plynule prolínat podle polohy čtení (bod 3).
- **Schéma:** pole osobnosti jsou ve `src/lib/osobnost-schema.ts` (dřív přímo v `content.config.ts`), test `tests/data/osobnosti.test.ts` hlídá schéma, místo mezi místy osoby, rok v jejím životě, náladu u všech kapitol nebo u žádné a kotvy kapitol v textu. Kotva `#zahrada`, na kterou vede cesta 10, zůstala.
- **Citáty v celku:** nové tři jsou jen v portrétu; VIII, 12, 28, II, 9, 17 a XIV, 28 dál nejvýš dvakrát. Řetěz VIII, 5, 10 a „ještě chvilku“ VIII, 5, 12 nese cesta; portrét má jen obraz řetězu z VI, 12, 21 bez citátu.
- **Testy:** build, dotčené testy v Playwrightu (prohlidka, nove-stranky, mini-mapa: 203 prošlo) a celé `npm test` 4. 12. 2026: kontrola typů bez chyb, 1757 testů dat a 971 testů v Playwrightu, vše prošlo. Snímky celé stránky na 390 a 1440 px ve světlém i tmavém režimu jsou v `Claude outputs/p9/`.

## Co rozhodnout po P9

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování P9 nenavrhuje.

1. **Obrat v kapitole Zahrada, portrét má šest kapitol.** Druhá možnost: samostatná kapitola „Ti, kdo odešli“ (Milán, 386) před zahradou. Doporučuji šest.
   Odpověď:
2. **Bez Ambrože, který čte potichu, a bez citátu „pravda, pravda“.** Doporučuji ano.
   Odpověď:
3. **Nálada kapitol** 0.45, 0.6, 0.85, 0.7, 0.05, 0.3 a v K3 plynulé prolínání mezi kapitolami podle polohy čtení. Doporučuji ano.
   Odpověď:
4. **Rok kapitoly Hippo 410** (lišta Mapy při čtení „Hippo Regius, 410“). Doporučuji ano.
   Odpověď:

## Po P6 až P8

Oddíly Po P6, P6N, K1, K2, P7 a P8 a Co rozhodnout po každém z nich jsou v `docs/archiv/plany/celek-11-podklady.md`, Po P9 a Co rozhodnout po P9 v `docs/archiv/plany/celek-11-podklady-2.md` (plán přerostl 35 kB, CLAUDE.md › Co číst a jak šetřit). Odpovědi v nich platí dál; prázdné odpovědi po K1, K2 a P7 jsou souhlas, odpovědi po P8 čekají.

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
