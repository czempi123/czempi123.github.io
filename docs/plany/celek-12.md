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
| P8 | Cesta 12 jako Dialog s Filozofií, Kolem Štěstěny, Sporem a Návratem, blok Video; stránka otázky 10 a hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy; hlas Boëthia na otázce 3; list pro učitele; celé `npm test` po hlasech | Opus 5.5 · high (xhigh při zaseknutí) se skilly `atlas-cesta` a `atlas-psani` | hotovo 9. 12. 2026 (cesta 12, otázka 10, list pro učitele, Po P8); video vloží vlákno V |
| R | Revize celku očima filozofa, historika, studenta, učitele a uživatele; kontrola kurikula a pravidel pestrosti, osa hlasů na 390 px | Opus 5.5 · high se skillem `atlas-revize` | čeká (zadání níže) |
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

## Po P6, K1, K2 a P7 a co rozhodnout po nich

Přesunuto do `docs/plany/celek-12-zaklad.md` (Po P6 a K1 8. 12. 2026 v P7, Po K2 a P7 9. 12. 2026 v P8: plán přerostl 35 kB pro Projekt).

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

## Po P8 (9. 12. 2026)

**Hotovo.** Atributy: ikony `wheel` a `flames` v `docs/design/atributy-ikony.json` (`npm run ikony`), Boëthius = kolo Štěstěny, Hildegarda = plameny vidění v `lide.yaml`, `cekajiciAtributy` prázdné (souhlas s Co rozhodnout po P7 podle doporučení).

Cesta 12 (`src/content/cesty/kde-je-stesti-kdyz-o-vsechno-prijdu.mdx`, sedm kroků, 2 041 slov, asi 22 minut): 1 Žena v roztrženém rouchu (Dialog `cesta12-navsteva`), 2 Ukaž ránu (`cesta12-rana`), 3 Co je člověk? (`cesta12-clovek`, ukládá jen uzel „Co je člověk?“; dovětek zkrácený podle kroku V), 4 Kolo, které nestojí (Dialog se Štěstěnou `cesta12-stestena`, kresba `cesta12-kolo`, citát II, 1, Dialog `cesta12-v-sobe`), 5 Priamův osud (Spor `cesta12-spor` Boëthius × Aristotelés), 6 Poslední zápas (útočnice s přetrženým vazem, Volba `cesta12-utocnice`, citlivá Volba `cesta12-ty` bez psaní a bez ukládání, řádek pomoci), 7 Co ti zůstalo (Dialog `cesta12-znovu` připomene uloženou odpověď, zastánci k útočnici i ke Sporu, závěr „Odpověz Filozofii podruhé“, Do hodiny). Návrat `cesta12-navrat` (Ukradený účet). Nový druh závěru `zaver: odpoved` (`src/lib/zaver.ts`): Návrat, deník a sebehodnocení mluví o odpovědi. `zacatek` přehledu smí být Dialog s uloženým uzlem (`src/lib/cesty.ts`, kontrola v `ZaverCesty.astro`). Kresba: nové `POPISY_KOLA` a `VYKYVY` (`src/lib/kolo-stesteny.ts`), náhled pro hry v `public/kresby/nahled/KoloStesteny-*.webp`. Vstupy: odkaz v kapitole 04 profilu Boëthia, cesta v Kam dál obou profilů; cesta se sama objeví u otázky 3, v Lidech a na Domů (zbývá 11 cest).

Blok Video: id videa zatím není, krok 1 má proto krátký úvod textem a v MDX značku `{/* V: … */}`, kam vlákno V vloží `<Video id="boethius-navsteva" />` a přesune YAML z `docs/podklady/film-12-navsteva.yaml` do `src/content/bloky/`.

Otázka 10: pět hlasů (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), pět možností (struna drží Boëthius s Platónem, vzpomínka Hildegarda), každý hlas s jedním citátem a prameny, nový úvod a druhý odstavec o filmu a skutečnosti. Otázka 3: šestý hlas Boëthius (`utecha-ii-4-v-sobe`). Citáty v celku: `utecha-ii-4-v-sobe` cesta a otázka 3, `utecha-ii-4-byval-stastny` profil a cesta, `de-musica-i-1` a `hildegarda-dopis-221c` profil a hlas, vše nejvýš dvakrát. Osa hlasů: když úzká osa nemá značku př. n. l., dostane nejstarší stovku př. n. l. o patro výš (`patro: 1` v `src/lib/osa-hlasu.ts`); otázka 10 na 390 px „200 př. n. l. | 1 n. l. | 1000“. Hry: Platónův hlas na otázce 10 má uvozovací větu (`zustalo-data.ts`), Theofrastova karta Kdo to řekl? teď vybírá větu z Poetiky.

List pro učitele `ucitel/celek-12.md` (jádro kroky 1–4, rozšíření, Do hodiny a trojice, citlivé místo s doporučením neprobírat celek bez přípravy se studentem, komu někdo zemřel, co je naše a co z pramene, Návraty navíc, sedm otázek kurikula).

Testy: nový `tests/e2e/cesta12.spec.ts`, cesta 12 v `pruchod.spec.ts` a `navrat.spec.ts`, upravené `otazka.spec.ts` (otázka 3 se šesti hlasy a třemi cestami), `otazka10.spec.ts`, `celek12-profily.spec.ts`, `domu.spec.ts`, `herna-k4.spec.ts`, `tests/data/zustalo.test.ts` a `osa-hlasu.test.ts`; snímek `video-390-den.png` přefocený (o pixel nižší, jinak stejný). `scripts/snimky-cesta.mjs` a `scripts/slova-cesta.mjs` poznají závěr podle oddílu, ne podle slova „pravidlo“. Celé `npm test` (po čtvrtinách) prošlo. Snímky v `Claude outputs/snimky/p8/`.

**Nad čím jsem váhal**

- **Dialog šestkrát v jedné cestě** (kroky 1, 2, 3, dvakrát 4 a 7) proti pravidlu pestrosti „žádný formát víc než dvakrát“. Útěcha je sama rozhovor a plán celku s tím počítal; mezi Dialogy stojí kresba, Spor, dvě Volby a závěr. Šlo by krok 2 udělat jako Úryvek s otázkou.
- **Krok 6 se sportovkyní místo pěti falešných cest ke štěstí:** ty nese myšlenka 2 profilu Boëthia a v cestě by se opakovaly.
- **Odpověď Štěstěny o dobrém jménu** je převyprávěná z II, 2; místo II, 7 (sláva) jsem neověřoval, proto bez citátu.
- **Závěr jako odpověď podruhé**, ne pravidlo: student odpovídá na tutéž otázku jako ve třetím kroku a vidí obě odpovědi vedle sebe. Proto nový druh `odpoved`.
- **Osa hlasů s dvoupatrovými popisky** jen tehdy, když chybí značka př. n. l.; šlo by i zúžit rozsah let, ale pak by Platón stál na kraji.

## Co rozhodnout po P8

Prázdná odpověď znamená souhlas s doporučením.

1. **Dialog šestkrát v cestě 12** jako výjimka z pravidla pestrosti, protože Útěcha je rozhovor. Doporučuji ano; R to posoudí očima studenta.
   Odpověď:

2. **Video do kroku 1 vloží vlákno V**, až bude id (značka v MDX). Doporučuji ano; kdyby V nestihlo před R, revize projde cestu bez videa a krok 1 se po vložení jen zkrátí.
   Odpověď:

3. **Závěr „Odpověz Filozofii podruhé“** s novým druhem `odpoved` místo pravidla. Doporučuji ano.
   Odpověď:

4. **Na otázce 10 drží možnost „struna“ Boëthius s Platónem** (Platón přes Ústavu III v pramenech hlasu). Doporučuji ano.
   Odpověď:

## Zadání R

Opus 5.5 · high se skillem `atlas-revize` (a `atlas-psani` pro perspektivu Lidský hlas). Pusť v novém chatu v Projektu Atlas filozofie, až odpovíš na Co rozhodnout po P8 (prázdná odpověď = souhlas). Může běžet, i když vlákno V ještě nevložilo video.

```text
Krok R větve celek-12: revize celku 12 „Kde je štěstí, když o všechno přijdu?“. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas). Použij skill atlas-revize (a atlas-psani pro perspektivu Lidský hlas a čtivost). Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git switch celek-12, git status (nesledované „Atlas myšlení — kritika…md“ a „Claude outputs/“ nech být; necommitnuté soubory filmu z vlákna V nech být a necommituj je). Přečti CLAUDE.md, docs/styl.md, rozcestník docs/pouceni.md, z plánu větve docs/plany/celek-12.md tabulku kroků, Obsah větve, Po P8 a Co rozhodnout po P8 (s mými odpověďmi; když v repozitáři nejsou, vezmi je z Projektu Claude), z docs/podklady/celek-12.md oddíly b, d, f, g a k a z docs/plany/stredovek.md pravidla pestrosti (Po auditu).

1. Revize podle skillu atlas-revize, pěti perspektivami (filozof, historik, student, učitel, uživatel) a Lidským hlasem: cesta 12 (src/content/cesty/kde-je-stesti-kdyz-o-vsechno-prijdu*, bloky src/content/bloky/cesta12-*.yaml, Do hodiny), profily Boëthia a Hildegardy z Bingenu, stránka otázky 10 a hlas Boëthia na otázce 3, kresba Kolo Štěstěny v kroku 4, list pro učitele ucitel/celek-12.md. Každé historické tvrzení a citát proti podkladům a zdroje.yaml; přímá řeč jen z pramene; citát nejvýš dvakrát v celku.
2. Projdi cestu jako student na 390 px jen klávesnicí, jednou s odpověďmi a jednou bez odkrytí bloků (node scripts/snimky-cesta.mjs … odkryt i zavreno), i očima studenta, který s Boëthiem nesouhlasí, a studenta, který právě o někoho přišel (citlivá místa podle podkladů › g). Posuď, jestli šest Dialogů za sebou nudí (Co rozhodnout po P8, bod 1).
3. Kontrola kurikula (sedm otázek, skills/atlas-obdobi/references/kontrola-kurikula.md) proti ucitel/celek-12.md a kontrola pravidel pestrosti proti cestám 8, 10 a 33 (úvody, první věty kroků, závěry, názvy kroků). Osa hlasů na otázce 10 a na otázce 3 na 390 px: značky, popisky a mince se nepřekrývají (node scripts/snimky-listy.mjs s PRESKOCIT, prohlédni).
4. Drobnosti oprav rovnou (s úpravou testů v tomtéž commitu); zásadní nálezy seřaď podle dopadu s hotovým návrhem opravy do docs/revize/celek-12.md podle formátu skillu. Dotčené testy pusť; celé npm test po částech (na Macu dělit přes awk, ne split -n).
5. Do plánu větve přidej Po R a Co rozhodnout po R, uprav tabulku, přidej zadání O v plném znění a zadání R přesuň do docs/archiv/zadani/celek-12.md; plán drž pod 35 kB (starší Po … do docs/plany/celek-12-zaklad.md). Commit v celek-12, česky a stručně; jen své soubory. Na GitHub nic neposílej. V Projektu Claude aktualizuj docs/plany/celek-12.md.
6. Pak se zastav a napiš mi krátce, co jsi opravil, co navrhuješ a co rozhodnout; přilož snímky a hotový prompt dalšího kroku (O) s modelem a úsilím.
```
