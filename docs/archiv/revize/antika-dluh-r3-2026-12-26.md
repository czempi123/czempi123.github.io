# Revize třetí třetiny dluhu antiky

26. 12. 2026 · R3 · skilly `atlas-revize` a `atlas-psani` · větev `antika-dluh`

Předmět: profily Plótína a Hypatie, kresby Socha a Astroláb a blok Kde to bylo? s vlastní větou.

**Verdikt: připraveno ke schválení.** Blokující nález žádný. Tři důležité nálezy jsou opravené, dva drobné zůstávají zapsané níž. Výsledek testů: kontrola typů bez chyb, 2 292 jednotkových testů a 1 368 testů v prohlížeči prošlo (26. 12. 2026). Dva z nich (Minuta a Aristotelés) spadly při zátěži Macu na časový limit a samostatně prošly. Hlavní větev feb7dac přibyla během běhu: 225 testů v prohlížeči proběhlo těsně před ní, ostatní po ní.

## Co bylo ověřeno

- **Prameny, které P7c vzal jen z podkladů.** Sókratés Scholastikos VII, 15, a Synésios, List 105, řecky po výňatcích (earlychurchtexts.com); Synésios, Listy 16, 81, 137 a 154, anglicky (Livius.org); Porfyrios 1, 3, 8 a 9 anglicky (Guthrie); Theónův nadpis u Acerbiho. Čteno přes nástroj, který vrací krátké výňatky, ne celý text. Celý řecký Porfyrios a List 137 znovu otevřené nebyly; platí čtení z P6c.
- **Citlivá místa.** Socha se u ticha, smutku a jiné řeči zastaví a říká „nejsi špatný kámen“. Stud za tělo má hned u sebe větu, že to není vina tvého těla. Hypatiina smrt má dvě věty podle podkladů a hned za nimi odsudek křesťana; z oddílu Do textu nesmí na stránce nic není. Synésiovy děti jsou v jedné větě, jeho přání nežít chybí. Vedle sebe výslovně vynechává toho, koho se student bojí nebo kdo mu ubližuje.
- **Opakování.** Přehrát období má z Plótína jednu větu o světle ze slunce, profil ji rozvádí. Augustin Plótína nejmenuje a profil na něj jen odkazuje. Otázky 6 a 8 o Plótínovi ani Hypatii nemluví. Věty Sochy se v textu kolem ní neopakují.
- **Kde to bylo? u Hypatie.** Myší i klávesnicí, na 390 a 1440 px, ve světlém i tmavém režimu: špendlík po obnovení stránky zůstane, Začít znovu ho smaže a smazaný zůstane, konzole je bez chyb. Čtečka zkoušená ve stromu přístupnosti Chromia, ne ve VoiceOveru.
- **Prohlížeč.** Axe bez nálezu na obou stránkách, šířkách i režimech. `scripts/kontrola-fokus.mjs` hlásí překryvy vět v Úryvku (věty tečou za sebou v odstavci) a tlačítka Obsah se spodní lištou, stejně jako v R1 a R2; na snímcích překryv není.

## Opraveno rovnou

### [důležité] Na telefonu byl citát odříznutý od věty, která ho uvozuje
- **Kde:** úvod Plótína a Hypatie, stejně i hotoví Pyrrhón a Zénón z Kitia.
- **Co bylo špatně:** první odstavec končil „zeptal se ho:“, ale na telefonu za něj stránka vkládá popisek „Proč …?“ a lištu Obsah. Citát přišel až potom. U Plótína popisek navíc říkal totéž co citát.
- **Proč to vadí studentovi:** první, co přečte, se rozpadne uprostřed věty a pointa zazní dvakrát.
- **Oprava:** uvozovací věta je druhý odstavec; popisek Plótínova rámu zní „Nechtěl se dát namalovat. Portrét je podle něj jen obraz obrazu.“ Pravidlo hlídá `tests/data/uvod-profilu.test.ts` u všech profilů.

### [důležité] Synésios „své názory neschovával“
- **Kde:** Hypatia, kapitola Společná třída.
- **Co bylo špatně:** v Listu 105 opravdu píše, že své přesvědčení skrývat nebude, ale v témž listu chce filozofovat doma a venku vyprávět příběhy. Text říkal jen první půlku.
- **Proč to vadí studentovi:** dostal hrdinu bez kompromisu, a přitom právě ten kompromis je na věci zajímavý.
- **Oprava:** „S filozofií chtěl pokračovat doma a venku vyprávět lidem příběhy.“

### [důležité] „Takový prostě jsem“ a student, který se nemá rád
- **Kde:** Plótínos, Zkus to žít.
- **Co bylo špatně:** student měl sbírat všechny věty „já jsem prostě…“ a ke každé psát, co díky ní nemusel udělat. U věty „jsem prostě neschopná“ to zní jako výčitka.
- **Oprava:** do sbírky nepatří ani věty, kterými se student jen shazuje.

### Drobné
- **Plótínos, věk:** Porfyrios mluví o osmadvacátém roce, tedy sedmadvaceti letech. Nově „Ještě mu nebylo třicet“.
- **Plótínos, věta kdo:** „Filozof z Egypta“ stálo proti „Odkud pochází, nikomu neřekl“. Nově „přišel z Egypta“.
- **Hypatia, List 81:** „dva mladí příbuzní“ se dalo číst jako Synésiovi příbuzní, což z listu jisté není. Nově „dva mladíci z jedné rodiny“.
- **Hypatia, Kam dál:** „na něj navazovala její škola“ má jediný pramen a Acerbi pochybuje. Nově „k němu se její škola prý hlásila“.
- **Kde to bylo?** po položení špendlíku čtečka dál četla návod, jak ho položit. Návod teď zmizí.

## Nálezy, které zůstávají

### [drobné] Plótínos posílá na otázku 6, kde o něm nic není
- **Kde:** Kam dál, `/otazka/co-je-skutecne/`. V datech má otázky 6 a 9, hlas nemá na žádné.
- **Proč to vadí studentovi:** klepne na otázku a Plótína na ní nenajde.
- **Oprava:** hlas s citátem a odkazem na profil, jako dostal Pyrrhón na otázce 7. Je to nový text, proto patří do revize obsahu.

### [drobné] Kde to bylo? říká čtečce výsledek víckrát
- **Kde:** `KdeToBylo.svelte` a `RamAktivity.svelte`: vlastní hlášení, živá oblast vazby a fokus na ní.
- **Oprava:** nechat jen jedno. Týká se všech her v tomhle rámu, proto až po zkoušce s VoiceOverem.
