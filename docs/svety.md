# Světy dob

Vzhled atlasu od 23. 12. 2026 (větev `revize-atlasu`). Autor 22. 12. 2026 schválil celý směr podle vzorníku (https://claude.ai/artifact/HbKJ3TNEtvK57YgCK9EZuN): každá doba má v atlase vlastní barvu, ornament a předmět a pod nimi je klidný list na čtení.

## Pravidla

1. **Barva znamená dobu.** Plná plocha v barvě doby stojí jen u věci z té doby. Stránka, která patří všem dobám (Otázky), je neutrální a barvu na ní nesou jen tečky a rozbalené hlasy.
2. **Pole nahoře, list dole.** Pole nese otázku nebo jméno, předmět a jedno hlavní tlačítko. Čte se na neutrálním listu, stejném ve všech dobách.
3. **Jeden předmět doby na obrazovku**, vyříznutý z pozadí a velký. Musí být skutečná věc z té doby s licencí v `zdroje.yaml`.
4. **Jeden větší pohyb:** nová doba se rozlije z tečky na ose. Jinde jen odpověď na najetí a stisk. Omezený pohyb a Klidný režim ho vypnou.
5. **Papír sjednocuje, nedominuje** (autor 22. 12. 2026). Jemné zrno na poli i na listu, hrana střižená nůžkami, předmět a člověk jako výstřižek. Co se čte, má jen měkký stín; co se dá stisknout, má obrys a tloušťku kartonu. Žádné pásky, sponky, špendlíky ani tečkovaný stůl. Citát na listu a postoj ve Sporu jsou ústřižky v tónu doby.
6. **Inkoust je tvůj.** Stránka, kterou tvoří student nebo učitel (deník, sbírka, hodina, dílna) a chybová stránka, stojí na inkoustovém poli (`svet="tvuj"`). Není to doba, proto nemá ornament; barvu dob nesou jen kapitoly deníku.
7. Ztmavení stránky podle čtení (nálada) patří jen k Augustinovi a se světy se nemíchá.

## Kde co je

| Co | Soubor |
| --- | --- |
| Barvy polí, ornamenty, neutrální list, hlavička na poli | `src/styles/svety.css` |
| Předmět, citát a cesta každé doby na Domů | `src/lib/svety.ts` |
| Papír: zrno, střih (`--strih-*`), hlavičky stránek na poli, vzhled karet, bloků a kreseb | `src/styles/vystrizky.css` (načítá se po `svety.css`) |
| Úvod Domů s osou dob, mozaika dob | `src/components/domu/UvodSvetu.astro`, `Doby.astro` |
| Svět stránky | vlastnost `svet` v `Zakladni.astro` (0 neutrální, 1 až 3 doba, `'tvuj'` inkoust; bez ní rozhodne období stránky, `svetStranky`). Mapa mění svět podle roku |
| Hlavička stránky na poli mimo profil a cestu | třída `.pole-hlava` ve `vystrizky.css` |
| Velká mapa | `mapa/Mapa.svelte` (kreslení a ovládání), `src/lib/mapa-kamera.ts` (kamera, štítky u okraje, místo pro lísteček), `mapa/MapaACas.svelte` (vrstvy nad mapou), viz Velká mapa |
| Výstřižky předmětů a lidí | `public/vystrizky/`, seznam `VYSTRIZKY` a `SVETY` v `src/lib/svety.ts` |
| Menší verze obrázků | `npm run obrazky`, `src/lib/obrazky.js`, `public/obrazky/w/` |
| Kontroly | `tests/data/svety.test.ts`, `tests/e2e/domu.spec.ts`, `tests/e2e/otazky.spec.ts` |

## Velká mapa

Mapa je plocha celé stránky pod pásem období a všechno ostatní leží nad ní: výprava, hledání, nástroje, karta člověka, řeka životů a osa.

- **Kamera** (`mapa-kamera.ts`): výchozí pohled dá celé období do volné části plochy, přiblížit jde 1× až 6×. Myší tažení a kolečko, prstem tažení a dva prsty, klávesami šipky, `+`, `−` a `0`. Podklad má kolem období rezervu (`rezervaPodkladu` v `mapa.ts`), aby okraj nebyl vidět.
- **Volná část** je plocha bez karty a bez ovládání. Vybraný člověk, nalezené místo i rozvinutý lísteček se vždy posunou do ní. Prvek, který nad mapou něco zakrývá, dostane `data-prekazka`.
- **Štítky**: ústřižek papíru s polem v barvě doby. Na poli je ikona člověka, když je tu sám, jinak kolik lidí tu je; bez ikony první písmeno jména. Místo ukazuje bod vedle štítku a spojí je čára. Štítek člověka mimo výřez má na poli šipku. Na celém období jméno místa a lidé, na telefonu a v tísni místo a počet, nejvzdálenější pohled jen špendlík. Po přiblížení se ukážou i místa, kde právě nikdo není („kdo tu kdy byl“).
- **Řeka životů a karta jsou zásuvky.** Na počítači ucho nad osou a list vpravo, na telefonu dvě záložky a list zespodu. Mapa si pamatuje jen to, jestli byla řeka otevřená.
- **Život vybraného:** když by zastávky jeho života ležely na celém období moc blízko u sebe (Hus, Abelárd), kamera se přiblíží na ně (`pohledNaZivot`). Celá mapa nebo zavření karty vrátí celé období.
- **Řeky a jezera** jsou součástí podkladu (`voda` v `/mapa/podklad/…json`): veletoky vždy, menší řeky až po přiblížení. Bez nich je život ve vnitrozemí prázdný papír.
- **Panel Co na mapě ukázat** leží ve vrchní vrstvě prohlížeče (`popover`), vedle svého tlačítka: nic ho nezakryje a on nezakryje kartu.
- **Trasa života** vybraného vede přes jeho zastávky, projitá část plně, zbytek tečkovaně.

### Přehrát období

Vyprávění po zastaveních, ne zrychlený posuvník. Mapa přeletí na místo, rok doběhne a papír na místě karty (na telefonu list zespodu, `mapa/PribehObdobi.svelte`) řekne rok, místo, kdo to je, s jakou otázkou přišel, jeho slova a na koho navázal. Od toho vede na mapě čára, prošlá místa zůstávají jako tečky.

- **Obsah** je v `src/data/prehravani.yaml`: úvod, 11 až 13 zastavení a závěr. `src/lib/prehravani.ts` ho kontroluje proti datům (místo v daném roce, roky v okně a za sebou, citát patří té osobě, vztah je ve `vztahy.yaml`, nechybí žádná hlavní postava, text nejvýš 250 znaků); chyba zastaví sestavení.
- **Mezitím ve světě** doplní sama data: kotvy z `udalosti.yaml` od minulého zastavení. Kotvu, kterou vypráví text, zapiš do `udalosti` zastavení.
- **Čas:** let 1,8 s, pak 3,5 s a 58 ms na znak (`TEMPO`). Celé období trvá tři až pět minut. Testy zrychlí `window.atlasPrehravaniObdobi = { tempo: 0.004 }`.
- **Vlastní cesta:** posunutá mapa vyprávění zastaví. Klepnutí na člověka, posuvník, řeka i hledání ho odloží a ucho nad osou nabídne Pokračovat. Jiné období ho ukončí.
- **Omezený pohyb a Klidný režim:** nic se samo nehýbe, ucho říká Projít období a scény obrací student tlačítky Zpět a Dál.
- **Nové období:** přidej do YAML další záznam, tlačítko se na mapě objeví samo.

## Hlavní postavy

Pár lidí v každém období, které má student poznat nejdřív, drží příznak `hlavni: true` v `src/data/lide.yaml` (čtyři až sedm na období, hlídá `tests/data/hlavni-postavy.test.ts`). Hloubka stránky (portrét, profil, medailonek) je něco jiného: říká, jak dlouhý příběh člověk má, ne jak je důležitý.

- **Lidé a směry a stránka období:** hlavní postavy na poli v barvě doby, velká karta s větou `proc` (`osobnost/HlavniPostavy.astro`). Pod nimi „Další lidé té doby“ na listu: kdo má vlastní příběh, na menší kartě, ostatní v řádcích.
- **Mapa a čas:** štítek jejich místa nese napřed velké jméno a pod ním město, má plné pole v barvě doby a silnější hranu, i na telefonu. Ostatní místa mají pole jen v tónu doby a napřed město (`listek--hlavni`, `jen-spendlik--hlavni`, `okraj--hlavni` v `Mapa.svelte`). Stojí-li na jednom místě víc hlavních postav, jdou od nejstarší. V řece životů mají tučné jméno a plný pruh, ostatní tenký. V panelu Co na mapě ukázat jde nechat jen je (platí pro tu návštěvu, vybraný člověk zůstane).
- Nikdo se neskrývá a u ostatních nestojí nic, co by je shazovalo. Nové období: stačí příznak v datech.

## Tři hotové světy

| Doba | Pole | Písmo | Ornament | Předmět |
| --- | --- | --- | --- | --- |
| 1 Řecko | terakota `#D2692F` | černá glazura | meandr | panathénajská amfora |
| 2 Helenismus a Řím | zelený mramor `#1D5541` | mramor | běžící vlna | hlava Epikúra |
| 3 Středověk | ultramarín `#1B2978` | zlato | kosočtverec | Boëthius a Filozofie, kresba zlatem |

Období 2 mělo v atlase purpur. Je zelené (verde antico) i na mapě, ose a u lidí a purpur převzalo 19. století (mauvein, první syntetické barvivo, 1856).

## Jak přidat dobu 4 až 8

1. V `svety.css` přidej `[data-svet='N'], .svet-N` s polem, písmem, tlačítkem, pásem a ornamentem a barvu tečky `--t-N` pro den i noc.
2. V `svety.ts` přidej `POLE[N]` a záznam v `SVETY`: předmět, citát ze `zdroje.yaml`, který odpovídá na „Jak mám žít?“, a cestu.
3. Předmět vyřízni na průhledné pozadí s okrajem papíru `#F6EFE2`, na výšku asi 1000 px, WebP do 120 kB (kresba do 230 kB), a doplň obraz do `zdroje.yaml`.
4. Rozšiř typ `svet` v `Zakladni.astro` a testy na dobu N. V `domu/Doby.astro` posuň dobu z malých dílů mozaiky mezi velké. Osa na Domů i přehled Otázek se doplní samy.

## Jak přidat výstřižek člověka

1. Vyřízni postavu z obrazu, který už je v `zdroje.yaml`, dej jí okraj papíru `#F6EFE2` asi 1,5 % výšky a ulož do `public/vystrizky/<osoba>.webp`, na výšku do 1080 px.
2. Do `VYSTRIZKY` v `svety.ts` přidej id obrázku a rozměry. Hlavička stránky osoby i karta v Lidech a směrech ho vezmou samy.
3. Dvojice může mít jeden společný výstřižek (Abelárd a Héloïsa): hlavička `HlavickaDvojice.astro` ho postaví na pole a karty obou dá pod něj. Portrét každého zvlášť pro Lidi a směry patří do `VYSTRIZKY_OSOB`.
4. Obraz, který se vystřihnout nedá (rukopis, postava drobná v deskovém obrazu, rytina přes celou plochu), do seznamu nepatří: hlavička ho ukáže celý s papírovým okrajem. Tak zůstali Tomáš, Avicenna, Maimonides a Kratés s Hipparchií.

## Postup

- **Část 1 (22. 12. 2026):** základ světů, pravé barvy obrazů a menší verze pro telefon, Domů, Otázky. Autor schválil jako základ.
- **Část 2 (22. 12. 2026):** papír a výstřižky, mozaika dob na Domů, hlavičky osobností, období, směrů, cest a kroků, Lidé a směry, Mapa a čas, bloky a kresby. Autorovi se líbí, chtěl větší a přehlednější mapu a dotáhnout sjednocení.
- **Část 3 (22. 12. 2026):** velká mapa, inkoustový svět pro deník, sbírku, hodinu, dílnu a 404, pojmy a kapitoly deníku v barvách dob. Autorovi se líbí, chtěl hezčí štítky na mapě (hotové).
- **Část 4 (22. 12. 2026):** sloučený celek 15, výstřižky Husa, Hildegardy, Abelárda a Héloïsy, přiblížení mapy k životu člověka, úklid starého papíru (pásky, tečky, sponky, vytržené okraje, `public/svety/`).
- **Opravy po prohlídce (22. 12. 2026):** panel vrstev na mapě nic nezakrývá; mini mapy osobností mají řeky, města a krajiny doby (`src/lib/orientace-mista.ts`, podklady `docs/podklady/mapa-orientace.md`).
- **Uzavření (23. 12. 2026):** autor schválil sloučení a zveřejnění. Provedené zadání: `docs/archiv/zadani/svety.md`.
