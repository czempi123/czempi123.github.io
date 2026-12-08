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
