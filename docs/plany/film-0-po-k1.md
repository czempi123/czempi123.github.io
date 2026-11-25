# Větev film-0: oddíl Po K1

Oddělený z `docs/plany/film-0.md` 26. 11. 2026, aby plán pro Projekt Claude zůstal pod 35 kB.

## Po K1

Krok K1 25. 11. 2026. Zkušební film o dvou záběrech je v dílně: `http://localhost:4321/dilna/bloky/#dilna-film-zkouska`.

**Co vzniklo:**

- **Oprava testu** (samostatný commit): v `tests/e2e/herna.spec.ts` klepnutí na dvě karty Seřaď na ose a cíle 44 px jdou na novou stránku ve stejném kontextu telefonu, `waitForTimeout(500)` je pryč (vzor `herna-k2.spec.ts`). Na Macu prošlo 15 z 15, s `CI=1` taky. Skutečné ověření na GitHubu přijde s pushem po Uzavření.
- **Logika** `src/lib/film.ts` s testy `tests/data/film.test.ts` (21): celková délka, začátek záběru, záběr podle času, co je odemčené, konec přehrávání (zastavení, nebo konec filmu), další a předchozí záběr, čekání na volbu, jeden krok přehrávání (`posunCasu`), délka slovy („asi minuta“, „16 sekund“), ukazatel, platný stav z deníku.
- **Schéma** `BlokFilm` v `src/lib/bloky-schema.ts`: `nazev`, `nadtitulek`, `obdobi`, `zdroje`, `zabery[]` (`titulek` nejvýš 90 znaků, `obraz` pro čtečku, `delka` 6–15 s, nepovinný `citat`), nepovinné `zastaveni` (`po`, `otazka`, `moznosti[]` s `text` a `zpetna`) a `veta` (`vyzva`, `popisek`). Schéma hlídá i: zastavení před posledním záběrem, film nejvýš 60 s, pramen citátu je ve `zdroje` filmu. Citát má tvar `Citat` ze `schema.ts` bez `id` a `oCem`, vždy `bezOsoby: true` (ze `schema.ts` se proto exportují i holá pole `CitatPole`). `kontrolaFilmu` v `src/lib/kontroly.ts` hlídá prameny filmu i citátů proti `zdroje.yaml`; volá ji sestavení (`bloky/_kontrola.ts`) a test všech bloků.
- **Rám** `src/components/ostrovy/Film.svelte`: list s páskou, plátno SVG se snippetem `scena(zaber, pohyb)`, pod ním citát s údajem a titulek, drážka s ovládáním (Pustit film · délka / Zastavit / Pokračovat / Pustit znovu, Předchozí a Další záběr, Od začátku, Začít znovu, Záběr N z M, tečky; zamčený záběr má čárkovanou tečku), zastavení s volbou („Tohle si myslím“, lístek se zpětnou vazbou, „Co kdybys zvolil jinak?“), věta po filmu, rozbalovací Celý film slovy. Šipky a K jen s fokusem ve filmu (ne v poli a ve volbě). Samo se zastaví při odrolování (IntersectionObserver) a skryté kartě. `aria-live` hlásí záběr, citát a titulek jen po Další, Předchozí a Od začátku, a otázku, když na ni film dojde. Deník: volba jako zápis `<id>`, věta jako `<id>-veta`, oba s nadpisem „název filmu: otázka“; stav bloku `{ volba, veta, konec }`.
- **Blok** `src/components/bloky/Film.astro`, export v `bloky/index.ts`, v MDX `<Film id="…" />`; Prameny stránky znají i Film (`src/lib/prameny-stranky.ts`).
- **Zkušební film** `src/content/bloky/dilna-film-zkouska.yaml` se scénou `src/components/ostrovy/FilmZkouska.svelte`: záběr 1 noc, měsíc, hrušeň, tři kluci přijdou a dvě hrušky spadnou; zastavení se dvěma možnostmi (Kvůli partě, Lákalo je, že se to nesmí); záběr 2 muž u lampy diktuje písaři, stín hrušně, citát II, 9, 17 nad titulkem „Augustin to napsal asi o třicet let později, už jako biskup.“; věta za kluka, který nechtěl jít. Oddíl Film v dílně za Kresbami.
- **Testy** `tests/e2e/film.spec.ts` (8): na 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí (Projít film → otázka s fokusem → volba → druhý záběr šipkou → věta → Celý film slovy), axe, cíle 44 px, deník, obnovení a Začít znovu; nic se nepřehraje bez stisku, Pustit, K a pauza, klávesy mimo film nic nedělají, odrolování a skrytá karta film zastaví, Další záběr na zastavení přeskočí na otázku a Pokračovat čeká na volbu; přehrávání dojede na zastavení samo a hlášení při něm mlčí; omezený pohyb listuje a záběr ukazuje konec pohybu; na 390 px citát nejvýš o dvou řádcích nad titulkem nejvýš o dvou řádcích a od horní hrany plátna po spodek ovládání se film vejde mezi hlavičku a spodní lištu.
- **Snímky** v `Claude outputs/film-0-k1/`: začátek a konec filmu, obě šířky a oba režimy. **Dokumenty:** Film v `docs/design.md`, záznam v `docs/rozhodnuti.md` (25. 11. 2026).

**Odchylky od plánu:**

- **`id` není pole schématu.** Id bloku je jméno souboru YAML jako u všech bloků; pole navíc by schéma `strict` odmítlo.
- **Pole `obraz`, ne „popis“.** Krátké a nesplete se s popisem pod kresbou.
- **Omezený pohyb nemá vedle sebe dvě tlačítka Další.** Hlavní tlačítko je Projít film, pak Další záběr, a stojí za Předchozím záběrem; Pustit a klávesa K tam nejsou.
- **Otázka zastavení se neukáže hned na záběru zastavení**, ale až k ní student dojde: záběr dohraje do konce, nebo na něm stiskne Další záběr (přeskočí na otázku). Jinak by u zkušebního filmu (zastavení za prvním záběrem) stála otázka pod filmem hned po načtení.
- **Pauza zastaví všechny animace v plátně**, nejen `k-hybe`: rám to dělá sám, scéna nemusí nic hlídat.
- **Průchod cest, `slova-cesta.mjs` a `snimky-cesta.mjs` jsem neměnil:** dílnu neprocházejí (berou jen `.krok__obsah section.blok`). Až film přijde do cesty 10 (celek 11, P8), potřebuje `odpovez` větev pro „Tohle si myslím“ a obě skripty totéž. Film nemá třídu `.blok`, takže je dnes nenajdou vůbec.
- **Perex dílny** („sedm kreseb“, bez filmu) jsem nechal na K2, jak má v zadání.

**Nad čím jsem váhal:**

- *První obraz před Pustit film ukazuje konec pohybu záběru 1* (kluci už stojí pod stromem, dvě hrušky v trávě), protože bez pohybu kreslí scéna konec. Je to stejné pravidlo jako u kreseb a při omezeném pohybu nutné. Pro film hrušek by ale klidný obraz před prvním stiskem mohl ukázat začátek (prázdnou ulici). Šlo by to jedním parametrem snippetu navíc; nechávám na K2 podle toho, jak bude první záběr vypadat.
- *Nadtitulek „Pusť si film“* jako výchozí; YAML ho může přepsat. T ho může změnit.
- *„Tohle si myslím“* na potvrzení volby místo „Tohle je můj tah“: otázka je odhad, ne tah. Konečné slovo dá T.
- *Plamen lampy v barvě období* ve zkušebním záběru 2: ve světlém režimu nebyl na stěně z listu vidět. V záběru bez hrušek je jediným nositelem barvy; ve filmu hrušek to K2 vyřeší vlastní scénou.
- *Fokus při vypnutí tlačítka.* Když se tlačítko s fokusem vypne (Další záběr na posledním záběru, Pustit na zastavení), rám fokus přesune na první živé tlačítko v drážce, nebo na otázku zastavení; prohlížeč by ho jinak zahodil na začátek stránky.
- *Zpětná vazba na lístku je natočená* jako ve Volbě (`.listek-paska`), i když má tři věty; pravidlo „text delší než dvě věty se nenatáčí“ se tak porušuje stejně jako u Volby. Nechávám na revizi R.

**Otázky pro autora:** žádné nové.
