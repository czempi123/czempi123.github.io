# Plán větve celek-12: „Kde je štěstí, když o všechno přijdu?“

Celek 12 staví cestu 12 z katalogu (`docs/architektura.md`): Boëthius, nejvyšší úředník krále Theodoricha, sedí ve vězení v Pavii a čeká na popravu. Píše žalozpěvy a k lůžku mu přijde Filozofie. Hlavní otázka je 3 „Má život smysl?“. K cestě patří profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 „Proč nás něco dojímá?“, nový blok Dialog a kresba Kolo Štěstěny. Boëthius i Hildegarda jsou noví v datech (souhlas autora s 21 osobami z Kostry, `docs/rozhodnuti.md` 29. 11. 2026). Obsah a místo v pořadí dává plán období `docs/plany/stredovek.md` a `docs/plany/stredovek-obsah.md` › celek 12. Větev založena z hlavní větve 7. 12. 2026 v kroku Z12 plánu středověku, po sloučení redesignu (`redesign-v4`, `design-pruchod`).

**Proč teď.** Boëthius stojí v čase hned po Augustinovi (Pavia 524) a Augustina četl. Celek 12 je druhá cesta středověku s jinou stavbou než antika: Útěcha filozofií je sama rozhovor, a proto se tu staví Dialog.

## Kroky

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6 | Podklady: Boëthiova data, místa a vztahy, scéna ve vězení, Útěcha filozofií I až IV s překladem a místem, Aristotelés pro Spor, Hildegarda, hlasy otázky 10, současný případ, náměty scény filmu, scénář Dialogu v osnově, návrh cesty a profilů | Opus 5.5 · high s vyhledáváním, skill `atlas-overeni` | hotovo 7. 12. 2026 (`docs/podklady/celek-12.md`) |
| V | Film: Claude navrhne dvě až tři scény z podkladů, autor vybere, scénář napíšou spolu, video vyrobí a nahraje autor; pak YAML bloku Video a dva náhledy | Opus 5.5 · medium se skillem `atlas-psani`; video autor | čeká na výběr scény (zadání níže) |
| K1 | Blok Dialog: rozhovor, který se větví, scénář psaný předem (bez AI); student odpovídá volbou, Filozofie reaguje podle volby a rozhovor se vrací do jedné linie; ukázka v dílně, testy, snímky 390 a 1440 px ve světlém i tmavém režimu, klávesnice | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 7. 12. 2026 (dílna, Po K1) |
| K2 | Kresba Kolo Štěstěny (student posouvá člověka od obvodu ke středu a výkyvy se zmenšují; jde zastavit a ukáže stav omezeného pohybu; autor ji vidí dřív, než je hotová) a šablona stránky otázky 10 se stránkou jen s hlasy | Opus 5.5 · high (xhigh při zaseknutí) se skillem `atlas-komponenta` | hotovo 8. 12. 2026 (dílna, otázka 10, Po K2) |
| P7 | Boëthius a Hildegarda do dat (`lide.yaml`, místa s rolí a časem, vztahy, citáty do `zdroje.yaml`, `nabozenstvi`), profil Boëthia jako rozhovor, profil Hildegardy obrazem a zvukem, Mapa při čtení s místy kapitol, bez nálady stránky (jen Augustin) | Opus 5.5 · high se skilly `atlas-data`, `atlas-osobnost` a `atlas-psani` | hotovo 8. 12. 2026 (data, dva profily, Po P7) |
| P8 | Cesta 12 jako Dialog s Filozofií, Kolem Štěstěny, Sporem a Návratem, blok Video; stránka otázky 10 a hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy; hlas Boëthia na otázce 3; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | čeká (zadání níže) |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| O | Opravy po revizi, poučení do referencí skillů, celé `npm test` | Opus 5.5 · high | čeká |
| Uzavření | Schválení autorem, sloučení do hlavní větve, hlavní větev na GitHub, návrh skillů nástrojem `propose_skills`, plán a zadání do archivu | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí**

- **Podklady před vším**, i před blokem: K1 potřebuje skutečný rozhovor z Útěchy (kdo se ptá, co vězeň odpovídá, kde se Filozofie vrací), aby se Dialog nestavěl na vymyšleném scénáři. Stejně tak K2 potřebuje přesné místo kola (II) a kruhů (IV, 6).
- **Film hned po podkladech:** autor ho vyrábí sám a souběžně s K1 a K2, takže do P8 bývá hotový. Když nebude, vloží ho krátký krok před R (Tvar plánu, bod 9).
- **Bloky a šablony před texty:** Dialog v K1, kresba a šablona otázky 10 v K2, pak teprve profily a cesta. Dialog je větší než Úryvek s otázkou, proto má krok sám.
- **Data v P7 spolu s profily:** místa s časem a vztahy vycházejí ze stejných podkladů jako kapitoly. Hlasy na otázce 10 potřebují Boëthia a Hildegardu v datech, proto stránka otázky 10 až v P8.
- **Stránka otázky 10 v P8 s cestou**, ne samostatně: hlas Boëthia na otázce 10 (hudba) a na otázce 3 (štěstí) se píší z téhož čtení a mají se nepřekrývat.

## Co už atlas má (7. 12. 2026)

Přesunuto do `docs/plany/celek-12-zaklad.md`.

## Obsah větve

### Cesta 12 „Kde je štěstí, když o všechno přijdu?“ (P6, K1, K2, P8)

- **Stavba je rozhovor:** celá cesta je Dialog. Student je vězeň a Filozofie se ho ptá; jeho volby mění, co odpoví, a rozhovor se vrací do jedné linie (scénář předem, bez AI). Do rozhovoru jsou vložené Kolo Štěstěny, Spor a Návrat.
- **Vstup:** blok Video (scénu vybere autor v kroku V) nebo, když video nebude, krátký Příběh ve vězení u Pavie. Žalozpěv a příchod Filozofie (Útěcha I). Doporučená scéna filmu: „Návštěva“ (podklady, oddíl h).
- **Kolo Štěstěny** (Útěcha II): Štěstěna mluví sama za sebe: bohatství a pocty patří jí, kdyby byly tvoje, nemohl bys o ně přijít (II, p2). Blízcí lidé k jejímu majetku nepatří: „kotvy pevně drží“ (II, p4). Pak soustředné kruhy (IV, 6): kdo je blíž středu, toho kolo méně hází.
- **Spor:** Boëthius × Aristotelés. Aristotelés: bez vnějších dober štěstí není, Priamos (EN I, 10), a kdo říká, že člověk na mučidle je šťastný, jen když je dobrý, mluví nesmysl (EN VII, 13). Boëthius: co ti může vzít Štěstěna, nebylo nikdy štěstí. Každý dostane svůj nejlepší argument.
- **Odlišit od cesty 33** (otázka 3, stoici a to nejhorší) a cesty 8 (Epikúros a strach ze smrti): tam se člověk připravuje na ztrátu předem, tady už o všechno přišel a ptá se, co mu zůstalo. Názvy kroků a první bloky se s nimi neopakují.
- **Současný případ** (P6, oddíl g): sedmnáctiletá útočnice, které přetržený vaz ukončí kariéru (krok 6); nový případ je napadený účet se sledujícími (Změň jednu věc nebo Návrat).
- **Student, kterého se téma bolestně týká:** první obrazovka se čte očima studenta, který o něco nebo někoho přišel, i toho, komu je zle. Otázka na vlastní ztrátu je Volba bez pole na psaní (`ukladat: false`); Filozofie nikdy neříká, že ztracený člověk „nebyl tvůj“.
- **Úvod a závěr** se píšou naposledy a porovnají se s cestami 8 a 33 a s cestou 10; závěr se ptá na první tah cesty.

### Profil Boëthia (P6, P7)

Forma podle života (pravidlo pestrosti 11): **rozhovor**. Kapitoly vedou otázky Filozofie, odpovědi nesou citáty z Útěchy; vymyšlené výroky ani myšlenky ne. Řím a učenec, který chtěl přeložit celého Platóna a Aristotela; konzul a magister officiorum v Ravenně; obžaloba a vězení v Pavii; Útěcha. Kořen hudby: De institutione musica, učebnice hudby celého středověku (most k otázce 10). **Mapa při čtení:** Řím, Ravenna, Pavia. Vztah Augustin → Boëthius (vliv textem); scéna ve vězení patří cestě, profil ji vypráví kratší s odkazem (plán období, oddíl 8).

### Profil Hildegardy z Bingenu (P6, P7)

Forma podle života: **obrazem a zvukem**. Vize (Scivias a její iluminace), hudba (Ordo virtutum, antifony), lékařství a přírodověda, dopis prelátům z Mohuče o zpěvu (1178), kázání. Hildegarda je plný hlas, ne kuriozita. **Mapa při čtení:** Bermersheim, Disibodenberg, Rupertsberg u Bingenu. Zvuk je odložený (12. 11. 2026): profil zatím drží hudbu slovy a notovým zápisem nebo iluminací, když je k ní ověřená licence.

### Stránka otázky 10 „Proč nás něco dojímá?“ (P6, K2, P8)

- Stránka jen s hlasy lidí se stránkou; otevře otázkou, ne „Představ si…“ (plán období, oddíl 4). Každá možnost úvodního případu má zastánce.
- **Hlasy:** Platón (krása, která táhne výš; hudba vychovává i kazí), Aristotelés (katarze, Poetika), Augustin (zpěv v kostele, který ho dojímá víc, než chce, Vyznání X), Boëthius (hudba jako řád, De institutione musica), Hildegarda (zpěv jako ozvěna ráje, dopis z Mohuče). Místa v díle ověří P6.
- Šablona v K2, texty v P8. Pět nových hlasů roztáhne osu přes 1800 let: krok vypíše rozvržení (`npx vite-node scripts/osa-hlasu-rady.ts`) a R zkontroluje osu na 390 px.

### Hlasy na otázce 3 a vztahy (P7, P8)

- **Otázka 3 Má život smysl?:** Boëthius jako šestý hlas (štěstí, které nejde vzít).
- **Vztahy:** Augustin → Boëthius (vliv textem), Platón a Aristotelés → Boëthius (vliv textem, překlady a komentáře), další jen se zdrojem z P6.
- Nový hlas a nové osoby mění testy (`otazka.spec.ts`, hlavičky, katalog hodin): celé `npm test` hned po přidání.

### Mapa, čas a data (P6, P7)

Místa s rolí a časem pro Mapu při čtení: Boëthius (Řím, Ravenna, Pavia), Hildegarda (Bermersheim, Disibodenberg, Rupertsberg). Události ze životů (`druh: zivot`): Boëthiova poprava, založení Rupertsbergu. Nové kotvy celek nemá (plán období, oddíl 5); P6 jen ověří, že Mapa a čas stránky období snese Pavii a Porýní ve výřezu.

### Rozpis aktivit (plán období › Rozpis aktivit, kostra rozhovor)

Dialog přes celou cestu (nový, K1), Kolo Štěstěny (nová kresba, K2), Spor s Aristotelem, blok Video (krok V). Poslechni si (báseň z Útěchy, Hildegardin zpěv) jen tehdy, když bude zvuk vyřešený; zatím ne. Kostra rozhovor se liší od kostry čtení celku 11 (pravidlo 2). P6 rozpis smí změnit, ne zrušit; R kontroluje pravidla pestrosti (`skills/atlas-cesta/references/aktivity.md`).

### Kurikulum (`skills/atlas-obdobi/references/kontrola-kurikula.md`)

- **Kompetence:** k učení a k řešení problémů (Dialog: obhájit odpověď před Filozofií a změnit ji, když narazí), sociální a personální (co mi zůstane, když přijdu o to, na čem stavím; ohled na druhého, který o něco přišel), komunikativní (Spor: nejsilnější verze Aristotela proti Boëthiovi).
- **Společná aktivita:** Do hodiny ve trojici: jeden je vězeň, druhý Filozofie, třetí Aristotelés; nad současným případem „Co mu zůstalo?“.
- **Jádro** (stačí na hodinu): video, první část Dialogu, Kolo Štěstěny. **Rozšíření:** Spor s Aristotelem, profily, stránka otázky 10.
- **List pro učitele** s Otázkami do hodiny vznikne v P8 (`ucitel/celek-12.md`), s poznámkou k studentovi, který o někoho přišel.
- **Sedm otázek (návrh, P8 a R je doplní):** 1. „Když přijdu o něco, na čem jsem stavěl, nepřijdu tím o sebe.“ 2. viz Kompetence. 3. Do hodiny ve trojici. 4. Úvod řekne, o čem cesta je; na konci se Filozofie zeptá, jestli by vězeň dnes odpověděl jinak než na začátku. 5. viz Jádro. 6. Výstup RVP G ze Člověka ve společnosti (úvod do filozofie, etika a smysl života; přesné znění P6 dohledá v `docs/plany/kurikulum.md`); stránka otázky 10 slouží estetice. 7. Útěcha je pramen: kdo to píše, kde a v jaké situaci (odsouzený bez soudu, bez knih, které jinak cituje).

## Nad čím jsem váhal

- **Dialog jako celá cesta, nebo jen jeden krok.** Plán období říká celá cesta. Je to dražší blok i scénář, ale bez toho by cesta měla zase kostru antiky. Volím celou cestu s vloženými bloky (Kolo, Spor, Návrat), aby rozhovor nebyl jen klikání dál.
- **Hildegarda bez zvuku.** Zvuk je odložený, a profil, jehož forma je „obrazem a zvukem“, bez zvuku přijde o půlku. Volím profil s obrazem a hudbou slovy; zvuk přibude, až bude vyřešený pro celý atlas. Druhá možnost je odložit Hildegardin profil do vlny medailonků, ale pak by otázka 10 měla hlas bez stránky.
- **Dva profily, ne portrét.** Boëthius by unesl portrét, plán období mu dává profil. Nechávám profil: cesta 12 už vypráví jeho hlavní scénu a portrét by ji opakoval.
- **Stránka otázky 10 v tomto celku.** Je to práce navíc k cestě, ale bez ní nemá Hildegarda kde mluvit a Augustinův hlas na otázce 10 čeká od celku 11.

## Co zůstává na později

- Zvuk: báseň z Útěchy a Hildegardin zpěv (Poslechni si), až bude zvuk vyřešený pro celý atlas.
- Cesta na otázce 10 (v architektuře až v renesanci a osvícenství, cesty 15 a 19).
- Vztah Boëthius → Anselm a Tomáš (celky 13 a 15), Boëthius v rodokmenu scholastiky (celek 15).
- Theodorich, Cassiodorus, Symmachus a Volmar zůstávají jen v textu, do dat nepřijdou.

## Co rozhodnout před prvním krokem

Přesunuto do `docs/plany/celek-12-zaklad.md` (odpovědi autora ze 7. 12. 2026).

## Po P6, Co rozhodnout po P6, Po K1 a Co rozhodnout po K1

Přesunuto do `docs/plany/celek-12-zaklad.md` (8. 12. 2026, P7: plán přerostl 35 kB pro Projekt).

## Po K2 (8. 12. 2026)

**Hotovo.** Kresba Kolo Štěstěny (`<KoloStesteny id="…" obdobi={3} />`): logika a texty `src/lib/kolo-stesteny.ts`, ostrov `src/components/ostrovy/KoloStesteny.svelte`, obal `src/components/bloky/KoloStesteny.astro`, řádek v `src/lib/kresby.ts` a `bloky/index.ts`, ukázka v dílně (Kresby s pohybem). Kolo se točí, postavičky drží hlavu nahoře, měřák vpravo ukazuje výkyv a tečka jede s postavičkou; posuvník „Posuň ke středu“ po čtvrtinách poloměru (šipky, Home, End, `aria-valuetext`); „Zastavit kolo“ a omezený pohyb ukážou tři postavičky na paprsku (okraj, půl, střed) se šipkami výkyvu, postavička studenta v barvě období. Rám `Kresba.svelte` dostal `tlacitkoPohybu` (vlastní text tlačítka). Šablona stránky jen s hlasy: ve frontmatteru otázky `jenHlasy` a `moznosti` (se zastánci), kontroly při sestavení `chybyJenHlasy` a `chybyMoznosti` v `src/lib/otazky.ts` (úvod otázkou, ne „Představ si…“; každá možnost má zastánce s hlasem; každý hlas drží možnost; hlas jen pro lidi s vlastní stránkou). Tvůj první názor nabídne možnosti jako proužky s písmenem a nepovinná vlastní slova; zápis nese možnost i slova, volba vydrží obnovení. Karta odpovědi myslitele nese Kalamem možnost, kterou drží. Otázka 10 stojí na `/otazka/proc-nas-neco-dojima/`. Testy `tests/data/kolo-stesteny.test.ts`, `tests/e2e/kolo-stesteny.spec.ts`, `tests/e2e/otazka10.spec.ts`, nové případy v `tests/data/otazky.test.ts`; upravené `osa-hlasu.test.ts` (devět stránek) a `platon.spec.ts` (otázka 10 v hlavičce). Snímky v `Claude outputs/snimky/k2/` (Kolo v pohybu a zastavené, obě šířky a režimy; otázka 10 zavřená a otevřená).

**Pracovní znění, které P8 přepíše skillem `atlas-psani`:**

- Kolo: pět textů pod kresbou (`POPISY_KOLA`, podle podkladů › c; otázka „Co je střed pro tebe?“ až ve středu), popisky okraj, půl, střed, výkyv, posuvník a řádek pod ním (`MISTA`, `VYKYVY`).
- Otázka 10 (`src/content/otazky/proc-nas-neco-dojima.md`): úvod, `pripad` „Proč se ti u písně sevře hrdlo?“, čtyři možnosti z podkladů › f (možnost 3, struna, zatím drží Platón přes Ústavu III; možnost 5, Hildegarda, chybí), `odpoved` a `myslenka` Platóna, Aristotela a Augustina. Hlasy zatím nemají citáty a Aristotelés ani pramen: P7 dá do `zdroje.yaml` Ústavu III a X, Poetiku 6, Politiku VIII a Vyznání X, 33, P8 je připojí k hlasům.

**Osa hlasů** (`npx vite-node scripts/osa-hlasu-rady.ts`). Teď se třemi hlasy: úzká 2 řady, 178 px, značky 300 př. n. l. | 1 n. l.; střední 2 řady, 224 px; široká 2 řady, 234 px. Zkusmo s pěti hlasy (Boëthius 480–524, Hildegarda 1098–1179): úzká 2 řady, 178 px, značky jen **1 n. l. | 1000**, bez značky př. n. l.; střední 300 př. n. l. | 1 n. l. | 500 | 1000; široká po dvou stech letech do 1000. Úzká osa tedy po P8 poruší pravidlo „aspoň jedna značka př. n. l.“ a `tests/data/osa-hlasu.test.ts` to chytí: P8 to musí opravit v `src/lib/osa-hlasu.ts` (krok značek na dlouhé ose), R zkontroluje osu na 390 px.

**Nad čím jsem váhal**

- **Otázka 10 na své adrese už v K2, ne v dílně.** Šablona se tak zkouší na skutečné stránce se vším, co na ni navazuje (hlavičky profilů, osa, katalog, deník); dílna by potřebovala druhou cestu vykreslení. Do hlavní větve jde až schválený celek, takže pracovní znění studenti neuvidí. Daň: pátá možnost a dva hlasy přibudou až v P8.
- **Tvůj první názor s možnostmi** místo volného textu: student volí a vlastní slova jsou nepovinná. Stránka bez cesty nemá jiný blok, kde by se k možnostem vyjádřil, a „Kdo je na tvé straně“ pak čte z karet. Jde to i jinak: možnosti jen vypsat v úvodu a nechat pole na psaní.
- **Zastánce na kartě** píšu Kalamem celou možností v uvozovkách; šlo by i písmenem (A až E), ale to by student musel listovat nahoru.
- **„Zastavit kolo“**, ač Štěstěna říká, že kolo zastavit nejde (II, p1, řádek 14). Tlačítko je ovládání, ne obsah; P8 může tu ironii využít v textu kroku.
- **Tři šedí spolujezdci na okraji** připomínají středověké iluminace kola Štěstěny. Cedulky s tím, co Štěstěna dává a bere (podklady › c, volitelně), jsem nedělal: na plátně 340 × 240 by kresba přeplnila a popisky by se na telefonu nepřečetly.

**Co by šlo jinak.** Tažení postavičky prstem (podklady ho zmiňují): posuvník stačí a jde klávesnicí, tažení se dá přidat. Kolo začíná paprskem doprava, aby běh i zastavená kresba začínaly stejným obrazem.

## Co rozhodnout po K2

Prázdná odpověď znamená souhlas s doporučením.

1. **Otázka 10 stojí na své adrese už teď** se třemi hlasy a čtyřmi možnostmi; P8 přidá Boëthia, Hildegardu a pátou možnost. Doporučuji ano.
   Odpověď:

2. **Tvůj první názor s možnostmi** (volba a nepovinná slova) a karta myslitele s možností, kterou drží. Doporučuji ano.
   Odpověď:

3. **Kolo Štěstěny se spolujezdci a měřákem, bez cedulek.** Doporučuji ano.
   Odpověď:

## Zadání V

Opus 5.5 · medium se skillem `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až vybereš scénu (Co rozhodnout po P6, bod 2). Video vyrábíš a nahráváš ty; krok jde souběžně s K1.

```text
Krok V větve celek-12: film k cestě 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti, kromě vzoru níže.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Po P6 a Co rozhodnout po P6 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly h (náměty filmu), b (místa Útěchy 1–12 a 15–16) a g (co nesmí zaznít). Jako vzor bloku Video stačí src/content/bloky/augustin-hrusky.yaml a nadpisy docs/podklady/film-0-hrusky.md (grep -n '^## ').

1. Podle scény, kterou jsem vybral (bez odpovědi platí doporučená „Návštěva“ se třemi záběry ze dne konzulátu synů), napiš scénář: obrazy po záběrech, titulky a mluvené slovo, místo pro odhad mezi částmi (otázka a tři až čtyři možnosti, každá se zpětnou vazbou s důvodem). Přímá řeč jen z pramene (Útěcha podle podkladů, oddíl b), vše ostatní popis; vyprávěj jako „Boëthius napsal, že…“, kde jde o scénu z jeho knihy. Žádné přání smrti (I, báseň 1, 13–16), žádný způsob popravy. Délka do tří minut.
2. Scénář zapiš do docs/podklady/film-12-navsteva.md (tvar jako film-0-hrusky.md) a pošli mi ho ve vlákně. Počkej, až ho upravím a video vyrobím a nahraju; mezitím připrav YAML bloku Video src/content/bloky/boethius-navsteva.yaml s prázdným id videa a dva náhledy jako návrh (popis obrázku, nic nestahuj).
3. Až pošlu id videa, doplň ho, zkontroluj blok v dílně (npm run dev, restart náhledu podle CLAUDE.md), na 390 a 1440 px ve světlém i tmavém režimu, a pusť dotčené testy.
4. Do plánu větve přidej oddíl Po V, uprav tabulku kroků a zadání V přesuň do docs/archiv/zadani/celek-12.md. Commit v celek-12, česky a stručně. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
5. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož hotový prompt dalšího kroku s modelem a úsilím.
```

## Po P7 (8. 12. 2026)

**Hotovo.** Data: Boëthius a Hildegarda z Bingenu v `lide.yaml` (roky s rozmezím u Boëthia, místa s rolí a časem, `nabozenstvi`, `otazky` 3 a 10, resp. 10, věty `kdo` a `proc`, Boëthius s `obrazek: boethius-filozofie-bsb`), Ravenna a Pavia (`dobovy: Ticinum`) a nová skupina Porýní (Bermersheim, Disibodenberg, Rupertsberg) v `mista.yaml`, vztahy Augustin, Aristotelés a Platón → Boëthius (`vliv-textem`; Augustin ověřen v úvodu De Trinitate, pramen `boethius-de-trinitate`), události `boethius-poprava` a `rupertsberg-zalozen`. V `zdroje.yaml` jedenáct nových pramenů (SEP Boethius, Útěcha, O základech hudby, De Trinitate, kronika, Vatikán, Kienzle, dopis z Mohuče, Morent, Poetika, Politika VIII, Ústava III a X, Symposion 211d) a 32 citátů: z Útěchy č. 7, 8, 10, 11, 12, 14, 15, 16, 18, 19, 20, 21, 23, 24 a 26 (podklady › b), dvakrát II, 3 a jednou I, 4 navíc pro profil, O základech hudby I, 1, kronika (věta před králem), čtyři místa dopisu z Mohuče (219D, 221A, 221B, 221C) a hlasy otázky 10 (Ústava 401d a 605c–d, Symposion 211d, Poetika 6, Politika VIII, 5, Vyznání X, 33, 49 a 50). Všechny převody vlastní; latinská znění I, 4, II, 3, De Trinitate a kroniky jsem 8. 12. znovu ověřil na Wikisource a The Latin Library. Dvěma starým citátům (`ustava-518c`, `faidon-107c`) přibyla věta `oCem`: nové Platónovy citáty přeskládaly hry na medailoncích Eudoxa a Plótína.

Profily: `src/content/osobnosti/boethius.mdx` (rozhovor; čtyři kapitoly nadepsané otázkami Filozofie: Kdo tě vychoval?, Co jsi chtěl stihnout?, Proč ses jich zastal?, Co ti zůstalo?; Řím, Řím, Ravenna, Pavia; Odkryj s Pýthagorovým nápěvem a s Albinem; myšlenky Štěstí, o které se bojíš a Opilý, který neví kudy domů; Zkus to žít Co zbude) a `src/content/osobnosti/hildegarda.mdx` (obrazem; Domov, Plameny, Klášter nad Rýnem, Zavřená ústa; Bermersheim, Disibodenberg, Rupertsberg, Rupertsberg; iluminace Sciviasu jako Příběh v kapitole Plameny; Odkryj s viděním a s hrobem; myšlenky Tělo je oděv duše a Vzpomínka na harmonii; Zkus to žít Nahlas). Nálada stránky (tmavnutí) zůstala jen Augustinovi: autor ji u obou profilů 8. 12. 2026 zamítl, stránky nesou bloky (`docs/rozhodnuti.md`). Ukázky Dialogu v dílně mají `zdroje: [boethius-utecha]` místo `kOvereni`. Atributy obou čekají na schválení (`src/lib/cekajici.ts`, `docs/podklady/atributy.md` › Celek 12). Testy: `tests/e2e/celek12-profily.spec.ts`, nový případ v `tests/data/osobnosti.test.ts`, obě stránky v `prohlidka.spec.ts`, Hildegarda jako výjimka bez vztahu v `doba-odkazy.spec.ts`. Snímky v `Claude outputs/snimky/p7/` (390 a 1440 px, světlý i tmavý).

**Citáty, které P8 hlídá (nejvýš dvakrát v celku):** `utecha-ii-4-strach` (profil, myšlenka 1; cesta podle osnovy jednou), `de-musica-i-1` (profil, kapitola 02; hlas Boëthia na otázce 10), `hildegarda-dopis-221c` (velký citát profilu; hlas Hildegardy na otázce 10), `utecha-ii-3-konzulove` a `utecha-ii-4-byval-stastny` (profil, kapitola 04). Den konzulátu synů je v úvodu profilu, v kapitole 04 a ve filmu: cesta ho znovu nevypráví. Pýthagorův příběh s mladíkem z Tauromenia patří profilu; hlas Boëthia na otázce 10 ho jen zmíní, nebo vůbec. Scénu interdiktu nese profil Hildegardy; hlas na otázce 10 cituje jen 221C. V kapitole 04 profilu Boëthia je místo pro odkaz na cestu 12 (`{/* P8: … */}`): P8 ho doplní a přidá cestu do Kam dál obou profilů.

**Nad čím jsem váhal**

- **Čtyři kapitoly místo šesti** z podkladů › i. Boëthiova kapitola „Kdo tě četl?“ by stála na neověřených čtenářích (Alfred, Chaucer, Dante), z ověřeného zbyl hrob a svatý Severinus; dal jsem je na konec kapitoly 04. U Hildegardy jsou zpěvy v kapitole Klášter nad Rýnem, ne samostatně: bez zvuku by kapitola o hudbě opakovala dopis. Šlo by to i na šest, ale profil by byl delší než Augustinův portrét.
- **Hildegarda bez obrazu na desce.** Iluminace Sciviasu stojí v kapitole Plameny (Příběh), kde text vypráví právě tu scénu; na desce je zatím razítko bez atributu. Druhá cesta: iluminace na desce a v kapitole jen popis.
- **Atributy navržené, ne zapsané.** Kolo Štěstěny i plameny vidění potřebují novou ikonu, a ty smí schválit jen autor. Viriditas z podkladů jsem v přečtených zdrojích nedoložil.
- **Úvod Hildegardy z roku 1178** předbíhá kapitolu Zavřená ústa: úvod má jen zákaz a dopis, kapitola příběh hrobu. Velký citát (duše je souzvučná) tak odpovídá na otázku úvodu.
- **Aristotelés v myšlence 1 Boëthia** mluví přes Etiku (lámaný kolem, 1153b) bez citátu: celý Spor patří cestě.
- **Hildegarda nemá v datech vztah**, Doba a lidé u ní ukáže jen Současníky a Dva životy. Podklady žádný vztah se zdrojem nenašly; přibude s Bernardem nebo Abélardem.

## Co rozhodnout po P7

Prázdná odpověď znamená souhlas s doporučením.

1. **Atributy:** Boëthius = kolo Štěstěny (nová ikona `wheel`), Hildegarda = plameny vidění (nová ikona `flames`); věty v `docs/podklady/atributy.md` › Celek 12. Doporučuji ano; ikony dokreslí P8 na začátku (dvě cesty v `docs/design/atributy-ikony.json`) a atributy přesune do `lide.yaml`.
   Odpověď:

2. **Čtyři kapitoly v každém profilu** (Boëthius bez „Kdo tě četl?“, Hildegardiny zpěvy v kapitole Klášter nad Rýnem). Doporučuji ano.
   Odpověď:

3. **Iluminace Sciviasu v kapitole Plameny**, ne na desce. Doporučuji ano.
   Odpověď:

4. **Pýthagorův příběh v profilu Boëthia**, hlas na otázce 10 jen citát o struně. Doporučuji ano.
   Odpověď:

## Zadání P8

Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani`. Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po P7 (prázdná odpověď = souhlas). Souběžně smí běžet jen V.

```text
Krok P8 větve celek-12: cesta 12 „Kde je štěstí, když o všechno přijdu?“ a stránka otázky 10 „Proč nás něco dojímá?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skilly atlas-cesta a atlas-psani. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status bez necommitnutých změn (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být; když jsou necommitnuté soubory filmu z vlákna V, nech je být a necommituj je). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Obsah větve, Po K2, Po V (je-li), Po P7 a Co rozhodnout po K2 a P7, z docs/plany/celek-12-zaklad.md Po K1 a Co rozhodnout po P6 a K1 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly b (osnova Dialogu), c, d, f, g a k. Jako vzor cesty stačí cesta 10 (src/content/cesty/proc-delam-co-nechci.mdx a dva její kroky), bloky Dialog v dílně (src/content/bloky/dilna-dialog*.yaml) a blok Video src/content/bloky/boethius-navsteva.yaml.

1. Když jsem schválil atributy (Co rozhodnout po P7, bod 1), přidej ikony wheel a flames do docs/design/atributy-ikony.json, atributy do lide.yaml podle docs/podklady/atributy.md › Celek 12 a smaž oba ze src/lib/cekajici.ts.
2. Cesta 12 podle osnovy Dialogu (podklady › b): kroky jako Dialog s Filozofií (a Štěstěnou), vložený blok Video (film Návštěva), kresba Kolo Štěstěny s textem kroku, Spor Boëthius × Aristotelés (podklady › d), hlavní současný případ (sportovkyně s přetrženým vazem) a Návrat s novým případem (napadený účet), závěr, který vrací odpověď z kroku s uloženým uzlem. Repliky jen z citátů v zdroje.yaml (P7 je tam dal) nebo převyprávěné; nic Boëthiovi do úst. Citlivá místa podle podkladů › g (žádné přání smrti, žádný způsob popravy). Přepiš pracovní znění kresby (POPISY_KOLA, MISTA, VYKYVY v src/lib/kolo-stesteny.ts) skillem atlas-psani. Dovětek Dialogu zkrať podle rozhodnutí z kroku V. V profilu Boëthia doplň odkaz na cestu v kapitole 04 (místo označené {/* P8 */}) a cestu do Kam dál obou profilů.
3. Stránka otázky 10: hlasy Boëthia (struna, de-musica-i-1) a Hildegardy (duše je souzvučná, hildegarda-dopis-221c), pátá možnost úvodního případu (Hildegarda), citáty a prameny všech hlasů (Platón ustava-iii-401d, ustava-x-605c a symposion-211d, Aristotelés poetika-6 a politika-viii-5, Augustin vyznani-x-33-49 a -50), přepiš pracovní znění vyjmenované v Po K2 (úvod, pripad, možnosti, odpovedi a myslenky). Hlídej citáty nejvýš dvakrát v celku (Po P7). Oprav úzkou osu hlasů v src/lib/osa-hlasu.ts, aby i s pěti hlasy (480–1179) měla aspoň jednu značku př. n. l. (npx vite-node scripts/osa-hlasu-rady.ts, tests/data/osa-hlasu.test.ts).
4. Hlas Boëthia na otázce 3 „Má život smysl?“ (štěstí, které nejde vzít, utecha-ii-4-v-sobe; cesta ho smí použít jen jednou, celkem dvakrát).
5. List pro učitele k cestě 12 a k otázce 10 v ucitel/ (vzor: list k cestě 10), s kurikulem (docs/plany/kurikulum.md, sedm otázek kontroly).
6. Testy cesty a otázky (Dialog, Video, Kolo, Spor, Návrat, otázka 10 s pěti hlasy, otázka 3 se šesti, osa), snímky celé cesty (node scripts/snimky-cesta.mjs) a otázky 10 na 390 a 1440 px ve světlém i tmavém režimu, prohlédni je. Po přidání stránek restartuj náhled podle CLAUDE.md. Celé npm test po částech (na Macu dělit přes awk, ne split -n).
7. Do plánu větve přidej oddíl Po P8 a Co rozhodnout po P8, uprav tabulku kroků, přidej zadání R v plném znění (revize celku skillem atlas-revize; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px; Opus 5.5 · high) a zadání P8 přesuň do docs/archiv/zadani/celek-12.md. Commit v celek-12, česky a stručně; jen své soubory. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
8. Pak se zastav a napiš mi krátce, co je hotové, nad čím jsi váhal a co rozhodnout; přilož snímky a hotový prompt dalšího kroku (R) s modelem a úsilím.
```
