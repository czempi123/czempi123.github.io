# Celek 13: záznamy hotových kroků P6, K1, K2, P7b a P8

Přesunuto z `docs/plany/celek-13.md` v P7a (13. 12. 2026, K1 a K2) v P7b (14. 12. 2026, P6) a v R (14. 12. 2026, P8), aby plán zůstal pod 35 kB. P7b a P8 z nich čtou oddíly Co zůstává.

## Po P6

**Hotovo (10. 12. 2026).** Podkladový list ve třech souborech pod 35 kB: `docs/podklady/celek-13.md` (zdroje, nejsilnější příběhy, a Anselm, b Gaunilo a Anselmova odpověď), `celek-13-tomas-ockham.md` (c Tomáš, d Ockham, e Avicenna) a `celek-13-cesta.md` (f hlasy, g případy a zastánci, h návrh cesty 9 se dvěma Slož argument v YAML, i portrét a profily, j obrázky, k kurikulum, l čtení očima věřícího i nevěřícího, m oddíl 8, otevřené otázky). Latinsky čteno: Proslogion (předmluva, 1–9), Gaunilo 6 a Anselmova odpověď 1, 3, 5 (PL 158), Eadmer, Vita Anselmi I, 19, Summa I, q. 2, a. 1–3 celé, Ockham, Summa logicae I, 12, 14, 15, Augustin, Vyznání X, 6, 9. Svědectví z kanonizace 1319 v anglickém překladu K. Fostera. Převody všude vlastní: český Proslogion (Karfíková, Kalich 1990) ani olomoucký překlad Summy jsem neměl v ruce.

**Co šlo jinak než plán**

- **Ockham v Avignonu nebyl ve vězení a nebyl odsouzen** (SEP); utekl 26. 5. 1328 nejdřív do Pisy, do Mnichova až kolem 1329.
- **Zlidovělá břitva** („Entia non sunt multiplicanda…“) u Ockhama není (SEP, Thorburn 1918). Atlas použije jeho vlastní větu ze Summy logiky I, 12 („Zbytečně se dělá víc věcmi, co jde udělat méně.“), podobu s podmínkami (rozum, zkušenost, Písmo) až po ověření latiny v P8.
- **Tomáš sám formuluje břitvu proti Bohu** (Summa I, q. 2, a. 3, námitka 2) a odpovídá na ni: krok Břitva tak má oba hlasy z pramene.
- **Zajetí Tomáše „víc než rok“**, ne „rok“: Bartoloměj z Capuy a SEP; „skoro dva roky“ a lano z okna jen u Petra Calo; kdo ho věznil (otec, matka, bratři) se v pramenech liší, proto „rodina“.
- **„Sláma“**: řetěz Reginald → Jan z Giudice → Bartoloměj z Capuy (proces 1319, odst. 79); „kolem svátku svatého Mikuláše“, rok 1273 z chronologie. Datum 6. 12. do studentského textu ne.
- **Gaunilův ostrov je v originále „lepší než všechny země“**, ne „nad který nelze myslet lepší“; Anselm v odpovědi 5 staví právě na rozdílu. Slož argument 2 přesto vymění slova přesně (síla parodie), zpětná vazba řekne obojí.
- **Současný případ** navrhuji „Dokonalý partner existuje“ místo „nejlepší možný…“ z reklamy; „nejlepší pizzerie“ zůstala pro Návrat.
- **Spor** jako blok cesta nemá: Anselm × Tomáš stojí v Článku (a. 1, kde Tomáš dává Anselmovi slovo jako námitce). Portrét dostane druhý článek (a. 3).
- `sep-anselm` už v `zdroje.yaml` je (popisek Anglie); stránka období říká o Anselmovi „blázna“, list „pošetilce“: P8 sjednotí.

**Nad čím jsem váhal**

- **Ockhamův citát na otázce 9.** Quodlibeta jsem v originále nesehnal (OTh IX); IEP cituje Freddosův překlad bez čísla otázky a mluví o „fideismu“ silněji než SEP. Hlas je v listu s větou označenou jako neověřená; bez ověření v P8 nevznikne.
- **„Němý vůl“** stojí jen na Vilémovi z Tocca, jehož text jsem neotevřel (znění přes R. Maritainovou). V portrétu jen s „vypráví se“ a Albertova věta volně, nebo vůbec.
- **Boëthius → Anselm** je slabý vztah (IEP). Nechal jsem ho v návrhu s opatrnou poznámkou.
- **Malé aktivity z dat** (pravidlo 4): Anselm Přehrát život, Ockham Kdo to řekl? s podvrženou břitvou, Tomáš Dva životy s Anselmem. Kdo žil dřív? Anselm, nebo Avicenna (čtyři roky zároveň) by byl lepší, ale Avicenna je v datech až v celku 14.

## Po K1

**Hotovo (10. 12. 2026).** Blok Článek (`<Clanek id="…" />`, druh `clanek`, nadtitulek „Námitka a odpověď“): ostrov `src/components/ostrovy/Clanek.svelte`, obal `src/components/bloky/Clanek.astro`, logika `src/lib/clanek.ts` (stav, fáze, pořadí částí `castiClanku`), schéma `BlokClanek` v `src/lib/bloky-schema.ts`. Na čistém listu stojí otázka článku, místo v díle, „Zdá se, že…“ a námitky v pořadí Summy: hlavní otevřená s okrajem v barvě období a štítkem „Na tuhle odpovídáš ty“, ostatní na rozbalení. Student vybere jednu ze tří odpovědí, nebo „Odpovím po svém“ s polem. „Tohle je moje odpověď“ ji zapíše do deníku a odkryje Naproti tomu a Odpovídám; „Ukázat odpověď na námitku 2“ odkryje odpovědi k námitkám v pořadí (k ostatním zavřené) a lístek se zpětnou vazbou k důvodu. Pod článkem dílo a převod. Dvě instance v dílně: `cesta9-clanek` (a. 1) a `tomas-clanek` (a. 3). Pramen `tomas-summa-i-2` v `zdroje.yaml`. Testy `tests/data/clanek.test.ts` (14) a `tests/e2e/clanek.spec.ts` (6: obě šířky v obou režimech s axe, klávesnice, deník, obnovení, Začít znovu) prošly; `bloky.test.ts` zná nový druh, `pruchod.spec.ts`, `slova-cesta.mjs` a `snimky-cesta.mjs` blok umějí projít. Snímky: `Claude outputs/clanek-k1/` (pokus, tělo, odpověď, portrét; 390 a 1440, světlý a tmavý).

**Nad čím jsem váhal**

- **Volba, nebo pole.** Zadání chce „napíše nebo vybere“, pravidlo 8 pole jen tam, kde nejde hra. Zvolil jsem tři odpovědi s vlastní zpětnou vazbou a jako čtvrtou „Odpovím po svém“ s polem a obecnou zpětnou vazbou. Kdyby pole vadilo, stačí v YAML vynechat `vlastni`.
- **Kdy zpětná vazba.** Po volbě se ještě nic nehodnotí; lístek přijde až vedle Tomášovy odpovědi na tutéž námitku, aby student mohl porovnat důvod. Potvrzení zároveň odkryje Naproti tomu a Odpovídám (o klepnutí méně, nic předem).
- **„Označit“, nebo „myslet“.** V námitce 2 stojí věrně „nad co nelze označit nic většího“ (significari), v odpovědi „myslet“ (cogitari), jako u Tomáše. Cesta 9 ve Slož argument má Anselmovo „myslet“; P8 rozhodne, jestli scéna kroku 5 rozdíl zmíní, nebo se sjednotí.
- **Odpovídám v a. 3** je první věta a pět cest jednou větou (výčet a „a tomu všichni říkají Bůh“), ne celý text; podklady chtěly jen první větu a odkaz na cestu. Odkaz na cestu doplní P7b přes `dal`.
- **Odpověď k první námitce a. 3** má i Tomášovu větu za Augustinem („…že zlo dopustí a vyvede z něj dobro“); ověřeno v Corpus Thomisticum.
- **Scény obou instancí** jsou pracovní; P8 a P7b je přepíšou do kroku a kapitoly.

**Co šlo jinak**

- Blok umí i tvar bez Odpovídám a bez odpovědí k námitkám, s vlastními nadpisy částí (`nazvy`): Abelárdovo Ano a ne skončí po Naproti tomu. Hlídá to jen jednotkový test, instance v dílně zatím není.
- Na portu 4322 běžel server souběžného testu hlavní kopie a na 4342 starý náhled z 7. 12. Playwright proto bere port z `PW_PORT` (výchozí 4322); volný port ověř přes `lsof`.
- Celé `npm test` jsem nepouštěl (zadání: jen dotčené); `astro check` ano.

**Co zůstává:** Článek v kroku 5 cesty 9 (P8) a v kapitole 3 portrétu (P7b), snímky na skutečné stránce; ověření VoiceOverem s autorem; skill `svelte` (autofixer) v sezení nebyl.

## Po K2

**Hotovo (12. 12. 2026).**

- **Břitva** (`<Britva id="britva" obdobi={3} />`, kresba v katalogu `NAZVY_KRESEB`, ostrov `src/components/ostrovy/Britva.svelte`, obal `src/components/bloky/Britva.astro`, texty a pravidla `src/lib/britva.ts`). Vysvětlení visí pod tyčí jako visačky z kartonu na provázcích, v řetízcích po dvou. Klepnutí visačku odřízne: předpoklad navíc spadne mezi odříznuté (klepnutím se vrátí), nutný břitva nepřeřízne a text pod kresbou řekne proč. Počítadlo „Visí N z 5“. Tři pohledy: Telefon, Strom, Zákony. V Zákonech visí „Zákony drží Bůh“ i „Zákony prostě jsou“: uřízne se kterýkoli, oba ne, a text řekne, že to břitva nerozhodne. Po prvním řezu Ockhamova věta (Summa logiky I, 12), po odříznutí Boha Tomášova námitka 2 (a. 3) a jeho odpověď ad 2 v textu. Samo se hýbe jen houpání visaček; jde zastavit, zastavené a při omezeném pohybu visí rovně. Rám `Kresba.svelte` dostal plátno z HTML (`platno`), protože visačky jsou tlačítka. Pramen `ockham-summa-logicae` v `zdroje.yaml`.
- **Slož argument s výměnou:** pole `vymena` u karty a skrytého předpokladu (`BlokArgument`), funkce `radekSVymenou` a `chybejiciVymena` v `src/lib/argument.ts`, zvýrazňovač `mark.vymena` v barvě období. Instance `cesta9-buh` (krok 2) a `cesta9-ostrov` (krok 3) v dílně; prameny `anselm-proslogion` a `anselm-gaunilo` v `zdroje.yaml`. Zpětná vazba ostrova říká obojí: stavba drží, a Gaunilo sám napsal „lepší než všechny země“, na což Anselm odpověděl.
- **Šablona stránky otázky 9** (`src/content/otazky/je-buh.md`): případ „Dá se na to přijít?“, úvod otázkou, v komentáři čtyři možnosti se zastánci, kostra hlasu a návrhy citátů pro P8. Pole `hlasy` je prázdné, proto stránka zatím nevzniká; cesta 9 se pod hlasy ukáže sama.
- **Testy:** `tests/data/britva.test.ts` (13), `tests/data/argument-vymena.test.ts` (7), `tests/e2e/britva.spec.ts` (10: Břitva na 390 a 1440 px ve dne i v noci s axe a snímky, klávesnice, houpání a zastavení; ostrov se zvýrazněním); `ctverec.spec.ts` počítá 15 kreseb. Celý vitest (1890), `astro check` bez chyb a celé e2e po dvou dávkách (1008) prošly; `denik-kapitoly.spec.ts:101` jednou spadl pod zátěží a sám prošel. Snímky: `Claude outputs/britva-k2/` (`britva-nahled.jpg`, `ostrov-nahled.jpg` a snímky z testů).

**Nad čím jsem váhal**

- **Kresba, nebo ostrov.** Zvolil jsem rám kresby s plátnem z HTML: Břitva je hračka bez deníku a Kam dál, s pohybem, který jde zastavit, a rám to všechno umí. Plátno z SVG by schovalo tlačítka před čtečkou.
- **Co se hýbe samo.** Jen jemné houpání visaček na provázcích (3,4 s, ±1,6°, násobené `--natoceni`). Řez (švih břitvy), pád a odskok nutné visačky jsou odpověď na čin. Kdyby houpání rušilo, stačí v `Britva.svelte` smazat jedno pravidlo a předat rámu `maPohyb={false}`.
- **Případy.** Telefon a strom jsou dva nutné a tři navíc; strom končí větou, že břitva chce důvod, ne co nejméně za každou cenu (Ockhamova podmínka rozumu a zkušenosti). Zákony mají jeden nutný, dvojici a dva navíc. Ockham je ve hlasu „františkán, který v Boha věřil“, Tomášova odpověď ad 2 zazní v textu (podklady › l).
- **Výměna slov.** Ostrov má přesně vyměněná slova a stejnou stavbu (test hlídá stejné karty na stejných místech a nezměněnou větu o tom, co je víc). Zvýraznění je v barvě období; obě instance mají pracovní scény, P8 je přepíše do kroků.
- **Tvůj první názor na otázce 9.** Stránka otázky má pro první názor pole na psaní. Podklady › l chtějí na otázce „Je Bůh?“ volbu bez psaní (čtyři možnosti se zastánci). To šablona neumí; rozhodni v P8, jestli `PrvniNazor` dostane možnosti z frontmatteru (malá úprava ostrovu), nebo zůstane pole s otázkou na metodu („dá se na to přijít, a jak?“), jak je teď v úvodu.

**Co šlo jinak**

- Gaunilo zůstal bez hlasu v Najdi slabé místo (`bezOsoby`): to rozhodne P8 s krokem 4.
- Pohled se v Břitvě přepíná pilulkami rámu a každý pohled má vlastní stav; nic se neukládá (kresba).
- Port 4323 držel server jiné kopie: náhled běžel na 4351, Playwright s `PW_PORT=4352`.

**Co zůstává:** Břitva v kroku 6 a obě Slož argument v krocích 2 a 3 cesty 9 (P8), snímky na skutečné stránce; Najdi slabé místo s ostrovem (P8); hlasy otázky 9 (P8). Při sloučení se potkají `kresby.ts`, `bloky/index.ts`, dílna, `Kresba.svelte`, `zdroje.yaml`, `bloky-schema.ts`, `ctverec.spec.ts` (počet kreseb), `design.md` a `rozhodnuti.md`.

## Po P7a

**Hotovo (13. 12. 2026).**

- **Data:** Anselm z Canterbury (profil), Tomáš Akvinský (portrét, stránka v P7b) a Vilém Ockham (profil) v `lide.yaml` s `nabozenstvi: [krestanstvi]`, linií víra a rozum a místy s rolí a časem; 17 nových míst v `mista.yaml` se souřadnicemi z Wikidat (Aosta, Bec, Canterbury, Lyon; Roccasecca, Monte Cassino, Neapol, Paříž, Kolín, Orvieto, Fossanova; Ockham, Oxford, Londýn, Avignon, Pisa, Mnichov). Události ze životů `proslogion`, `tomas-slama`, `ockham-utek`. Vztahy: Augustin → Anselm, Boëthius → Anselm (slabý, poznámka „znal jeho logiku a občas ho cituje“), Aristotelés → Tomáš, Boëthius → Tomáš, **Tomáš → Anselm polemika** (směr podle schématu: `od` je kritik), Aristotelés → Ockham (navíc, viz Nad čím jsem váhal). Prameny `iep-anselm`, `eadmer-rule`, `sep-aquinas`, `iep-aquinas`, `proces-1319`, `sep-ockham`, `iep-ockham`, `thorburn-1918`; `sep-anselm` a `ockham-summa-logicae` doplněné. Citáty `proslogion-predmluva`, `proslogion-1-credo`, `proslogion-1-utec`, `tomas-slama`, `ockham-sl-i-12`, `ockham-sl-i-14`, všechny s `oCem`; připsání `britva-entia` (zlidovělá věta, John Ponce 1639) a `britva-frustra` (Summa logiky I, 12).
- **Profil Anselma** (`src/content/osobnosti/anselm.mdx`), forma cesty: úvod rozbité tabulky (Eadmer, „vypráví se“), velký citát z předmluvy Proslogionu, kapitoly Přes Alpy (Aosta), Modlitba (Bec), Ostrov (Bec, Gaunilo, Odkryj `anselm-namitka`), Proti své vůli (Canterbury, dvě vyhnanství). Malá aktivita z dat **Kde to bylo?** (`anselm-kde-bec`). Myšlenky Věřím, abych porozuměl (Proslogion 1) a Na chvíli utéct (Proslogion 1, výzva čtenáři), Zkus to žít Nejlepší námitka.
- **Profil Ockhama** (`src/content/osobnosti/ockham.mdx`): úvod noc 26. 5. 1328, velký citát Summa logiky I, 14, kapitoly Ctihodný začátečník (Oxford), Udání (Avignon, Odkryj `ockham-papez`, bez vězení a bez odsouzení), U císaře (Mnichov). Malá aktivita z dat **Pravý, nebo podvržený?** (`ockham-britva-pravy`: zlidovělá břitva × jeho věta). Myšlenky Nic navíc (břitva v jeho slovech, v Boha věřil, rozum Boha nedokáže) a Obecné je jen znamení, Zkus to žít Škrtej.
- **Atributy** čekají na schválení (`src/lib/cekajici.ts`, `docs/podklady/atributy.md` › Celek 13): rozbité tabulky, sláma, břitva; ikony jsou nové.
- **Testy:** `tests/e2e/celek13-profily.spec.ts` (3: obsah, mapa, odkrývání, Pravý, nebo podvržený? jen klávesnicí s obnovením), oba profily v `prohlidka.spec.ts` (390 a 1440 px, světlý a tmavý, axe), `osobnosti.test.ts` (místo a rok kapitol, bez nálady), `data.test.ts` připouští až 12 připsání. Celé npm test po npm run build (PW_PORT=4361, PW_BEZ_BUILDU=1): astro check 0 chyb, vitest 1947/1947, Playwright 1056 prošlo, 2 spadly. Spor-reflexe (klávesnice, telefon) při opakování prošel, byl to jen náhodný výpadek. Referenční snímek video-390-den (Augustinovo video) se liší o 1 px na výšku. Stejně padá i v celek-14 po sloučení s hlavní větví a P7a se ho netýká, takže referenci jsem neměnil. Dotčené testy: celek13-profily, prohlidka (anselm, ockham na 390 a 1440, světlý i tmavý, axe), nove-stranky, mini-mapa, mapa-pri-cteni, dva-zivoty a medailonky prošly 79/79.

**Nad čím jsem váhal**

- **Aristotelés → Ockham.** Zadání vztah Ockhamovi nedává a profil bez vztahu by měl prázdnou Dobu a lidi. SEP uvádí jeho výklady Aristotelovy logiky a Fyziky; přidal jsem `vliv-textem`. Kdyby vadil, Ockham půjde do `BEZ_VZTAHU` v `doba-odkazy.spec.ts`.
- **Směr polemiky.** Zadání píše „Anselm → Tomáš polemika“, schéma má u polemiky `od` = kritik. Zapsal jsem `od: tomas-akvinsky, k: anselm`; stránka Anselma ho tak ukáže pod „Kdo se s ním přel později“.
- **Místo smrti.** Anselmovo místo smrti SEP ani IEP neuvádí, proto bez role `smrt` (poslední pobyt Canterbury 1107–1109). Ockham má smrt v Mnichově podle IEP („zbytek života v Mnichově“), rok 1347 podle SEP (IEP 1347–1349).
- **Malé aktivity.** Anselm Kde to bylo? s Becem (daleká cesta, pravidlo 4), Ockham Pravý, nebo podvržený? se slavnou větou; Tomáš (P7b) má jinou. Přehrát život nabízí Doba a lidé u všech sama.
- **Druhá myšlenka Anselma.** Důkaz sám patří cestě, Gaunilova námitka stojí v kapitole s blokem. Druhou myšlenkou je proto výzva z Proslogionu 1 utéct na chvíli od starostí (citát nově ověřený v latině), kterou student pozná ze svého telefonu.
- **Velký citát Ockhama** je věta o obecném (I, 14), ne břitva: jinak by profil prozradil odpověď hry Pravý, nebo podvržený? dřív, než ji student hraje. Hlas Ockhama na otázce 6 (P8) použije tentýž citát; v celku tak stojí dvakrát.
- **Proslogion jako modlitba** a Gaunilův ostrov jsou i v cestě 9 (P8). Profil je vypráví krátce a odkazuje na cestu jen slovy, protože cesta ještě není: **P8 přidá odkaz do Kam dál obou profilů** (`/cesta/<slug cesty 9>/`) a ohlídá, aby scéna tabulek a Gaunilův citát nestály v celku víc než dvakrát.
- **Obrázky** se nestahovaly (Co rozhodnout po P6, bod 1). Bez obrázku má deska minci; bez atributu je zatím prázdná. Nápadné to není víc než u Hildegardy před schválením atributu.
- **Tomášův citát „sláma“** je převod z anglického překladu svědectví (Foster 1959), protože latinský text procesu P6 neotevřel. P7b může latinu dohledat (Fontes vitae S. Thomae), jinak ho nechat s tímto údajem.

**Co zůstává:** portrét Tomáše (P7b); odkazy na cestu 9 z obou profilů a hlasy otázek 9 a 6 (P8); ikony `tablets`, `straw`, `razor` po schválení atributů; obrázky po souhlasu a ověření licencí. Při sloučení `celek-14` se potká `lide.yaml`, `mista.yaml`, `vztahy.yaml`, `zdroje.yaml` a `cekajici.ts`.

## Po P7b

**Hotovo (14. 12. 2026).**

- **Portrét** `src/content/osobnosti/tomas-akvinsky.mdx`, forma námitky a odpovědi: úvod článkem „Je Bůh? Zdá se, že Bůh není“, velký citát o soudci, který musí slyšet obě strany (Výklad Metafyziky III, l. 1). Kapitoly s titulky „Zdá se, že…“: Roccasecca 1244 (Volba `tomas-rodina` s `coUdelal`: víc než rok nesvlékl hábit, učil sestry), Kolín 1248 (Odkryj `tomas-nemy-vul`, Albert nepřímo s „vypráví se“, pak profesor v Paříži), Summa (Řím, asi 1266; Článek `tomas-clanek` přesunutý z dílny, pět cest jen slovy s názvem cesty 9), Sláma (Neapol 1273, Odkryj `tomas-proc-prestal`, citát `tomas-slama` a podle odst. 79 nepřímo „ve srovnání s tím, co mi teď bylo zjeveno“), Fossanova 1274. Malá aktivita **Kdo žil dřív? Tomáš, nebo Ockham** (myšlenka námitky se dnes jmenuje Ockhamova břitva). Myšlenky Nejdřív si prohlédni uzel (Argumentace) a Pravda neodporuje pravdě (Víra a rozum, Summa proti pohanům I, 7), Zkus to žít Článek o sobě. Bez nálady, bez obrázku.
- **Data:** prameny `tomas-in-metaph` a `tomas-scg-i-7` (latinsky čteno v Corpus Thomisticum), citáty `tomas-soud`, `tomas-uzel`, `tomas-pravda` s `oCem`; `proces-1319` doplněný o odst. 62, 76 a 79 (P7b je přečetl znovu ve Fosterově překladu). Kam dál Anselma a Ockhama vede na portrét.
- **Testy:** `tomas-akvinsky` v `prohlidka.spec.ts` (390 a 1440 px, světlý a tmavý, axe), dva testy portrétu v `celek13-profily.spec.ts` (obsah, odkrývání, Doba a lidé, Kam dál zpět z profilů; Článek a Mapa při čtení jen klávesnicí na telefonu), kapitoly v `osobnosti.test.ts`, `clanek.spec.ts` bere a. 3 z portrétu, `nove-stranky.spec.ts` čeká Tomáše mezi lidmi křesťanství. Po `npm run build` (PW_PORT=4371, PW_BEZ_BUILDU=1): astro check 0 chyb, vitest 1951/1951, e2e ve dvou dávkách 543/543 a 520/521; spadl jen test křesťanství, který čekal Tomáše bez stránky (opraven, prošel). Nový test portrétu na telefonu jednou spadl při souběžném běhu dalších souborů, třikrát opakovaný běh prohlídky, profilů a nových stránek pak prošel celý. Snímek video-390-den tentokrát prošel.
- **Snímky:** `Claude outputs/celek13-p7b/` (1440 světlý, 390 tmavý).

**Nad čím jsem váhal**

- **Malá aktivita.** Podklady doporučovaly Dva životy Tomáš × Anselm, jenže Dva životy stojí v Době a lidech na každé stránce samy (výchozí dvojice je Boëthius, koho četl). Zvolil jsem Kdo žil dřív? s Ockhamem: navazuje na námitku z kapitoly Summa a odpověď překvapí. Anselma má student v Době a lidech pod „S kým se přel na dálku“.
- **Spor nebo Změň jednu věc,** které skill u portrétu chce navíc, portrét nemá. Roli sporu tu nese Článek (námitka proti odpovědi, v Tomášově vlastním tvaru) a Spor Anselm × Tomáš patří cestě. Kdyby chyběl, hodila by se Změň jednu věc do kapitoly Roccasecca.
- **Velké myšlenky.** Pět cest a důkaz z pojmu nese cesta 9, svědomí celek 15 a štěstí Boëthius. Zvolil jsem proto uzel (Tomášův výklad Aristotelova obrazu; text říká, že obraz je Aristotelův) a pravdu, která neodporuje pravdě (předzvěst otázky celku 14).
- **Sláma** stojí jednou jako citát, delší verze „ve srovnání s tím, co mi teď bylo zjeveno“ nepřímo. Vypráví ji svědectví z druhé ruky; text to říká jednou větou („Po jeho smrti se v řádu vyprávělo…“).
- **Kapitola Summa** je umístěná do Říma asi 1266 (začátek Summy teologické podle SEP); Paříž a Orvieto jsou v textu a na mapě z dat, ne jako místa kapitol.

**Co zůstává:** odkaz na cestu 9 z Kam dál portrétu a obou profilů a z věty o pěti cestách v kapitole Summa (P8); ikony atributů; obrázek z Met po tvém výslovném souhlasu (Co rozhodnout po P6, bod 1, stále bez odpovědi); Tocco a latina slámy (`docs/podklady/k-overeni.md` › Celek 13).

## Po P8

**Hotovo (14. 12. 2026).**

- **Cesta 9** `src/content/cesty/muze-rozum-dokazat-boha.mdx`, osm kroků, asi 23 minut, závěr nové formy `otazka` (`src/lib/zaver.ts`, `content.config.ts`): 1 Jen přemýšlením (Volba `cesta9-zacatek` bez důvodu), 2 Myšlenka, která nedá spát (Bec, Slož argument `cesta9-buh`), 3 Ztracený ostrov (Gaunilo, `cesta9-ostrov`), 4 Naproti tomu (Článek `cesta9-clanek` přesunutý z dílny), 5 Kde to vázne? (Najdi slabé místo `cesta9-slabe`), 6 Břitva (pět cest, Avicenna, Ockham, `<Britva>`), 7 Dokonalý partner (Volba `cesta9-partner`), 8 Otázka, kterou si odnáším (Kdo je na tvé straně, ZaverCesty `cesta9-moje-otazka`, Do hodiny). Návrat `cesta9-navrat` (nejlepší pizzerie). „Blázen“ v celém studentském textu.
- **Otázka 9** `je-buh.md`: tři možnosti a pět hlasů (Xenofanés, Epikúros, Augustin, Anselm, Tomáš), Kam dál na Co je náboženství? a křesťanství. Ockham bez hlasu. **Ockham na otázce 6** (`ockham-sl-i-14`, duha nad tělocvičnou). Co je náboženství? odkazuje na otázku 9. Osa hlasů na 390 px bez rad navíc.
- **Data:** citáty `proslogion-4`, `responsio-3`, `gaunilo-6`, `tomas-pet-cest`, `tomas-a1-telo`, `tomas-a1-skutecnost`, `vyznani-x-6-9`, `menoikeus-123`, `xenofanes-b16`; obrázek `tomas-met` (Met 23.140, CC0, souhlas viz Co rozhodnout po P6) v portrétu; Epikúros a Augustin s otázkou 9.
- **Odkazy:** Kam dál Anselma, Ockhama a Tomáše začíná cestou 9; Anselmova Modlitba vede na krok 2, věta o pěti cestách v portrétu na krok 6. Dílna už Článek cesty nemá, jen odkaz na krok 4.
- **List pro učitele** `ucitel/celek-13.md` (hodina 45 minut, citlivé místo pro věřící i nevěřící, sedm otázek kurikula).
- **Testy:** cesta v `pruchod.spec.ts`, otázka 9 a cesta v `prohlidka.spec.ts`, `clanek.spec.ts` bere krok 4; upravené počty v `osa-hlasu.test.ts`, `hodiny.test.ts`, `hodina.spec.ts` a `otazka.spec.ts` (Epikúros osm otázek, otázka 6 pět hlasů). Náhledy kreseb Britva a Maska. Po `npm run build` (PW_PORT=4382, PW_BEZ_BUILDU=1): astro check 0 chyb, vitest 1960/1960, e2e ve dvou dávkách 433/434 a 636/639. Spadl Domů (počet zbývajících cest), počet otázek Epikúra v `stranky-osob.spec.ts` (oba opraveny) a osa hlasů otázky 6 na telefonu: s Ockhamem se „300 př. n. l.“ v horním řádku dotkla „1 n. l.“, horní řádek je teď o 2 px výš (`osa-hlasu.ts`, `OsaHlasu.svelte`); dotčené soubory pak prošly. Snímek video-390-den padá dál (jen na Macu, nesahal jsem na něj).
- **Snímky:** `Claude outputs/celek13-p8/` (cesta 390 světlý a 1440 tmavý s odkrytými bloky, otázka 9, portrét Tomáše s obrázkem).

**Nad čím jsem váhal**

- **Článek před Najdi slabé místo.** Zadání mělo Článek v kroku 5. Najdi slabé místo ale cituje Tomášovu odpověď, takže by ji prozradilo dřív, než se na ni Článek zeptá. Článek je proto v kroku 4, slabé místo v kroku 5.
- **Žádný Spor Anselm × Tomáš.** Střet nese Článek, kde Tomáš sám dává Anselmovi slovo jako námitce (poučení skillu z celků 13 a 14). Spor by říkal totéž podruhé.
- **Gaunilo není v datech** (nové osoby nepřidáváme), proto v Najdi slabé místo mluví Xenofanés a Tomáš a Gaunilo má v kroku 8 stranu bez odkazu na osobu.
- **Ockham na otázce 9** nevznikl: latinu Quodlibet jsem neotevřel (`k-overeni.md` › Celek 13). S ním odpadla i možnost „Rozum to nerozhodne“, protože neměla zastánce.
- **Opakování:** věta o pěti cestách stojí dvakrát (Článek v portrétu, hlas na otázce 9), Gaunilův ostrov dvakrát (profil Anselma nepřímo, krok 3), Tomášova odpověď ad 2 jen v Článku a v Najdi slabé místo (ze Slož argument jsem ji vyndal).

**Co zůstává:** revize R; ikony atributů (tablets, straw, razor) se skillem `atlas-komponenta`; obrázky Anselma a Ockhama po ověření licencí; latina Quodlibet a Tocca (`k-overeni.md`).
