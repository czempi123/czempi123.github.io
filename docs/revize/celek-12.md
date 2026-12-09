# Revize celku 12 „Kde je štěstí, když o všechno přijdu?“

9. 12. 2026 · R · skilly `atlas-revize` a `atlas-psani` · větev `celek-12`

**Verdikt: po opravách.** Cesta drží historicky i argumentačně: všechny repliky Filozofie a Štěstěny v Dialozích jsou z `zdroje.yaml` (jedna chyběla, doplněna), Aristotelés dostal ve Sporu svůj nejsilnější argument a citlivá místa z podkladů › g jsou ošetřená (krok 6 bez pole a bez ukládání, útočnice místo vlastní ztráty). Zbývá jeden důležitý nález v celku: student, který věří v nový začátek, v kroku 7 nenajde zastánce a dostane protiargument. Šest Dialogů nenudí, protože každý dělá jinou práci; doporučuji je nechat jako výjimku z pravidla pestrosti 1.

## Co bylo ověřeno

- **Průchod jako student na 390 px** se světlým i tmavým režimem, s odkrytím i bez (`scripts/snimky-cesta.mjs`, `Claude outputs/snimky/r12/`, 14 listů). Text dává smysl i bez odkrytí: každý Dialog má před sebou otázku a po sobě odstavec, který na ni navazuje.
- **Klávesnice:** `scripts/kontrola-fokus.mjs` na přehledu, sedmi krocích, otázkách 10 a 3 a profilech Boëthia a Hildegardy, 390 a 1440 px: 24 stránek bez nálezu. Skutečným tabulátorem a Enterem prošly všechny Dialogy kroků 1–4; fokus po volbě skočí na novou repliku (čtečka ji přečte). Volba v Dialogu funguje i před hydratací ostrova (klik se zachytí).
- **Osa hlasů na 390 px** (otázka 10 a otázka 3, oba režimy, `osa-*.png`): značky, popisky a mince se nepřekrývají; „200 př. n. l.“ i „300 př. n. l.“ stojí v horním patře nad „1 n. l.“, zlom osy má popisek „asi 850 let“ / „asi 1500 let“.
- **Citáty proti zdrojům:** skript projde každou repliku s polem `misto` v blocích `cesta12-*` a hledá ji v `zdroje.yaml`. Osm z devíti sedělo; „Jakou křivdu jsem ti udělala? Které tvé statky jsem ti vzala?“ (II, 2) v datech chyběla, i když ji podklady mají (č. 15). Doplněna jako `utecha-ii-2-krivda`.
- **Citát nejvýš dvakrát v celku:** `de-musica-i-1` (profil + otázka 10), `utecha-ii-4-byval-stastny` (profil + krok 6), `hildegarda-dopis-221c` (profil úvod velký + otázka 10; profil ho má jednou jako citát a podruhé jen odkazem v úvodu), `utecha-i-5-knihovna` (profil dvakrát, úvod a kapitola). Strop drží.
- **Čas cesty:** 2 041 slov, 22,1 minuty; štítek sedí.
- **Testy:** po opravách `vitest` (1 900), sestavení, `cesta12`, `otazka10`, `otazka`, `navrat` (49); celé `npm test` po čtvrtinách.

## Opraveno rovnou

- **Krok 4:** „Štěstěna by se tomu nejspíš zasmála. Vězni… řekla:“ připisovala Štěstěně citát II, 1, který říká Filozofie (podklady č. 14), a vymýšlela jí reakci. Nově „Kolo v kresbě jde zastavit, Štěstěnino ne. Vězni, který chtěl mít dobré časy navždy, to Filozofie řekla rovnou:“.
- **Krok 4, úvod:** přidána věta „Odpovídáš jí zase za vězně.“ Bez ní není jasné, za koho student Štěstěně odpovídá.
- **Spor:** „bez přátel a prostředků se šťastně žít nedá“ → „…nedá, nebo aspoň ne snadno“ (EN I, 8, 1099a31–b2, podklady › d). „Osm set let“ → „víc než osm set let“ ve Sporu i v Kde jsme kroku 5 (330 př. n. l. až 524 je asi 850 let).
- **Krok 3, „Lidi, kteří mě mají rádi“:** „Lidi, kteří tě mají rádi, ti Štěstěna nevzala“ by student, který právě někoho ztratil, četl jako popření své ztráty. Nově „Lásku, kterou k nim máš a oni k tobě, Štěstěna nerozdává a nebere.“ (Stejná věta v dílně `dilna-dialog` zůstává, je to ukázka bloku.)
- **Krok 3, „Nevím“:** pochvala na úvod „Poctivá odpověď.“ → „Nevadí. Budeme hledat spolu.“
- **Krok 4, „Lidi, které mám rád“:** úvodní hodnocení „Tuhle odpověď jsem nečekala, a není špatná.“ škrtnuto; nově „Lásku k nim máš v sobě, i když se kolo točí. Tu ti Štěstěna nevezme.“
- **Krok 7, „Nevím“:** „Poprvé přišla odpověď hned“ neplatilo pro studenta, který v kroku 3 taky odpověděl „Nevím“. Nově „Pak víš o té otázce víc než na začátku. Je těžší, než vypadala.“
- **Otázka 10, Boëthius:** „učebnici, ze které se ji pak učil celý středověk“ → „…učily středověké školy“ (podklady › f: učebnice quadrivia; „celý středověk“ přeháněl).
- **Otázka 3, Boëthius:** „na tom nezáleží“ zlehčovalo hlas, který student čte vedle Epikúra; nově „jim nic nebere“ (II, 7 mluví o slávě, která nic nepřidá ani nevezme).

## Nálezy

### [důležité] Krok 7: student, který věří v nový začátek, nenajde zastánce
- **Kde:** krok 7, oddíl Útočnice (`cesta12-utocnice` a text kroku 7), odstavce ke čtyřem možnostem.
- **Co je špatně:** Boëthius stojí u dvou možností ze čtyř a u „uprostřed“ („je s tebou Boëthius sám“). Možnost „Šance začít něco jiného“ nemá zastánce a text na ni odpovídá protiargumentem: „Jen to nové bude zase stát na něčem, o co jde přijít.“
- **Proč to vadí studentovi:** student, který po ztrátě začal znovu (jiný sport, jiná škola), čte, že se mýlí, a nikdo z myslitelů celku mu nedá za pravdu. Cesta pak končí jedním hlasem, i když každá věta zvlášť obstojí.
- **Oprava:** u možnosti D dát za zastánce Aristotela a protiargument škrtnout:
  > Jestli jí zůstala šance začít něco jiného, stojí s tebou Aristotelés. Dobrý člověk podle něj udělá z toho, co mu zbylo, to nejlepší, jako vojevůdce s vojskem, které má, nebo švec s kůží, kterou dostal.

  Opora: EN I, 10, 1101a1–6. V podkladech › d je místo jen jako parafráze (1101a6–8 o Priamovi); citát s překladem do `zdroje.yaml` a doplnění podkladů ověřit v kroku O (`atlas-overeni`). Odpovídající `zastanci` u možnosti D v `cesta12-utocnice.yaml` a zpětná vazba bez „zase stát na něčem“.

### [důležité] Pravidlo pestrosti 1: Dialog šestkrát
- **Kde:** kroky 1, 2, 3, 4 (dvakrát) a 7.
- **Co je špatně:** pravidlo říká nejvýš dvakrát. Dialog nese celou knihu (rozhovor vězně s Filozofií), takže je to záměr (Co rozhodnout po P8, bod 1).
- **Proč to vadí studentovi:** nevadí, pokud se Dialogy liší. Ve snímcích se liší: diagnóza, výpověď, lékařská otázka, Štěstěna jiným hlasem, otázka „Co ti nikdo nevezme?“ a návrat k otázce z kroku 3. Mezi nimi stojí Kolo (krok 4), Spor (krok 5) a Volba bez ukládání (krok 6). Únava hrozí jen ve čtyřech Dialozích za sebou v krocích 1–4 při jedné hodině.
- **Oprava:** schválit výjimku zápisem do `docs/rozhodnuti.md` („Dialog smí nést celou cestu, když cesta vypráví rozhovor z pramene; mezi Dialogy aspoň dva jiné bloky“). Pravidlo 1 v `skills/atlas-cesta/references/aktivity.md` doplnit o tuto výjimku. Text se nemění.

### [drobné] Krok 3: návrat Filozofie po „Někdo, koho mají druzí rádi“
- **Kde:** `cesta12-clovek.yaml`, `navrat` po volbě („Tvá nemoc má jméno. Zapomněl jsi, co jsi. Proto si myslíš, že tě okradli a vyhnali.“).
- **Co je špatně:** návrat zazní i po odpovědi, které Filozofie právě řekla „To je blíž, než si myslíš“. A věta „si myslíš, že tě okradli“ může student, kterému někdo opravdu ublížil, číst jako „jen si to myslíš“.
- **Proč to vadí studentovi:** v kroku 2 slyšel „Křivdu ti neberu“; tady to zní opačně.
- **Oprava:** „Tvá nemoc má jméno. Zapomněl jsi, co jsi. Proto si myslíš, že ti se vším vzali i tebe.“ Diagnóza z I, 6 zůstává (podklady č. 12: „quid ipse sis nosse desisti“), křivda ne.

### [drobné] Profil Boëthia, Myšlenka 1 opakuje Spor
- **Kde:** `boethius.mdx`, Myšlenka 1, a `cesta12-spor.yaml`, argument 3 (lámaný kolem, `etika-1153b`).
- **Co je špatně:** stejný Aristotelův protiargument se stejným obrazem na dvou místech celku.
- **Proč to vadí studentovi:** kdo jde z cesty do profilu, čte totéž podruhé.
- **Oprava:** v Myšlence 1 nechat Aristotela jen jednou větou s odkazem na krok 5 („Aristotelés mu odporuje; jak, najdeš v cestě, krok Poslední zápas.“), nebo použít v profilu místo `etika-1153b` citát `etika-1100b` (krása, která prosvítá), který cesta nemá.

### [drobné] Profil Boëthia, kapitola 02: plán přeložit celého Aristotela
- **Kde:** `boethius.mdx`, kapitola 02, a krok 5, první věta.
- **Co je špatně:** latinské místo, kde Boëthius plán ohlašuje (komentář k Peri hermeneias II), je v `docs/podklady/k-overeni.md` (#3) zatím bez ověřeného znění. Tvrzení samo je v literatuře běžné (SEP).
- **Proč to vadí studentovi:** nevadí, jde o úplnost podkladů.
- **Oprava:** v kroku O doplnit do podkladů › a znění a místo (In Peri hermeneias II, 2, 79–80 Meiser) a položku v `k-overeni.md` uzavřít.

## Kontrola kurikula (sedm otázek)

1. **Co si odnese do života:** otázku, na čem stojí, a rozlišení, co se dá vzít a co ne. Ano (krok 6 a 7).
2. **Kompetence:** sociální a personální (co zbude po ztrátě), komunikativní (Dialog ve dvojici, Do hodiny), k řešení problémů (Spor). Sedí s `ucitel/celek-12.md`.
3. **Něco s druhými:** Do hodiny, dvojice vedou rozhovor nad útočnicí. Ano.
4. **Začátek a konec:** krok 3 a krok 7 s panelem „Na začátku a teď“. Ano.
5. **Jádro a rozšíření:** jádro kroky 1–4 (45 minut), rozšíření 5–7. Ano.
6. **Výstup RVP G** (Člověk ve společnosti): porovná řešení základních filozofických otázek v jednotlivých etapách (Spor Aristotela a Boëthia, otázka 3). Ano.
7. **Práce s pramenem:** Dialogy citují Útěchu, Spor EN. Ano.

## Pravidla pestrosti proti cestám 8, 10 a 33

- **Úvody:** cesta 12 začíná výčtem („Místo v týmu, úspěch…“), cesta 33 otázkou, cesta 10 scénou, cesta 8 rozlišením strachů. Nic se neopakuje potřetí.
- **První věty kroků:** krok 6 začíná „Představ si“, jinde scéna, otázka nebo navázání. V pořádku.
- **Názvy kroků:** žádný „Kdo je na tvé straně“ (ten mají 8 a 33). Dobře.
- **Závěr:** jediná cesta se závěrem „odpověz podruhé“ (pravidlo 9 drží). Poslední krok má mezititulky (Útočnice, Kdo má pravdu, Podruhé); na telefonu jsou to asi tři obrazovky, pravidlo 10 tedy drží jen volně.
- **Pravidlo 12** (totéž znovu po výkladu): krok 7 se vrací k otázce kroku 3. Drží.
- **Pravidlo 1:** porušené Dialogem, viz nález výše.
