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
| Zénón z Eleje | želva | Tvrdil, že rychlý Achilleus nikdy nedohoní pomalou želvu. | Aristotelés, Fyzika VI, 9 (SEP Zeno of Elea) | tortoise |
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

Oba profily mají zatím v `src/lib/cekajici.ts` stav „čeká na schválení“: navržené věci nemají ikonu v `docs/design/atributy-ikony.json` a ikona je práce pro `atlas-komponenta` a autora. Po schválení: ikona do JSONu, atribut do `lide.yaml`, osoba ze seznamu čekajících pryč.

| Osobnost | Atribut | Proč (věta pro studenty) | Pramen | Ikona (klíč) |
| --- | --- | --- | --- | --- |
| Boëthius | kolo Štěstěny | V Útěše Štěstěna točí kolem a obrací nejnižší nahoru a nejvyšší dolů. | Útěcha filozofií II, 2 (`boethius-utecha`) | `wheel` (nová) |
| Hildegarda z Bingenu | plameny vidění | Ve čtyřiceti třech letech měla vidění, které jí přikázalo zapsat, co vidí. | Kienzle 2026 (`kienzle-hildegarda`); iluminace Sciviasu | `flames` (nová) |

- **Hildegarda: proč ne „zelenající se výhonek“.** Slovo viriditas jsem v přečtených zdrojích nedoložil (Vatikán i Kienzle mluví o vidění a harmonii), a ikonu `sprout` už atlas má. Záloha: „souzvučná duše“ (dopis z Mohuče, 221C) s ikonou struny.
- **Boëthius má na desce iluminaci** (`boethius-filozofie-bsb`), atribut se tedy ukáže jen na mapě, v razítku a v kartách. Hildegarda obraz na desce nemá: iluminace Sciviasu stojí v kapitole o vidění.

