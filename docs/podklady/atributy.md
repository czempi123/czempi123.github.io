# Atributy období 1 a 2

29. 9. 2026 · P2. Atributy pro profily a portréty období 1 a 2, které v tabulce v `docs/design.md` chyběly. **Schváleno autorem 30. 9. 2026**; všechny jsou v `src/data/lide.yaml`, ikony v `docs/design/atributy-ikony.json` (klíč ve sloupci Ikona). Prameny označené dřív „ověřit“ jsem 30. 9. otevřel; znění vět níže je to, které je v datech.

Každý návrh je jedna věc z příběhu, kterou lze nakreslit jednou čarou a vysvětlit jednou větou. Tvrzení ve větě „Proč?“ mají pramen; tradované příběhy začínají „Vypráví se, že…“.

| Osobnost | Atribut | Proč (věta pro studenty) | Pramen | Ikona (klíč) |
| --- | --- | --- | --- | --- |
| Thalés | studna | Vypráví se, že se tak zahleděl do hvězd, že spadl do studny. | Platón, Theaitétos 174a (IEP Thales) | well |
| Pýthagorás | štěně | Vypráví se, že v kňučení bitého štěněte poznal hlas zemřelého přítele. Věřil, že duše přechází z těla do těla. | Xenofanés DK 21 B7 (SEP Pythagoras) | puppy |
| Hérakleitos | řeka | Do téže řeky nelze vstoupit dvakrát. | DK 22 B91 (SEP Heraclitus) | river |
| Parmenidés | brána | Ve své básni vypráví, jak projel branou Noci a Dne k bohyni, která ho poučila, co skutečně je. | DK 28 B1, 11 (SEP Parmenides) | gate |
| Démokritos | zrnka | Všechno se skládá z drobných nedělitelných částic a prázdna mezi nimi. | SEP Democritus | atoms |
| Prótagorás | měřítko | Člověk je měřítkem všech věcí. | DK 80 B1 (IEP Protagoras) | ruler |
| Zénón z Eleje | želva | Tvrdil, že rychlý Achilles nikdy nedohoní pomalou želvu. | Aristotelés, Fyzika VI, 9 (SEP Zeno of Elea) | tortoise |
| Zénón z Kitia | sloupoví | Učil v malovaném sloupoví, Stoa Poikilé; podle něj mají stoikové jméno. | Britannica, SEP Stoicism | stoa |
| Chrýsippos | válec | Svobodu vysvětloval na válci: někdo ho postrčí, ale jak se kutálí, záleží na jeho tvaru. | Cicero, O osudu 42–43 | cylinder |
| Pyrrhón | prasátko | Vypráví se, že za bouře na lodi ukázal na prasátko, které klidně žralo: takový klid má mít moudrý. | Diogenés Laertios IX, 68 | pig |
| Lucretius | zrcadlo | Čas před naším narozením je zrcadlo času po smrti; ten první nás neděsí. | Lucretius, O přírodě III, 972–977 | mirror |
| Plútarchos (doplněno 9. 10. 2026 na pokyn autora) | trojnožka | Byl knězem v Delfách, kde věštkyně věštila z trojnožky. | SEP Plutarch (kněz Apollónův v Delfách); Diodóros XVI, 26, 4–5 (trojnožka) | tripod |
| Cicero | řečnická tribuna | Proslul jako řečník a politik; filozofii psal, když ho násilím vyřadili z politiky. | IEP Cicero | podium |
| Hypatia | astroláb | Učila astronomii a matematiku; její žák Synésios s její pomocí navrhl astroláb. | BEA Hypatia; Synésios, O daru astrolábu 3 | astrolabe |
| Plótínos | prázdný rám | Odmítl se nechat portrétovat: nestačí prý, že musí nosit obraz, do kterého ho uzavřela příroda? | Porfyrios, Život Plótínův 1 | frame |

## Poznámky

- **Kolize s tabulkou v design.md:** svitek už má Isokratés, proto u Cicerona tribuna. Démokritos a Lucretius se nesmějí plést: Démokritos dostává zrnka, Lucretius zrcadlo.
- **Portréty a profily dalších období** (Augustin, Descartes, Kant… z tabulky v design.md už atribut mají) doplním spolu s jejich daty, až se budou zakládat v P9 a plánovat skillem `atlas-obdobi`.

## Celek 12 (P7, 8. 12. 2026)

Schváleno (Co rozhodnout po P7, souhlas s doporučením). P8 9. 12. 2026 dokreslil ikony `wheel` a `flames` do `docs/design/atributy-ikony.json`, atributy zapsal do `lide.yaml` a seznam čekajících v `src/lib/cekajici.ts` vyprázdnil.

| Osobnost | Atribut | Proč (věta pro studenty) | Pramen | Ikona (klíč) |
| --- | --- | --- | --- | --- |
| Boëthius | kolo Štěstěny | V Útěše Štěstěna točí kolem a obrací nejnižší nahoru a nejvyšší dolů. | Útěcha filozofií II, 2 (`boethius-utecha`) | `wheel` (nová) |
| Hildegarda z Bingenu | plameny vidění | Ve čtyřiceti třech letech měla vidění, které jí přikázalo zapsat, co vidí. | Kienzle 2026 (`kienzle-hildegarda`); iluminace Sciviasu | `flames` (nová) |

- **Hildegarda: proč ne „zelenající se výhonek“.** Slovo viriditas jsem v přečtených zdrojích nedoložil (Vatikán i Kienzle mluví o vidění a harmonii), a ikonu `sprout` už atlas má. Záloha: „souzvučná duše“ (dopis z Mohuče, 221C) s ikonou struny.
- **Boëthius má na desce iluminaci** (`boethius-filozofie-bsb`), atribut se tedy ukáže jen na mapě, v razítku a v kartách. Hildegarda obraz na desce nemá: iluminace Sciviasu stojí v kapitole o vidění.

## Celek 13 (P7a, 13. 12. 2026)

Schváleno autorem 13. 12. 2026. Krok O celku 15 (22. 12. 2026) dokreslil ikony `tablets`, `straw` a `razor` do `docs/design/atributy-ikony.json`, atributy zapsal do `lide.yaml` a seznam čekajících v `src/lib/cekajici.ts` vyprázdnil. Tomáš má na desce obraz (`tomas-met`), atribut se u něj ukáže na mapě, v razítku a v kartách.

| Osobnost | Atribut | Proč (věta pro studenty) | Pramen | Ikona (klíč) |
| --- | --- | --- | --- | --- |
| Anselm z Canterbury | rozbité tabulky | Vypráví se, že druhý zápis jeho důkazu našli ráno na podlaze, vosk rozházený po kouscích. | Eadmer, Vita Anselmi I, 19 (`eadmer-rule`) | `tablets` (nová) |
| Tomáš Akvinský | sláma | Na konci života přestal psát: všechno, co napsal, mu prý připadalo jako sláma. | proces 1319, odst. 79 (`proces-1319`) | `straw` (nová) |
| Vilém Ockham | břitva | Z každého vysvětlení odřezával všechno, co k němu nebylo potřeba. | Summa logiky I, 12 (`ockham-summa-logicae`) | `razor` (nová) |

- **Ockham: proč v datech nestojí břitva.** Atribut břitvu nese, a tak věta `proc` v `lide.yaml` mluví o znameních (pravidlo „proč neopakuje atribut“, `skills/atlas-data/references/caste-pasti.md`).
- **Tomáš: proč ne „němý vůl“.** Přezdívka stojí jen na Vilémovi z Tocca, jehož text P6 neotevřel (podklady › c, 7); sláma má svědectví pod přísahou. Rozhodne P7b s portrétem; atribut se dá vyměnit.
- **Anselm: záloha** „ostrov“ (Gaunilova námitka, kterou chtěl opisovat s knížkou), kdyby tabulky jako tradovaný příběh na desce vadily.

## Celek 15 (P7a, 15. 12. 2026)

Schváleno autorem 18. 12. 2026. K3 (22. 12. 2026) dokreslil ikony `pulpit`, `books` a `letter` do `docs/design/atributy-ikony.json` a atributy zapsal do `lide.yaml`; věty `proc` Abelárda a Héloïsy v `lide.yaml` přitom změnil, aby neopakovaly atribut. Hus má na desce iluminaci (`hus-jensky-kodex`), atribut se u něj ukáže na mapě, v razítku a v kartách. Abelárd a Héloïsa mají razítka na kartách společného portrétu (K2), tam bude atribut vidět nejvíc.

| Osobnost | Atribut | Proč (věta pro studenty) | Pramen | Ikona (klíč) |
| --- | --- | --- | --- | --- |
| Jan Hus | kazatelna | V Betlémské kapli kázal česky, aby mu rozuměl každý. | Britannica (`britannica-hus`); Jenský kodex f. 38v | `pulpit` (nová) |
| Petr Abelárd | dvě knihy proti sobě | V knize Ano a ne postavil proti sobě výroky autorit, které si odporují. | Ano a ne, předmluva (`abelard-sic-et-non`) | `books` (nová) |
| Héloïsa | dopis | Abelárdovi psala dopisy, ve kterých soudila podle úmyslu i sama sebe. | Dopisy 2 a 4 (`heloisa-dopisy`) | `letter` (nová) |

- **Hus: proč ne kalich ani husa.** Kalich je znamení husitů po jeho smrti, ne jeho. Husa je hříčka z jeho listu z roku 1412 (slabá husa a sokoli), patří do Pravý, nebo podvržený? v cestě 11 (P8); na desce by z Husa udělala vtip.
- **Abelárd: proč ne svitek.** Svitek má Isokratés; dvě knihy proti sobě nesou Abelárdovu metodu a ve společném portrétu se nepletou s Héloïsiným dopisem.
- **Héloïsa: dopis, ne pero.** Ikona pera už v atlasu je, ale mohla by patřit komukoli, kdo psal; dopis říká, v jaké formě promluvila. Ve společném portrétu jsou kapitoly dopisy, takže atribut sedí s formou stránky.


## Okno do Asie (jinde-asie, T1, 24. 12. 2026)

| Osoba | Atribut | Proč | Pramen | Ikona |
| --- | --- | --- | --- | --- |
| Buddha | dva šípy | Bolest přirovnal k prvnímu šípu a naříkání nad ní k druhému. | Samjuttanikája 36, 6 (`sn-36-6`) | `arrows` (nová) |
| Konfucius | stáj | Po požáru stáje se zeptal na lidi, na koně ne. | Hovory X, 17 (`hovory-legge`) | `stable` (nová) |
| Lao-c’ | nádoba | Užitečné je na ní to prázdné. | Tao te ťing 11 (`tao-te-ting`) | `vessel` (nová) |
| Čuang-c’ | motýl | Nevěděl, jestli se Čouovi zdá o motýlovi, nebo motýlovi o Čouovi. | Čuang-c’ 2 (`cuang-c-2`) | `butterfly` (nová) |
| Šankara | provaz | Kdo se v šeru lekne provazu, protože ho má za hada, bojí se podle něj doopravdy. | k Brahmasútrám I, 4, 6 (`sankara-brahmasutry`) | `rope` (nová) |

- **Buddha: proč ne kolo ani lotos.** Kolo nese v atlasu Boëthius (Štěstěna) a lotos by patřil celé tradici. Dva šípy říkají přímo jeho myšlenku. Autor to vidí ve zprávě kroku T1 a může změnit.
