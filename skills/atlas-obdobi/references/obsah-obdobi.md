# Obsah plánu období

Co plán období rozhodne o lidech a hloubkách, otázkách doby a celcích, mapě a datech, náboženství doby, stránkách ze šablon a pohyblivé myšlence; čti ji před krokem 2 Postupu ve `skills/atlas-obdobi/SKILL.md` a drž se jí v krocích 2 až 6.

## Lidé a hloubky

- **Výchozí bod je Kostra osobností:** 3–5 portrétů, 7–9 profilů, asi tucet medailonků. Portrét jen tam, kde je silný životní příběh a velký vliv; dvojice se společným příběhem dostane jeden společný portrét (Kratés a Hipparchia, Abelárd a Héloïsa).
- **Kdo už je v datech** (`lide.yaml`, pole `obdobi`, `hloubka`, `medailonek`): lidé z okraje oken sousedních období tam bývají. U každé osoby plán řekne hloubku a celek, ve kterém vznikne její stránka.
- **Nová osoba v datech jen se souhlasem autora.** Plán je vypíše jako otázku s doporučením (kdo, hloubka, proč, který celek ji nese) a krok, který na ní stojí, podmíní odpovědí. Prázdná odpověď tu souhlas není. Medailonky vznikají hromadně (`atlas-data`) po celcích, které je potřebují jako hlas nebo stranu Sporu.
- **Protihlas z jiné tradice.** V antice mluví Aristotelés v sedmi cestách a na všech stránkách otázek, Seneca v pěti cestách. Plán rozloží protihlasy tak, aby každý celek měl jiný než předchozí, a v obdobích s okny i z jiné tradice (ve středověku Averroes, Maimonides, al-Ghazálí). Strana Sporu musí být v datech aspoň medailonkem s atributem.
- **Ženy jako plné hlasy** podle architektury (ve středověku Héloïsa, Hildegarda, Christine de Pizan): v celcích, ne ve zvláštní kapitole.

## Otázky doby, cesty a celky

- **Otázky doby** jsou ty, ke kterým období má cestu nebo silný hlas. Stránka období má u každé odstavec; plán je vypíše s cestami, které k nim vedou.
- **Vyváženost.** Etika (otázky 1 a 2) nejvýš třetina cest období. Otázka s nejvíc cestami v atlasu (po antice otázka 1 se čtyřmi) další nedostane, dokud otázky bez cesty (po antice 2, 8, 9, 10) nemají aspoň jednu.
- **Celek** je velká otázka s cestou a profily, které cesta potřebuje; profil bez cesty jde do celku s nejbližší otázkou. Každá cesta spíná dvě doby: příběh z období a současný případ.
- **Jiná stavba.** Deset cest antiky má stejné pořadí (Volba nebo Roztřiď, filozof, Spor, nový případ, zastánci, pravidlo) a napříč se čtou jako formulář. Plán období u aspoň jedné cesty předepíše jinou stavbu a nové bloky (Dialog, Úryvek s otázkou) dřív, než vznikne další cesta stejné stavby. Blok, který ještě není, staví `atlas-komponenta` v kroku před cestou; pořadí bloků v cestě určuje látka (`atlas-cesta` › Postup).
- **Hotové bloky:** Slož argument stojí od `interaktivita-v1` (cesta 9 ho potřebuje pro Anselmův důkaz a Gaunilův ostrov); Dialog a Úryvek s otázkou čekají na první cestu, která je potřebuje.
- **Úvody a závěry napříč.** Šablona se v jednom celku neprojeví, v deseti ano (úvody „Než si přečteš…“, závěry „Ty jsi dnes…“). Plán v zadání každého celku připomene: úvod a závěr se píšou naposledy a porovnávají s hotovými cestami období (`atlas-cesta`, `atlas-revize`).
- **Délka.** Cesty antiky mají 14 až 35 minut, průměrně 27; celá se do vyučovací hodiny nevejde. Plán s tím počítá u výběru cest pro zkoušku se studenty a pro přípravu hodiny, ne krácením.
- **Otázka bez cesty v období** dostane stránku s hlasy jen od lidí s vlastní stránkou a každá možnost úvodního případu má zastánce (`skills/atlas-cesta/references/stranky.md` › Stránka velké otázky). Odkaz z Co je náboženství? na otázku 9 se vrátí, až otázka 9 stránku dostane.
- **Myšlenkové pokusy:** jeden dva, které stojí za vlastní stránku (ve středověku třeba Avicennův létající člověk; Gaunilův ostrov nese cesta 9). Blok nebo kresba, která už stojí jinde, se na stránku pokusu vkládá se stejným id.

## Mapa, čas a data

- **Výřez a okno** jsou v `src/data/obdobi.yaml` (`okno`, `mapa`). Když má výřez `stav: navrh`, plán projde místa lidí období a navrhne výřez schválit, nebo upravit; místo mimo výřez ukáže jen štítek u okraje.
- **Kotvy** (`udalosti.yaml`, `druh: kotva`) podle Dějinných kotev architektury, každá se zdrojem; události ze životů (`druh: zivot`) s osobou. Stránka období potřebuje rok a osobu pro Mapu a čas (`mapa: { rok, osoba }` ve frontmatteru).
- **Místa s rolí a časem pro Přehrát život.** Oddíl Život na mapě dostane jen člověk s aspoň dvěma různými místy za život. Místo bez `od` a `do` dá jen odvozenou zastávku (pravidlo „od osmnácti“) bez roku a věku. Plán u portrétů a profilů předepíše v kroku dat místa s rolí a časem ze zdroje (rodiště, působiště, exil, místo smrti); tenké trasy vypíše `npx vite-node scripts/zivot-na-mape-vypis.ts`.
- **Hlasy na osu hlasů.** Nový hlas na stránce otázky se sám objeví na ose (polovina života z `narozen` a `zemrel`, nebo z `aktivni`), přidá tlačítko pod osu a mění věty po volbě. Plán spočítá hlasy každé otázky po období: nad sedm hlasů nebo s rozpětím přes tisíc let ať krok T vypíše rozvržení (`npx vite-node scripts/osa-hlasu-rady.ts`) a revize celku zkontroluje osu na 390 px. Každý hlas posune pořadí zastavení v katalogu hodin a přidá tlačítko otázky do hlavičky profilu (`skills/atlas-cesta/references/stranky.md` › Stránka velké otázky).
- **Vztahy** (učitel a žák, vliv textem) drží rodokmeny směrů, Dva životy a Kdo žil dřív?: u každé nové osoby se zdrojem.

## Náboženství doby a Mezitím jinde

- **Tradice období** podle Náboženství světa (ve středověku islám a křesťanství; judaismus stojí a naváže Maimonidem). Stránka `/nabozenstvi/<slug>/` ze šablony tradice: pole `mista` (mapka jen se jmény, seznam pod ní) a `tradice` (vazba na osoby, Kam dál z jejich medailonků). Citát z posvátného textu má `tradice`, autor mimo data `bezOsoby`.
- **Podklady k náboženství mají vlastní krok (P6N):** jiné prameny a jiná míra opatrnosti. Každou stránku čti očima věřícího té tradice i nevěřícího; výklad, o který se tradice přou, jde do otázky pro studenta; o pravdivosti rozhoduje otázka 9, ne stránka tradice.
- **Mezitím jinde** jen dvěma větami bez odkazu, dokud nové osoby nepřibývají; okno s vloženou mapkou přijde s buddhismem a čínskou tradicí.

## Stránky ze šablon

Šablony jsou v `docs/design.md` › Stránky období, směru, pokusu, úvodu a tradice. Plán je dává do celků od začátku, nejpozději do celku, který je poprvé potřebuje.

- **Stránka období** `/obdobi/<slug>/` se skládá hlavně z dat. Píše se jen úvodní scéna, perex, odstavec ke každé otázce doby a nepovinné Mezitím jinde. Scéna neopakuje scénu portrétu a o mýtu, víře a filozofii neříká nic jiného než Co je filozofie? (pět odpovědí na hrom nejsou schody); ve středověku, kde víra a rozum jsou téma (otázka 9, linie Víra a rozum), dvojnásob. Kam dál předchozího období vede na další období, které má čárkovaný okraj, dokud nemá stránku.
- **Směry:** stránku dostane směr, který nese cesty nebo portréty (v antice čtyři ze třinácti, ve středověku třeba patristika a scholastika; architektura neříká, které směry stránku dostanou); ostatní zůstávají štítkem. Směr potřebuje v datech zakladatele (`zakladatel`), vztahy učitel a žák (rodokmen se skládá sám) a spor s jiným směrem; píše se se skillem `atlas-osobnost` (`skills/atlas-osobnost/references/smer.md`). Spor dvou škol se vypráví na jedné stránce, sousední odkáže větou.
- **Anekdoty a citáty** hlídej napříč stránkami: stránky z dat (období, směr, otázka) je zopakují nejsnáz. Než plán přidělí anekdotu stránce, vyhledej ji v `src/content`; tentýž citát nejvýš dvakrát v celku.
- **Přehled období v deníku** (Tvoje <období>, `/denik/<slug>/`) nad `src/lib/tvoje-obdobi.ts` a `katalogObdobi([n])` v `src/components/denik/_katalog-obdobi.ts`. Vstup z deníku a z poslední stránky období, jen z toho, co student udělal, bez procent a typů; nese i volbu z osy hlasů.

## Pohyblivá myšlenka

Ke každému celku jedna myšlenka, kterou student pohne a uvidí ji líp než z textu: kresba s pohybem, Slož argument, prvek z dat (Dva životy, Kdo žil dřív?, osa hlasů, Přehrát život). Ozdoba ani hra na body ne. Plán ji u celku pojmenuje jednou větou a řekne, jestli jde o novou kresbu (`atlas-komponenta`, rám `Kresba.svelte`), nebo hotový prvek. Kresba s pohybem jde zastavit, po zastavení ukáže totéž co při omezeném pohybu a autor ji vidí dřív, než se popíše jako hotová.
