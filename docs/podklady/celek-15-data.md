# Podklady: celek 15, část 2: bloky, hlasy a data

Ověřeno 13. 12. 2026 (P6 větve `celek-15`). Osoby, příběhy a citáty: `docs/podklady/celek-15.md` (oddíly a až e, zkratky zdrojů tamtéž). Případy a návrhy stránek: `docs/podklady/celek-15-navrh.md` (j až p). Věty pro studenty jsou pracovní; píšou se se skillem `atlas-psani`.

## f) Porota v Kostnici: data bloku · hotovo

Blok Porota (K1) dostane data v tomto tvaru; P8 je přepíše do studentského jazyka. Každé svědectví má mluvčího, krátké znění, pramen a sílu argumentu (pro zpětnou vazbu „co tě přesvědčilo“). Mluvčí popisujeme rolí, ne jménem (styl, pravidlo 6). Pořadí: žaloba a obhajoba se střídají, aby student mohl měnit hlas po každém svědectví.

```yaml
porota:
  id: kostnice
  otazka: "Má Hus odvolat?"   # hlasuje se o tom, co má udělat Hus, ne „vinen/nevinen“: student soudí rozhodnutí, ne člověka
  moznosti: [odvolat, neodvolat]
  svedectvi:
    - strana: zaloba
      kdo: "Kardinál, který vede slyšení"
      text: "Církev má tři papeže a tenhle koncil je jediná cesta, jak ji znovu spojit. Kdo jeho slovo nepřijme, rozkládá ji dál."
      pramen: "Britannica, Council of Constance (schizma, Sacrosancta)"
    - strana: obhajoba
      kdo: "Hus"
      text: "Polovinu článků jsem nikdy neučil, vypověděli je křiví svědci. Když je odvolám, přiznám se k něčemu, co není pravda. To je křivá přísaha."
      pramen: "Hus, prohlášení z 1. 7. 1415; list z poloviny června 1415"
    - strana: zaloba
      kdo: "Teolog koncilu"
      text: "Když si každý vyloží Písmo podle svého svědomí, kdo rozhodne spor? Proto má poslední slovo shromáždění celé církve, ne jeden kazatel."
      pramen: "dekret Sacrosancta podle Britanniky; postoj koncilu podle Mladoňovice (Lützow, s. 257)"
    - strana: obhajoba
      kdo: "Hus"
      text: "Ukažte mi z Písma, v čem se mýlím, a rád to odvolám. Ale nežádejte, abych prohlásil za omyl něco, co mi nikdo nevyvrátil."
      pramen: "Hus, list univerzitě 27. 6. 1415; prohlášení 1. 7. 1415"
    - strana: zaloba
      kdo: "Svědek z Prahy"
      text: "Hájil články Angličana Wyclifa, které církev odsoudila. Nechtěl jejich odsouzení schválit."
      pramen: "Mladoňovic (Lützow, s. 255–256); Britannica, Hus"
    - strana: obhajoba
      kdo: "Hus"
      text: "Nehájím Wyclifovy omyly. Jen jsem nemohl schválit odsouzení, dokud nikdo nevyložil důvody druhé strany."
      pramen: "Mladoňovic, slyšení 8. 6. 1415 (Lützow, s. 256)"
    - strana: zaloba
      kdo: "Král Zikmund"
      text: "I kdyby odvolal, nevěřte mu. Vrátí se do Čech a spor začne znovu, horší než dřív."
      pramen: "Mladoňovic, po slyšení 8. 6. 1415 (Lützow, s. 258–259); slyšeli to Husovi přátelé v sále"
    - strana: obhajoba
      kdo: "Hus"
      text: "Přišel jsem sám, dobrovolně, s královým glejtem, abych vysvětlil, co učím."
      pramen: "Britannica (glejt); Mladoňovic, 6. 7. 1415 (Lützow, s. 279)"
  vysledek: >-
    Hus neodvolal. 6. července 1415 ho koncil odsoudil jako zatvrzelého kacíře a ještě ten den ho upálili.
    O dva roky později týž koncil zvolil jediného papeže a rozkol skončil.
    V roce 1999 papež Jan Pavel II. vyjádřil hlubokou lítost nad Husovou krutou smrtí.
  proc: >-
    Koncil chápal slyšení tak, že obviněný odvolá a přijme trest. Hus čekal, že smí své učení vyložit a obhájit.
    Každý z nich bral vážně něco jiného: koncil jednotu církve, Hus pravdu, kterou nemůže zapřít.
  zastanci:   # „jak hlasovali jiní“: jen lidé z dat, s citátem, ne statistika
    odvolat: [augustin]     # Proti Faustovi XXII, 75: poslušnost řádu omlouvá toho, kdo slouží, když není jisté, že je rozkaz proti Božímu zákonu (oddíl j)
    neodvolat: [sokrates]   # Obrana 32c–d: odmítl zatknout Leónta ze Salamíny (znění ověří P8)
```

**Pozor při psaní:** Augustin jako „zastánce odvolat“ mluví o vojákovi a králi, ne o Husovi; věta musí říct „Augustin by se možná zeptal…“ nebo použít jeho myšlenku jako zastánce možnosti, ne jako soud o Husovi. Doporučuji zastánce v Porotě vynechat (stačí výsledek a proč) a dát je až do Volby současného případu (oddíl j), kde sedí přesně. Rozhodne K1 podle toho, jestli blok zastánce unese bez přeplnění.

**Co blok musí umět** (pro K1): hlas před prvním svědectvím a po každém (změnu hlasu ukázat jako stopu, ne jako chybu); svědectví po jednom, bez časovače; na konci výsledek, proč a „kdo by hlasoval jako ty“ (volitelné); uložení do deníku (`ukladat: true`, otázka Poroty je o Husovi, ne o studentovi). Znovupoužitelnost: Sókratés (Obrana), Galilei, Eichmann (knihovna aktivit), každý jiný seznam svědectví.

## g) Páry a Pravý, nebo podvržený? · hotovo

### Páry (Abelárdovo Ano a ne): situace a pojem

Student spojí situaci s pojmem; zpětná vazba řekne, kdo to tak viděl. Situace jsou dnešní, kromě dvou Abelárdových.

| Situace | Pojem | Opora |
| --- | --- | --- |
| Pronásledovaný sluha v nouzi zabije pána, který se na něj vrhl s mečem. | čin bez zlé vůle | Abelárd, Etika (sluha a pán s mečem) |
| Dva kamarádi našetří na dárek pro nemocnou spolužačku. Jednomu peníze ukradnou, druhý dárek koupí. | úmysl, ne výsledek | Abelárd podle SEP 6 (dva muži a útulek pro chudé) |
| Na test se nepodívá, ale celou hodinu přemýšlí, jak by opsal, kdyby učitel odešel. | souhlas | Abelárd, Etika (hřích je souhlas, ne čin) |
| Prodavač vrátí víc drobných, než měl. Nevšimneš si a odejdeš. | omluvitelná nevědomost | Tomáš, I-II q. 19, a. 6 (nevědomost o okolnosti) |
| Nevíš, že na tuhle soutěž nesmíš přihlásit cizí fotku, a nikdy ses nepodíval do pravidel. | nevědomost, za kterou můžeš | Tomáš, a. 6 (co vědět máš) |
| Kamarád je přesvědčený, že je správné někoho veřejně ztrapnit, „protože si to zaslouží“. | mylné svědomí | Tomáš, a. 5 a 6; Abelárd, Unde bona intentio |
| Všichni tě chválí, jak jsi pomohl, ale ty víš, že jsi to udělal, aby tě viděli. | pokrytectví | Héloïsa, druhý dopis |

Šest párů pro blok, sedmý do rozšíření. Pojmy pro karty: čin, úmysl, souhlas, mylné svědomí, omluvitelná nevědomost, nevědomost, za kterou můžeš, pokrytectví. **Ne pojem a definice** (pravidlo knihovny): pojem je jen štítek, smysl nese situace.

### Pravý, nebo podvržený? Husovy citáty z internetu

| Citát, jak koluje | Verdikt | Co platí | Zdroj |
| --- | --- | --- | --- |
| „Pravda vítězí.“ | **Hus to tak nenapsal** | Heslo prezidentské standarty od 1920 (Masaryk); husité užívali „Pravda Páně vítězí“. Nejblíž je Husova latinská věta „Stůjte v poznané pravdě, která vítězí nade vším“ (list univerzitě 27. 6. 1415) | Kilias 2017, s. 12–13 |
| „Hledej pravdu, slyš pravdu, uč se pravdě, miluj pravdu, prav pravdu, drž pravdu a braň pravdu až do smrti.“ | **Pravý, ale zkrácený** | Výklad Viery (1412); pokračuje „neboť pravda tě vysvobodí od hříchu, od ďábla, od smrti duše a konečně od smrti věčné“, mluví o pravdě Boží, ne o pravdě obecně | Kilias 2017; Molnár 1985 přes citaty.net |
| „Svatá prostoto!“ (o stařence, která přihodila na hranici dřevo) | **Legenda** | Ve zprávě Mladoňovice, očitého svědka, není; Lützow ji řadí mezi legendy, které vznikly brzy po smrti | Lützow, s. 286 |
| „Dnes pálíte husu, ale za sto let přijde labuť, tu neupálíte.“ | **Legenda** | Opírá se o Husovu skutečnou slovní hříčku z roku 1412 (slabá husa a místo ní sokoli a orli); labuť a Luther přišli později | Lützow, s. 286, pozn. 1; Workman–Pope XVII |
| „Milujte se, dobrých násilím potlačovat nedejte a pravdy každému přejte.“ | **Pravý** | List českému národu 10. 6. 1415 | Lützow, s. 263–265; znění ověří P7a v Novotného edici |
| „Rád bych před celým světem odvolal každou nepravdu, kterou jsem kdy řekl.“ | **Pravý (překvapivý)** | Prohlášení koncilu 1. 7. 1415: nechtěl být neomylný, chtěl být vyvrácen | Workman–Pope, s. 276 |

Pro blok stačí čtyři až pět. Doporučuji 1, 2, 3, 4 a 6 (dva pravé, jeden zkrácený, dva podvržené). Práce se zdrojem (kurikulum, otázka 7): u každého „kdo to řekl, kde to stojí, dá se tomu věřit?“. Do `skills/atlas-overeni/references/podvrzene-citaty.md` přidat řádky 1, 3 a 4 (udělá P7a nebo O).

## h) Hlasy Husa a Héloïsy na otázce 2 · hotovo

Případ „Vrátíš mu ho?“ (`src/content/otazky/co-je-spravne.md`): kamarád ti v hněvu svěřil mobil, v půl jedné v noci ho chce zpátky. Šest hlasů: Sókratés (dohody jen spravedlivé, neublížit), Platón (nevracet), Prótagorás (abys to ráno obhájil), Aristotelés (střed, možná ráno), Epikúros (slib přestal sloužit), Marcus (vrátit, varovat, snášet). Nové hlasy nesmějí jen opakovat Sókrata.

**Hus** (nová poloha: svědomí, ale ochota nechat se opravit)

- `odpoved`: „Řekni mu do očí, proč mu ho teď nedáš, a nech ho, ať ti ukáže, v čem se mýlíš. Když tě přesvědčí, vrať mu ho. Když ne, nevracej, i kdyby se zlobil.“
- `myslenka` (pracovní): Hus stál před koncilem a měl odvolat své knihy. Neodmítl se nechat opravit. Odmítl jen prohlásit za omyl něco, co mu nikdo nevyvrátil. Týden před smrtí napsal přátelům do Prahy:
- `citat`: H1 (list univerzitě 27. 6. 1415).
- **Odlišení od Sókrata:** Sókratés se ptá, jestli je dohoda spravedlivá; Hus přidává, že se musím nechat vyvrátit, ale ne přinutit. Na ose hlasů vedle Sókrata (dva, kteří neodvolali): spojuje je odvaha, liší je, čeho se drží (Sókratés zákonů obce, Hus pravdy, kterou zná z Písma).
- **Věta kdo a proč** (data): kdo: „Kazatel a rektor pražské univerzity, kterého kostnický koncil roku 1415 odsoudil a upálil.“ proč: „Odmítl odvolat, co neučil, a žádal, aby mu omyl dokázali z Písma.“

**Héloïsa** (nová poloha: úmysl, ne čin)

- `odpoved`: „Nejdřív se poctivě zeptej sám sebe, proč mu ho nechceš dát. Ze strachu o něj, nebo protože chceš mít navrch? Obojí vypadá stejně, ale jen jedno je správné.“
- `myslenka` (pracovní): Héloïsa napsala Abelárdovi dopis, ve kterém se ptá, za co je člověk vinen. Ne za to, co se stalo, ale s jakým srdcem to udělal:
- `citat`: Héloïsin první dopis („non enim rei effectus, sed efficientis affectus in crimine est, nec que fiunt, sed quo animo fiunt, equitas pensat“), vlastní převod: „Vina není v tom, co se stalo, ale v tom, s jakým srdcem to člověk udělal. Spravedlnost neváží činy, ale úmysl, se kterým se dějí.“
- **Odlišení:** nikdo z šesti se neptá na úmysl toho, kdo rozhoduje. Héloïsa tak dává hlas, který chybí; scéna dopisů zůstává portrétu (oddíl 8 plánu období).
- **Věta kdo a proč:** kdo: „Nejproslulejší vzdělaná žena Francie své doby, později abatyše kláštera Paraclet.“ proč: „V dopisech Abelárdovi tvrdila, že vina není v činu, ale v úmyslu, a soudila tak i sama sebe.“

**Každá možnost případu má zastánce i po přidání:** vrátit hned (Marcus), nevracet (Platón; Hus, když nepřesvědčí), vrátit ráno (Aristotelés), slib neplatí (Epikúros), rozhodni, co obhájíš (Prótagorás), podle úmyslu (Héloïsa). Osa: Sókratés (−399) až Hus (1415); Héloïsa 1164. P8 vypíše rozvržení `npx vite-node scripts/osa-hlasu-rady.ts`.

## i) Vztahy, místa, kotva a data osob · hotovo

### Vztahy (`vztahy.yaml`)

```yaml
- { od: abelard, k: heloisa, typ: ucitel, poznamka: "učil ji v Paříži v domě jejího strýce Fulberta", zdroj: abelard-historia }
- { od: abelard, k: heloisa, typ: znali-se, poznamka: "manželé, pak abatyše Paraclet a její rádce; dopisy", zdroj: heloisa-dopisy }
- { od: augustin, k: hus, typ: vliv-textem, poznamka: "na Augustina se odvolával v učení o církvi a předurčení i při slyšení v Kostnici", zdroj: lutzow-hus }
- { od: augustin, k: abelard, typ: vliv-textem, poznamka: "v Etice ho cituje jako autoritu pro to, že zákon přikazuje lásku, ne skutky", zdroj: abelard-etika }
```

- **Abelárd → Tomáš: nezapisovat.** V q. 19 ho Tomáš nejmenuje; spor je náš most (oddíl e v `celek-15.md`). Kdyby P8 chtěla vztah, musí najít místo, kde Tomáš Abelárda zmiňuje.
- **Wyclif → Hus, Vilém z Champeaux, Bernard z Clairvaux, Fulbert, Jan z Chlumu:** jen v textu, do dat ne (plán, Co zůstává na později).
- Vztah se dvěma typy pro jednu dvojici: ověř v P7a, jestli schéma unese dva záznamy (u Sókrata a Platóna je jen `ucitel`); jinak jeden záznam `ucitel` s poznámkou o manželství.

### Místa s rolí a časem

| Osoba | Místo | Role | Čas | Zdroj | V `mista.yaml` |
| --- | --- | --- | --- | --- | --- |
| Hus | Husinec | narozeni | 1370 přibližně | Britannica | nové (13.993, 49.054) |
| Hus | Praha | studium, pusobeni | 1390–1412 | Britannica | nové (14.421, 50.087), možná přijde s celkem 14 nebo 13: ověř po Sloučení 1 |
| Hus | Kozí Hrádek | pusobeni (kázání) | 1412–1414 | Lützow, s. 175 | nové (14.713, 49.401) |
| Hus | Krakovec | pobyt | 1414 | Lützow, s. 180 | nové (13.638, 50.017); doporučuji vynechat (tenká trasa), stačí Kozí Hrádek |
| Hus | Kostnice | pobyt, smrt | 1414–1415 | Britannica | nové (9.175, 47.660) |
| Abelárd | Le Pallet | narozeni | 1079 přibližně | SEP 1.1 | nové (-1.336, 47.138) |
| Abelárd | Paříž | studium, pusobeni | 1100 přibližně až 1117; 1136–1140 | SEP 1.1 | ověř po Sloučení 1 (Tomáš) |
| Abelárd | Saint-Denis | pobyt (mnich) | 1117–1121 přibližně | SEP 1.1 | nové (2.360, 48.936) |
| Abelárd | Soissons | soud | 1121 | SEP 1.1 | jen událost, ne místo pobytu |
| Abelárd | Paraclet (Ferreux-Quincey u Nogent-sur-Seine) | pusobeni | 1122–1126 přibližně | SEP 1.1 | nové (3.598, 48.477) |
| Abelárd | Saint-Gildas-de-Rhuys | pusobeni (opat) | 1126–1135 přibližně | SEP 1.1 | nové (-2.837, 47.501) |
| Abelárd | Cluny | pobyt | 1140–1141 | SEP 1.1 | nové (4.659, 46.434) |
| Abelárd | Saint-Marcel u Chalon-sur-Saône | smrt | 1142 | SEP 1.1 | nové (4.868, 46.770) |
| Héloïsa | Argenteuil | studium; pobyt (řeholnice) | dětství; 1117–1129 přibližně | Příběh mých útrap; rozcestník | nové (2.250, 48.947) |
| Héloïsa | Paříž | studium | kolem 1115–1117 | Příběh mých útrap | jako výše |
| Héloïsa | Paraclet | pusobeni (abatyše), smrt | 1129–1164 | SEP 1.1; rozcestník (rok 1129) | jako výše |

Souřadnice jsou z mé znalosti míst, nejsou ověřené proti Wikidatům: P7a je ověří. Abelárdovy roky v Paříži jsou podle SEP jen přibližné; Le Pallet a Saint-Gildas leží v Bretani, mapa na telefonu je unese (výřez od Canterbury po Marrákeš, `stredovek-obsah.md` › 5).

### Kotva a události ze životů (`udalosti.yaml`)

```yaml
- { id: kostnicky-koncil, nazev: Kostnický koncil, od: 1414, do: 1418, obdobi: [3], misto: kostnice, druh: kotva, zdroj: britannica-koncil-kostnice }
- { id: husova-smrt, nazev: Husovo upálení v Kostnici, od: 1415, obdobi: [3], misto: kostnice, osoby: [hus], druh: zivot, zdroj: britannica-hus }
- { id: soissons, nazev: Synoda v Soissons odsoudila Abelárdovu knihu, od: 1121, obdobi: [3], osoby: [abelard], druh: zivot, zdroj: sep-abelard }
- { id: sens, nazev: Koncil v Sens odsoudil Abelárdovy věty, od: 1141, obdobi: [3], osoby: [abelard], druh: zivot, zdroj: sep-abelard }   # rok viz Rozpory v celek-15.md
```

Název události pro studenta „Husovo upálení“ je přesný a věcný; pokud by se P8 zdál tvrdý na časové ose, „Husova smrt v Kostnici“.

### Návrh záznamů osob (`lide.yaml`)

```yaml
- id: hus
  jmeno: Jan Hus
  jmeno2: Jana Husa
  narozen: { rok: 1370, priblizne: true, rozmezi: [1369, 1372] }
  zemrel: { rok: 1415 }
  obdobi: 3
  hloubka: profil
  nabozenstvi: [krestanstvi]
  otazky: [2]
  kdo: Kazatel Betlémské kaple a rektor pražské univerzity, kterého kostnický koncil roku 1415 odsoudil a upálil.
  proc: Odmítl odvolat, co neučil, a žádal, aby mu omyl dokázali z Písma.
  zdroje: [britannica-hus, lutzow-hus, hus-listy, jp2-hus-1999]
- id: abelard
  jmeno: Petr Abelárd
  jmeno2: Petra Abelárda
  narozen: { rok: 1079, priblizne: true }
  zemrel: { rok: 1142 }
  obdobi: 3
  hloubka: portret   # společný portrét s Héloïsou (K2, P7b)
  nabozenstvi: [krestanstvi]
  kdo: Nejslavnější učitel logiky v Paříži 12. století, mnich a opat, dvakrát odsouzený církevním soudem.
  proc: Učil, že o člověku nerozhoduje čin, ale souhlas, a v Ano a ne postavil proti sobě výroky autorit, aby se studenti učili zkoumat.
  zdroje: [sep-abelard, abelard-historia, abelard-etika, abelard-sic-et-non]
- id: heloisa
  jmeno: Héloïsa
  jmeno2: Héloïsy
  narozen: { rok: 1100, priblizne: true, rozmezi: [1090, 1101] }
  zemrel: { rok: 1164 }
  obdobi: 3
  hloubka: portret
  nabozenstvi: [krestanstvi]
  otazky: [2]
  kdo: Nejproslulejší vzdělaná žena Francie své doby, později abatyše kláštera Paraclet.
  proc: V dopisech Abelárdovi tvrdila, že vina není v činu, ale v úmyslu, a soudila tak i sama sebe.
  zdroje: [heloisa-dopisy, abelard-historia, sep-abelard]
```

Podoba jmen: „Abelárd“ (plán, rozhodnutí 29. 11. 2026), 2. pád „Abelárda“; „Héloïsa“ (plán). Atributy (ikona) navrhne P7a podle `docs/podklady/atributy.md`: Hus „kazatelna“ (kalich je symbol husitů, ne jeho); Abelárd „dvě otevřené knihy“ (Ano a ne); Héloïsa „dopis“.

### Nové prameny (`zdroje.yaml`, P7a)

| id | Co | Odkaz |
| --- | --- | --- |
| `britannica-hus` | doplnit poznámku: celý článek přečten 13. 12. 2026 (byl jen výpis vyhledávání) | britannica.com/biography/Jan-Hus |
| `britannica-koncil-kostnice` | Council of Constance | britannica.com/event/Council-of-Constance |
| `hus-listy` | Workman a Pope, The Letters of John Hus (1904) | archive.org/details/lettersofhus00husuoft |
| `lutzow-hus` | Lützow, The Life and Times of Master John Hus (1909), překlady Mladoňovice | archive.org/details/lifetimesofmaste01lt |
| `jp2-hus-1999` | projev 17. 12. 1999 | vatican.va (…/hf_jp-ii_spe_17121999_jan-hus.html) |
| `kilias-pravda-vitezi` | Kilias, Historická sociologie 2017 | historicalsociology.cuni.cz/HS-18-version1-10kilias.pdf |
| `sep-abelard` | existuje; doplnit poznámku (Sens, Cluny, Saint-Marcel, etika) | plato.stanford.edu/entries/abelard/ |
| `abelard-historia` | Příběh mých útrap, lat. The Latin Library; angl. Bellows (Gutenberg 14268) | |
| `abelard-etika` | Ethica seu Scito te ipsum, PL 178 | documentacatholicaomnia.eu |
| `abelard-sic-et-non` | předmluva, Medieval Sourcebook | sourcebooks.web.fordham.edu/source/Abelard-SicetNon-Prologue.asp |
| `heloisa-dopisy` | dopisy 2 a 4, Epistolae (Columbia) a The Latin Library | epistolae.ctl.columbia.edu/letter/175.html, 176.html |
| `tomas-summa-i-ii-19` | Summa I-II, q. 19 (New Advent) | newadvent.org/summa/2019.htm; ověř po Sloučení 1, jestli celek 13 nezavedl obecný pramen Summy |
| `denzinger-sens` | odsouzení v Sens, Dz 368–377 | clerus.org/bibliaclerusonline/EN/dwy.htm |
| `augustin-proti-faustovi` | Proti Faustovi XXII, 75 (New Advent) | newadvent.org/fathers/140622.htm |
