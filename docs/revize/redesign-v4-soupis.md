# Redesign v4: soupis vizuálních prvků

Krok 1 systematického redesignu (zadání R6, větev `redesign-v4` z `design-pruchod`, 5. 12. 2026). Soupis jde po prvcích, ne po stránkách: co je to za prvek, kde žije, kde se používá, jaké má stavy a co je na něm slabé podle tří skillů (awwwards: koncept, typografie, rytmus, detaily; landing-page-design část B: sazba, stavy B9, náležitosti B10; motionsites: co je na snímku nejslabší). Stavy: K klid, N najetí, S stisk, F fokus, Z zvoleno, X zakázáno, P prázdno, E chyba; ✓ je, – chybí nebo není potřeba, ~ jen částečně.

## Co z měření plyne pro celý systém

Strojová prohlídka `src/` (grep přes komponenty, stránky a styly):

| Měření | Nález | Dopad |
| --- | --- | --- |
| Velikosti písma | 280 výskytů velikosti v pixelech mimo tokeny, 25 různých hodnot (9 až 34 px; nejčastěji 13, 19, 12, 14, 15, 17 px) | Stupnice tokenů (`--fs-*`) pokrývá nadpisy a čtení, ale ne drobný text, lístky a ovládání. Každá komponenta si drobné písmo volí sama: 12, 12,5, 13, 13,5, 14, 14,5 px vedle sebe. To je hlavní důvod, proč atlas působí „poskládaný“, ne vysázený. |
| Prostrkání verzálek | `.15em`, `.12em`, `.08em`, `.05em`, `.04em`, `.02em` | Nadtitulky a štítky nemají jeden hlas. |
| Hranice ovládání | vystouplé prvky (`--vyst`, `--vyst-m`, `--zved`) stojí jen na měkkém stínu; hranici 3 : 1 nemají, zvolené rozlišuje ✓ nebo kroužek | Neumorfismus: na slabém displeji a v noci se tlačítko slévá s papírem. Skill landing B9 i WCAG 1.4.11 chtějí viditelnou hranici. |
| Fokus | 89× stejné `outline: 2px solid var(--ink)` v komponentách, 5× perem, 1× 3 px | Fokus je jednotný, ale opisovaný; patří do jednoho pravidla. |
| Stín při najetí | 4 komponenty přechází `box-shadow` (Mapa, Seřaď na ose, Doplň citát, Roztřiď), 26 pravidel `:hover` mění `box-shadow` přímo | Porušuje pravidlo z `docs/design.md` › Stavy prvků (jen průhlednost vrstev a `transform`). |
| Zaoblení | `--r-ovladani` 10 px, `--r-plne`, `50%`, `--r-razitko` 3 px a k tomu ručně 1, 2, 3, 4 px | Drobné nesoulady; papír nezaobluje, ovládání ano. |
| Délky pohybu | všechny přes `--d-*` | V pořádku. |

## Tlačítka

| Prvek | Kde žije | Kde se používá | K | N | S | F | Z | X | Slabé |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hlavní | `global.css` › `.blok__tl--hlavni` (vrstvy stínu), `ui/Tlacitko.astro` | 34 souborů: pata bloků, Začít první cestu, Video, deník | ✓ | ✓ | ✓ | ✓ | – | ✓ | Plný inkoust je silný, ale stín v noci mizí; nemá barvu období, takže hlavní čin v kroku cesty nevypadá jako část té doby. Text 15 px je na hlavní čin malý (awwwards: ovládání 16 px a víc). |
| Vedlejší | `.blok__tl--vedlejsi` | 28 souborů | ✓ | ✓ | ✓ | ✓ | ✓ (`aria-pressed`, ✓) | ✓ | Bez hranice (jen měkký stín); vedle hlavního působí jako vybledlé. |
| Tiché | `.blok__tl--tiche` | 22 souborů: Začít znovu, Přeskočit, Upravit | ✓ | ✓ | ✓ | ✓ | – | ✓ | Dobré. Podtržení 1,5 px tužkou je na hranici čitelnosti v noci. |
| Odkaz-tlačítko | `ui/Tlacitko.astro` › `.tlacitko--odkaz` | 1 soubor | ✓ | ~ | – | ✓ | – | – | Duplikuje tiché; chybí najetí a stisk. |
| Malé vystouplé | `.vystouple--m` | Můj deník, Zpět, přepínače, Mapa a čas | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Totéž co vedlejší: bez hranice. |
| Ikonové kolečko | `KlidnyRezim.astro`, `PrepinacRezimu.astro` | hlavička | ✓ | ✓ | ✓ | ✓ | ✓ (`--vtla-mele`) | – | V noci skoro neviditelné; jediný rozdíl zvoleného je stín. |
| Přepínač v drážce | `global.css` › přepínač kresby, `PasObdobi.svelte`, `Posuvnik.svelte` | kresby, Mapa a čas | ✓ | ✓ | ✓ | ✓ | ✓ | – | Drážka vtlačená stínem, pilulky vystouplé stínem: dvojitý neumorfismus. |

## Odkazy

| Prvek | Kde žije | Kde se používá | Stavy | Slabé |
| --- | --- | --- | --- | --- |
| Odkaz v textu | `global.css` (`a`) | MDX celých stránek | K N F, navštívený – | Podtržení tužkou se v Newsreaderu ztrácí; najetí jen změní barvu podtržení. Navštívený odkaz se neliší, v atlasu k bloudění by pomohl. |
| Vstupy v hlavičce | `Hlavicka.astro` › `.vstupy` | každá stránka (notebook) | K N S F, aktivní vtlačený (`aria-current`) | Aktivní vstup jen vtlačený stínem; landing B9: aktuální stránka musí být zřetelná. |
| Spodní lišta | `SpodniLista.astro` | telefon | K F, aktivní vtlačený | Totéž; ikony a popisky 12 px. |
| Drobečky | `Drobecky.astro` | stránky z dat | K N F | V pořádku, 13 px. |
| Odkaz „dál“ se šipkou | `.blok__dal`, `KamDal.astro`, Domů (`*__dal`) | bloky, Domů, profil | K N F | Šipka nikde nereaguje na najetí; awwwards: malý pohyb šipky dá odkazu směr. |

## Karty a lístky

| Prvek | Kde žije | Kde se používá | K | N | S | F | Z | X | Slabé |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ležící karta | `global.css` › `.lezi-odkaz` | Domů (rozcestník, lístky „na začátek“), Kam dál, přehled cesty | ✓ | ✓ zvedne a srovná | ✓ | ✓ | – | ✓ | Dobrá; jen tři soubory ji používají, ostatní karty mají vlastní stíny. |
| Lístek cesty | `cesta/ListekCesty.astro` | Domů, otázky, deník | ✓ | ✓ | ✓ | ✓ | ✓ pahýl | ✓ čárkovaný | Vystouplý stínem jako tlačítko; papír s pahýlem by měl ležet jako jízdenka, ne vystupovat. |
| Karta vstupu, karta cesty | `cesta/CestaKarta.astro`, `osobnost/VstupyOsoby.astro` | Otázky, profil | ✓ | ~ | ~ | ✓ | – | – | Vlastní `--vyst`, jiný pohyb než ležící karta. |
| Pohlednice, složená mapa, pruh zápisníku | `pages/index.astro` | Domů | ✓ | ~ | – | ✓ | – | – | Každá věc stolu má vlastní stín a vlastní najetí. |
| Kartička pokusu, hlas, karta člověka | `TydenKarta.astro`, `HlasyOdpovedi.astro`, `mapa/KartaCloveka.svelte`, `lide/index.astro` | týden, otázka, Mapa a čas, Lidé | ✓ | ~ (box-shadow) | ~ | ✓ | ~ | – | Najetí mění `box-shadow` napřímo. |
| Lístek s páskou | `.listek-paska` | zpětná vazba bloků, Návrat | ✓ | – | – | – | – | – | V pořádku; páska je silný znak. |
| Čistý list, vytržený list, titulek s pruhem | `.cisty-list`, `.papirovy-list`, `.titulek`, `.titulek-pruh` | čtení, profil, období, otázka | ✓ | – | – | – | – | – | Nejsilnější prvek atlasu; titulky na Otázkách a v profilu jsou ale menší, než by snesly. |
| Deska s fotkou, citát | `ui/Deska.astro`, `ui/Citat.astro` | profil, kroky | ✓ | – | – | – | – | – | V pořádku. |

## Pole a volby

| Prvek | Kde žije | Kde se používá | K | N | S | F | Z | X | P | E | Slabé |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pole na psaní | `global.css` › `.blok__pole` | 14 souborů | ✓ linky | ✓ | – | ✓ | – | ✓ | ✓ placeholder | – | Dobré: linkovaný papír a pero. Prázdné pole nemá klidný pokyn, jen placeholder. |
| Hledání | `ostrovy/Hledani.svelte` | hlavička | ✓ drážka | ✓ | – | ✓ | – | – | ✓ | ✓ nic nenašlo | Drážka jen stínem. |
| Možnost Volby | `ostrovy/Volba.svelte` (`.vystouple`) | Volba, Strany, Spor | ✓ | ✓ | ✓ | ✓ | ✓ kroužek perem | ✓ | – | – | Silné (kroužek tužkou); jen bez hranice v klidu. |
| Roztřiď, Slož argument, Seřaď na ose, Doplň citát | `ostrovy/*.svelte` | bloky a hry | ✓ | ~ box-shadow | ✓ | ✓ | ✓ | ✓ | – | – | Karty mají každá vlastní stín zvednutí; přechod `box-shadow`. |
| Posuvník | `mapa/Posuvnik.svelte`, kresby, Tipni si | Mapa a čas, kresby | ✓ | ✓ | ✓ | ✓ | – | – | – | – | Jezdec vystouplý stínem. |

## Štítky a nadtitulky

| Prvek | Kde žije | Kde se používá | Slabé |
| --- | --- | --- | --- |
| Nadtitulek | `.t-nadtitulek` (12–13 px, verzálky, `.15em`) | nad nadpisy, hlava bloku | Prostrkání `.15em` je na 12 px moc řídké; jiné nadtitulky v komponentách mají `.12em`, `.08em`, `.05em`. |
| Štítek období, štítek otázky | `PasObdobi`, `HlasyOsa`, stránka období | Mapa a čas, otázky | Vtlačené stínem; tečka období dobrá. |
| Pahýl „3 ze 7“, razítko „sedí“ | `ListekCesty`, `.otisk` | cesty, hry | Silné, nechat. |
| Popisek | `.t-popisek` (12–13 px, `--ink-3`) | pod obrázky, roky | V pořádku. |

## Nadpisy a titulky

| Prvek | Token | Slabé |
| --- | --- | --- |
| Jméno na listu | `--fs-jmeno` 56–104 px | Silné; v profilu by sneslo víc vzduchu. |
| h1 | `--fs-h1` 40–64 px, `-0.02em` | Na notebooku skromné; awwwards chce titulek, který stránku nese. Prostrkání by v tomto stupni mělo být těsnější. |
| h2 | `--fs-h2` 30–44 px | Mezi h1 a h2 malý skok, nadpisy oddílů splývají s titulkem. |
| h3 | `--fs-h3` 24–30 px | V pořádku. |
| Optická velikost | Newsreader má osu `opsz` 6–72 | Prohlížeč ji nastaví sám podle velikosti; v pořádku, jen titulky ve velkých stupních potřebují těsnější prostrkání, aby nepůsobily jako zvětšený text. |

## Lišty

| Prvek | Kde žije | Slabé |
| --- | --- | --- |
| Hlavička | `rozvrzeni/Hlavicka.astro` | Pás přes celou šířku na papíře; po posunu stín. Aktivní vstup jen vtlačený. Na notebooku hodně položek v jedné řadě (vstupy, hledání, deník, dva přepínače). |
| Spodní lišta (telefon) | `rozvrzeni/SpodniLista.astro` | Aktivní vstup jen stínem. |
| Lišta kroku | `cesta/CestaHlavicka.astro`, `CestaLista.astro` | Předchozí a Další: Další je tichý, dokud student neodpoví (dobré). |
| Lišta hodiny | `rozvrzeni/ListaHodiny.astro` | V pořádku. |

## Pozadí, papír, stíny, pohyb

| Prvek | Kde žije | Slabé |
| --- | --- | --- |
| Tečkovaný papír | `body` v `global.css`, `--tecka`, `--tecky-krok` | Tečka po 22 px je na velké ploše hlučná; papír bez zrna působí digitálně. |
| Stíny | `tokens.css`: 16 stínů (vystouplé, zvednuté, vtlačené, ležící, deska, odlep, lišty) | Dva světy stínů vedle sebe: měkký neumorfismus u ovládání a ležící papír u karet. Ležící papír je fyzicky věrohodný, neumorfismus ne. |
| Pohyb | `--d-*`, `--k-*` | Systém je dobrý a střídmý. Chybí jen drobnost najetí u šipek a karty se zvedají různě. |

## Co z toho plyne (shrnutí pro krok 2)

1. **Jeden materiál pro ovládání.** Ovládání přestane vystupovat měkkým stínem a stane se výřezem z tužšího papíru: obrys v inkoustu (hranice 3 : 1), krátký ostrý stín pod hranou. Najetí ho nadzvedne, stisk přitiskne k papíru, zvolené je zatlačené s tónem papíru období a ✓. Hlavní tlačítko je inkoust s okrajem v barvě období.
2. **Jedna stupnice drobného písma.** Doplnit tokeny pro lístky, drobný text a ovládání tak, aby se 25 velikostí složilo do osmi stupňů.
3. **Jeden hlas verzálek:** nadtitulky a štítky `.1em`.
4. **Karty jen dvojí:** ležící papír, který se čte, a ležící karta, která vede jinam (`.lezi-odkaz`); vlastní stíny karet pryč.
5. **Výraznější titulky** (h1, h2, jméno) s těsnějším prostrkáním a větším skokem mezi stupni.
6. **Fokus a aktivní vstup** jednotně: fokus jedním pravidlem, aktuální stránka v navigaci podtržením perem v barvě období, ne jen stínem.
7. **Papír se zrnem a tišší tečkou**, ať stůl působí jako papír, ne jako mřížka.
