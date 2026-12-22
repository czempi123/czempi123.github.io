# Světy dob

Větev `revize-atlasu`. Autor 22. 12. 2026 schválil celý směr podle vzorníku (https://claude.ai/artifact/HbKJ3TNEtvK57YgCK9EZuN): každá doba má v atlase vlastní barvu, ornament a předmět a pod nimi je klidný list na čtení.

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
- **Část 4 (22. 12. 2026, čeká na prohlédnutí):** sloučený celek 15, výstřižky Husa, Hildegardy, Abelárda a Héloïsy, přiblížení mapy k životu člověka, úklid starého papíru (pásky, tečky, sponky, vytržené okraje, `public/svety/`).

## Zadání uzavření

Model a úsilí: **Opus 5.5 · medium**. Pustit až s výslovným souhlasem autora se sloučením a zveřejněním.

```
Uzavři větev revize-atlasu (worktree ~/Atlas/.claude/worktrees/revize-atlasu) „Každá doba má svůj svět“.
Souhlasím se sloučením do main, odesláním na GitHub a zveřejněním.
1. Přečti docs/plany/svety.md. Pokud main přibyl, slouč ho do větve a pusť dotčené testy.
2. Pošli větev snimky-linux-svety, počkej na referenční snímky pro Linux, prohlédni je a vezmi je do větve revize-atlasu.
3. Pusť celou sadu testů, slouč do main, pošli na GitHub a ověř kontroly i zveřejněnou stránku na počítači a telefonu.
4. Přesuň docs/plany/svety.md do docs, kde ho najde každý další celek, a odkaž na něj z docs/design.md a CLAUDE.md.
   Připrav doplnění skillů atlas-komponenta a atlas-osobnost (svět doby, výstřižek, bez pásek) jako návrh pro autora.
5. Ukliď worktree a větev. Commituj česky.
Na konci dej odkaz na web, co jsi zvážil, a zadání dalšího kroku s modelem a úsilím.
```
