# Podklady: celek 13 „Může rozum dokázat Boha?“

Ověřeno 10. 12. 2026 (P6 větve `celek-13`). Celek: cesta 9, stránka otázky 9 „Je Bůh?“, profil Anselma z Canterbury, profil Viléma Ockhama, portrét Tomáše Akvinského, hlas Ockhama na otázce 6. Plán: `docs/plany/celek-13.md`. Body 1 až 4 v Co rozhodnout plánu zůstaly bez odpovědi, platí tedy doporučení: celek 13 hned, Avicenna a Maimonides až v celku 14 (Avicenna jen v textu cesty), Augustin jako šestý hlas otázky 9, portrét Tomáše jako námitka a odpověď. Bod 5 (obrázky) souhlas nemá: nic se nestahovalo.

List je rozdělený na tři soubory, aby každý zůstal pod 35 kB:

| Soubor | Oddíly |
| --- | --- |
| `celek-13.md` (tento) | Jak se ověřovalo, Nejsilnější příběhy, a) Anselm, b) Gaunilo a Anselmova odpověď |
| `celek-13-tomas-ockham.md` | c) Tomáš Akvinský, d) Vilém Ockham, e) Avicenna jako třetí cesta |
| `celek-13-cesta.md` | f) Hlasy otázek 9 a 6, g) Případy a zastánci, h) Návrh cesty 9, i) Portrét a profily, j) Obrázky, k) Kurikulum, l) Čtení očima věřícího i nevěřícího, m) Oddíl 8 plánu období, Otevřené otázky |

**Jak se ověřovalo.** Texty jsem stahoval na Macu do `/tmp/c13` (`curl`, Python bez značek), do repozitáře nic.

- **Anselm:** Proslogion, předmluva a kapitoly 1 až 9 latinsky (The Latin Library, `anselmproslogion.html`, text podle Gerberonova vydání). Gaunilo, Kniha za pošetilce, a Anselmova odpověď latinsky v Migneově Patrologii (PL 158, PDF na Documenta Catholica Omnia, kapitoly odpovědi jako „Caput I–X“) a anglicky (S. N. Deane, Open Court 1903, Internet Medieval Sourcebook, Fordham). Eadmer, *De vita et conversatione Anselmi* I, 19 (Proslogion a tabulky) latinsky v edici M. Rulea (Rolls Series 81, 1884, s. 333–334; holý text OCR z Internet Archive, `eadmerihistoria00eadmgoog`). SEP „Anselm of Canterbury“ (T. Williams, rev. 16. 7. 2023, četl jsem text hesla), IEP „Anselm of Canterbury“ (G. Sadler).
- **Tomáš:** Summa theologiae I, q. 2, a. 1 až 3 latinsky (Corpus Thomisticum, Leoninské vydání, `sth1002.html`) a anglicky (Dominikánská provincie 1920, New Advent). Svědectví z neapolského kanonizačního procesu 1319 (Bartoloměj z Capuy, odst. 76 a 79; Kateřina z Morry, odst. 62; Robert ze Sezze, odst. 61) v anglickém překladu K. Fostera (*The Life of St Thomas Aquinas: Biographical Documents*, 1959, s. 82–119), přetištěném na wmreview.org; četl jsem stránku celou. Život podle Petra Calo (vyd. D. Prümmer 1912) v polském překladu Fundacji Creare Aude (četl jsem celý). SEP „Thomas Aquinas“ (R. Pasnau, 2022, text hesla), SEP „Cosmological Argument“ (B. Reichenbach), IEP „Thomas Aquinas“ (C. M. Brown).
- **Ockham:** Summa logicae I, 12, 14 a 15 latinsky s anglickým překladem P. V. Spadea (Logic Museum; I, 12 i v PDF J. Martina, University of Cincinnati). SEP „William of Ockham“ (P. V. Spade a C. Panaccio, rev. 11. 9. 2024, text hesla i poznámky), IEP „Ockham (Occam), William of“ (S. Kaye). W. M. Thorburn, „The Myth of Occam's Razor“ (Mind 27, 1918; Wikisource) pro místa skutečných formulací.
- **Avicenna:** SEP „Ibn Sina's Metaphysics“ (O. Lizzini, 2026) a SEP „Ibn Sina“ (D. Gutas, 2025), text hesel.
- **Hlasy:** Augustin, Vyznání X, 6, 9 latinsky (The Latin Library, O'Donnell). SEP „Xenophanes“ (J. H. Lesher) pro zlomky B14–B26. Epikúros, Dopis Menoikeovi 123 podle pramene `dl-x-122`, který atlas už má.

**Co jsem neotevřel.** České překlady: Proslogion latinsko-česky vyšel v Kalichu (Anselm z Canterbury, *Fides quaerens intellectum: Proslogion, O pravdě, O svobodě rozhodování*, přeložila a úvod napsala Lenka Karfíková, Praha 1990; údaje z katalogu antikvariátu, výtisk jsem neměl). Jestli svazek obsahuje i Gaunila a Anselmovu odpověď, katalog neříká. Teologickou summu vydali olomoučtí dominikáni ve 30. a 40. letech (redigoval E. Soukup); online jsem našel jen Doplněk třetí části (přel. P. Švach, 1940), první část ne. **Všechny převody v tomto listu jsou proto vlastní** (`preklad.druh: vlastni`), z latiny s anglickým překladem po ruce. Neotevřel jsem latinský text Viléma z Tocca (*Ystoria sancti Thome*), Ockhamova Quodlibeta (OTh IX) ani Ordinatio (OTh IV), Avicennovu Metafyziku a Clementovy Stromata (Xenofanés). Commons a Bodleian nástroje nepustí; obrázky v oddílu j jsou proto návrhy k potvrzení.

## Nejsilnější příběhy

1. **Myšlenka, která nedá spát.** Převor v Becu hledá jediný argument, který by sám stačil. Myšlenka mu bere jídlo, pití i spánek a ruší ho při nočních modlitbách; má ji za pokušení a chce ji zahnat. Pak se mu jedné noci při nočních hodinkách ukáže. Napíše ji na voskové tabulky, ty se ztratí; napíše ji znovu a druhé tabulky najdou ráno rozbité na podlaze, vosk rozházený po kouscích. Poskládá ho a dá text přepsat na pergamen. — typ: tradovaný (Eadmer, Anselmův sekretář a životopisec; o boji s myšlenkou mluví i sám Anselm v předmluvě Proslogionu) — zdroj: Eadmer, Vita Anselmi I, 19; Proslogion, předmluva — oddíl a.
2. **Ztracený ostrov.** Mnich Gaunilo z Marmoutier odpoví „za pošetilce“: stejně by šlo dokázat, že někde v oceánu je ztracený ostrov, lepší než všechny země. Anselm se neurazí: děkuje, odpoví a chce, aby se kritika i odpověď opisovaly spolu s jeho knížkou. — typ: doložený (Gaunilo 6, Anselmova odpověď 3 a 5; Eadmer I, 19) — oddíl b.
3. **Vězeň na rodinném hradě.** Devatenáctiletý Tomáš vstoupí k žebravým dominikánům. Bratři ho cestou zajmou a rodina ho víc než rok drží na svých hradech, aby řád opustil. — typ: tradovaný v podrobnostech, doložený v jádru — oddíl c.
4. **Sláma.** Kolem svátku svatého Mikuláše 1273 Tomáš po mši v Neapoli přestane psát a druhovi Reginaldovi řekne, že všechno, co napsal, je mu jako sláma. — typ: tradovaný (svědectví 1319, z druhé ruky přes umírajícího Reginalda) — oddíl c.
5. **Útěk z Avignonu.** V noci 26. května 1328 uteče Ockham s generálem řádu z papežského Avignonu k císaři. O deset dní později je exkomunikován. — typ: doložený (SEP) — oddíl d.
6. **Tomáš proti Anselmovi ve vlastní knize.** Tomáš v Summě dá Anselmovu důkazu slovo jako námitce a pak ji vyvrátí. A hned v další otázce napíše proti Bohu námitku, která zní jako Ockhamova břitva o půl století dřív. — typ: doložený (Summa I, q. 2, a. 1, arg. 2 a ad 2; a. 3, arg. 2 a ad 2) — oddíly c a d.

## a) Anselm · hotovo

### Životní data a místa

| # | Tvrzení | Typ | Zdroj a místo | Doporučená formulace pro studenty |
| --- | --- | --- | --- | --- |
| 1 | Narozen 1033 v Aostě nebo poblíž, tehdy burgundské město na hranici s Lombardií | doložený fakt | SEP, 1; IEP, 1 | „Narodil se roku 1033 v Aostě, v alpském údolí.“ |
| 2 | Odešel z domova ve třiadvaceti; otec nesouhlasil s jeho touhou stát se mnichem; místní opat ho nepřijal | doložený (věk), tradovaný (spor s otcem) | SEP, 1 (ve 23 letech, tři roky toulání Burgundskem a Francií); IEP, 1 (opat ho odmítl); Britannica (otec nesouhlasil, četl nástroj WebFetch) | „Ve třiadvaceti odešel z domova přes Alpy. S otcem se neshodl a tři roky se toulal Burgundskem a Francií.“ |
| 3 | 1059 Normandie, 1060 novic v benediktinském opatství Bec, kde učil Lanfranc | doložený fakt | SEP, 1 | „V Normandii ho přitáhla škola v klášteře Bec. Roku 1060 tam vstoupil jako novic.“ |
| 4 | 1063 převor (po Lanfrancovi), 1078 opat (po smrti zakladatele Herluina) | doložený fakt | SEP, 1 | „Za tři roky byl převorem, roku 1078 opatem.“ |
| 5 | Monologion 1075–1076, Proslogion 1077–1078 | doložený fakt | SEP, 1 (IEP dává 1077 a 1078) | „Proslogion napsal v Becu v letech 1077–1078.“ |
| 6 | 1093 arcibiskup v Canterbury; Vilém Ryšavý nechal stolec léta neobsazený kvůli příjmům | doložený fakt | SEP, 1 | „Roku 1093 se stal arcibiskupem v Canterbury, i když nechtěl.“ |
| 7 | 1097 odešel bez králova svolení do Říma; král ho nepustil zpět; 1098 koncil v Bari; zpět 1100 po Vilémově smrti | doložený fakt | SEP, 1; Britannica (Bari 1098, WebFetch) | „Roku 1097 odešel bez králova svolení do Říma a král ho zpátky nepustil.“ |
| 8 | Druhé vyhnanství 1103–1107 kvůli sporu s Jindřichem I. o vládu nad církví; větší část roku 1104 v Lyonu u arcibiskupa Huga | doložený fakt | SEP, 1 (1103–1107); Rule, předmluva k Rolls Series 81, s. lxvi (Lyon 1104 u arcibiskupa Huga) | „Podruhé musel odejít za Jindřicha I. a čtyři roky žil v cizině, nejdéle v Lyonu.“ |
| 9 | Zemřel 21. 4. 1109 | doložený fakt | SEP, 1 | „Zemřel 21. dubna 1109.“ |
| 10 | Proslogion vznikl jako modlitba mnicha, ne jako učebnice: oslovuje Boha, začíná výzvou „utíkej na chvíli od svých starostí“ | doložený | Proslogion 1 | Výklad, ne citát. |

**Přesnější rozpis vyhnanství** (Lyon a Řím v obou) podle běžných životopisů: 1097–1098 Lyon a Řím, 1098 Bari, 1099 Lyon, 1103 Řím, 1104–1105 Lyon, 1106 Bec. Doložené mám jen to, co stojí v tabulce; pro data míst stačí `exil` s rozpětím a `priblizne`.

### Návrh záznamu osoby (`lide.yaml`, P7a)

```yaml
- id: anselm
  jmeno: Anselm z Canterbury
  jmeno2: Anselma z Canterbury
  narozen: { rok: 1033 }
  zemrel: { rok: 1109 }
  obdobi: 3
  hloubka: profil
  otazky: [9]
  linie: [vira-a-rozum]
  nabozenstvi: [krestanstvi]   # pole podle sloučení celku 11/12; P7a ověří název pole ve schématu
  mista:
    - { misto: aosta, role: narozeni, zdroj: sep-anselm }
    - { misto: bec, role: pusobeni, od: 1060, do: 1093, zdroj: sep-anselm }
    - { misto: canterbury, role: pusobeni, od: 1093, do: 1109, zdroj: sep-anselm }
    - { misto: rim, role: exil, od: 1097, do: 1100, priblizne: true, zdroj: sep-anselm }
    - { misto: lyon, role: exil, od: 1103, do: 1106, priblizne: true, zdroj: eadmer-rule }
    - { misto: canterbury, role: smrt, rok: 1109, zdroj: sep-anselm }
  kdo: Mnich z alpské Aosty, který v normandském klášteře Bec napsal modlitbu s důkazem a pak byl arcibiskupem v Canterbury.
  proc: V Proslogionu se pokusil dokázat, že Bůh je, jediným argumentem, jen z toho, co slovo Bůh znamená.
  atribut:
    ikona: …        # návrh: voskové tabulky (Eadmer I, 19); P7a vybere ikonu z docs/design/atributy-ikony.json
    nazev: rozbité tabulky
    proc: Vypráví se, že první zápis důkazu se ztratil a druhý našli ráno rozbitý na podlaze.
    zdroj: eadmer-rule
  zdroje: [sep-anselm, iep-anselm, anselm-proslogion, eadmer-rule]
```

Kdo a proč jsou studentský text a P7a je projde se skillem `atlas-psani`. Smrt v Canterbury: SEP místo smrti neříká výslovně; je obecně známé (zemřel jako arcibiskup na Zelený čtvrtek 1109), P7a ho potvrdí v Britannice.

### Nová místa (`mista.yaml`, P7a; souřadnice přibližné, P7a je ověří ve Wikidatech)

```yaml
- { id: aosta, nazev: Aosta, kde: "v Aostě", dnes: "Aosta, Itálie", souradnice: [7.32, 45.74] }
- { id: bec, nazev: Bec, kde: "v Becu", dnes: "Le Bec-Hellouin, Francie", souradnice: [0.72, 49.23] }
- { id: canterbury, nazev: Canterbury, kde: "v Canterbury", dnes: "Canterbury, Anglie", souradnice: [1.08, 51.28] }
- { id: lyon, nazev: Lyon, kde: "v Lyonu", dnes: "Lyon, Francie", souradnice: [4.83, 45.76] }
```

### Scéna v Becu (cesta, krok 1; profil kratší s odkazem)

**Co říká Anselm sám** (Proslogion, předmluva; latinsky celé čteno): po Monologionu, který byl „spletený z řetězu mnoha argumentů“, začal hledat, „jestli by se nedal najít jediný argument, který by k důkazu nepotřeboval nic než sám sebe“. Myšlenka mu chvíli zdála na dosah, chvíli „úplně unikala z dohledu mysli“. Zoufal a chtěl hledání vzdát. Když ji ale chtěl ze sebe vyhnat, aby mu nebránila v jiné práci, „začala se mi vnucovat tím neodbytněji, čím víc jsem nechtěl a bránil se“. Jednoho dne, unavený tím bojem, se mu „v samém zápase myšlenek“ nabídlo, o čem zoufal, „a horlivě jsem objal myšlenku, kterou jsem úzkostně odháněl“. Knížku nazval nejdřív „Víra hledající porozumění“ (*Fides quaerens intellectum*), na naléhání lyonského arcibiskupa Huga ji podepsal a přejmenoval na Proslogion, „oslovení“.

**Co přidává Eadmer** (Vita I, 19, Rolls Series s. 333–334; latinsky čteno): myšlenka mu „brala jídlo, pití a spánek“ a rušila ho při jitřních modlitbách; měl ji za „pokušení ďáblovo“. „A hle, jedné noci při nočních hodinkách mu Boží milostí zazářila v srdci“ a naplnila ho radostí. Hned ji napsal na tabulky a dal je jednomu z bratří do úschovy. Po několika dnech se tabulky nenašly. Napsal ji znovu na jiné tabulky; bratr je uložil u lůžka a ráno je našel rozházené na podlaze, vosk „sem a tam po kouskách“. Anselm vosk složil, text stěží přečetl a dal ho „ve jménu Páně“ přepsat na pergamen. Kdo tabulky vzal nebo shodil, Eadmer neříká (v dalších větách naznačuje ďábla; to do studentského textu nepatří).

**Doporučená formulace** (do 120 slov ke kroku 1 i s prvním činem nestačí; v cestě začne studentem, pravidlo 7):
> Vypráví se, že Anselm z Bece kvůli jedné myšlence přestal jíst a spát. Hledal jediný argument, který by sám stačil dokázat, že Bůh je. Chvíli ho měl na dosah, pak mu zase utekl. Chtěl ho zahnat jako pokušení. A pak mu jedné noci při modlitbách najednou došel.

Tabulky jsou silný detail pro profil („Kde se ten důkaz málem ztratil“) nebo pro atribut; v cestě by zdržovaly.

### Proslogion 2 až 4 (vlastní převody; latinsky celé čteno)

- **P1, konec:** „Nechci totiž porozumět, abych uvěřil, ale věřím, abych porozuměl.“ (*Neque enim quaero intelligere ut credam, sed credo ut intelligam.*) Navazuje na Izajáše 7, 9 ve starém latinském znění („nisi credideritis, non intelligetis“), které cituje i Augustin.
- **P2, důkaz:** „Věříme, že jsi něco, nad co nelze myslet nic většího.“ Pošetilec ze žalmu (Ž 14, 1 a 53, 2: „Říká si bloud v srdci: Bůh není“) tomu, když to slyší, rozumí, „a co rozumí, je v jeho rozumu“. Malíř má obraz v rozumu, než ho namaluje, ale nemyslí si, že už je. „A jistě to, nad co nelze myslet nic většího, nemůže být jen v rozumu. Kdyby totiž bylo jen v rozumu, dá se myslet, že je i ve skutečnosti, a to je víc.“ Pak by to, nad co nelze myslet nic většího, bylo něčím, nad co lze myslet větší. „Je tedy bez pochyby něco, nad co nelze myslet nic většího, v rozumu i ve skutečnosti.“
- **P3:** to „je tak opravdově, že nelze ani myslet, že by nebylo“: co nelze myslet jako nejsoucí, je větší než to, co lze. „A to jsi ty, Pane, Bože náš.“ Všechno ostatní lze myslet jako nejsoucí.
- **P4:** jak mohl pošetilec říct v srdci, co nelze myslet? Jinak se myslí slovo, které věc označuje, jinak věc sama, když jí rozumíme. „Děkuji ti, dobrý Pane, že co jsem dřív věřil z tvého daru, tomu teď z tvého osvícení rozumím tak, že i kdybych nechtěl věřit, že jsi, nemohl bych tomu nerozumět.“

**Výklad pro Slož argument** (SEP, 2.2 a 2.4): klasické čtení (Gaunilo, Tomáš, většina učebnic) stojí na premise, že být ve skutečnosti je „víc“ než být jen v rozumu. Williams v SEP ukazuje, že Anselm sám v odpovědi Gaunilovi tuhle obecnou premisu nepotřebuje a staví na P3: co nelze myslet jako nejsoucí. Slož argument podá klasické čtení (to je to, co Gaunilo a Tomáš napadají); Anselmova obrana v Najdi slabé místo a v odpovědi na ostrov ukáže, že on sám to myslel jinak.

### „Víra hledající porozumění“

Doložená fráze je původní název Proslogionu (předmluva, viz výše); Anselm ji sám vysvětluje jako postoj toho, „kdo se snaží pozvednout mysl k nazírání Boha a hledá porozumění tomu, co věří“ (*quaerentis intelligere quod credit*). **Doporučená formulace:** „Své knížce dal nejdřív název Víra hledající porozumění.“ Neříkat, že je to Anselmovo „heslo“ nebo „motto“ (SEP to tak nazývá, ale je to výklad).

### Vztahy (`vztahy.yaml`, P7a)

```yaml
- { od: augustin, k: anselm, typ: vliv-textem, poznamka: "v předmluvě Monologionu píše, že nic neřekl proti Augustinovi", zdroj: iep-anselm }
- { od: boethius, k: anselm, typ: vliv-textem, poznamka: "Boëthiovu logiku znal a cituje ho", zdroj: iep-anselm }
```

- **Augustin → Anselm:** IEP cituje předmluvu Monologionu: nic v díle „nesouhlasí se spisy katolických otců, a zvláště blaženého Augustina“; IEP: kromě Augustina a „v menší míře Boëthia“ se vlivy dají těžko určit. Pevné.
- **Boëthius → Anselm:** IEP: „Anselm Boëthia cituje, ale moc z něj nečerpá.“ Vztah je slabší; doporučuji ho do dat dát (Boëthius přijde se sloučením celku 12 a šipka k Anselmovi i k Tomášovi ukáže, že četli tutéž knihovnu), poznámku ale držet skromnou. Kdyby autor chtěl jen silné vztahy, tenhle vynechat.
- **Anselm → Tomáš (polemika):** oddíl c.

### Nové prameny (`zdroje.yaml`, P7a)

```yaml
  - { id: anselm-proslogion, druh: pramen, nazev: "Proslogion, předmluva a 1–4", autor: Anselm z Canterbury, dilo: "Proslogion, latinsky (The Latin Library)", url: "https://www.thelatinlibrary.com/anselmproslogion.html", overeno: 2026-12-10, poznamka: "Předmluva: jediný argument, myšlenka se vnucuje, název Fides quaerens intellectum, Hugo z Lyonu. 1: credo ut intelligam. 2: aliquid quo nihil maius cogitari possit, malíř. 3: nelze myslet, že by nebyl. 4: i kdybych nechtěl věřit. Převody vlastní; česky L. Karfíková (Kalich 1990), nečteno." }
  - { id: anselm-gaunilo, druh: pramen, nazev: "Gaunilo, Za pošetilce 6, a Anselmova odpověď 1, 3 a 5", autor: "Gaunilo z Marmoutier; Anselm z Canterbury", dilo: "Liber pro insipiente; Responsio, latinsky PL 158 (Documenta Catholica Omnia), angl. S. N. Deane 1903 (Fordham)", url: "https://sourcebooks.fordham.edu/basis/anselm-gaunilo.asp", overeno: 2026-12-10, poznamka: "Oddíl b podkladů celku 13." }
  - { id: eadmer-rule, druh: pramen, nazev: "Vita Anselmi I, 19", autor: Eadmer, dilo: "De vita et conversatione Anselmi, ed. M. Rule, Rolls Series 81 (1884), s. 333–334 (Internet Archive)", url: "https://archive.org/details/eadmerihistoria00eadmgoog", overeno: 2026-12-10, poznamka: "Myšlenka bere jídlo i spánek, pokušení, noc při nočních hodinkách, dvoje tabulky, vosk na podlaze, pergamen; Anselm děkuje kritikovi a chce odpověď opisovat s knížkou. Předmluva vydavatele s. lxvi: 1104 Lyon u arcibiskupa Huga." }
  # sep-anselm UŽ JE v zdroje.yaml (2. 12. 2026, popisek Anglie): P7a jen doplní poznámku, nový záznam nevzniká
  - { id: sep-anselm, druh: encyklopedie, nazev: "Saint Anselm", autor: "Thomas Williams", dilo: Stanford Encyclopedia of Philosophy, url: "https://plato.stanford.edu/entries/anselm/", overeno: 2026-12-10, poznamka: "Rev. 16. 7. 2023, četl jsem text hesla. 1033 u Aosty; ve 23 odešel, 1059 Normandie, 1060 novic v Becu, 1063 převor, 1078 opat; Monologion 1075–76, Proslogion 1077–78; 1093 Canterbury; 1097 Řím bez svolení, král ho nepustil zpět; 1100 návrat; exil 1103–1107; † 21. 4. 1109. 2.4: Anselm v odpovědi Gaunilovi odmítá jeho čtení argumentu." }
  - { id: iep-anselm, druh: encyklopedie, nazev: "Anselm of Canterbury", autor: "Gregory B. Sadler", dilo: Internet Encyclopedia of Philosophy, url: "https://iep.utm.edu/anselm/", overeno: 2026-12-10, poznamka: "Místní opat ho jako mladého odmítl; vlivy: Augustin (předmluva Monologionu), méně Boëthius; Gaunilo mnich z Marmoutier." }
```

## b) Gaunilo a Anselmova odpověď · hotovo

### Za pošetilce 6: ztracený ostrov (vlastní převod; latinsky PL 158 celé čteno)

> Říká se, že kdesi v oceánu je ostrov, kterému někteří říkají Ztracený, protože je těžké, nebo spíš nemožné najít, co není. Vypráví se o něm, že oplývá nevýslovným bohatstvím a lahůdkami ještě víc, než se povídá o Ostrovech blažených. Nikomu nepatří, nikdo na něm nežije, a přesto ve všem předčí všechny země, kde žijí lidé.
> Kdyby mi to někdo řekl, snadno bych mu porozuměl; není na tom nic těžkého. Ale kdyby pak dodal, jako by z toho plynulo: „Už nemůžeš pochybovat, že ten ostrov, lepší než všechny země, opravdu někde je, když nepochybuješ, že je v tvém rozumu. A protože je lepší být nejen v rozumu, ale i ve skutečnosti, musí být. Kdyby nebyl, byla by lepší každá země, která skutečně je, a ten ostrov, o kterém víš, že je lepší, by lepší nebyl“ –
> kdyby mi tímhle chtěl dokázat, že ten ostrov opravdu je, buď bych si myslel, že žertuje, nebo nevím, koho mám mít za většího hlupáka: sebe, kdybych mu to uznal, nebo jeho, kdyby si myslel, že to dokázal.

Gaunilo hned dodá, co by po něm chtěl: nejdřív ukázat, že ta výjimečnost ostrova opravdu je, a ne jen jako něco nejistého v mém rozumu. Celá kniha je psaná „za pošetilce“, tedy hlasem toho, kdo říká „Bůh není“; Gaunilo sám byl mnich a věřící (Anselm o něm v odpovědi: „ne pošetilec, ale katolík, který mluví za pošetilce“).

**Citát pro atlas** (Slož argument 2 a stránka otázky 9 ho nemusí mít; stačí jedno místo): „Buď bych si myslel, že žertuje, nebo nevím, koho mám mít za většího hlupáka: sebe, kdybych mu to uznal, nebo jeho.“ Gaunilo, Za pošetilce 6; vlastní převod. Gaunilo není v datech a nepřibude (plán): citát v bloku s `bezOsoby`.

### Anselmova odpověď (vlastní převody; latinsky PL 158 čteno 1, 3 a 5)

1. **Kapitola 3, sázka:** „Říkám s důvěrou: když mi někdo najde cokoli, ať je to ve skutečnosti, nebo jen v myšlení, kromě toho, nad co nelze myslet nic většího, na co by se dal použít postup mé úvahy, najdu to a dám mu ten ztracený ostrov, aby se už neztratil.“ Hned vysvětlí proč: kdyby šlo myslet, že to, nad co nelze myslet nic většího, není, šlo by myslet, že má začátek a konec. To ale nejde.
2. **Kapitola 5, rozdíl ve slovech:** Gaunilo prý opakuje jeho důkaz se slovy „větší (lepší) než všechno“. Anselm ale napsal „to, nad co nelze myslet nic většího“. U „lepšího než všechny země“ se nedá stejně snadno dokázat, že ho nelze myslet jako nejsoucí: dá se myslet ostrov lepší než všechny skutečné země, a přesto takový, že by nemusel být. Proto mu Gaunilo „nespravedlivě vytýká, co neřekl“.
3. **Kapitola 1, jádro:** co lze aspoň myslet jako jsoucí a nelze to myslet jako nejsoucí s počátkem, to musí být. Všechno, co má části, začátek nebo konec, lze myslet jako nejsoucí.

**Abychom ostrov nepostavili slabší, než je:** Gaunilo netvrdí, že Anselmův závěr je nepravdivý, ale že stejný postup dokáže i nesmysl, a tedy že postup sám je vadný. To je silná námitka a dnes se jí říká parodie argumentu. Anselm odpovídá, že postup nejde na nic jiného použít, protože jen u jediné věci nelze myslet, že by nebyla: ostrov je věc z částí, s počátkem, a i ten nejlepší ostrov lze myslet jako neexistující. Spor tedy není o ostrově, ale o tom, jestli premisa „nelze myslet jako nejsoucí“ platí právě o jedné věci.

**Kde je slabší verze:** moderní výklady (i SEP 2.3) říkají „ostrov, nad který nelze myslet větší“. Gaunilo napsal „lepší než všechny země“, a právě toho se Anselm v kapitole 5 chytí. **Doporučení pro Slož argument 2:** postavit ostrov s přesně vyměněnými slovy („ostrov, nad který nelze myslet nic lepšího“), protože blok má ukázat, že struktura je stejná, a to je síla Gaunilovy námitky; v zpětné vazbě ale říct, že Gaunilo sám napsal „lepší než všechny země“ a že Anselm odpověděl právě na rozdíl ve slovech. Tak dostanou nejsilnější verzi oba.

**Eadmer** (I, 19): Anselm se z kritiky „zaradoval“, poděkoval kritikovi, odpověď připojil a přál si, aby ji opisovači psali na konec knížky spolu s kritikou. Doloženo i v PL 158 (úvod k odpovědi: odpovídá „katolíkovi, který mluví za pošetilce“). **Doporučená formulace:** „Anselm se neurazil. Kritikovi poděkoval a chtěl, aby se jeho námitka opisovala spolu s důkazem.“ Silná věta pro čtení očima věřícího i nevěřícího (oddíl l).

### Citáty pro `zdroje.yaml` (P7a a P8; nejvýš dvakrát v celku)

| id (návrh) | Znění v atlasu | Místo | Kde v celku |
| --- | --- | --- | --- |
| proslogion-predmluva | „Začal jsem v sobě hledat, jestli by se nedal najít jediný argument, který by k důkazu nepotřeboval nic než sám sebe.“ | Proslogion, předmluva | cesta krok 1, profil |
| proslogion-1-credo | „Nechci totiž porozumět, abych uvěřil, ale věřím, abych porozuměl.“ | Proslogion 1 | profil, Kdo to řekl? |
| proslogion-2 | „Kdyby to totiž bylo jen v rozumu, dá se myslet, že je to i ve skutečnosti, a to je víc.“ | Proslogion 2 | Slož argument 1 (zpětná vazba) |
| proslogion-4 | „Co jsem dřív věřil z tvého daru, tomu teď z tvého osvícení rozumím tak, že i kdybych nechtěl věřit, že jsi, nemohl bych tomu nerozumět.“ | Proslogion 4 | hlas na otázce 9 |
| gaunilo-6 | viz výše | Za pošetilce 6 | cesta krok 3 (`bezOsoby`) |
| responsio-3 | „Dám mu ten ztracený ostrov, aby se už neztratil.“ (s celou větou před ní) | Odpověď Gaunilovi 3 | Najdi slabé místo, kdo stojí s premisou |

Všechny `preklad: { druh: vlastni, podle: "latinský text … a anglický překlad S. N. Deana" }`.
