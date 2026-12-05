# Revize celku 11 „Proč dělám, co nechci?“

4. 12. 2026 · R · skill `atlas-revize` · větev `celek-11`

**Verdikt: po opravách.** Celek drží pohromadě: video, úryvek, benzinka a propiska se točí kolem jedné otázky, Spor dává Epiktétovi tři skutečné argumenty včetně odpovědi na rozdělenou vůli, citlivá otázka v kroku 3 se nic neukládá a zpětné vazby nikoho nesoudí. Portrét je jeden příběh („chtěl, a nemohl“) a sedí s Vyznáními v každém detailu, který jsem proti prameni a podkladům čtl. Opravit je potřeba čtyři věci: aréna končí výkladem, který Augustin sám nedal (a přitom jeho skutečný výklad je ostřejší a pro Spor lepší), datace knihy O svobodné vůli dělá z citátu „mladého“ Augustina něco, co psal kněz pár let před Vyznáními, závěr cesty je zase „pravidlo“ jako všech jedenáct cest antiky (pravidlo pestrosti 9) a úvod cesty slibuje Augustinovu odpověď dřív, než student ve Sporu rozhodne.

## Co bylo ověřeno

- **Průchod jako student** na 390 a 1440 px ve světlém i tmavém režimu s odkrytím (`scripts/snimky-cesta.mjs`, 32 snímků v `Claude outputs/r/`), čtené po krocích: video a tip mezi částmi, oba Úryvky, benzinka a citlivá Volba, Řetěz, Spor se škálou a reflexí, aréna (Příběh, Kdo by to řekl?, Odkryj), propiska, Strany, Zkus to žít, Závěr s panelem Na začátku.
- **Mapa při čtení a nálada** (`scripts/snimky-mapa-cteni.mjs`): kapitoly na 390, 1100 a 1440 px, 1440 px ve tmavém režimu, série posunu přes hranici Kartága a Milána (`Claude outputs/r/mapa/`, `serie/`, montáže `m-1440.jpg`, `m-390-1100.jpg`). Místa přibývají s kapitolami, oblouky jdou za příběhem, na 1100 px mapa nepřekrývá sloupec, na telefonu lišta „04 Milán, 386“ a za koncem kapitol zmizí. Nálada: ve dne okraje tmavnou nejvíc v Miláně (0,86), v Ostii skoro čistý papír (0,06); v noci okraje rozjasní. Omezený pohyb a Klidný režim hlídají testy K3 (`mapa-pri-cteni.spec.ts`), snímky jsem k nim nepořizoval.
- **Místo a rok kapitol proti datům a podkladům:** Thagaste 370 (pobyt 370), Kartágo 373 (studium 371–374, Hortensius v devatenácti), Milán 384 a 386, Ostia 387 (podklady b, rozhodnutí 387 proti SEP 388), Hippo 410. Vše sedí.
- **Klávesnice:** `scripts/kontrola-fokus.mjs` na přehledu a osmi krocích cesty, portrétu, Středověku, Křesťanství a otázkách 4 a 8, na 390 a 1440 px. Na portrétu na 1440 px hlásil skript 63 prvků „pod nalada-okraj“: vrstva okrajů nálady je přes celé okno, ale má `pointer-events: none`, takže nic nezakrývá. Skript teď takové vrstvy přeskakuje; po opravě všech 28 kombinací bez nálezu.
- **Prameny proti podkladům:** portrét kapitolu po kapitole proti podkladům b, c a l (Thagaste a Madaura, parta a chlubení, hrušky, Hortensius, „ale ještě ne“, manichejci a biskup se slzami, přístav a kaple, Ambrož, žebrák, nevěsta a žena poslaná do Afriky, platonici, Simplicianus a Victorinus, Ponticianus a Trevír, zahrada, fíkovník, dětský hlas, křest 387, Ostia a Monika, kněz 391, Boží obec, Possidius a Plótínova věta, smrt 430). Cesta proti oddílům d, e, g a i, Křesťanství proti `docs/podklady/krestanstvi.md`. Dataci knihy O svobodné vůli jsem dohledal znovu (nález 2).
- **Citáty nejvýš dvakrát:** II, 9, 17 (video, portrét), VIII, 11, 25 (hlas na otázce 4, Kdo by to řekl?), Boží obec XIV, 28 (portrét, hlas na otázce 8), ostatní jednou. Drží.
- **Čas cesty:** `slova-cesta.mjs` 2754 slov, 18,4 + 7,8 = 26,2 minuty; štítek 26 sedí. Nejdelší je krok 5 (606 slov včetně Sporu).
- **Kurikulum:** sedm otázek v listu pro učitele a v podkladech i proti cestě. Jádro (kroky 1–3) se do hodiny vejde, otázka 3 „s někým“ má tři podoby, otázka 7 (zdroj) je opravdu ve hře: krok 2 hledá místo, kde se autor sám opraví. Výstup RVP „porovná řešení… v jednotlivých etapách“ drží Spor.
- **Pestrost:** 1 (devět druhů, hračka Řetěz, žádný formát víc než dvakrát), 2 (jiná kostra než cesta 33), 3 (Úryvek a Video nové), 5, 6, 7 (první čin je video), 8, 10, 12 (krok 3 vrací čtyři důvody z videa) drží. **Pravidlo 9 ne** (nález 3). Film: dvě části, mezi nimi otázka s tipy, pod každou Video slovy.
- **Student, kterého se krok 3 týká:** citlivá Volba se ptá na to, co dělal, ne co se mu stalo, má „Tohle si nechám pro sebe“ a nic neukládá; žádná zpětná vazba škodu nezlehčuje. Student, na kterém si parta „legraci“ vybila, nenajde v cestě větu, že se má smířit. **Student, který s Augustinem nesouhlasí,** má Epiktéta ve Sporu, v Kdo by to řekl? i ve Stranách.

## Opraveno rovnou

- Krok 8 (Strana D), Volba u benzinky (možnost D) a tip pod videem „Lákalo je, že se to nesmí“: „sám by ho zakázané nelákalo vůbec“ → „kdyby byl sám, zakázané by ho nelákalo vůbec“ (shoda: podmětem je „zakázané“).
- Krok 4, text pod Úryvkem: věta „z chtění touha, z touhy zvyk, ze zvyku nutnost“ stála hned po zpětné vazbě Úryvku, která říká totéž, a znovu ji opakuje Spor o krok dál. Teď: „Augustin ten řetěz popsal článek po článku. Nikdo cizí ho nespoutal: každý článek si přidal sám.“ (druhou větu hlídá `zustalo.test.ts` jako důvod kresby)
- Hlas Augustina na otázce 8: „Lidi podle něj nedělí to, jestli jsou Římané, nebo barbaři, ale co milují nejvíc“ opakoval skoro slovo od slova větu z kapitoly 06 portrétu s týmž citátem. Teď: „Lidi podle něj nerozděluje původ ani říše, ale to, co milují nejvíc:“.
- `scripts/kontrola-fokus.mjs`: pevné vrstvy s `pointer-events: none` nepočítá mezi lišty (planý poplach u okrajů nálady).
- `tests/e2e/mapa-pri-cteni.spec.ts`, axe na stupních nálady: průhlednost okrajů se četla jednou, zatímco ještě dobíhal přechod z Milána (v celém `npm test` spadlo 1440 px tmavě, při opakování dvakrát ze tří). Teď na ni test čeká (`expect.poll`); deset opakování bez pádu.

## Nálezy

### [důležité] Aréna končí výkladem, který Augustin nedal
- **Kde:** krok 6, text v Odkryj (`6-v-arene.mdx`), poslední věta: „Augustin by řekl, že právě tohle je ta rozdělená vůle: chtěl nechtít, a nechtěl celý.“
- **Co je špatně:** Augustin příteli v aréně (Alypius, Vyznání VI, 8, 13) dává vlastní výklad: byl odvážnější než silný, a tím slabší, že spoléhal na sebe, ne na Boha (*audacior quam valentior, eoque infirmior quo praesumpserat de se*). Cesta mu místo toho vkládá výklad z knihy VIII. Kontrolní seznam: spojovací věta nemá připisovat historické osobě myšlenku, kterou v prameni nemá.
- **Proč to vadí studentovi:** přijde o nejostřejší místo celku. Augustinův skutečný výklad míří přímo na Epiktétovu sázku z kroku 5: přítel spoléhal na vlastní souhlas, a právě proto padl. Spor by tu dostal opravdovou zkoušku, ne zopakování.
- **Oprava:** nejdřív v kroku O ověřit latinu VI, 8, 13 a zapsat ji do podkladů › e (řádek 7). Pak poslední větu nahradit: „Augustin to po letech vyložil po svém: přítel byl odvážnější, než byl silný. Spoléhal jen sám na sebe, a proto padl.“ Otázka pro studenta zůstane v Odkryj tak, jak je.

### [důležité] „Mladý Augustin“ z knihy O svobodné vůli psal jako kněz
- **Kde:** krok 5 („A přece jako mladý psal skoro jako on. Dva roky po zahradě v Miláně začal psát rozhovor o svobodné vůli a řekl v něm:“, „Biskup Augustin si odpověděl tak, jak by to mladý Augustin nenapsal“, „mladší Augustin proti staršímu“), krok 8 Strana „uprostřed“ („Jako mladý psal…“), scéna Sporu („Augustin si to jako mladý myslel taky“), list pro učitele („O svobodné vůli (od roku 388)“).
- **Co je špatně:** kniha I vznikla v Římě 388, knihy II a III až 391–395, kdy už byl Augustin knězem v Hippo (podklady › e, řádek 3: „dokončený snad až 395“; francouzský překlad i přehledy datují 388–395). Citát III, 3, 7 tedy nejspíš psal dva až šest let před Vyznáními, ne „jako mladý“. Oprava P8 (Po P8, Chronologie Sporu) to řeší jen napůl.
- **Proč to vadí studentovi:** obrat „mladší Augustin proti staršímu“ nese celý krok 5 a Stranu „uprostřed“. Učitel, který si dataci najde, ho bude muset opravovat.
- **Oprava:** krok 5: „Augustin Epiktéta znal jen z jedné knihy, kde o něm vyprávěl jiný autor. A přece psal skoro jako on. Po zahradě v Miláně začal psát rozhovor o svobodné vůli, dopsal ho až jako kněz v Hippo, a stojí v něm:“; „Biskup Augustin si odpověděl jinak než v té knize:“; poslední věta: „Jeden člověk tu stojí proti druhému a Augustin proti vlastní knize.“ Scéna Sporu: „Augustin to sám napsal taky.“ Strana „uprostřed“: „V knize O svobodné vůli psal, že nic není tolik v naší moci jako vůle. Ve Vyznáních popsal, jak ji neudržel.“ List: „(388 až asi 395)“.

### [důležité] Závěr cesty je zase pravidlo
- **Kde:** krok 8, `<ZaverCesty otazka="Kdy s partou nejdeš a jak to řekneš? Napiš svoje pravidlo.">`, mezititulek „Než napíšeš pravidlo“, poslední odstavec („Napiš k pravidlu i větu…“), Návrat `cesta10-navrat` (`po.ano`, `po.upravim`).
- **Co je špatně:** všech jedenáct hotových cest končí „Napiš svoje pravidlo.“ Pravidlo pestrosti 9 (od celku 11) chce pokaždé jinou formu a podklady › i navrhly pro cestu 10 „větu na odchod“ (věta pro partu ještě nebyla). Cesta se ten tvar sama jmenuje (krok 8 „Věta na odchod“), závěr ho ale schová pod pravidlo.
- **Proč to vadí studentovi:** dvanáctý stejný konec se čte jako formulář. Věta, kterou řekne partě, je přitom to nejpraktičtější, co si z cesty odnese (kontrola kurikula, otázka 1).
- **Oprava:** `otazka="Parta řekne „Pojďme!“ a ty nechceš. Jakou větou odejdeš?"`; mezititulek „Než napíšeš svou větu“; poslední odstavec „… Napiš větu, kterou řekneš, až parta řekne „Pojďme!“ a ty nechceš.“; Návrat `ano: Co ti tvoje věta v tu chvíli radí napsat?`, `upravim: Co na ní změníš, když tu nejde o cizí škodu, ale o to, co řekneš doma?`. Ověřit, jestli `ZaverCesty` nebo deník někde neříkají „pravidlo“ napevno (popisek „vedle svého pravidla“ v Kam tě cesta dovedla?), a upravit i ten.

### [důležité] Úvod cesty prozradí, kdo má ve Sporu pravdu
- **Kde:** přehled cesty (`proc-delam-co-nechci.mdx`): „Na konci budeš vědět, proč se vůle umí rozdělit…“
- **Co je špatně:** že se vůle umí rozdělit, je Augustinova strana Sporu z kroku 5. Epiktétos tvrdí, že nejde o rozdělenou vůli, ale o nejasný úsudek.
- **Proč to vadí studentovi:** kdo se ve Sporu přikloní k Epiktétovi, ví od úvodu, že odpověděl „špatně“. Atlas tlačí k Augustinovi dřív, než student uslyší obě strany.
- **Oprava:** „Na konci se rozhodneš, jestli máš vlastní vůli v moci, a budeš mít větu, se kterou se dá odejít.“ (S nálezem 3 sedí i „věta“.)

### [drobné] Augustin stojí u šesti z jedenácti odpovědí ve Stranách
- **Kde:** krok 8: benzinka B, C, D; Spor „augustin“ a „uprostřed“; propiska „upustím“ a „řeknu“.
- **Co je špatně:** u „Řeknu jí předem, co se chystá“ podporuje studenta věta o „lačnosti po cizí škodě“, která o tom, komu to říct, nic neříká; u „uprostřed“ je Augustin podruhé v témže oddílu.
- **Proč to vadí studentovi:** kdo zvolil „řeknu“, dostane spojence jen naoko. Celek mluví hlavně jedním hlasem.
- **Oprava:** „řeknu“: „Jestli to učitelce řekneš předem, myslíš na toho, na koho by škoda dopadla. Na ni myslel i Augustin, když ještě po třiceti letech nazval tu noční zábavu lačností po cizí škodě.“ „Uprostřed“ podle nálezu 2.

### [drobné] Lišta Mapy při čtení na telefonu leží přes řádek textu
- **Kde:** portrét na 390 px (`Claude outputs/r/mapa/390-light-zahrada.png`).
- **Co je špatně:** lišta „04 Milán, 386“ visí nad spodní lištou uprostřed řádku a slova vlevo a vpravo od ní jsou useknutá („protože ch… yznal“).
- **Proč to vadí studentovi:** čte po řádcích dolů a poslední čtený řádek je vždycky přerušený; po posunu ho uvidí, takže to nebrání čtení, jen ruší.
- **Oprava:** pod lištu dát pás papíru na celou šířku (stejně jako spodní lišta), nebo lištu přimknout ke spodní liště bez mezery. Rozhodnutí 3 po K3 platí dál.

### [drobné] Krok 5 je nejdelší a bez mezititulku
- **Kde:** krok 5, 606 slov včetně Sporu.
- **Co je špatně:** tři citáty, zahrada odkazem a Spor jdou za sebou bez předělu.
- **Proč to vadí studentovi:** unavený student přestane číst před Sporem, tedy před tím hlavním.
- **Oprava:** mezititulek „Ruka poslechne, vůle ne“ před odstavec „Proč ruka poslechne hned…“ (nebo nic: délka sama nález není, autor nekrátí).

### [drobné] Test „mapa s koncem kapitol odjede“ občas spadne
- **Kde:** `tests/e2e/mapa-pri-cteni.spec.ts:116` (notebook: mapa stojí vedle sloupce a s koncem kapitol odjede).
- **Co je špatně:** při `--repeat-each 5` spadl jednou z pěti: mapa byla ještě na 379 px místo nejvýš 201 px, tedy test měřil dřív, než lepkavá mapa po posunu dojela.
- **Proč to vadí studentovi:** nevadí, vadí kontrolám: náhodný pád v `npm test` zdrží každý další krok.
- **Oprava:** měřit polohu mapy v `expect.poll` (jako u průhlednosti okrajů), ne jednou po posunu.

## Co by šlo jinak

- **Pelagius** je jen v listu pro učitele. Kdyby se celek vracel, je to přirozený třetí hlas ke Spor (člověk dobro zvládne sám), ale patří spíš do celku, který otevře spor o milost.
- **Volba v přístavu** (portrét, kapitola 02) má u Augustinovy možnosti zpětnou vazbu „Kdo tu lež zaplatí, ty, nebo ona?“; Augustin sám tu lež nazývá lží a za matčiny slzy se kaje (V, 8, 15). Sedí, jen o tom vím.
