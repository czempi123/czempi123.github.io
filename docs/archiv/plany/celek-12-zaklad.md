# Plán větve celek-12: základ

Část plánu `docs/plany/celek-12.md` (rozdělený kvůli velikosti pro Projekt v Claude, pokyn autora ze 14. 11. 2026): co atlas měl na začátku větve, odpovědi před prvním krokem a hotové kroky P6 a K1 s odpověďmi.

## Co už atlas má (7. 12. 2026)

Výpis z repozitáře:

- **Z celku 11:** Úryvek s otázkou (`src/components/ostrovy/Uryvek.svelte`, `bloky/Uryvek.astro`), Řetěz, Volba bez ukládání do deníku (`ukladat: false`, ukázka `dilna-volba-bez-ukladani.yaml`), Mapa při čtení a nálada stránky u portrétů a profilů (`osobnost/MapaPriCteni.astro`, `osobnost/NaladaStranky.astro`, `src/lib/mapa-pri-cteni.ts`, místo, rok a nálada kapitoly v `src/lib/osobnost-schema.ts`), pole `zaver` v přehledu cesty (věta na odchod). Stránka období Středověk (`src/content/obdobi/stredovek.mdx`) a křesťanství (`src/content/nabozenstvi/krestanstvi.mdx`, pole `nabozenstvi` u osoby, `LideTradice.astro`).
- **Video:** `bloky/Video.astro`, `ostrovy/Video.svelte`, vzor `src/content/bloky/augustin-hrusky.yaml`; náhledy v `zdroje.yaml`.
- **Kresby s pohybem:** společný rám `ostrovy/Kresba.svelte` (zastavení, stav omezeného pohybu, popis pro čtečky, styl koláže z papíru; global.css › Kresba s pohybem). Kolo Štěstěny bude další kresba v tomto rámu.
- **Bloky** (`src/components/bloky/`): mimo jiné Příběh, Volba, Odkryj, Roztřiď, Spor, Slož argument, Kdo by to řekl?, Najdi slabé místo, Tipni si, Páry, Do hodiny, Návrat, Závěr cesty, Úryvek. **Dialog chybí.**
- **Otázky:** `ma-zivot-smysl.mdx` (otázka 3, pět hlasů; cesty 8 „Proč se bát smrti?“ a 33 „Co když přijde to nejhorší?“), `proc-nas-neco-dojima.md` (otázka 10, jen záhlaví: číslo, otázka, disciplína).
- **Lidé:** Platón, Aristotelés (portréty, EN v `zdroje.yaml`: `aristoteles-etika`, `aristoteles-etika-i-6`, `aristoteles-etika-vii` a další), Augustin (portrét). Boëthius ani Hildegarda v datech nejsou.
- **Redesign** (`redesign-v4`, sloučený 7. 12. 2026): nový blok a kresba vznikají rovnou ve stylu redesignu (`docs/design.md`, tokeny v `src/styles/`).

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 6 ne.

1. **Celá cesta 12 jako Dialog** s vloženým Kolem Štěstěny, Sporem a Návratem? Doporučuji ano (plán období, kostra rozhovor).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

2. **Spor Boëthius × Aristotelés** (Priamos, EN I, 10, a člověk na mučidle, EN VII, 13)? Doporučuji ano; P6 ověří místa a když nesedí, navrhne jiného protivníka z lidí v datech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

3. **Profil Boëthia jako rozhovor** (kapitoly vedené otázkami Filozofie, odpovědi jeho citáty) a **profil Hildegardy obrazem a hudbou slovy, zatím bez zvuku**? Doporučuji ano.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

4. **Stránka otázky 10 jen s hlasy** (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), bez cesty? Doporučuji ano (bod 4 plánu období).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

5. **Film:** v kroku V navrhnu dvě až tři scény (návrh z plánu období: Boëthius v cele v Pavii, k lůžku přijde Filozofie, zvrat „Co ti vlastně vzali?“). Doporučuji počkat s výběrem na P6, aby scény stály na ověřených podkladech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

6. **Obrázky:** P6 navrhne obraz Boëthia (doporučuji iluminaci z rukopisu Útěchy, třeba Filozofie u vězně nebo kolo Štěstěny) a Hildegardy (iluminace ze Sciviasu nebo Rupertsberský kodex), každý se zdrojem a licencí. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď: (prázdná, 7. 12. 2026; souhlas ke stažení nedán, nic se nestahovalo; návrh v Co rozhodnout po P6)

## Po P6 (7. 12. 2026)

**Hotovo.** Podkladový list `docs/podklady/celek-12.md`, oddíly a až k: Boëthius (data, úřady, obžaloba, vězení a poprava podle kroniky Anonymus Valesianus, místa, vztahy), Útěcha I až IV latinsky s 26 místy a vlastními převody, osnova scénáře Dialogu (sedm kroků, uzly s volbami, odpověďmi a návraty) a z ní devět požadavků na blok pro K1, Kolo Štěstěny pro K2 s textem pod kresbou, Spor s Aristotelem (místa v řečtině sedí, citáty už jsou v datech), Hildegarda a dopis do Mohuče latinsky (PL 197), hlasy otázky 10 s citáty v originále a úvodní případ stránky, současný případ s citlivými místy, tři náměty filmu, kapitoly obou profilů s místem, rokem a náladou, pět obrázků s licencí (nic nestaženo), návrh dat (`lide`, `mista`, `vztahy`, `udalosti`, `zdroje`). Sporné věci v `docs/podklady/k-overeni.md` › Celek 12, poučení v `skills/atlas-overeni/references/pasti-overeni.md`.

**Co podklady změnily proti plánu**

- **Vězení „u Pavie“, ne „v Pavii“:** kronika klade vazbu a popravu na statek ager Calventianus u Pavie; rozsudek vynesl prefekt v Ticinu bez slyšení.
- **Rok smrti je sporný** (524, 525, 526): ve studentském textu „kolem roku 525“.
- **Kruhy ve IV, 6 jsou o osudu a Bohu, ne o Štěstěně.** Kresba je spojí, ale text pod ní řekne, že pro Boëthia je střed Bůh, a zeptá se studenta, co je střed pro něj.
- **„Nic z toho nebylo tvoje“** platí v Útěše pro bohatství a pocty. Filozofie sama řadí rodinu mimo Štěstěnu („kotvy drží“, II, p4) a přátele nazve nejcennějším bohatstvím (II, p8). Tím má scénář pevnou hranici pro studenta, který o někoho přišel.
- **Útěcha I, p6 je hotový výslech** („Co je člověk?“ – „Rozumný a smrtelný živočich.“ – „A nic jiného?“): krok 3 Dialogu stojí na skutečném textu, ne na vymyšleném scénáři.
- **První báseň obsahuje přání smrti** (I, báseň 1, 13–16): do cesty ani filmu nepatří.
- **Hildegardin dopis má větu přímo k otázce 10:** píseň člověka dojme, protože si duše vzpomene na nebeskou harmonii, „duše je totiž souzvučná“ (PL 197, 221C).
- **Kurikulum, otázka 6:** cesta 12 slouží výstupu RVP G 2 (směry a jejich odpovědi na tutéž otázku: Aristotelés × Boëthius), stránka otázky 10 výstupu 1 (filozofie a umění).

**Nad čím jsem váhal**

- **Vlastní převody, ne Bahník.** Český překlad Útěchy jsem neměl v ruce; atlas má převody vlastní i u Aristotela a Augustina. Kdybys chtěl publikovaný překlad, je potřeba výtisk Bahníkova vydání (Vyšehrad 2012).
- **Dialog po krocích, ne jeden velký.** Jeden blok na krok s jedním až třemi uzly a uložením jen jednoho uzlu pro závěr. Jeden rozhovor přes celou cestu by potřeboval stav přes stránky; nestojí to za to.
- **Hlavní případ sportovní, účet jako nový případ.** Sport nese ztrátu role a budoucnosti bez ztráty člověka; účet se sledujícími je doslova Štěstěnina sláva. Šlo by to i obráceně.
- **Hildegardin atribut** (zeleň, viriditas) jsem v přečtených zdrojích nedoložil; P7 ho doloží, nebo vezme souzvučnou duši.

**Co by šlo jinak.** Film ze scény 2 (věta před králem) je dramatičtější, ale nevede do Dialogu a stojí na stranické kronice. Spor mohl mít Epikúra, jenže ten nese cestu 8.

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázky ke stažení** (podklady, oddíl i): Boëthius = Filozofie u vězně, Bayerische Staatsbibliothek Clm 2599, f. 106v, asi 1200 (`Boethius-philosophia-bsb-cod-lat-2599-f106v-c1200.jpg`, Wikimedia Commons, volné dílo, 1267 × 1796 px, 751 kB); Hildegarda = vidění a písař z Rupertsberského kodexu Sciviasu (`Hildegard_von_Bingen.jpg`, Commons, volné dílo, 1354 × 1980 px, 1,08 MB). Záloha: Glasgow MS Hunter 374 (1385, 263 kB) a „Vesmírný člověk“ z Liber divinorum operum (490 kB). **Stáhnout smím až s tvým výslovným souhlasem; prázdná odpověď tady souhlas není.**
   Odpověď: ano, obojí stáhnout (autor ve vlákně P6, 7. 12. 2026; staženo v commitu 5710875). (7. 12. 2026) „obrázky můžeš stáhnout“. Staženy oba doporučené, zmenšené na 1280 px: `public/obrazky/boethius-filozofie-bsb.jpg` a `public/obrazky/hildegarda-scivias.jpg`, s licencí v `src/data/zdroje.yaml › obrazky` (`boethius-filozofie-bsb`, `hildegarda-scivias`). Zálohy se nestahovaly.

2. **Scéna filmu:** doporučuji „Návštěvu“ (vězeň píše žalozpěv, přijde Filozofie v roztrženém rouchu, osuší mu oči, „Poznáváš mě? Proč mlčíš?“, zvrat: neví, co je člověk) se třemi záběry ze dne, kdy byli oba synové konzuly. Další dvě scény jsou v podkladech (oddíl h).
   Odpověď:

3. **Hlavní současný případ:** sportovkyně s přetrženým vazem (krok 6), napadený účet jako nový případ. Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

4. **Dialog po krocích** (jeden blok na krok, jeden až tři uzly, ukládá se jen jeden uzel pro závěr). Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

5. **Vlastní převody Útěchy** místo publikovaného překladu. Doporučuji ano.
   Odpověď: souhlas s doporučením (autor 7. 12. 2026).

## Po K1 (7. 12. 2026)

**Hotovo.** Blok Dialog (`<Dialog id="…" />`, druh `dialog`, nadtitulek „Rozhovor“): schéma `BlokDialog` v `src/lib/bloky-schema.ts`, logika `src/lib/dialog.ts` (stav, přepis, zápis), ostrov `src/components/ostrovy/Dialog.svelte`, obal `src/components/bloky/Dialog.astro`. Všech devět požadavků z podkladů (oddíl b): uzel s mluvčím jménem, replika nebo citát s místem, 2 až 4 volby; odpověď s nepovinným „Proč:“; návrat do jedné linie; jeden doplněk u volby („A nic jiného?“); 1 až 3 uzly; další uzel až po volbě, přepis zůstává, „Odpovědět jinak“ u každého uzlu; ukládá se jen uzel s `ukladat: true` (nejvýš jeden v bloku) a `pripomen` ukáže uloženou odpověď z dřívějšího bloku; žádné pole na psaní ani animace; skupina tlačítek, fokus na novou repliku, `role="log"` s `aria-live="polite"`, bez pohybu. V dílně dvě ukázky: `dilna-dialog` (kroky 1 a 3 osnovy: Návštěva, řád světa, Co je člověk?) a `dilna-dialog-zaver` (krok 7, připomene odpověď na „Co je člověk?“). Testy `tests/data/dialog.test.ts` a `tests/e2e/dialog.spec.ts` (obě šířky a režimy s axe, volba, návrat, doplněk, Odpovědět jinak, Začít znovu, klávesnice, deník jen z označeného uzlu). Dialog znají i `pruchod.spec.ts`, `scripts/slova-cesta.mjs` a `scripts/snimky-cesta.mjs`. Pravidla psaní v `skills/atlas-cesta/references/bloky-uvazovani.md` › Dialog, rozhodnutí v `docs/rozhodnuti.md`, řádek v `docs/design.md`. Snímky v `Claude outputs/snimky/k1/`.

**Nad čím jsem váhal**

- **Po obnovení stránky začíná rozhovor znovu.** Uložit postup by znamenalo dát do deníku (stav bloku) i neoznačené volby, a ty tam podle požadavku 6 nepatří. Uložený zápis označeného uzlu zůstává a závěr ho najde. Jde to i jinak: stav jen v `sessionStorage`, aby rozhovor vydržel obnovení, ale ne zavření okna.
- **Ukládá se „Co je člověk?“ (3.2), ne „Poznáváš mě?“ (1.1).** Odpověď na 3.2 je obsahová a závěr „Odpověděl bys dnes jinak?“ s ní dává smysl; na 1.1 se dá odpovědět jen „nevím, kdo jsi“.
- **Přepis jako scénář hry**, ne bubliny chatu: chat by sváděl číst Filozofii jako AI. Opakovaný mluvčí stojí na papíře jednou, čtečka ho slyší pokaždé.
- **Místo citátu „Útěcha filozofií I, 2“** bez rozlišení prózy a básně (podklady píšou „I, p2“). Báseň v cestě nebude citovaná; kdyby byla, dopíše se „báseň“.
- **Pracovní repliky ukázky jsou převyprávění** z tabulky míst a osnovy, s citáty č. 7, 8, 12 a 23. Bloky čekají na pramen `boethius-utecha` v datech (P7), proto mají `kOvereni` a smějí být jen v dílně. Do cesty je P8 přepíše skillem `atlas-psani` a rozdělí po krocích.

**Co by šlo jinak.** Kresba mezi uzly jako slot v bloku (požadavek 9): zvolil jsem doporučení P6, dva Dialogy s kresbou mezi nimi. Doplněk se dá zobecnit na víc úrovní, ale osnova ho potřebuje jen jednou.

## Co rozhodnout po K1

Prázdná odpověď znamená souhlas s doporučením.

1. **Rozhovor po obnovení stránky začíná znovu** (nic neoznačeného v deníku). Doporučuji ano.
   Odpověď:

2. **Do deníku jde odpověď na „Co je člověk?“** (uzel 3.2) a závěr cesty ji připomene. Doporučuji ano.
   Odpověď:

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
