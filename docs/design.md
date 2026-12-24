# Atlas myšlení: design systém

Vzhled Spojení a jeho pohyb (větev design-v2, 7. až 15. 11. 2026). Hodnoty žijí v kódu, tady jsou jen pravidla a mapa souborů: tokeny v `src/styles/tokens.css`, třídy papíru a pohybu v `src/styles/global.css`, komponenty v `src/components/`. Jak se komponenta staví, testuje a fotí, drží skill `atlas-komponenta`; tenhle dokument to neopakuje. Dlouhá verze z 15. 11. 2026 (podrobnosti bloků, deníku a Mapy a času) je v `docs/archiv/design-2026-11-15.md`, plátno s návrhem: https://claude.ai/artifact/LFhmRMNnjzfSfq5xvt7dNQ.

## Principy

1. **Papír a inkoust.** Papír se zrnem je stůl, na kterém leží listy, lístky a výstřižky. Co jde zmáčknout, je výřez z tužšího papíru (karton: obrys tužkou, pod hranou jeho tloušťka); co je zatlačené s obrysem inkoustu, je zvolené nebo aktivní; co leží, se čte (redesign-v4).
2. **Barva říká, kde v dějinách jsem.** Každé období má inkoust a papír; rozlišení nikdy nestojí jen na barvě, vždy je u ní číslo nebo název.
3. **Klid pro čtení, hra pro dělání.** Souvislý text leží na čistém listu, aktivita na čtverečkovaném pracovním listu (redesign-v4). Student na první pohled pozná, kde čte a kde je na tahu.
4. **Pohyb odpovídá na čin studenta.** Nic se nehýbe samo, aby si toho všiml.
5. **Den a noc jsou rovnocenné.** Oba režimy drží WCAG AA; noc je teplý noční zápisník, ne modročerná.

## Tokeny

Všechno v `src/styles/tokens.css`; komponenta bere barvy, stíny, písma i délky jen odtud. Kontrast celé matice inkoustů na plochách ve dne i v noci hlídá `tests/data/kontrast.test.ts`.

| Skupina | Tokeny | Kdy |
| --- | --- | --- |
| Papír a plochy | `--papir`, `--list`, `--plocha`, `--plocha-m`, `--listek` | stůl, list ke čtení, vystouplé ovládání, malé vystouplé, lístek a poznámka |
| Linky | `--linka` (řádky, perforace), `--tuzka` (hranice ovládání 3 : 1) | `--linka` nikdy jako jediná hranice ovládání |
| Inkousty | `--ink`, `--ink-2`, `--ink-3`, `--ruka`, `--na-inkoustu`, `--na-papiru` | text, perex, popisek, poznámka rukou, text na hlavním tlačítku, text na pruhu období |
| Období | `--p-N` inkoust, `--pp-N` papír (pruh, lístek pásu); třída `.obdobi-N` nastaví `--p` a `--pp` | inkoust se v noci zesvětlí, papír zůstává |
| Pero studenta | `--pero` (modré, fialové, sépiové podle `data-pero` na `<html>`), `--cervena-tuzka` | co student napíše nebo zvolí; červená tužka jen v Najdi slabé místo |
| Stíny | `--karton` (tloušťka výřezu), `--vyst`, `--vyst-m`, `--zved`, `--vtla` (zvolené: obrys inkoustu 2 px), `--vtla-mele` (drážka a pole: obrys tužkou), `--vtla-hl` (stisk), `--vyst-ink`, `--zved-ink`, `--vtla-ink`, `--mekky-ink`, `--mekky-ink-zved`, `--lezi`, `--lezi-zved`, `--lezi-tlak`, `--deska`, `--odlep`, `--lista-stin`, `--hlavicka-stin` | výřez z kartonu, zvednutý při najetí, zatlačený, ležící papír. Hranu hlavního tlačítka v barvě období skládá `global.css` z `--p` (`--hrana-p`) |
| Tvary | `--strih-1`, `--strih-2` (střižená hrana), `--foto` (ve dne nic, v noci lehké ztlumení; obrazy mají své barvy), `--zrno` (šum papíru), `--natoceni` | `--natoceni` násobí malá natočení papíru (Klidný režim ho dá na 0) |
| Písma | `--font-titul` Fraunces (nadpisy h1 až h3, titul, jméno na listu; redesign-v4), `--font-serif` Newsreader (čtení), `--font-sans` Instrument Sans (ovládání, popisky), `--font-ruka` Kalam (poznámky, pruh se jménem, studentova ruka) | všechna lokálně (`Pisma.astro`) |
| Stupnice | `--fs-display` (titul Domů), `--fs-jmeno`, `--fs-h1` až `--fs-h3`, `--fs-titulek` (karta, lístek, 20–24), `--fs-citat`, `--fs-perex`, `--fs-text`, `--fs-listek` (text lístku a zpětné vazby, 17–19), `--fs-maly` 16, `--fs-drobny` 14, `--fs-ruka-l`, `--fs-ruka`, `--fs-ovladani-l` 17, `--fs-ovladani` 16, `--fs-popisek`, `--fs-nadtitulek` (prostrkání `.1em`) (s `--lh-*`, `--ls-*`); třídy `.t-display`, `.t-titulek`, `.t-listek`, `.t-maly`, `.t-drobny` | plynule mezi 390 a 1440 px; `--meritko` zvětší vše (promítání 1,5). Komponenta nebere velikost v pixelech, ale stupeň (redesign-v4) |
| Světy dob | `--pole`, `--na`, `--na2`, `--kus`, `--nakus`, `--pas`, `--napas`, `--orn` (třída `.svet-N` nebo `data-svet` na `<html>`), tečky `--t-1` až `--t-3` | plné pole doby, text na něm, tlačítko, pás s ornamentem; `src/styles/svety.css`, pravidla v `docs/svety.md`. Pod polem je neutrální list s jemným zrnem |
| Střih papíru | `--strih-1` až `--strih-3`, `--strih-pole`, `--zrno-pole`, `--vystr`, `--na-vystr` | nůžkami ustřižená hrana listu, karty, štítku a pole; zrno na poli; papír výstřižku stejný ve dne i v noci; `src/styles/vystrizky.css` |
| Mezery a rozvržení | `--s-1` až `--s-10` (4 až 96 px), `--okraj`, `--ctenarsky-sloupec` 680 px, `--hlavicka`, `--spodni-lista`, `--dotyk` 44 px, `--hodina` | |
| Zaoblení | `--r-papir` 0, `--r-razitko` 3 px, `--r-ovladani` 10 px, `--r-plne` | papír se nezaobluje |
| Pohyb | délky `--d-*` a křivky `--k-*` (oddíl Pohyb) | při omezeném pohybu všechny délky 0 |

Přezdívky starých jmen (`--paper`, `--surface`, `--pc*`, `--period-N`, tinty a desky období, `--muted`, `--r-full`) už v `tokens.css` nejsou. Kdo je najde ve starém vzoru nebo v archivu, vezme nové jméno. Barva období v `obdobi.yaml` je `--p-N`.

## Papír

**Světy dob (22. 12. 2026):** od `svety.css` a `vystrizky.css` platí na všech stránkách jemnější papír: zrno, střižená hrana, výstřižky a měkký stín, bez pásek, teček a natržených okrajů. Popisy níže platí pro stavbu tříd; vzhled přebíjejí tyto dva soubory.

### Spojení

Schválené 7. 11. 2026 ze tří směrů na plátně:

- **Z A (Cestovní deník):** papír, fotka a citát jako ústřižky, razítko, cesty jako lístky s pahýlem, otázky vtlačené do papíru, pojem s poznámkou na okraji, zakroužkovaná vtlačená možnost a linkované pole; písma.
- **Z B:** záhlaví (aktivní vstup a hledání vtlačené, Můj deník vystouplý) a Proč kalich (ikona ve vtlačeném kolečku).
- **Z C:** jméno na vytrženém listu a pod ním pruh papíru v barvě období s větou o člověku (titulek s pruhem).

**Titulky** (redesign-v4): `.titulek` se tiskne přímo na papír stolu bez vytrženého listu, `.titulek-pruh` se přelepí pod něj.

**Hlavní třídy** (`global.css`): `.cisty-list` (souvislý text na listu), `.listek-paska` (lístek zpětné vazby), `.vystouple` a `.vystouple--m` (vrstvy stínu najetí a stisku), `.lezi-odkaz` (ležící karta, která se po najetí zvedne), `.titulek` a `.titulek-pruh` (jméno na listu a pruh), `.rozlozit` (lístek se rozloží), `.blok` a `.blok__*` (rám aktivity). Deska s fotkou je `ui/Deska.astro`, razítko člověka `ui/RazitkoCloveka.astro`.

**Den** (redesign-v4): teplejší krémový papír `#EEE8DA`, list `#FCF9F1`, na něm zrno (`--zrno`).

**Noc** (`data-theme="dark"` nebo nastavení systému): papír `#1D1B18`, list o stupeň světlejší, pruh stejný papír období, fotka ztlumená. Tisk: bílý papír bez zrna a stínů.

### Pravidlo střídmosti

Papír je kulisa, ne obsah.

- **Na obrazovce nejvýš jedna ozdoba, která nic nenese.** Pásky, sponky a špendlíky atlas od prosince 2026 nemá: papír prostě leží, drží ho střižená hrana a stín (`docs/svety.md`, pravidlo 5).
- **Text delší než dvě věty se nenatáčí.** Natočení je jen u lístků, karet a desek, vždy přes `calc(Xdeg * var(--natoceni))`.
- **Rukou (Kalam) nic delšího než poznámka.** Zpětná vazba, citát a vysvětlení pojmu na stránce jsou tiskem; v Klidném režimu i poznámka na okraji.
- **Nový předmět se staví z tokenů, které už jsou,** a má klidový stav pro omezený pohyb.
- **Deska bez obrazu a bez osoby** nese ornament období tužkou, nikdy prázdný rámeček.

### Stavy prvků

| Prvek | Klid | Najetí | Stisk | Zvoleno | Zakázáno |
| --- | --- | --- | --- | --- | --- |
| Hlavní tlačítko | plný inkoust, hrana 3 px v barvě období (`--hrana-p`) | hrana 4 × 5 px, −1 px | hrana zmizí, `--vtla-ink`, +1 px | nemá | zploštělé, čárkovaný okraj tužkou, text `--ink-3` |
| Vedlejší tlačítko | `--plocha`, obrys tužkou a hrana kartonu (`--vyst`) | obrys inkoustem, vyšší hrana (`--zved`), −1 px | `--papir`, `--vtla-hl` | `--vtla` (obrys inkoustu 2 px) a ✓ (`aria-pressed`) | jako hlavní |
| Tiché tlačítko | podtržené tužkou | podtržení inkoustem 2 px | +1 px | nemá | bez podtržení, `--ink-3` |
| Ikonové (přepínače v záhlaví) | kolečko, `--vyst-m` | `--zved` | `--vtla-hl` | `--vtla` (Klidný režim zapnutý) | zploštělé, čárkované |
| Vstup v navigaci | text | podtržení | +1 px | aktuální stránka: zatlačená pilulka s obrysem inkoustu (`--vtla`, `aria-current`) | nemá |
| Lístek cesty | `--vyst` | `--zved`, −2 px | `--vtla-hl` | cesta, ve které jsi: `--vtla`, pahýl „3 ze 7“ | připravujeme: bez stínu, čárkovaný |
| Štítek a drážka | `--vtla-mele` (obrys tužkou) | podtržení | `--vtla-hl` | `--vtla`, tečka v barvě období, tučně (`aria-current`) | bez stínu, čárkovaný |
| Karta | ležící, natočená, `--lezi` | narovná se, −3 px, `--lezi-zved` | `--lezi-tlak` | zapadne do papíru `--vtla` | bez stínu a šipky, čárkovaná |
| Pole | řádky `--linka`, spodní linka `--tuzka` | linka `--ink` | nemá | nemá | řádky slabší, linka čárkovaná |
| Možnost Volby | `--vyst` | `--zved`, −1 px | `--vtla-hl` | `--vtla` a kroužek tužkou v barvě období | po odeslání zploštělá, čárkovaná |
| Pojem | vlnovka `--tuzka` | vlnovka `--ink`, poznámka podložená lístkem | nemá | nemá | nemá |
| Šipka v odkazu | ikona `dal` (`.ikona--sipka`) | posun o 3 px doprava (ne při omezeném pohybu a v Klidném režimu) | nemá | nemá | nemá |

Každé ovládání má hranici 3 : 1 i bez stínu (obrys `--tuzka`, zvolené obrys `--ink` 2 px); stín jen dodává tloušťku papíru. Zvolené má navíc kroužek, tečku, ✓ nebo tučný řez, zakázané čárkovaný okraj. Fokus z klávesnice je všude stejný: 2 px `--ink`, odsazení 3 px, jen `:focus-visible`. Najetí mění jen průhlednost vrstev stínu (`::before`, `::after`) a `transform`, ne `box-shadow`.

## Pohyb

### Tokeny

| Token | Hodnota | Kde |
| --- | --- | --- |
| `--d-stisk` | 120 ms, `--k-stisk` | najetí, stisk, vtlačení, zvednutí karty |
| `--d-bod` | 180 ms | body lidí v Mapě a čase |
| `--d-listek` | 240 ms, `--k-papir` (razítko `--k-dopad`) | lístek zpětné vazby a pojmu, razítko, krátký přechod |
| `--d-odkryti` | 280 ms | Odkryj |
| `--d-tah` | 300 ms | tužka dokreslí kroužek |
| `--d-presun` | 320 ms | karta do koše, mince po škále, Dva životy |
| `--d-list` | 400 ms, `--k-list` | posun listu mezi kroky cesty, let fotky na desku |
| `--d-otoceni` | 900 ms | otočení listu mezi stránkami |
| `--d-prichod`, `--z-prichod` | 420 ms, krok 80 ms | příchod na profil: titulek a pruh po sobě |
| `--z-karta` | krok 40 ms | rozdání karet po jedné (herna: `.rozdat` s `--i`) |
| `--d-kamera` | 600 ms | kamera Mapy a času |

Křivky: `--k-stisk` (stav prvku), `--k-papir` (papír se pokládá, nikdy nepřestřelí), `--k-list` (celý list a kamera), `--k-dopad` (razítko dopadne bez odskoku).

### Pravidla

- **Kdy ano:** po činu studenta (stisk, volba, odkrytí, pojem, další krok, posun roku); jednou při příchodu na stránku s titulkem s pruhem nebo deskou; v kresbách, které pohyb mají v sobě.
- **Kdy ne:** oddíly při posouvání nevyjíždějí, nic nebliká a neodskakuje. Pohyb nikdy neschovává obsah: text je čitelný i uprostřed přechodu.
- **Jen `transform` a `opacity`;** výjimka je tah tužky (`stroke-dashoffset` v malém SVG).
- **Omezený pohyb** (`prefers-reduced-motion`): délky v `tokens.css` jsou 0 a `global.css` zkrátí každý přechod na 0,01 ms. Klidový stav je konec pohybu, ne začátek: kroužek celý, lístek rozložený, nová stránka hned. Kresby stojí a text pod nimi říká totéž. Co má být skryté jen do připravení, skrývej přes `display`, ne `visibility`.

### Přechody mezi stránkami

`@view-transition { navigation: auto }` a typy z `pagereveal` (skript v hlavičce `src/layouts/Zakladni.astro`, styly `global.css` › Přechody):

| Typ | Kdy | Co se stane |
| --- | --- | --- |
| `dalsi`, `zpet` | běžný příchod, návrat v historii | list se ohne od pravého dolního rohu ke hřbetu a odkryje novou stránku (`--d-otoceni`, rub listu `.otoceni-ohyb`, třída `otaci-se`); Zpět ho odvine |
| `krok-dal`, `krok-zpet` | sousední kroky téže cesty (`typPrechoduKroku`) | list se posune doleva nebo doprava (`--d-list`) |
| `kratky` | pojistka plynulosti nebo Klidný režim | stará stránka jen zmizí nad novou (`--d-listek`, jen průhlednost) |

Hlavička a spodní lišta stojí. **Příchod na profil** (titulek, pruh) jen při nové návštěvě, ne po Zpět; **let fotky** z karty na desku nastaví `view-transition-name` jen na kliknuté kartě a cílové desce. Firefox přechody mezi dokumenty nemá: stránka se přepne bez animace a nic nechybí.

### Pojistka plynulosti

`src/scripts/plynulost-prechodu.ts`: skript v hlavičce změří každé otočení listu (snímky od `pagereveal` do konce přechodu, jen ve viditelném okně). Když dvě ze tří posledních měření mají pod 30 snímků za sekundu, zapíše do `localStorage` (`atlas-plynulost`) krátký přechod a další příchody na tom zařízení dostanou typ `kratky`. Na plynulém zařízení se nic nemění (rozhodnutí po R, otázka 5: otočení zůstává 900 ms). Testy `tests/data/plynulost-prechodu.test.ts`, `tests/e2e/ram.spec.ts`.

### Klidný režim

Přepínač v záhlaví (`src/components/rozvrzeni/KlidnyRezim.astro`, ikona `klid`; bod 12 Vizuálních zlepšení) pro čtenáře, kterým zdobení ztěžuje čtení. Stav je v `localStorage` (`atlas-klidny` = `1`); atribut `data-klidny` na `<html>` nastaví první skript v hlavičce ještě před vykreslením, takže nic neproblikne. Zapnutý dá:

- **krátké přechody** i bez nastavení systému: každý příchod typ `kratky` (i mezi kroky cesty), bez příchodu na profil a bez letu fotky;
- **čistý papír:** `--natoceni: 0` (`:root[data-klidny][data-klidny]`, dvojitý atribut drží váhu nad nočním režimem);
- **poznámky pojmů na okraji tiskem** (Newsreader 16 px, `ui/Pojem.astro`); přepnutí rozmístí poznámky znovu (`resize`).

Kresby s pohybem a pohyb bloků po činu studenta zůstávají; výjimka je herní pohyb (rozdání, otočení kartičky, otisk „sedí“), který stojí na konci stejně jako při omezeném pohybu. Ovládá se klávesnicí (tlačítko s `aria-pressed`). Test `tests/e2e/klidny-rezim.spec.ts` (390 a 1440 px, den a noc, axe, bez probliknutí, krátký přechod, poznámky tiskem).

## Rozvržení

- **Hlavička** (`rozvrzeni/Hlavicka.astro`): leží na poli doby; logo Agora ze skládaných útržků papíru (velké A na kusu v barvě doby, po najetí se srovnají), vstupy jako prostý text a aktuální na plném ustřižku, hledání v obrysu (`/`), Můj deník s tichou tečkou, když čeká Návrat, Klidný režim a přepínač dne a noci. Na telefonu Zpět místo loga a spodní lišta s pěti vstupy (`SpodniLista.astro`).
- **Hlavička na poli doby** (vlastnost `svet` v `Zakladni.astro`; `'tvuj'` je inkoustové pole deníku, hodiny a dílny): leží rovnou na poli, bez záložek; aktuální stránka je plný kus v barvě tlačítka.
- **Čtenářský sloupec** 680 px na středové ose; přes celou šířku jen hlavičky s deskou a oddíly na mřížce (Doba a lidé, Velké myšlenky, Zkus to žít, Kam dál). Blok v profilu má 680 px, v kroku cesty až 960 px.
- **Pevné lišty** (telefon, krok cesty, lišta hodiny) nesmějí zakrýt prvek s fokusem: `scroll-padding` a dorovnání po fokusu z klávesnice v `Zakladni.astro` (test `fokus-lista.spec.ts`). Nová pevná lišta patří do jeho selektoru.
- **Čin na kartě** (`.cin`): řádek s činem uvnitř karty, která celá vede jinam, je malé tlačítko z kartonu; po najetí na kartu se zvedne (redesign-v4).
- **Klikací je poznat tvarem** (autor 5. 12. 2026): co vede jinam, je z kartonu (obrys tužkou, hrana kartonu `--karton`, po najetí obrys inkoustem); šipka nikdy není jediný znak. Karty odkazů, listy otázek, lidé v Době a lidech i lístky na začátek proto šipku nemají.
- **Ležící karta** (`.lezi-odkaz`) je jediný způsob, jak udělat papír, který vede jinam: natočení `--nat` násobí `--natoceni`, stín najetí jen průhledností vrstev. Rozcestník a lístky „na začátek“ na Domů i Kam dál na přehledu cesty ho používají (designový průchod 5. 12. 2026).
- **Domů** (`svet={1}`): otázka „Jak mám žít?“, odpověď jedné doby, její předmět a cesta (`domu/UvodSvetu.astro`); osa dob pod nimi mění celý svět úvodu, volba přežije návrat zpět. Dole Nevíš, kde začít? s první cestou, čtyři vstupy s obrazem, dnešní pokus a pohlednice (střídají se po dnech, `vyberDne`), složená mapa, pruh zápisníku, mozaika dob (`domu/Doby.astro`: tři velké díly s výstřižkem, pět menších s ornamentem, spáry střižené šikmo) a dvě stránky na začátek.
- **Otázky** (`svet={0}`): řádek otázky vede na její stránku, tečky na ose ukazují, kdy na ni kdo odpovídal; po rozbalení jména podle dob a lístky cest. Bez skriptu je vše rozbalené.

## Bloky a aktivity

Blok se do MDX vkládá jedním řádkem z `src/components/bloky/index.ts`; obsah Volby, Roztřiď, Změň jednu věc, Spor, Slož argument a her herny (Seřaď na ose, Kdo to řekl?, Tipni si, Kde to bylo?, Doplň citát, Páry, Pravý, nebo podvržený?, Najdi slabé místo, Kdo by to řekl?) je v YAML (`src/content/bloky/<id>.yaml`, schéma `src/lib/bloky-schema.ts`), Příběh, Odkryj a Kdo žil dřív? se píšou v MDX. Jak blok psát, drží skill `atlas-cesta`; jak ho stavět, `atlas-komponenta`. Všechny bloky a kresby jsou pohromadě v dílně `/dilna/bloky/`, všechny prvky ve všech stavech ve vzorníku `/dilna/vzornik/` (redesign-v4).

- **Rám aktivity** (`ostrovy/RamAktivity.svelte`, bez stavu `bloky/RamAktivity.astro`): samostatný blok je čtverečkovaný pracovní list se štítkem rodiny aktivit v papíru období přes horní hranu a perforací nad patou (redesign-v4, R7); blok uvnitř jiného papíru je pole se čtyřmi rohovými značkami; hlava (nadtitulek z dat, tečka období, název, razítka lidí), zadání (`.blok__scena`, `.blok__otazka`), plocha, zpětná vazba jako lístek (snippet `vazba`), pata (`Začít znovu` vlevo, hlavní čin vpravo; snippety `hlavni`, `znovu`). Props `id`, `obdobi`, `nadtitulek`, `nazev`, `lide`, `labelledby`, `ulozeno`, `cerstve`, `bind:vazbaPrvek`. Nová hra je jen vnitřek plochy; kořen má třídu `.blok`.
- **Studentova ruka:** jediné místo pro Kalam; pole `.blok__pole` a zvolené `.blok__ruka` jsou Kalamem v barvě `--pero`; pero se vybírá jednou (`VolbaPera.svelte`).
- **Co se ukládá:** vše jen v prohlížeči, záznam `atlas-denik` verze 1 (`src/lib/denik.ts`): zápisy do Mých odpovědí, stav bloků, aktivita, postup cest, čtení profilů, hodiny, výzvy a týdny. Při promítání hodiny pracuje deník promítání v `sessionStorage`. Bez `localStorage` bloky fungují do zavření stránky.
- **Herní pohyb** (`global.css` › Herní pohyb, herna-v1): `.rozdat` (karta přiletí z balíčku, zpoždění `--i` × `--z-karta`), `.otocna` s `.otocna__vnitrek`, `.otocna__lic`, `.otocna__rub` a stavem `.otocena` (otočení `--d-list`, `--k-list`), `.herni-otisk` s `.otisk` (kulaté razítko „sedí“ v inkoustu období, dopad `--d-listek`, `--k-dopad`). Jen po činu studenta; při omezeném pohybu i v Klidném režimu stav hned na konci.
- **Hry herny** (znalostní): nadtitulek „Hra“, název formátu pod ním (`nazev` rámu), otázka `.blok__otazka--mala`. Výsledek je jen „sedí“ (otisk a lístek), nebo „zkus to jinak“ (lístek s šipkou tužkou, Kalam, a jedna věta tiskem, kam se podívat); nic se nepočítá. Do deníku jen stav bloku a aktivita, žádný zápis. Logika a zamíchání se semínkem (stejné pořadí po obnovení) v `src/lib/herna/`. **Pointa není paměť** (K2): hra dává do ruky, podle čeho uvažovat (myšlenku osoby z `proc`, vztahy z `vztahy.yaml`), odkrytí řekne, o čem věta je a kdo na koho navázal; roky jsou jen drobný údaj (`.karta-osy__rok` 12,5 px, `--ink-2`).
  - **Seřaď na ose** (`<SeradNaOse id="…" />`, druh `serad`): tři až šest karet (lidé podle narození nebo smrti, události) na šňůře s kolíčky, v rámu pod 860 px svisle (čtenářský sloupec i telefon), jinak vodorovně (krok cesty, dílna); pod jménem od začátku napověda, podle čeho řadit (`.karta-osy__napoveda`, Newsreader 14 px, `--ink-2`; `napoveda` z YAML, jinak první věta `proc` z dat; revize R); tažení, klepnutí na dvě karty (prohodí se), klávesnice (šipky, Enter zvedne a položí, Escape vrátí); po kontrole značky dvojic ✓ a ⇄ a „zkus to jinak“ jmenuje první obrácenou dvojici („„Platón“ a „Sókratés“ zatím visí obráceně.“); otisk „sedí“ svisle dole u konce šňůry; roky drobně až po správném pořadí, mezi sousedy `.vazba-osy` (vztah z dat, tradovaný s „vypráví se“, jinak „mohli se potkat“, u jiné tradice jen „žili ve stejné době“; `src/lib/herna/vazby.ts`); po třech kontrolách Ukázat pořadí.
  - **Kdo to řekl?** (`<KdoToRekl id="…" />`, druh `kdo-rekl`): série otočných kartiček s citátem ze `zdroje.yaml`, nad razítky pokyn Kalamem (`pokyn`), u razítka jméno a první věta `proc` z dat (pod 520 px rámu pod sebou, jinak dva sloupce); věta, která citát opisuje, zastaví sestavení (`prozrazuje`); zkusené razítko zakázané, po trefě rub s pointou nahoře (`pointa` v YAML), větou, jménem, dílem a místem („Zapsal Platón: …“) a odkazem na stránku osoby; Další karta v patě, po poslední souhrn.
  - **Tipni si** (`<TipniSi id="…" />`, druh `tipni`, osoby `a` a `b`): papírové pravítko v lidských životech (ryska po generaci), jezdec v barvě pera nad průhledným `input type="range"` (`aria-valuetext` „tři lidské životy“, 0 = „mohli se potkat“); Zkontrolovat odhad, „sedí“ v rozpětí (`sediOdhad`), jinak směr; po dvou odhadech Ukázat, jak to bylo; po odhalení ryska v inkoustu období, čárkovaná svorka k odhadu a věty z dat (`vzdalenost()` z `cas-mapy.ts`, vztah z `vazbaDvou`).
  - **Kde to bylo?** (`<KdeToBylo id="…" />`, druh `kde`, `osoba`, `misto`, `role`, `kde` v 6. pádu): slepý výřez mini mapy osoby (sdílený obrys `/podklad/<klíč>.svg`, nejvýš 640 px), klepnutí nebo kříž šipkami a Enter položí špendlík; razítko místa, čárkovaná spojnice, vzdálenost jen slovem (`vzdalenostSlovem`), věta z dat o pobytu (`vetaPobytu`); popisky na opačných stranách (`stranyKde`).
  - **Doplň citát** (`<DoplnCitat id="…" />`, druh `doplnit`, `citat`, `slovo`, `zameny` se `vazba`, `pointa`): věta s vtlačenou mezerou a tři výstřižky (tři papíry a písma, zubatý okraj), tažení, klepnutí nebo Enter; u záměny „zkus to jinak“ s tím, co by věta tvrdila; se správným slovem pointa, celý citát s místem a „A kdyby tam stálo…“ u všech záměn.
  - **Páry** (`<Pary id="…" />`, druh `pary`, `pary` s `pojem`, `situace`, `jinak`, `vazba`; `pasti` s `pripomina`): pojmy z kolekce `pojmy` (pod jménem první věta vysvětlení) a situace se dvěma pastmi stejného slova; spojení klepnutím na pojem a situaci v libovolném pořadí, z klávesnice seznamem u pojmu a Spojit (řádek se ukáže jen při ovládání klávesnicí, `data-klavesnice` na ploše); čára tužkou v SVG (`--tuzka`, tah `--d-tah`), pod `560 px` rámu levým okrajem, jinak přes mezeru mezi sloupci; pár vedle čárkovaně s lístkem, co situace ukazuje; po třech párech vedle Ukázat páry; nakonec věta ke každému páru a ke každé pasti (`src/lib/herna/pary.ts`).
  - **Pravý, nebo podvržený?** (`<PravyNeboPodvrzeny id="…" />`, druh `pravy`, `karty` s `pripsani`, `odkud`, `overeni`): ústřižek z obrazovky telefonu (lišta aplikace, věta bezpatkově, čárkovaný střih), pod ním razítko člověka s první větou `proc`; dvě razítka (kulaté „řekl to“, hranaté „neřekl to“, podle rodu), otisk v barvě pera přes roh ústřižku a proužek s opravou přímo na něm; lístek s původem ze `zdroje.yaml › pripsani` (`puvodPripsani`: co doopravdy stojí v pramenu, kdo větu napsal, nebo že původ neznáme, kde koluje) a větou, jak si citát ověřit; Další ústřižek, nakonec souhrn s opravou u každé věty.
- **Názorové formáty herny** (K3): vlastní nadtitulek místo „Hra“, žádné „sedí“ ani otisk, do deníku zápis (`ulozZapis`, druh zápisu `slabe`, `kdo-by`); hlas je razítko, jméno, proč a citát s místem (`ostrovy/HlasHerny.svelte`, `hlasHerny` v `bloky/_kontrola.ts`).
  - **Najdi slabé místo** (`<NajdiSlabeMisto id="…" />`, druh `slabe`, nadtitulek „Tvůj škrt“; `karty` jako Slož argument se `skrtl` a `hajil`, `drzi.hlasy`): věty na linkovaném listu (linky nese každá věta, `--radek` 2,45 × `--fs-text`, okraj s čísly za čarou `--cervena-tuzka`), klepnutí přeškrtne premisu červenou tužkou po každém řádku (`getClientRects`, `stroke-dashoffset`), nebo „Žádnou, argument mi drží“; nepovinné Proč, Zapsat do deníku; pak kdo by větu škrtl s tebou a kdo ji hájil (u „drží mi“ zastánci a kdo by argument napadl).
  - **Kdo by to řekl?** (`<KdoByToRekl id="…" />`, druh `kdo-by`, nadtitulek „Dnešní věta“; `veta`, `odkud` z `ODKUD` v `src/lib/herna/kdo-by.ts`, `moznosti`, `atlas`, `odmitl`): výstřižek jako bublina (chat, rada kamaráda, komentář) nebo plakátek (reklama, motivační obrázek), razítka lidí s první větou `proc`, nepovinné Proč, Zapsat do deníku; lístek „Atlas by vybral…“ s citátem z pramene a „Kdo by větu odmítl“; volba zůstává a nehodnotí se.
- **Hra na stránce osoby** (K4, `osobnost/HraOsoby.astro`, logika `src/lib/herna/aktivity.ts`): medailonek dostane nad Dobou a lidmi jednu hru sestavenou z dat (vyhnanství nebo daleká cesta: Kde to bylo?; věta člověka ze vztahů: Kdo to řekl? s jednou kartou; mezera aspoň jednoho lidského života k tomu, koho četl: Tipni si; jinak Kdo žil dřív?), sousední stránky v seznamu Lidé se liší (výjimka, kde to data nedovolí: Zénón z Eleje a Démokritos), výběr je pevný; obaly her berou `obsah` místo id. **Rub Kdo to řekl? z dat** (O): nahoře `oCem` citátu ze `zdroje.yaml` (jedna věta, o čem citát je, skillem `atlas-psani`), pod ní drobně vztah (`.kartka__vztah`, sans `--fs-popisek`, `--ink-2`); vybraný citát bez `oCem` zastaví sestavení. Dlouhý život bez vztahu z kandidátů vypadl (revize R). V katalogu hodin nese Kdo to řekl? z dat stránku ve 2. pádě („Čí je ta věta? · u Theofrasta“, `otazkaVKatalogu`).
- **Hra v profilu** (T): řádek `<HraOsoby osoba="…" />` nad `<DobaALide>` dá profilu hru z dat jako medailonku (Aristotelés, Parmenidés, Epiktétos s `bez="kde"`); profil bere citáty až po medailoncích, citát z vlastního textu ani autora díla mezi razítka nedostane. Ostatní profily mají dál Kdo žil dřív? v MDX.
- **Hra stránky období a otázky** (T, `bloky/HraStranky.astro`, `src/lib/herna/komponenty.ts`): jeden řádek `hra: <id>` ve frontmatteru; šablona dá blok ve čtenářském sloupci pod Lidé a směry, resp. pod Proč to tak viděli, a katalog hodin ho zná na konci toho oddílu. Prameny stránky dostanou prameny bloku. Na stránce otázky stojí hra uvnitř oddílu `#<slug>-po`, který se odkryje až po prvním názoru; při promítání hodiny ho zastavení bloku odkryje samo (`src/scripts/hodina-lista.ts › oznacUsek`, revize R).
- **Do hodiny** (K5, `<DoHodiny />` na konci posledního kroku, obsah `src/content/do-hodiny/<slug cesty>.yaml`, `src/lib/do-hodiny.ts`): lístek pro učitele s otázkou do dvojice a pro celou třídu; na stránce skrytý (`display: none`, mimo hledání), vidět jen při promítání a v přípravě hodiny jako zastavení `b:cestaN-do-hodiny` s oběma otázkami.
- **Sebehodnocení** (K5, `ostrovy/Sebehodnoceni.svelte`, `src/lib/sebehodnoceni.ts`): pod Závěrem cesty v každé cestě (vkládá ho `bloky/ZaverCesty.astro`) dvě nepovinná pole Co už umím a Co mi ještě není jasné, ukládají se sama do deníku (druh `sebehodnoceni`); Moje filozofie je ukáže pod Na začátku × Teď.
- **Článek** (celek 13 K1, `<Clanek id="…" />`, druh `clanek`, nadtitulek „Námitka a odpověď“, ostrov `ostrovy/Clanek.svelte`, logika `src/lib/clanek.ts`): námitka a odpověď v pořadí Summy na čistém listu: otázka článku (`nadpis`), místo v díle (`dilo`), „Zdá se, že…“ (`zdaSe`), námitky v původním pořadí, hlavní otevřená s okrajem v barvě období a štítkem, ostatní na rozbalení (`<details>`). Student vybere jednu ze dvou až čtyř `moznosti` (vystouplé jako ve Volbě) nebo „Odpovím po svém“ s polem (`vlastni`); Tohle je moje odpověď ji zapíše do deníku (druh `clanek`) a odkryje Naproti tomu a Odpovídám na druhém listu, Ukázat odpověď na námitku N odpovědi k námitkám v pořadí (k ostatním zavřené) a lístek se zpětnou vazbou k důvodu. Bez `odpovidam` a odpovědí (Ano a ne) skončí po Naproti tomu; nadpisy částí mění `nazvy`. Pod článkem dílo a převod (`preklad`).
- **Stín pyramidy** (profil Thaléta, kresba `<StinPyramidy id="stin-pyramidy" />`, ostrov `ostrovy/StinPyramidy.svelte`, logika `src/lib/stin.ts`): student táhne slunce po obloze (nebo ho vede posuvníkem), zadá svou výšku a měří stín pyramidy provazem. Tři fáze: kdy stín nelže, odkud měřit, a volné slunce s poměrem stínů, který se nemění. Slunce v barvě období, student, jeho stín a provaz jeho perem. Plátno z HTML se dvěma rozvrženími scény (`SCENY`), přepíná je CSS na 1100 px; od té šířky kresba vystoupí ze sloupce textu na nejvýš 1040 px. Nic se nehýbe samo ani neukládá.
- **Břitva** (celek 13 K2, kresba `<Britva id="britva" obdobi={3} />`, ostrov `ostrovy/Britva.svelte`, logika `src/lib/britva.ts`): Ockhamova břitva jako visačky z kartonu na provázcích pod tyčí. Klepnutí visačku odřízne: předpoklad navíc spadne mezi odříznuté (klepnutím se vrátí), nutný břitva nepřeřízne a text pod kresbou řekne proč; počítadlo „Visí N z 5“. Tři pohledy (Telefon, Strom, Zákony); v Zákonech dvojice, která si odporuje (Bůh drží zákony × zákony prostě jsou): uřízne se kterýkoli, ne oba. Po řezu hlas z pramene (Ockham, Summa logiky I, 12; po odříznutí Boha Tomáš, Summa I, q. 2, a. 3, námitka 2). Samo se hýbe jen houpání visaček (zastavitelné); rám dostal plátno z HTML (`platno` v `Kresba.svelte`), protože visačky jsou tlačítka. Visačky i odříznuté kusy mají jednu zastávku tabulátoru a šipky.
- **Slož argument s výměnou** (celek 13 K2): pole `vymena` u karty a skrytého předpokladu zvýrazní slova vyměněná proti argumentu se stejnou stavbou (`mark.vymena`, zvýrazňovač v barvě období); instance `cesta9-buh` a `cesta9-ostrov`.
- **Úryvek s otázkou** (celek 11 K1, `<Uryvek id="…" />`, druh `uryvek`, nadtitulek „Najdi to v textu“, ostrov `ostrovy/Uryvek.svelte`, logika `src/lib/uryvek.ts`): úryvek z pramene na čistém listu, nad ním kdo, kdy a komu (`uvod`), pod ním dílo (`dilo`); věty v toku odstavce jako prvky s rolí button (Tab po větách, Enter a mezerník), výpustka „…“ mezi nimi se nedá označit. Označená věta podtržená perem, Tohle je moje věta, nepovinné Proč zrovna tahle? z dvou až tří `duvody` (vystouplé, zvolený ✓ perem), zpětná vazba k větě na lístku (titulek začátek věty, Tvůj důvod), další věty dál s vlastní zpětnou vazbou (zkoušené podtržené tečkovaně, právě čtená na barvě lístku), Ukázat odpovídající věty zvýrazní jedna až tři `odpovida` barvou období (čtečce „odpovídá na otázku“), místo v díle u první věty každého místa, Co z toho plyne (`coPlyne`) a Co říká každá věta?. Do deníku jen první potvrzená věta s místem (druh `uryvek`); `original` (latina) studentovi nechodí.
- **Dialog** (celek 12 K1, `<Dialog id="…" />`, druh `dialog`, nadtitulek „Rozhovor“, ostrov `ostrovy/Dialog.svelte`, logika `src/lib/dialog.ts`): rozhovor napsaný předem na čistém listu jako scénář hry (mluvčí jménem vlevo, pod 520 px rámu nad replikou; opakovaný mluvčí jen pro čtečku), 1 až 3 uzly, volby jako vystouplá tlačítka ve skupině, student „Ty“ Kalamem v `--pero`, popis děje kurzívou, citát v uvozovkách s místem, „Proč:“ drobně pod odpovědí; další uzel až po volbě, „Odpovědět jinak“ u každého uzlu, fokus na novou repliku, přepis `role="log"` s `aria-live="polite"`. Ukládá jen uzel s `ukladat: true` (zápis, žádný stav ani aktivita); `pripomen` ukáže uloženou odpověď z dřívějšího bloku (poslouchá událost `atlas-denik`).
- **Porota** (`<Porota id="…" />`, druh `porota`, celek 15 K1; `moznosti` právě dvě s `id`, `svedectvi` se `strana` zaloba/obhajoba, `kdo`, `text`, `pramen`, `vysledek`, `proc`, nepovinně `zastanci` s `moznost`, `osoba`, `text`, `ukladat`): hlas předem, pak svědectví po jednom (list s páskou nahoře tužkou, štítek Žaloba/Obhajoba, v širokém rámu žaloba vlevo a obhajoba vpravo, pramen v rozbalení „Odkud to víme“) a po každém hlas znovu (dvě vystouplé možnosti, předchozí hlas předvybraný); stopa dvou pruhů perem studenta, změna hlasu je šikmý tah a bod s prstýnkem; bez časovače; po posledním hlasu lístek „Rozhodnutí“: stopa slovy, po kterých svědectvích se hlas pohnul, Jak to dopadlo, Proč a zastánci „Jako ty“ / „Jinak“ (`src/lib/porota.ts`). Do deníku první a poslední hlas.
- **Volba bez ukládání** (celek 11 K1): Volba s `ukladat: false` nezapíše nic do deníku, stavu bloku ani aktivity a `Strany` ji nepřijmou; pod zpětnou vazbou „Tahle odpověď se nikam neukládá.“ Pro citlivé otázky (krok 3 cesty 10).
- **Rozeber vůz** (jinde-asie K1, kresba `<RozeberVuz id="rozeber-vuz" obdobi={2} />`, ostrov `ostrovy/RozeberVuz.svelte`, logika `src/lib/rozeber-vuz.ts`): student odebírá z vozu kola, nápravu, oj a korbu (tlačítkem i klepnutím v kresbě) a po každém kusu řekne, jestli je to pořád vůz; další kus jde až po odpovědi. Kus leží na zemi, na místě zůstane čárkovaný obrys a cedulka „vůz“ visí dál. Rozhovor krále s mnichem přijde až na konci. Pohled Ty dělá totéž s jménem, tělem, vzpomínkami a povahou a vedle Nágasény dá slovo Šankarovi. Nic se neukládá ani nehodnotí. Zatím jen v dílně.
- **Kresba s pohybem** (`ostrovy/Kresba.svelte`): rám s Pustit a Zastavit pohyb; zastavená kresba kreslí obsah, ne začátek smyčky; při omezeném pohybu stojí a popis říká totéž.
- **Kresba do ruky** (herna-v2: `KolikJeDost`, `Maska`, `DvePulky`, `TretiCara`, `Lod`): student udělá hlavní věc sám přímo v kresbě. Džbán lije klepnutím a držením a voda navíc přeteče; maska drží na tváři, dokud ji nestrhne; karta se natrhává tahem a puštěná dřív se složí; stejnou čáru označí dřív, než promluví ostatní; prkna lodi vyndává klepnutím v pořadí, jaké chce, a označí, kde to podle něj přestala být Théseova loď. Pravidla: tah nebo klepnutí v SVG je vždy jen zkratka a totéž umí tlačítko, přepínač nebo posuvník pod kresbou; nic se nehýbe, dokud student nezačne; popis před tahem se ptá a výsledek neprozradí; kam zatáhnout, ukazují šipky tužkou (`.napoveda`), které po prvním tahu zmizí; co se táhne vodorovně, má `touch-action: pan-y` a text na tom nejde označit (`user-select: none`, jinak prohlížeč druhý tah zruší). Souřadnice prstu v plátně dává `src/lib/tah.ts`. Věci mají barvu látky (dřevo, voda, hlína), barva období zůstává jedinému nositeli.
- **Kolo Štěstěny** (celek 12 K2, `<KoloStesteny id="…" obdobi={3} />`, ostrov `ostrovy/KoloStesteny.svelte`, logika `src/lib/kolo-stesteny.ts`): kolo z tmavého papíru s hranou tužkou se točí, postavičky drží hlavu nahoře, postavička studenta v barvě období; posuvník „Posuň ke středu“ po čtvrtinách poloměru zmenšuje výkyv, měřák vpravo s tečkou, která jede s postavičkou; Zastavit kolo a omezený pohyb ukážou tři postavičky na paprsku (okraj, půl, střed) se svislými šipkami výkyvu.
- **Stránka jen s hlasy** (celek 12 K2, otázka 10): `jenHlasy` a `moznosti` ve frontmatteru otázky; Tvůj první názor nabídne možnosti úvodního případu jako proužky s písmenem (vlastní slova nepovinně), karta odpovědi myslitele nese Kalamem možnost, kterou drží.
- **Video** (film-0 K3, `<Video id="…" />`, druh `video`, ostrov `ostrovy/Video.svelte`, logika `src/lib/video.ts`): jedna nebo dvě vlastní videa z YouTube; vlastní náhled (`public/video/`, obrázek v `zdroje.yaml › obrazky`) a hlavní tlačítko, přehrávač `youtube-nocookie.com` (rel=0, playsinline=1, autoplay=1, allowfullscreen) až po klepnutí s fokusem na něj; u dvou částí prostor na zamyšlení po klepnutí na část 1 nebo po otevření Video slovy (otázka, tipy s `aria-pressed`, pole), tip nebo vlastní slova do deníku odemknou část 2; Tvůj odhad pod částí 2 (citát a zpětná vazba tipu až po otevření části 2, Upravit odhad), Video slovy u každé části, Začít znovu; tisk bez přehrávače. Výjimka z „nic zvenku za běhu“ jen po klepnutí studenta. Scéna v kódu (Film) je pod značkou `film-0-scena`.

## Komponenty

Jen co komponenta dělá a kde je; props a ukázka použití jsou v úvodním komentáři souboru (výpis: `python3 scripts/komponenty-api.py`).

| Oblast | Soubory | Co |
| --- | --- | --- |
| Rám webu | `rozvrzeni/Hlavicka.astro`, `SpodniLista.astro`, `Drobecky.astro`, `KlidnyRezim.astro`, `PrepinacRezimu.astro`, `ListaHodiny.astro`, `Pisma.astro`; `layouts/Zakladni.astro` | hlavička, lišty, přepínače, písma, skripty v hlavičce (režim, klid, pero, hodina, přechody) |
| Papír a znaky | `ui/Deska.astro`, `ui/Citat.astro`, `ui/Nuzky.svelte`, `ui/RazitkoCloveka.astro` (`.svelte` pro ostrovy), `ui/Pojem.astro`, `ui/Ikona.astro`, `ui/Tlacitko.astro`, `ui/GrafKrivek.astro`, `ui/RadekPomoci.astro` | deska s fotkou (`<Deska osoba={o} osobni />`), citát z dat (`<Citat id="…" kompaktni />`), razítko, pojem s poznámkou (`<Pojem id="…">slovo</Pojem>`), ikony ze spritů |
| Domů | `domu/UvodSvetu.astro`, `domu/Doby.astro` (data `src/lib/svety.ts`) | úvod se světem doby a mozaika dob |
| Průvodce | `ostrovy/PruvodceAtlasem.svelte`, stránka `/pruvodce/`, texty `src/lib/pruvodce.ts` | představení Agory a ukázka pro nového návštěvníka; barva stránky se mění se zastavením, odpověď jde do deníku; z Domů vede „Jsem tu poprvé“, z paty „Jak to tu chodí“ |
| Bloky do MDX | `bloky/*.astro` (index `bloky/index.ts`) | `<Volba id="…" />`, `<Dialog id="…" />`, `<Odkryj id="…" otazka="…" tlacitko="…">`, `<Pribeh id="…" osoba="…" nadtitulek="…" titulek="…" popisek="…">`, `<Spor id="…" />`, `<Roztrid id="…" />`, `<ZmenJednuVec id="…" />`, `<SlozArgument id="…" />`, `<SeradNaOse id="…" />`, `<KdoToRekl id="…" />`, `<TipniSi id="…" />`, `<KdeToBylo id="…" />`, `<DoplnCitat id="…" />`, `<Pary id="…" />`, `<PravyNeboPodvrzeny id="…" />`, `<NajdiSlabeMisto id="…" />`, `<KdoByToRekl id="…" />`, `<Video id="…" />`, `<Uryvek id="…" />`, `<Clanek id="…" />`, `<KdoZilDriv a="…" b="…" />`, `<Strany blok="…">`, `<ZaverCesty id="…" otazka="…" />` a kresby (`<Jeskyne />`, `<Lod />`, `<TretiCara />`, `<Retez />`, `<Britva />`…) |
| Ostrovy (Svelte) | `ostrovy/*.svelte` | stav bloků, kresby, deník, hledání (Pagefind), Pokračuj, první názor a Změnil se na stránce otázky, osa hlasů, Dva životy, Tvoje antika a Tvoje středověk (`TvojeObdobi.svelte`, šablona `denik/StrankaObdobiDeniku.astro`, texty `TVOJE_OBDOBI` v `src/lib/tvoje-obdobi.ts`), Co ti zůstalo? (`CoTiZustalo.svelte`, kvíz z dat, logika `src/lib/herna/zustalo.ts`), týden |
| Cesta | `cesta/CestaHlavicka.astro`, `CestaLista.astro`, `ListekCesty.astro`, `ListyKroku.astro`, `CestaKarta.astro`, `PostupCesty.svelte` | lišta kroku s postupem, pevná lišta Předchozí/Další (další je vedlejší karton, dokud student neodpoví, pak hlavní na inkoustu), lístek cesty s pahýlem, listy kroku |
| Stránky osob | `osobnost/StrankaProfilu.astro`, `StrankaMedailonku.astro`, `Kapitola.astro`, `ListyProfilu.astro`, `ObsahProfilu.astro`, `VstupyOsoby.astro`, `DobaALide.astro`, `MiniMapa.astro`, `MiniOsa.astro`, `DvaZivoty.astro`, `Myslenky.astro`, `ZkusToZitKarta.astro`, `KamDal.astro`, `Prameny.astro` | hlavička s titulkem a deskou, kapitoly na čistém listu, Doba a lidé, Kam dál, Prameny |
| Společný portrét | `osobnost/HlavickaDvojice.astro`, `Kapitola.astro` (`od`, `komu`, `adresat`), `DvaZivotyDvojice.astro`, `SpolecnaMista.astro`, logika `src/lib/dvojice-portret.ts`, dílna `/dilna/spolecny-portret/` | rovnocenná dvojice (`rovnocenni: true`): dvě stejné karty s kotvami, kapitoly jako dopisy se stálou stranou pisatele, Dva životy jedné dvojice, Kde se potkali |
| Stránky z dat | `stranka/HlavickaStranky.astro`, `Oddil.astro`, `OkrajObdobi.astro`, `OsaUdalosti.astro`, `Rodokmen.astro`, `MistaTradice.astro`, `LideTradice.astro` (lidé tradice z pole `nabozenstvi`), `SeznamTradic.astro`, `StrankaUvodu.astro`, `DesetOtazek.astro` | období, směr, pokus, úvody (Co je filozofie?, Co je náboženství?, od K5 Argumentační klamy a manipulace `/argumentacni-klamy/`), tradice; hlavička i pro Stoický týden |
| Velká otázka | `otazka/HlasyOdpovedi.astro`, `HlasyOsa.astro`, `OsaHlasu.astro` | hlasy myslitelů na ose a odpovědi na úvodní případ |
| Mapa a čas | `mapa/MapaACas.svelte`, `Mapa.svelte`, `Posuvnik.svelte`, `Reka.svelte`, `KartaCloveka.svelte`, `PasObdobi.svelte`, `LegendaVztahu.svelte` | velká mapa přes celou stránku s posunem a přiblížením (`src/lib/mapa-kamera.ts`, pravidla v `docs/svety.md` › Velká mapa) a lístečky (`src/lib/mapa-listky.ts`), hledání člověka a místa, posuvník roku s kotvami (`src/lib/kotvy.ts`), řeka životů, karta člověka a Přehrát život (`src/lib/zivot-na-mape.ts`) |
| Mapa a čas: herna (K4) | `mapa/MapaACas.svelte` | Výpravy pro období na pásu (lístek, ověření na mapě, razítko „sedí“, odpověď z dat; `src/data/vypravy.yaml`, `src/lib/herna/vypravy.ts`). Přehrát období je vyprávění po zastaveních: `mapa/PribehObdobi.svelte`, `src/data/prehravani.yaml`, `src/lib/prehravani.ts`, pravidla `docs/svety.md` › Přehrát období |
| Mini mapa: trasy (K4) | `osobnost/MiniMapa.astro` | oblouk se šipkou a rokem mezi místy, jen kde je rok příchodu v datech; rok se nepotká s popisky (`src/lib/trasy-mapy.ts`) |
| Mini mapa: orientace | `osobnost/MiniMapa.astro`, `src/lib/vodstvo.ts`, `src/lib/orientace.ts` | řeky a jezera, k nim pár měst a krajin z doby dotyčného; popisek se kreslí, jen když ničemu nepřekáží. Města, krajiny a jejich roky jsou v `src/lib/orientace-mista.ts`, řeky dělá `scripts/podklad-reky.py` |
| Okno Mezitím jinde (jinde-asie, K1) | `stranka/OknoJinde.astro`, `osobnost/LideOkna.astro`, `osobnost/MiniMapa.astro` s `okno`, `src/lib/okno-asie.ts`, dílna `/dilna/okno-jinde/` | oddíl stránky období z kolekce `src/content/okna/<období>.mdx` (vzor `_vzor.mdx`): pole v barvě doby s vloženou mapkou, místa scény v seznamu, scéna s jedním blokem, lidé ve dvou velikostech (`okno: hlavni` velká karta, ostatní pod Další lidé), odkazy. Výřez je jeden pro všechna období, na telefonu má vlastní kresbu. Dokud soubor není, platí pole `jinde` |
| Mini mapa: shluky (celek 11, P7) | `osobnost/MiniMapa.astro` | blízká místa, jejichž popisky se potkají, mají jeden popisek se jmény pod sebou (`popiskyMist` v `src/lib/mapa.ts`) |
| Cesta knihy (celek 14, K1) | `bloky/CestaKnihy.astro`, `ostrovy/CestaKnihy.svelte` | kniha po výstřižku mapy ze zastávky na zastávku (tažení, klepnutí na kroužek, Další zastávka, šipky), karta zastávky s rokem, kdo a větou, odbočka, let jde zastavit; výřez podle zastávek (`src/lib/cesta-knihy-mapa.ts`, `vyrezPodleMist`) |
| Minuta ve vzduchu (celek 14, K2) | `bloky/Minuta.astro`, `ostrovy/Minuta.svelte` | kresba s časovačem pro pokus Létající člověk: minuta jde zastavit a pustit, zastavená a při omezeném pohybu stojí (čas jen číslem), na konci tichý tón (`src/lib/ton.ts`) a otázka; čtečka slyší začátek, zastavení a konec (`src/lib/minuta.ts`) |
| Dvě kupy sena (medailonky středověku, K) | `bloky/DveKupySena.astro`, `ostrovy/DveKupySena.svelte` | hračka na stránce Jana Buridana: osel mezi dvěma stejnými kupami, volba levá, pravá, počkat; po rozhodnutí se odkryje, čí osel je, bez JavaScriptu stojí rozuzlení rovnou (`src/lib/dve-kupy.ts`) |
| Závod s želvou (antika-dluh, K1) | `bloky/ZavodSZelvou.astro`, `ostrovy/ZavodSZelvou.svelte` | Achilles dobíhá tam, kde byla želva; po každém doběhu se kamera desetkrát přiblíží kolem místa setkání, takže náskok nikdy nezmizí. Od třetího doběhu jde pustit čas (12 s, zastavit, posuvník); omezený pohyb skočí na konec (`src/lib/zavod.ts`). Stojí na `/pokus/achilles-a-zelva/`, hned za ní Najdi slabé místo |
| Zastav šíp (antika-dluh, K1) | `bloky/ZastavSip.astro`, `ostrovy/ZastavSip.svelte` | výstřel a zastavení jedním tlačítkem, „Hýbe se teď?“, tři okamžiky na proužcích pod letem a jejich porovnání; při omezeném pohybu šíp neletí a tlačítko ukáže okamžik (`src/lib/sip.ts`). Stojí v profilu Zénóna z Eleje |
| Stejná písmena (antika-dluh, K1) | `bloky/StejnaPismena.astro`, `ostrovy/StejnaPismena.svelte` | čtyři písmena jako tlačítka (dvě klepnutí nebo šipky je prohodí), slova kost, skot a stok, potom tvar, pořadí a poloha; plátno z HTML (`src/lib/pismena.ts`). Stojí v profilu Démokrita |
| Váhy (antika-dluh, K1) | `bloky/Vahy.astro`, `ostrovy/Vahy.svelte` | důvody jako přepínače na dvou miskách, dvě situace po sobě; ve druhé leží na misce i dny, po které se křivda děje, a stejný počet důvodů ji nesrovná (`src/lib/vahy.ts`). Stojí v profilu Pyrrhóna |
| Kresba na medailonku | `osobnost/KresbaOsoby.astro` | jedna kresba na místě malé hry z dat (od 1100 px vedle karty, i jako zastavení v přípravě hodiny); kdo ji má, říká pole `kresba` v `lide.yaml`, povolené kresby drží `KRESBY_MEDAILONKU` v `src/lib/kresby.ts` |
| Mapa při čtení a nálada (celek 11, K3) | `osobnost/MapaPriCteni.astro`, `osobnost/NaladaStranky.astro` | mini mapa (`MiniMapa.astro` s `cteni`; místa přibývají s příběhem) po boku kapitol od 1100 px, na telefonu lišta s místem a rokem nad spodní lištou (ustoupí bloku); papír, list a tužka podle nálady kapitol, na notebooku i okraje okna (`global.css` › Nálada, tokeny `--*-nalada`, `--nalada-okraj`, `--nalada-mix`; okraje jako vrstva v `NaladaStranky.astro`); logika `src/lib/mapa-pri-cteni.ts` |
| Deník a hodina | `denik/MojeFilozofie.svelte`, `SbirkaDeniku.svelte`, `Vystrizek.svelte`, `MojeSbirka.svelte`, `PrenosDeniku.svelte`, `Karticky.svelte`, `DoKarticek.svelte`, `ostrovy/Denik.svelte`; `hodina/Skladatel.svelte`, `HodinaStudent.svelte`, `MojeHodiny.svelte`; `tyden/TydenKarta.astro`, `TydenOdkaz.astro` | zápisník po kapitolách období, sbírka, kartičky (hromádka na dnes s lícem a rubem, `src/lib/karticky.ts`; tlačítko Do kartiček u pojmu, výstřižku a zápisu), výstřižek citátu s poznámkou a stránka Moje sbírka s tiskem a textem (`src/lib/sbirka.ts`; nůžky `ui/Nuzky.svelte` všude, kde je citát celý), záloha a přenos, příprava a promítání hodiny, týdny cvičení |

**Sdílené soubory místo opakování na každé stránce** (revize R, otázka 4): obrys pobřeží mini mapy je `/podklad/<klíč>.svg` (`src/lib/podklad-sdileny.ts`, `src/pages/podklad/[klic].svg.ts`) a jména a roky pro Dva životy `/dva-zivoty.json` (`src/lib/dva-zivoty-data.ts`). Od herna-v1 K4 jsou styly komponent vždy v souborech (`build.inlineStylesheets: 'never'` v `astro.config.mjs`) a dorovnání fokusu nad lištou je modul `src/scripts/fokus-lista.ts`. Stránka nese jen to, co je jen její; váhu stránek osob měří `node scripts/vaha-stranek-osob.mjs`.

## Sazba

Jednopísmenné předložky a spojky a letopočty („423 př. n. l.“) mají nezlomitelné mezery. Do textů se ručně nepíšou: v MDX je doplní plugin `sazbaMdast`, v textech bloků `radek` a `odstavce`, u textů z dat a atributů zavolá komponenta `nezlomitelne()` (`src/lib/sazba.js`). Text skládaný v ostrovu (Svelte) potřebuje totéž. Test `tests/e2e/letopocty-dist.spec.ts` hledá v celém sestaveném webu letopočet s obyčejnou mezerou; výpis podle místa dá `python3 scripts/letopocty-dist.py`.

## Přístupnost

WCAG 2.1 AA ve dne i v noci. Každý stav má druhý znak mimo stín a barvu. Dotykový cíl aspoň 44 × 44 px. Ikony mají `aria-hidden`, razítko a mince nesou jméno. Rozbalovací kapitola deníku je `details` s nadpisem v `summary`. Ověření VoiceOverem v Safari čeká na autora u Macu (postup v `docs/archiv/plany/herna-v1.md` › Po R, stav v Po O). Mapa a čas: lístečky a místa jsou tlačítka, řeka má textovou alternativu, popisky krajů pod lístečkem, měřítkem nebo špendlíkem se schovají a překryté lístečky přejdou na špendlík. Hlídají to axe v testech nových stránek, `scripts/kontrola-fokus.mjs` a `scripts/revize-tabulator.mjs`.

## Obrázky

Obrázek z `public/obrazky/` má menší verze WebP 480, 800 a 1200 px v `public/obrazky/w/`. Po přidání obrázku spusť `npm run obrazky` a verze commitni; adresy skládá `src/lib/obrazky.js` (`variantaObrazku`, `srcsetObrazku`), `Deska.astro` je bere sama.

## Referenční snímky

`tests/e2e/snimky.spec.ts`: čtrnáct obrazovek (Domů, profil, krok cesty se Sporem, přehled cesty, velká otázka, období, Mapa a čas, deník s kapitolami, pojem, kresba a od herna-v1 hra herny, Seřaď na ose na stránce období 1; telefon a notebook, den a noc) proti snímkům v `tests/e2e/snimky/`, jen Chromium, jeden snímek pro Mac i Linux (tolerance na vyhlazení písma). Po záměrné změně vzhledu `--update-snapshots` a nové snímky si prohlédnout.
