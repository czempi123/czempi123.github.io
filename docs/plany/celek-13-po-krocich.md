# Celek 13: záznamy hotových kroků K1 a K2

Přesunuto z `docs/plany/celek-13.md` v P7a (13. 12. 2026), aby plán zůstal pod 35 kB. P7b a P8 z nich čtou oddíly Co zůstává.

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
