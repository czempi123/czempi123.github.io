# Světy dob

Větev `revize-atlasu`. Autor 22. 12. 2026 schválil celý směr podle vzorníku (https://claude.ai/artifact/HbKJ3TNEtvK57YgCK9EZuN): každá doba má v atlase vlastní barvu, ornament a předmět a pod nimi je klidný list na čtení.

## Pravidla

1. **Barva znamená dobu.** Plná plocha v barvě doby stojí jen u věci z té doby. Stránka, která patří všem dobám (Otázky), je neutrální a barvu na ní nesou jen tečky a rozbalené hlasy.
2. **Pole nahoře, list dole.** Pole nese otázku nebo jméno, předmět a jedno hlavní tlačítko. Čte se na neutrálním listu, stejném ve všech dobách.
3. **Jeden předmět doby na obrazovku**, vyříznutý z pozadí a velký. Musí být skutečná věc z té doby s licencí v `zdroje.yaml`.
4. **Jeden větší pohyb:** nová doba se rozlije z tečky na ose. Jinde jen odpověď na najetí a stisk. Omezený pohyb a Klidný režim ho vypnou.
5. Ztmavení stránky podle čtení (nálada) patří jen k Augustinovi a se světy se nemíchá.

## Kde co je

| Co | Soubor |
| --- | --- |
| Barvy polí, ornamenty, neutrální list, hlavička na poli | `src/styles/svety.css` |
| Předmět, citát a cesta každé doby na Domů | `src/lib/svety.ts` |
| Úvod Domů s osou dob, pásy dob | `src/components/domu/UvodSvetu.astro`, `Doby.astro` |
| Svět stránky | vlastnost `svet` v `Zakladni.astro` (0 neutrální, 1 až 3 doba; bez ní zůstává papír) |
| Předměty | `public/svety/` |
| Menší verze obrázků | `npm run obrazky`, `src/lib/obrazky.js`, `public/obrazky/w/` |
| Kontroly | `tests/data/svety.test.ts`, `tests/e2e/domu.spec.ts`, `tests/e2e/otazky.spec.ts` |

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
3. Předmět vyřízni na průhledné pozadí, na výšku asi 1000 px, WebP do 120 kB, a doplň obraz do `zdroje.yaml`.
4. Rozšiř typ `svet` v `Zakladni.astro` a testy na dobu N. Osa na Domů, pásy dob i přehled Otázek se doplní samy.

## Postup

- **Část 1 (hotová 22. 12. 2026, čeká na schválení):** základ světů, pravé barvy obrazů a menší verze pro telefon, Domů, Otázky.
- **Část 2 (po sloučení celků 14 a 15 do `main`):** hlavičky profilů, stránky období, přehled a kroky cest, stránky otázek.
- **Část 3:** mapa, deník, herna, pojmy a hodiny na neutrální list; úklid starých tokenů papíru.

## Zadání části 2

Model a úsilí: **Opus 5.6 · high**. Pustit, až budou celky 14 a 15 sloučené v `main`.

```
Pokračuj ve větvi revize-atlasu (worktree ~/Atlas/.claude/worktrees/revize-atlasu), část 2 „Každá doba má svůj svět“.
Přečti docs/plany/svety.md, záznam z 22. 12. 2026 v docs/rozhodnuti.md a skilly atlas-komponenta a frontend-design.
1. Ověř, že celky 14 a 15 jsou v main, a slouč main do revize-atlasu. Spusť npm run obrazky pro nové obrazy.
2. Převeď na světy: hlavičky profilů a medailonků (jméno a skutečný obraz člověka na poli jeho doby), stránky
   období, přehled cesty, kroky cest a stránku velké otázky. Pole nahoře, neutrální list dole. Texty ani bloky neměň.
3. Nálada stránky (ztmavení) zůstává jen u Augustina. Stránky bez obrazu dostanou ornament doby, ne náhradní obrázek.
4. Ověř na 390 a 1440 px ve dne i v noci, klávesnicí, v Klidném režimu a při promítání. Změř LCP na telefonu
   u Sókrata a jednoho kroku cesty. Pusť celou sadu testů a obnov referenční snímky.
5. Commituj česky do větve. Bez výslovného pokynu nic neslučuj do main a neposílej na GitHub.
Na konci dej snímky, co jsi zvážil, a celé zadání části 3 s modelem a úsilím.
```
