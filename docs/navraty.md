# Návraty: zápisník pro revizi obsahu

Postřehy k hotovým stránkám, které se teď neopravují (rozhodnutí autora z 12. 11. 2026: hotový obsah se mění až ve fázi 5, revizi obsahu celého atlasu, `docs/plany/po-auditu.md`). Každý řádek: kde, co, jedna věta. Nový postřeh (z proklikávání, revize nebo zkoušky) se připíše na konec své tabulky s datem a zdrojem; vyřízený se ve fázi 5 škrtne.

Zdroje: **A** = `docs/revize/audit-2026-11-12.md`, **R** = `docs/revize/recenze-obsahu-2026-11-12.md`, **K** = `docs/plany/kurikulum.md` (kontrola kurikula, 14. 11. 2026).

## Napříč atlasem

| Kde | Co | Jedna věta | Zdroj |
| --- | --- | --- | --- |
| úvody cest | stejný konec | Devět z deseti úvodů končí větou „Na konci…“ (osm „Na konci budeš…“); konec úvodu má mít pokaždé jinou formu. | A5 |
| cesty, portréty, otázky | rytmus vět | Průměrná věta má 9,6 slova a v portrétech je třetina vět do šesti slov; ve scéně má aspoň jedna věta odstavce nést důvod nebo souvislost (15 až 25 slov), čte se nahlas. | A5 |
| texty pro studenty | „Vypráví se“ | Obrat stojí v textech čtyřicetkrát; střídat způsob, jak uvést tradovaný příběh. | A5 |
| cesta 1, Sókratés, Co je filozofie? | rytmus vět | Kdyby čtenáři telegrafní rytmus pocítili, upravit jako první tyhle tři nejčtenější texty, ne antiku plošně. | A5 |
| všechny cesty | stejná kostra | Spor je v každé cestě, Roztřiď a Změň jednu věc v osmi z deseti; při revizi vyměnit aspoň jeden formát za nový z herny. | A5, R |
| všechny cesty | stejný závěr | Deset cest z deseti končí „Napiš svoje pravidlo.“; závěr dostane jinou formu (rada kamarádovi, dopis, dřív a teď, otázka, místo na škále). | R |
| poslední kroky cest | dlouhé čtení | Kdo je na tvé straně má 380 až 560 slov čtení; poslední krok má být jedna obrazovka (odpovědi a kdo stál s tebou), ostatní zastánci na rozkliknutí. | R |
| cesty 2 až 34 | tempo | Většina cest je dvakrát až třikrát pomalejší než cesta 1 (jeden čin na 63 slov); první čin do 120 slov. | R |
| stránky osob | stejná kostra | Jedenáct z dvanácti končí Doba a lidé, Kdo žil dřív?, dvě myšlenky se stanoviskem, Zkus to žít; malá aktivita z dat se má střídat podle člověka. | R |
| testy | přesné znění | Testy drží přesné znění textu na 314 místech, takže každá oprava textu znamená opravu testu; před fází 5 nechat přesné znění v jednom průchodu na cestu, jinde testovat stavbu. | A7 |
| hledání | české tvary | Pagefind neskloňuje („Sókratovi“ najde jen ten tvar); tvary jmen do dat přidá krok P větve `design-v2`, v revizi obsahu ověřit u nových jmen. | A7 |
| všechny cesty | práce s druhými | V deseti cestách není jediná aktivita pro dva a víc lidí; jediná výzva s druhým člověkem je Jeden sokratovský rozhovor v profilu Sókrata. | K |
| všechny cesty | sebehodnocení | Závěr staví vedle sebe Na začátku × Teď, ale student nikde neposoudí, co už umí a v čem si jistý není. | K |
| všechny cesty | práce se zdrojem | Prameny student jen čte; aspoň jednou za cestu má sám posoudit, kdo co řekl a jestli se tomu dá věřit. | K |
| celky 1 až 4, 9 a 10 | list pro učitele | Otázky do hodiny mají jen listy celků 5 až 8 a Stoický týden; ostatní celky list v `ucitel/` nemají. | K |
| období 1 a 2 | jádro | Deset cest má 266 minut a škola na antiku tři až čtyři hodiny; chybí vyznačené jádro a rozšíření (autor je schválil 14. 11. 2026). | K |
| příprava hodiny | cíl hodiny | Skladatel má název a poznámku pro učitele, ne cíl hodiny a jeho zhodnocení na konci, které chce ŠVP. | K |
| Kdo by to řekl? (všechny bloky) | výchozí pokyn | „Kdo by tu větu podepsal?“ sedí, jen když by ji filozof opravdu podepsal; projít bloky a jinde napsat vlastní `pokyn` v YAML. | antika-dluh, R2 |
| hry v rámu aktivity (Kde to bylo? a další) | trojí hlášení | Čtečka řekne výsledek víckrát (vlastní hlášení, živá oblast vazby a fokus na ní); nechat jedno, až po zkoušce s VoiceOverem. | antika-dluh, R3 |
| blok Dialog v katalogu hodin | nejde přidat samostatně | Učitel přidá jen celou kapitolu (Démokritos, cesta 12); rozhodnout pro všechny Dialogy najednou. | antika-dluh, R1 |
| data období 2 | chybějí dva lidé | Hieroklés a Sextus Empiricus jsou v architektuře mezi medailonky, v `lide.yaml` nejsou; přidat, nebo z návrhu vyřadit. | antika-dluh, Uzavření |

## Cesty

| Kde | Co | Jedna věta | Zdroj |
| --- | --- | --- | --- |
| cesta 1, kroky 1 a 3 | jen čtení | Oba kroky jsou jen čtení, i když krátké; zvážit malý čin. | R |
| cesta 2, krok 7 | dlouhý výklad | 293 slov o buňkách, než student něco udělá. | R |
| cesta 2, poslední krok | dlouhé čtení | 563 slov. | R |
| cesta 2 | opakovaná volba | Třikrát volba se stejnými odpověďmi; aspoň jednu nahradit jiným formátem. | R |
| cesta 3, úvod | věta o knize | První věta mluví o dialogu, ne o jeskyni; začít scénou nebo animací. | R |
| cesta 3 | volby za sebou | Čtyři volby, dvě hned za sebou. | R |
| cesta 4, začátek | první čin pozdě | První čin až po 320 slovech o Alexandrovi; nejdřív otázka na studenta („věděl jsi a neudělal“), pak Alexandr. | R |
| cesta 7, krok 2 | dlouhý výklad | 248 slov před činem. | R |
| cesta 8 | délka a volby | Nejdelší cesta (35 minut) a dvě volby o studii za sebou. | R |
| cesta 33, poslední krok | dlouhé čtení | 510 slov. | R |
| cesta 34, krok 1 | vzdálená scéna | Správce obilí je daleko; začít studentovým dnem (počítadlem), Seneca až potom. | R |

## Stránky osob

| Kde | Co | Jedna věta | Zdroj |
| --- | --- | --- | --- |
| Sókratés | dlouhé čtení, nápad | Nejdelší čtení bez činu (241 slov) a žádná hračka; návrat: soud jako Porota. | R |
| Seneca | žádná hračka | Nejdelší text (2 058 slov) bez hračky je nejslabší poměr; návrat: přidat jednu. | R |
| Epiktétos | rozhodnutí splývají | Čtyři rozhodnutí za sebou splývají; aspoň jedno dát jinou formou. | R |
| Musonius Rufus | místo bez konce | Vyhnanství na Gyaru má v datech jen „od 65“, takže ho Mapa a čas i Život na mapě nechávají na ostrově až do smrti (101); doplnit „do“ podle pramene. | herna-v1, P6 |
| Marcus Aurelius | zárodek příběhu | Vládneš místo něj (pokladna, spiknutí) je zárodek rozhodovacího příběhu; při revizi rozvinout. | R |
| Diogenés | hádanka bez hry | Definice člověka a oškubané kuře chce odhalení jako hra. | R |
| Hérakleitos | pole místo hry | „Kterou z vět napsal Hérakleitos?“ je hotový Pravý, nebo podvržený?; převést na formát z herny. | R |
| Kratés a Hipparchia | pole místo hry | Přepiš heslo a najdi chybu v důkazu jsou dnes pole na psaní; převést na Napiš s formou a Najdi slabé místo. | R |
| Sókratés, Diogenés, Epikúros | obraz ke kapitole | Vzor má jen jedna kapitola každého (Sókratés 01 trojnožka, Diogenés 02 lucerna, Epikúros 01 výhonek; pole `predmet` u `Kapitola`); ostatním kapitolám předmět vybrat při revizi obsahu: Sókratés 05 kalich, Diogenés 01 pohárek a 03 pes, Epikúros 02 a 03 chtějí nové ikony ve spritu `atributy.svg` (K7b). | K3 dodatek, 13. 11. 2026 |
| ostatní profily (9) | obraz ke kapitole | Od K7b mají předmět Prótagorás 01 (pravítko) a Platón 02 (čtverec na úhlopříčce), kde ho nese kresba. Ostatní kapitoly zatím předmět nemají; vybrat jen tam, kde kapitola opravdu stojí na jedné věci (loď, svitek, přesýpací hodiny), ne ke každé. | K3 dodatek, 13. 11. 2026 |
| ~~mini mapa v Době a lidech~~ | ~~trasy~~ | ~~Oblouky se šipkou a rokem mezi místy (plátno D4) v kódu nejsou; patří k Životu na mapě a výpravám, větev `herna-v1` (odpověď 5 po K7b).~~ Hotovo v herna-v1 K4 (`src/lib/trasy-mapy.ts`). | design-v2 |
| profily a portréty (11) | pořád Kdo žil dřív? | T dal hru z dat (`HraOsoby`) jen Aristotelovi, Parmenidovi a Epiktétovi. Ostatní mají Kdo žil dřív? dál, protože data jim dávají hru, která se k stránce nehodí: Platón Kde to bylo? se Syrákúsami z kapitoly výš, Seneca hru hned za kapitolou o smrti, Prótagorás Thurioi, které profil nezmiňuje, Hérakleitos, Diogenés a Epikúros větu cizího člověka bez vazby na jejich myšlenku (Aristotelův kámen, Kratétův ženich, Plútarchova věta o změně), Sókratés má Doplň citát. Při revizi obsahu vybrat hru ručně, nebo doplnit data. | herna-v1, K4 a T |
| Platón, Prótagorás, Epiktétos | otázka Kde to bylo? z dat | Hra z dat se u pobytu s rolí `pobyt` ptá „Kam se X vydal?“; u Epiktéta, který byl v Římě otrokem, by to byla nepravda (proto `bez="kde"`). Projít role pobytů a otázku pro nedobrovolný pobyt. | herna-v1, T |
| Thalés | jediná možná hra | Data mu nedávají vztah s citátem, cestu ani dlouhý život, takže má Kdo žil dřív? jako Hérakleitos vedle něj; doplnit vztah se zdrojem (Anaximandros, Aristotelés o Thalétovi), až se budou data rozšiřovat. | herna-v1, K4 |
| Chrýsippos | razítko místo hlavy | Atlas jeho hlavu má (`chrysippos-met`, CC0, na stránce stoicismu); dát ji i na profil (`obrazek` v `lide.yaml`, výstřižek podle `docs/svety.md`) a zkontrolovat mapu a karty. | antika-dluh, R2 |

## Ostatní stránky

| Kde | Co | Jedna věta | Zdroj |
| --- | --- | --- | --- |
| velké otázky (8) | jedna šablona | Všechny mají případ, první názor, hlasy, osu, stanovisko; každá další otázka potřebuje vlastní vstup (hra, obraz, zvuk). | R |
| směry (4) | student nic nedělá | Tři myšlenky, rodokmen a Zkus to žít bez činu; sem patří Kdo by to řekl? mezi školami („Poznáš stoika?“). | R |
| Co je filozofie? | dlouhý vstup | 290 slov před činem; nápad to unese, ale v revizi zkontrolovat. | R |
| judaismus | dlouhé čtení | 416 slov bez činu, jediná aktivita je mapka; aspoň jedno místo k zamyšlení na obrazovku. | R |
| pokusy (2) | nejsou vidět | Gýgův prsten a Zrcadlo jsou nejlepší vstup na pět minut; mají být vidět z Domů (K6) a má jich přibývat. | R |
| medailonky (34) | totéž na každém | Kdo, proč, Doba a lidé, Kdo žil dřív? na všech; střídat malou aktivitu podle člověka (`herna-v1`). | R |
| Dva životy (celý atlas) | přesný rozdíl z přibližných let | „Dělí je asi 183 let“ vypadá jako doložený údaj; když je některý rok přibližný, zaokrouhlit na desítky („asi 180 let“). | medailonky-stredovek, R |
| otázka 6, Co je skutečné? | chybí hlas Plótína | Plótínův profil na ni posílá, ale nic o něm tam není; přidat hlas s citátem a odkazem jako Pyrrhónovi na otázce 7. | antika-dluh, R3 |
| pojem atom | opakuje profil | Příklad s krájením chleba a jablka je skoro stejný jako začátek kapitoly Písmena u Démokrita; cesta Proč se bát smrti? ho ale potřebuje. | antika-dluh, R1 |
| Buddhismus, Hinduismus | chybí dnešek zevnitř | Stránky vyprávějí hlavně staré texty; přidat po odstavci o tom, jak tradice žije dnes, ať se v ní věřící student pozná. Napřed podklady. | jinde-asie, R |
| stáj Konfucia | vypráví se třikrát | Hořící stáj stojí v okně období 1, na začátku Čínské tradice i v medailonku; v okně nechat jen „Konfucius se po požáru zeptal nejdřív na lidi“. | jinde-asie, R |
| medailonek Buddha | srovnává s Aspasií | Dva životy vybírají podle středu života; Buddhovi dát ručně Sókrata (`druhy="sokrates"`). | jinde-asie, R |
