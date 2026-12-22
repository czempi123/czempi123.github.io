# Celek 15: záznamy po krocích

Záznamy hotových kroků celku 15 („Po …“) a jejich rozhodnutí, přesunuté z `docs/archiv/plany/celek-15.md`, aby plán zůstal pod 35 kB. Nejnovější záznam zůstává v plánu.

## Po P6 (13. 12. 2026)

**Hotovo.** Podkladový list ve třech částech pod 35 kB: `docs/podklady/celek-15.md` (Hus, koncil, Abelárd, Héloïsa, Tomáš: data, příběhy, citáty, Spor, rozpory), `docs/podklady/celek-15-data.md` (data bloku Porota s osmi svědectvími, Páry, Pravý, nebo podvržený?, hlasy Husa a Héloïsy na otázce 2, vztahy, místa, kotva, záznamy tří osob, prameny) a `docs/podklady/celek-15-navrh.md` (případy a zastánci, cesta 11 po krocích s kontrolou pestrosti, profil, portrét jako dopisy, scholastika, obrázky, kurikulum s výstupy RVP G, čtení očima čtyř čtenářů, oddíl 8). Nic nestaženo.

**Ověřeno v pramenech:** Husovy listy z Kostnice (anglický překlad Workmana a Popea 1904): odmítnutí odvolat, křivá přísaha, „pokud se to nedokáže z Písma“ (27. 6. 1415), prohlášení z 1. 7.; zpráva Mladoňovice o slyšeních 5., 7. a 8. 6. a 6. 7. v překladech u Lützowa (1909); Britannica (Hus, Kostnický koncil) celá; projev Jana Pavla II. 1999; Abelárdova Etika latinsky (souhlas, sluha s mečem, dobrý úmysl, hřích jen proti svědomí); Héloïsiny dopisy 2 a 4 latinsky; Summa I-II q. 19, a. 5 a 6; odsouzení v Sens (Denzinger, Bernardova Capitula); RVP G 2021 v PDF.

**Nad čím jsem váhal.**
- **Abelárd je jemnější, než říká plán.** Hřích je jen proti svědomí, ale dobrý úmysl musí opravdu být dobrý, ne jen se zdát (Etika, Unde bona intentio). Spor s Tomášem proto není „úmysl × čin“, ale „omlouvá poslušnost svědomí vždycky?“. Krásný střed: Tomáš v sed contra a. 6 bere týž verš o pronásledovatelích apoštolů, ze kterého Abelárd vyvozuje opak.
- **Héloïsa šla dál ve dvou věcech:** soudí podle srdce i sebe (chválí ji jako cudnou, ale prý je pokrytec) a úmysl uplatňuje na lásku a manželství (kdo se vdává pro majetek, chce věci, ne člověka). Dopisy psala dřív, než Abelárd sepsal Etiku.
- **Porota hlasuje „Má Hus odvolat?“,** ne „vinen, nebo nevinen“: student soudí rozhodnutí, ne člověka, a otázka sedí s prvním tahem cesty.
- **Zastánce Augustin** (Proti Faustovi XXII, 75: voják smí poslechnout krále, když není jisté, že je rozkaz zlý) je silný pro možnost „poslechnu“ v případu na brigádě, ale v Porotě by soudil Husa slovy o vojácích. Proto v Porotě jen výsledek a proč.
- **Citáty „Pravda vítězí“, „Svatá prostoto“ a labuť** Hus tak neřekl; „Hledej pravdu…“ je pravý, ale zkrácený. Hodí se přesně pro Pravý, nebo podvržený?.
- **Česká znění.** Husovy latinské listy a Mladoňovice mám jen v angličtině; převody jsou vlastní. Staročeské znění Výkladu a listu z 10. 6. ověří P7a v Novotného a Daňhelkově edici (stránka edicee.ucl.cas.cz je chráněná proti robotům).

**Co šlo jinak.** Cesta má osm kroků; osa hlasů je až po výsledku Poroty (most Sókratés a Hus), ne samostatný krok. Citlivá otázka na svědomí proti blízkým je jedna varianta Změň jednu věc, ne třetí Volba (pravidlo 1: žádný formát víc než dvakrát).

## Co rozhodnout po P6

Prázdná odpověď znamená souhlas s doporučením. U bodu 1 ne.

1. **Obrázek do hlavičky profilu Husa.** Kandidáti (`celek-15-navrh.md`, oddíl m): Jenský kodex, Richentalova kronika, Román o růži pro dvojici. Jenský kodex a Richental ukazují Husa hlavně na hranici. Doporučuji do hlavičky kázajícího Husa (iniciála nebo dřevořez 16. století, P7a najde na Commons) a upálení jen v textu o Kostnici; když se kázající Hus nenajde, hlavička bez obrázku. **Licenci potvrdíš na stránce souboru; souhlas se stažením platí z odpovědi 6.**
   Odpověď: Kázající Hus v hlavičce, upálení jen v textu o Kostnici; když se kázající Hus nenajde, hlavička bez obrázku (autor 13. 12. 2026).
2. **Současný případ na brigádě** (přelepit datum na dortech) jako hlavní případ cesty a trenér se soupiskou jako nový případ v kroku 7? Doporučuji ano.
   Odpověď:
3. **Porota hlasuje o otázce „Má Hus odvolat?“** a zastánci jen ve Volbě případu, ne v Porotě? Doporučuji ano.
   Odpověď:
4. **Závěr cesty jako „prohlášení“** (co odvolám a co ne; nová forma v `SLOVA_ZAVERU`)? Doporučuji ano.
   Odpověď:
5. **Sens 1141** v datech (SEP má 1140, novější bádání 1141) a ve studentském textu bez roku? Doporučuji ano.
   Odpověď:

## Po K1 (14. 12. 2026)

**Hotovo.** Blok Porota (`<Porota id="…" />`, druh `porota`): schéma `BlokPorota` v `src/lib/bloky-schema.ts`, logika `src/lib/porota.ts` (stopa, změny hlasu, zápis, věty zpětné vazby) s testy `tests/data/porota.test.ts`, ostrov `src/components/ostrovy/Porota.svelte`, obal `src/components/bloky/Porota.astro`. Student hlasuje předem, pak slyší svědectví po jednom a po každém hlasuje znovu (předchozí hlas je předvybraný); stopa dvou pruhů ukazuje změnu hlasu šikmým tahem, bez známkování a bez časovače. Na konci lístek Rozhodnutí: kudy vedla stopa, po kterých svědectvích se hlas pohnul (s úryvkem), Jak to dopadlo, Proč a nepovinně zastánci z dat („Jako ty by hlasoval…“, „Jinak by hlasoval…“). Do deníku první a poslední hlas (`ukladat: false` nic). V dílně `/dilna/bloky/#h-porota` dvě instance: `kostnice` (data z oddílu f, s `kOvereni`, takže jen v dílně, dokud P7a nedá prameny a P8 texty) a `dilna-porota-sokrates` (Obrana, tři svědectví, zastánce Epiktétos). Klávesnice, oznámení hlasu pro čtečku, fokus na nové svědectví a na lístek, zmenšený pohyb; e2e `tests/e2e/porota.spec.ts` (7 testů, axe v obou šířkách a režimech). Průchod cest (`pruchod.spec.ts`, `slova-cesta.mjs`, `snimky-cesta.mjs`) Porotu umí. `playwright.config.ts` čte `PW_PORT` stejně jako větev celek-13. Snímky: `Claude outputs/porota-k1/`.

**Nad čím jsem váhal.**
- **Zastánci v Kostnici** nejsou (doporučení P6, bod 3 po P6 zatím bez odpovědi). Blok je umí; kdyby autor chtěl Augustina a Sókrata i v Porotě, stačí do `kostnice.yaml` dopsat pole `zastanci`.
- **Všech osm svědectví zůstává na stránce** pod sebou, ne jen poslední: student se může vrátit k tomu, co ho pohnulo. Na telefonu je blok na konci dlouhý (asi 3 000 px); kdyby to vadilo, slyšená svědectví se dají sbalit na řádek.
- **Zpětná vazba nehodnotí**, jen ukazuje stopu a jmenuje svědectví, po kterých se hlas pohnul. Když se nepohnul, ptá se, které svědectví se odbývalo nejhůř. Bez pole „Proč“: zadání ho nechtělo a cesta má Volbu s důvodem jinde.
- **Hlasuje se o rozhodnutí** („Má Hus odvolat?“), štítky stran jsou pevně Žaloba a Obhajoba; pro jiný soud stačí, ne pro spor bez obžaloby.

**Co šlo jinak.** Ověřeno sestavením stránky dílny a dotčenými testy (vitest celý, `astro check` bez chyb, `porota.spec.ts`). Celé sestavení teď padá na rozpracované dílně K2 (`/dilna/spolecny-portret`: osoba „abelard“ není v datech), proto jsem celé `npm test` nepouštěl; patří po dokončení K2.

## Po K2 (14. 12. 2026)

**Hotovo.** Šablona společného portrétu rovnocenné dvojice, v dílně `/dilna/spolecny-portret/` na ukázkových datech Abelárda a Héloïsy (`src/lib/dilna-dvojice.ts`), bez textu portrétu. Snímky 390 a 1440 px ve světlém i tmavém režimu v `Atlas/Claude outputs/spolecny-portret-k2/`.
- **Rovnocennost** (`rovnocenni: true` ve frontmatteru stránky, vedle `osoba` a `dalsi`): hlavička `HlavickaDvojice.astro` má nad titulkem jen období a pod ním dvě stejné karty osob (stejná šířka, písmo, papír, zrcadlové natočení) s kotvou `#<id>`: razítko, jméno, roky a místo, kdo, atribut a štítky dopisů, které osoba napsala. Pořadí karet je časové (`poradiDvojice`), ne podle `osoba` a `dalsi`. Společný obraz (`obrazek` ve frontmatteru) stojí pod kartami, jen když je.
- **Dopisy:** kapitola s `od` a `komu` (osoba stránky) nebo `adresat` (text, „příteli“) dostane hlavičku „Od · Komu“ s razítkem pisatele; jména vedou na karty. Pisatel má stálou stranu (dřív narozený vlevo): Héloïsiny dopisy mají hlavičku, číslo a velké číslo na okraji zrcadlově vpravo a od 1100 px list posunutý doprava, Abelárdovy doleva. Text dopisu zůstává zarovnaný vlevo. Dopis adresátovi mimo dvojici bere stranu z `strana` (výchozí „a“).
- **Doba a lidé** s `rovnocenni`: Dva životy ukážou právě tuhle dvojici bez nabídky a bez hydratace (`DvaZivotyDvojice.astro`; „Žili současně asi 42 let“), mapa obou s rolí „narození Petra Abelárda“, pod ní Kde se potkali (`SpolecnaMista.astro`: Paříž, Paraclet, role a čas obou) a Přehrát život pro každého zvlášť.
- **Odkazy:** `adresaOsoby` dává rovnocenné dvojici adresu s kotvou (`/osobnost/abelard-a-heloisa/#heloisa`); hlasy, Lidé a směry, Doba a lidé i Mapa a čas ji převezmou samy. `bezKotvy` pro porovnání s adresou stránky (medailonek ji už používá).
- **Kontrola:** `chybyDvojice` (právě dvě osoby, pisatel a adresát ze stránky, dopis jen v rovnocenné dvojici) hlídá šablona při sestavení i `tests/data/osobnosti.test.ts`.
- **Testy:** `tests/data/dvojice-portret.test.ts` (13), `tests/e2e/spolecny-portret.spec.ts` (4 kombinace šířky a režimu s axe a bez vodorovného posunu, kotva pod lištou, klávesnice štítek → dopis → karta). Dotčené testy Kratéta a Hipparchie, Dvou životů, mini mapy, stránek osob a medailonků prošly, Vitest celý (1927) a `astro check` bez chyb. Celé `npm test` neběželo: ve worktree je rozpracovaná Porota (K1).

**Pro P7a: jak šablona pozná dvojici.** Z frontmatteru stránky, ne z dat osob: `lide.yaml` nové pole nepotřebuje (adresy stránek dnes skládá jen kolekce `osobnosti`, druhé místo by se mohlo rozejít). P7a zapíše Abelárda a Héloïsu jako obvykle (`hloubka: portret`), vztahy učitel a žák a znali se do `vztahy.yaml` a místa Le Pallet, Paříž (pokud nepřišla se Sloučením 1), Saint-Denis, Paraclet, Cluny, Saint-Marcel, Saint-Gildas a Argenteuil s ověřenými souřadnicemi a tvarem `kde`. Jakmile jsou osoby v datech, dílna vezme skutečné záznamy sama; pak smaž `src/lib/dilna-dvojice.ts` a ukázková data z dílny (`dvojiceDilny` → `osoba()`). Po přidání lidí celé `npm test`: adresa s kotvou je nová, a kde by ji něco porovnávalo s adresou stránky, má použít `bezKotvy`.

**Pro P7b:** `src/content/osobnosti/abelard-a-heloisa.mdx` s `osoba: abelard`, `dalsi: [heloisa]`, `rovnocenni: true`, kapitoly s `od` a `komu` ve frontmatteru i v `<Kapitola … od="heloisa" komu="abelard">` (první dopis `od="abelard" adresat="příteli"`) a `<DobaALide osoba={props.osoba} dalsi={props.dalsi} rovnocenni={props.rovnocenni}>`. Héloïsa i Abelárd mají po třech kapitolách (podklad l).

**Nad čím jsem váhal.**
- **Kdo žil dřív? jsem vynechal.** Řádek tabulky ho jmenuje, zadání K2 ne: u dvou lidí, kteří spolu žili, nemá odhad o čem být. Dva životy se společnými lety a Kde se potkali říkají totéž lépe. Kdyby autor chtěl, hodí se spíš Kdo žil dřív? s Tomášem (ve Sporu v cestě). Autor 14. 12. 2026: souhlas, Kdo žil dřív? v portrétu nebude.
- **Strana podle data narození.** Jiné pravidlo (střídání po kapitolách) by u dvou dopisů Héloïsy za sebou míchalo strany pisatele. Časové pořadí je jediné, které o důležitosti nic neříká.
- **Bez desky s obrazem nahoře.** Jedna velká deska by stála nad oběma kartami a vypadala jako hlavní obraz; razítka na kartách jsou stejně velká. Společný obraz (Román o růži, P7a) jde pod karty.
- **Mapa ukázky** má popisky Le Pallet a Saint-Marcel blízko u sebe; skutečná místa a souřadnice dá P7a, pak snímek mapy znovu na 390 px.

## Po Sloučení 1 (15. 12. 2026)

**Hotovo.** Hlavní větev (celek 13 sloučený v b601fd9, uzavření 0dacf10) je v `celek-15`. Přišli Anselm, Tomáš a Ockham v datech, portrét Tomáše, profily Anselma a Ockhama, cesta 9, otázka 9, bloky Článek a Břitva a Paříž v `mista.yaml` (dílna společného portrétu ji bere z dat, ukázkové místo se samo vypustilo).

**Konflikty** byly jen v seznamech, kam obě větve přidaly svůj blok; vždy zůstaly obě strany:
- `src/components/bloky/index.ts` a `src/pages/dilna/bloky/index.mdx`: import s Článkem, Břitvou i Porotou; oddíly dílny se spojily samy.
- `src/lib/bloky-schema.ts`: `BlokPorota` zůstal, union `Blok` má `BlokClanek` i `BlokPorota`.
- `src/lib/denik.ts`: druhy zápisů i `DruhBloku` mají `clanek` i `porota`.
- `tests/data/bloky.test.ts`: seznam druhů s `clanek` i `porota`.
- `docs/rozhodnuti.md`: záznam K2 (14. 12.) nad záznamy celku 13 (14. 12., 12. 12., 10. 12.).
Šablona společného portrétu se s portrétem Tomáše nepotkala: `src/components/osobnost/`, `osobnost-schema.ts` ani `adresa-osoby.ts` konflikt neměly.

**Testy.** `npm run build`, `astro check` (0 chyb), Vitest celý a Playwright po třetinách na `PW_PORT=4391` (souběžně se Sloučením celku 14): 439, 323 a 324 testů, prošlo vše kromě jednoho. `letopocty-dist.spec.ts` našel v dílně obyčejnou mezeru v „399 př. n. l.“ z ukázky Poroty (`dilna-porota-sokrates.yaml`, chyba K1, ne sloučení; K1 celé `npm test` nepouštěl). Opraveno na nezlomitelné mezery, po novém sestavení prošel i s `porota.spec.ts`. `dvojice-portret.test.ts` a `spolecny-portret.spec.ts` prošly; `video-390-den`, `celek13-profily.spec.ts:93` ani `spor-reflexe.spec.ts:77` tentokrát nepadly.

## Po P7a (18. 12. 2026)

**Hotovo.** Jan Hus (profil), Petr Abelárd a Héloïsa (portrét, stránku dostanou v P7b) jsou v `lide.yaml` s místy, rolí a časem, větami kdo a proč a prameny; `nabozenstvi: [krestanstvi]` u všech tří. V `mista.yaml` 11 nových míst se souřadnicemi z Wikidat (Husinec, Praha, Kozí Hrádek, Kostnice, Le Pallet, Saint-Denis, Paraclet, Saint-Gildas, Cluny, Saint-Marcel, Argenteuil). Vztahy Abelárd → Héloïsa (učitel), Augustin → Hus a Augustin → Abelárd (vliv textem). V `udalosti.yaml` kotva Kostnický koncil 1414–1418 a události Husova smrt 1415, Soissons 1121, Sens 1141. V `zdroje.yaml` 17 nových pramenů a pět Husových citátů s místem v edici a vlastním převodem. Profil `src/content/osobnosti/hus.mdx`: úvod Betlém a vězení, kapitoly Betlém, Mezi dvěma (Odkryj „Zůstat, nebo odejít?“), Glejt (Příběh s Richentalovou kresbou), Kdo žil dřív? Hus × Ockham, myšlenky „Vyvrať mě, nenuť mě.“ a „Pravda pro každého.“, Zkus to žít. Odkazy na Husa z křesťanství a z Kam dál Ockhama. Dílna společného portrétu bere Abelárda a Héloïsu z dat; `src/lib/dilna-dvojice.ts` smazán.

**Obrázky** (souhlas z odpovědi 6 a bodu 1 po P6), v `public/obrazky/` se zdrojem a licencí v `zdroje.yaml`:
- `hus-jensky-kodex`: kázající Hus, Jenský kodex f. 38v (Commons, volné dílo), v hlavičce.
- `hus-richental`: Husovi svlékají kněžské roucho a vedou ho z města, Richentalova kronika (Rosgartenmuseum Hs. 1, f. 57v, kolem 1464), jen v kapitole Glejt.
- `abelard-heloisa-ruze`: Abelárd a Héloïsa z Románu o růži (Musée Condé ms. 482, 14. století), pro P7b; jen 324 × 431 px (Co rozhodnout po P7a).

**Nad čím jsem váhal.**
- **Hlavička.** Martinická bible ukazuje upálení, proto ne; kázající Hus z Jenského kodexu má výřez na kazatelnu.
- **Staročeské znění** listu z 10. 6. 1415 a Výkladu víry ověřeno v Novotného Korespondenci (1920, č. 129) a Erbenových Spisech (1865) z archive.org; ve studentském textu převod do dnešní češtiny, originál v `zdroje.yaml`. Podklady uváděly list z 27. 6. 1415 jako č. 154, správně je **č. 155**.
- **Kostnice** je v profilu jen tři odstavce a jedna věta o smrti; celé slyšení a Porotu vypráví cesta 11. Odkaz na cestu 11 z profilu zatím chybí, protože cesta není; přidá ho P8 (kapitola Glejt a Kam dál), stejně jako `otazky: [2]` u Husa a Héloïsy s hlasy.
- **Atributy** tří osob potřebují nové ikony; zatím jsou v `cekajiciAtributy` a návrh je v `docs/podklady/atributy.md` (Co rozhodnout po P7a).
- **Kozí Hrádek** 1412–1414 je přibližně (Lützow); Héloïsa narozena asi 1100 (rozmezí 1090–1101, Britannica a SEP se rozcházejí).

**Co šlo jinak.** Celé `npm test` po třetinách (PW_PORT 4395) běželo bez stránky Husa v sestavení a pod zátěží: 51 selhání, skoro všechna timeouty. Po novém sestavení prošlo opakování všech 17 dotčených souborů a testů dat, stránek a mapy (485 testů) až na dva zastaralé počty v `nove-stranky.spec.ts` (lidé křesťanství 6 → 7, události středověku 13 → 17, poslední událost je teď Husova smrt); opraveno a prošlo. Vitest celý 1987, `astro check` 0 chyb, `doba-odkazy-vypis` Chyb: 0. Snímky profilu 390 a 1440 px ve světlém i tmavém režimu a mapy dílny na 390 px: `Claude outputs/hus-p7a/` ve worktree. Na mapě dílny stojí Argenteuil, Saint-Denis a Paříž těsně nad sebou, ale čitelně.

## Co rozhodnout po P7a

Prázdná odpověď znamená souhlas s doporučením.

1. **Atributy** Husa (kazatelna), Abelárda (dvě knihy proti sobě) a Héloïsy (dopis), důvody v `docs/podklady/atributy.md`. Doporučuji ano; ikony nakreslí K3 nebo O.
   Odpověď: Ano, kazatelna, knihy a dopis (autor 18. 12. 2026).
2. **Obraz Abelárda a Héloïsy** z Románu o růži má jen 324 × 431 px. Doporučuji ho v P7b dát malý pod karty dvojice (do šířky asi 320 px), ne přes celou šířku.
   Odpověď: Malý pod kartami dvojice (autor 18. 12. 2026).

## Po P7b (18. 12. 2026)

**Hotovo.** Společný portrét `src/content/osobnosti/abelard-a-heloisa.mdx` (`osoba: abelard`, `dalsi: [heloisa]`, `rovnocenni: true`, `obrazek: abelard-heloisa-ruze`). Úvod začíná u Héloïsy, která v Paraclet čte opis Abelárdova dopisu; velký citát je její věta o vině v úmyslu (`heloisa-srdce`). Šest kapitol jako dopisy, po třech od každého:
- **Abelárd:** 01 Příběh mých útrap (příteli; Volba `abelard-utecha`: jak utěšit kamaráda), 04 Poznej sám sebe (tomu, kdo chce poznat sám sebe; Změň jednu věc `abelard-sluha`: sluha a pán s mečem, podmínky mohl utéct, přál si to, spletl se), 05 Ano a ne (čtenáři; Odkryj se dvěma příslovími, Abelárdova pravidla z předmluvy, Soissons, Sens, Cluny).
- **Héloïsa:** 02 Láska nad manželství (Odkryj `heloisa-mzda-nebo-vdek`), 03 Chválí mě jako cudnou (Volba `heloisa-pochvala`: pochvala za fotku z útulku), 06 Otázky abatyše (Paraclet, řehole a otázky k Písmu, smrt obou; Moje stanovisko „Čí je to příběh?“).
- **Myšlenky:** Abelárd „Nesuď podle toho, jak to dopadlo“ (dva muži a útulek, SEP 6; nejsilnější námitka je odsouzená věta ze Sens) a Héloïsa „Kdo chce věci, nechce člověka“ (mzda a vděk; „konec ukazuje, s čím jsem začínala“). Zkus to žít „S jakým srdcem“. Kam dál: otázka 2, Hus, Tomáš, Augustin, Kratés a Hipparchia, křesťanství, středověk.
- **Citáty:** 10 nových v `zdroje.yaml` s latinským zněním a vlastním převodem: Příběh mých útrap a dopis 2 podle The Latin Library (četl jsem celé), dopis 4 podle Epistolae (Columbia), Etika podle podkladů, Ano a ne podle Fordhamu.
- **Obraz** z Románu o růži malý pod kartami (bod 2 po P7a): `HlavickaDvojice.astro` ho dává na výšku 3 : 4 do šířky 320 px, uprostřed (dřív 16 : 9 do 560 px).
- **Odkazy:** Kam dál Husa a Tomáše vedou na portrét; křesťanství má v Lidech v atlasu oba s kotvou karty (sám z dat).
- **Testy:** portrét v `STRANKY` (`prohlidka.spec.ts`), v `nove-stranky.spec.ts` křesťanství 7 → 9 odkazů s kotvami `#abelard` a `#heloisa`; `doba-odkazy.spec.ts` porovnává adresu bez kotvy (Po K2). Do `docs/podklady/k-overeni.md` dva body (Abelárdův verdikt nad sluhou, latina Etiky a Ano a ne).

**Nad čím jsem váhal.**
- **Komu píše Abelárd.** Jeho dopisy Héloïse (3, 5, 7) podklady neověřily, a tak Abelárdovy kapitoly nesou skutečné adresáty jeho děl: přítele z Příběhu mých útrap, čtenáře Etiky (Poznej sám sebe) a čtenáře předmluvy Ano a ne. Héloïsa píše Abelárdovi. Dopis je tak forma celé stránky, ale nic nevymýšlí.
- **Kdo mluví první.** První dopis je podle zadání Abelárdův, ale úvod začíná u Héloïsy a velký citát je její. Že myšlenku o úmyslu napsala dřív než Abelárd v Etice, říká text dvakrát (úvod a kapitola 02).
- **Sluha s mečem** je teď v portrétu jako Změň jednu věc (portrét má mít Spor, nebo Změň jednu věc; Spor patří cestě). Páry cesty 11 ho v podkladech mají jako situaci: P8 ho tam nahradí dnešní situací, ať se příklad neopakuje.
- **Abelárdův verdikt nad sluhou** podklady neuvádějí a Etika je jen sken; blok proto říká jen, k čemu příklad slouží (vůle × souhlas), ne jak sluhu soudí.
- **Vztah učitele a žačky** podle oddílu o: věcně (slavný a starší učitel, mladá žačka v domě strýce, Abelárd sám přiznává, že ji chtěl svést), zmrzačení jednou větou.
- **Kapitoly bez místa.** Mapa při čtení dostala jen kapitoly 01 (Paříž, asi 1117), 05 (Cluny, asi 1141) a 06 (Paraclet, 1142); test bere místa jen hlavní osoby, Argenteuil u Abelárda není, a rok dopisů 2 až 4 podklady neurčují.

**Co šlo jinak.** Nic. Sestavení prošlo, Vitest celý 1995, `astro check` 0 chyb. Dotčené e2e (139) prošly napoprvé až na `doba-odkazy.spec.ts:65`, který porovnával adresu osoby s adresou stránky i s kotvou karty; teď porovnává bez kotvy. Celé `npm test` po třetinách (PW_PORT 4395, PW_BEZ_BUILDU) prošlo bez jediného pádu: 447 + 323 + 324 = 1094 testů. Snímky portrétu 390 a 1440 px ve světlém i tmavém režimu (s mapou Kde žili na 390 px) jsou v `Claude outputs/abelard-p7b/` ve worktree i v hlavní složce Atlas; Paříž, Saint-Denis a Argenteuil stojí na mapě těsně, ale čitelně, stejně jako po P7a.

## Po P8 (18. 12. 2026)

**Hotovo.** Cesta 11 `smim-neposlechnout-kdyz-mi-to-zakazuje-svedomi` (8 kroků, 24 minut podle `scripts/slova-cesta.mjs`, `filozofove: [hus, abelard]`, `zaver: prohlaseni`):
1. **Podepiš, že ses mýlil** (Volba `cesta11-zacatek`): papír k podpisu, pak Kostnice 1415; první čin do 120 slov.
2. **Porota v Kostnici** (`kostnice.yaml` bez `kOvereni`, prameny z P7a: Novotný, Mladoňovic, Workman); upálení jen jednou větou ve výsledku Poroty.
3. **Na brigádě** (Volba `cesta11-brigada`): vedoucí kavárny chce přelepit štítky na dortech po datu; před volbou počítání týdne v duchu (obecné počítadlo atlas nemá).
4. **Co když se mýlíš** (citát `hus-pred-celym-svetem` z prohlášení 1. 7. 1415, Spor `cesta11-spor` Abelárd „Stačí, když ho nezradíš.“ × Tomáš „Nestačí. Svědomí se musí ptát.“).
5. **Ano a ne** (Páry `cesta11-pary`, pojmy svědomí, úmysl, souhlas, nevědomost jako nové stránky pojmů; pasti souhlas s podmínkami aplikace a „mít na svědomí“ bábovku). Sluha s mečem tu není.
6. **Co Hus opravdu napsal** (Pravý, nebo podvržený? `cesta11-pravy`: Pravda vítězí přepsaná, Hledej pravdu a Milujte se pravé, labuť nedoložená; „Svatá prostoto!“ vynechaná, vrátila by hranici).
7. **A kdyby…** (Změň jednu věc `cesta11-soupiska`, trenér a věk v soupisce; podmínka „někdo, koho máš rád“ je citlivá). Blok umí nově `ukladat: false` (`bloky-schema.ts`, `ZmenJednuVec.svelte`): nic neukládá a řekne to.
8. **Co odvolám a co ne**: zastánci všech odpovědí obou Voleb (Augustin, Sókratés s Leóntem, Hus, Tomáš s `tomas-omyl-odlozit`, Abelárd a Héloïsa), Tvoje prohlášení (nová forma závěru v `zaver.ts` a `content.config.ts`), Do hodiny. Návrat `cesta11-navrat` (opsaná práce).

**Dál:** odkazy na cestu z `hus.mdx` (konec kapitoly Glejt, karta u Myšlenky 1, Kam dál), z `abelard-a-heloisa.mdx` (kapitola 04 na Spor, Kam dál) a z `tomas-akvinsky.mdx` (Kam dál). Hlasy Héloïsy (`heloisa-srdce`) a Husa (`hus-ukazte-z-pisma`) na otázce 2, `otazky: [2]` u obou. Směr `scholastika` (Založení, tři myšlenky, Kdo žil dřív? Anselm × Abelárd, rodokmen; `smery: [scholastika]` u Anselma, Abelárda, Tomáše a Ockhama). Odstavec středověku k otázce 2 bez upálení. List `ucitel/celek-15.md`. Čtyři nové citáty a čtyři připsání v `zdroje.yaml`, pramen `citaty-net-hus`.

**Nad čím jsem váhal.**
- **Tomáš ve `filozofove`.** Nechal jsem jen Husa a Abelárda: Tomáš je v cestě strana Sporu a zastánce, jeho cesta je devítka.
- **Citlivý krok 7.** Zadání říká Volba bez psaní; třetí Volba by ale porušila pestrost (Volba už je v krocích 1 a 3). Změň jednu věc s `ukladat: false` nechá studenta měnit podmínky a nic neuloží.
- **Leónt ze Salamíny** u odpovědi B: Obrana 32d říká „možná“ bych zemřel, text to drží.
- **Osa hlasů otázky 2** má s Héloïsou a Husem pět řádků (pět antických hlasů v jednom století, osa do roku 1415). Test `osa-hlasu.test.ts` pro tuhle otázku pouští pět řádků, ostatní drží čtyři; viz Co rozhodnout po P8.
- **Tomášův citát** je převedený z angličtiny (New Advent), latina chybí; zapsáno do `k-overeni.md`.

**Testy.** Vitest 2008 prošlo, `astro check` 0 chyb. Upravené: `data.test.ts` (připsání nejvýš 16), `stranky.test.ts` (scholastika má stránku), `osa-hlasu.test.ts` (pět řádků u otázky 2), `domu.spec.ts` (zbývá 13 cest), `otazka.spec.ts` (otázka 2 má cestu a 8 hlasů). Páry chtěly větu `vazba` o jedné větě. Celé `npm test` po třetinách (PW_PORT 4397, PW_BEZ_BUILDU): 447, 321 z 323 a 324 testů. Padly jen dva známé testy pod zátěží: `celek13-profily.spec.ts:93` sám prošel, `spor-reflexe.spec.ts:77` (cesta 6, pole nad lištou na telefonu, 780 px místo 772) kolísá i sám, 2 ze 4 běhů; P8 jeho stránky nemění. Po snímcích opraven překlep „Abeláda“ na „Abelárda“ všude (i `jmeno2` v `lide.yaml`, takže i „Učila se u Petra Abelárda“) a ve kroku 7 zdvojená věta o neukládání; pak nové sestavení, Vitest 2008 a spolecny-portret, pruchod, stranky-osob, cesta a letopocty-dist (63) prošly. Snímky cesty, otázky 2 s osou a scholastiky na 390 a 1440 px ve světlém i tmavém režimu jsou v `Claude outputs/cesta11-p8/` a v souborech projektu `celek-15/snimky-p8/`.

## Co rozhodnout po P8

Prázdná odpověď znamená souhlas s doporučením.

1. **Osa hlasů otázky 2 s pěti řádky.** S Héloïsou (zemřela 1164) a Husem (1415) sahá osa přes 1 800 let a pět antických mincí (Prótagorás až Epikúros, sto let) se na ní nevejde vedle sebe. Na telefonu je kresba asi 340 px vysoká. Doporučuji nechat (osa říká pravdu, že antika je tu namačkaná) a přerušenou osu zvážit až v revizi období. Jinak: přerušená osa mezi antikou a středověkem jako malá úprava komponenty v K3.
   Odpověď: Nechat pět řádků (21. 12. 2026).

## Po Sloučení 2 (22. 12. 2026)

**Hotovo.** Hlavní větev (celek 14 sloučený v 6c53577, uzavření b85ccfa; profil Thaléta f64c032) je v `celek-15`. Přišli Avicenna, Averroes, Maimonides, al-Ghazálí a al-Fárábí, cesta 36, islám, směr islámská filozofie, pokus Létající člověk, bloky Cesta knihy a Minuta a kresba Stín pyramidy. Středověk má všech pět cest (10, 12, 9, 36, 11), K3 může začít.

**Konflikty** (18 souborů) byly jen v místech, kam obě větve přidaly své; vždy zůstaly obě strany:
- **Bloky:** `src/components/bloky/index.ts` a dílna (Porota, Cesta knihy, Minuta, Stín pyramidy), `src/lib/bloky-schema.ts` (`BlokPorota` i `BlokCestaKnihy` v unionu `Blok`).
- **Závěry cest:** `src/lib/zaver.ts` a `src/content.config.ts` znají `prohlaseni` (cesta 11) i `dopis` (cesta 36).
- **`DobaALide.astro`:** `rovnocenni` a `mistaNavic` (společný portrét) i `druhy` (Averroes a Maimonides). `druhy` platí jen pro jednu osobu, rovnocenná dvojice má Dva životy svoje.
- **Data:** `lide.yaml`, `vztahy.yaml`, `zdroje.yaml` (citáty, prameny, obrázky). `sep-abelard` stál v obou větvích, zůstal jednou v novějším znění z P6 celku 15.
- **Dokumenty:** `docs/rozhodnuti.md`, `docs/podklady/k-overeni.md`, `docs/plany/stredovek.md`, poznámka v `src/content/obdobi/stredovek.mdx`.
- **Testy, sečtené počty:** druhy bloků, směry se stránkou (islámská filozofie i scholastika), osa hlasů s pěti řádky u otázek 2, 5 a 7, události středověku 22 (13 + 4 + 5), `domu.spec.ts` zbývá 14 cest (každá větev přidala jednu cestu k dvanácti; git to spojil bez konfliktu na 13 a zadání chybně čekalo o jednu méně, ale cest je teď 15 a jedna je hotová).

**Testy.** `astro check` 0 chyb, Vitest 2092 prošlo, sestavení prošlo. Playwright celý (1162 testů) místo třetin na dvě poloviny souběžně po dvou workerech (PW_PORT 4401 a 4402, asi 20 minut): 1160 prošlo, dva padly:
- `domu.spec.ts:81`: špatně sečtený počet cest v testu, opraveno na 14; pak prošel.
- `snimky.spec.ts` › `video-390-den`: známý rozdíl jednoho pixelu na výšku jen na Macu (398 místo 397 px), padá i sám a padal už v celcích 13 a 14; nechán.

## Po K3 (22. 12. 2026)

**Hotovo.** Deník Tvoje středověk `/denik/stredovek/` nad stejnou šablonou jako Tvoje antika.
- **Šablona pro víc období:** stránku skládá `src/components/denik/StrankaObdobiDeniku.astro`, texty drží `TVOJE_OBDOBI` v `src/lib/tvoje-obdobi.ts` (`TVOJE_ANTIKA`, `TVOJE_STREDOVEK`). Další období přidá svoje texty a stránku o jednom řádku; vstupy, kartičky a Moje filozofie si ho vezmou samy. Antika vypadá stejně a její testy prošly beze změny. Chybové hlášky katalogu říkají „Deník období …“.
- **Závěry cest** se jmenují podle své formy (`nadpisZaveru`: Tvoje prohlášení z cesty, Tvůj dopis z cesty…), i v Moje filozofie („dopis z cesty …“).
- **Bloky, které nic neukládají** (`cesta11-soupiska`, `cesta36-ty`, `cesta12-ty`, `cesta10-sam-bych-nesel`), přehled nečte, ani kdyby jejich stav v deníku byl.
- **Jen se stopou z období:** otázka se ve středověku ukáže, až když k ní má student závěr nebo odpověď z cesty středověku, nebo zvolil člověka středověku na ose hlasů. Samotný názor ze stránky otázky nestačí.
- **Vstupy:** Můj deník má na konci poslední kapitoly každého období odkaz jen na ten deník, ze kterého student něco má. Kam dál stránky Středověk vede na Tvoje středověk, konec Helenismu a Říma dál na Tvoje antika. Moje filozofie čte cesty všech tří období (dřív jen antiku).
- **Co ti zůstalo?** má ze středověku 12 otázek: 4 pojmy (svědomí, úmysl, souhlas, nevědomost), 5 hlasů k případu Je Bůh? a 3 kresby (Kolo Štěstěny, Řetěz, Břitva). Po všech pěti cestách i se stránkami otázek je kolo plné (8), bez stránky Je Bůh? má 7. Jedna cesta sama dá nejvýš 3 otázky a na kolo jsou potřeba 4, takže místo kvízu stojí pozvánka do další cesty. Nic nebylo vymyšlené navíc. Kartičky berou otázky středověku stejně jako antiky, v barvě období.
- **Tomáš a Maimonides** se v kvízu nepotkají jako dvě možnosti (oba dokazují Boha z pohybu) a u Břitvy se nenabízí otázka 7, ke které by taky patřila.
- **Ikony** `pulpit`, `books` a `letter` jsou dokreslené, atributy Husa, Abelárda a Héloïsy v `lide.yaml`, osoby venku z `src/lib/cekajici.ts`. Věty `proc` Abelárda a Héloïsy jsem přepsal, protože opakovaly atribut.

**Nad čím jsem váhal.**
- **Hlas z Poroty do přehledu nepatří.** Student v ní rozhoduje o Husově věci, ne o sobě, a Porota zastánce schválně nemá; kdo stojí s ním, říká krok 8 z Voleb a Sporu. Hlas zůstává zapsaný v Můj deník. Cesta knihy nic neukládá.
- **Názor ze stránky otázky.** Antika ho ukazuje sama (byla první). Ve středověku by student, který má jen antiku, viděl svoje antické odpovědi pod nadpisem středověku.
- **Úvod** začíná otázkou svědomí z cesty 11, i když k ní student ještě nemusel dojít: je to otázka období, kterou pochopí i bez cesty.

**Co šlo jinak.** Atributy Anselma (tabulky), Tomáše (sláma) a Ockhama (břitva), schválené 13. 12. 2026 v celku 13, ikony pořád nemají a osoby stojí v `src/lib/cekajici.ts`. K3 je v zadání neměl; dal jsem je do Zadání R jako bod pro krok O.

**Testy.** `astro check` 0 chyb, Vitest 2100 prošlo, sestavení prošlo. Celý Playwright (1179 testů) na dvě poloviny souběžně (PW_PORT 4399 a 4401, asi 30 minut, vedle běžely testy jiného vlákna): 1174 prošlo. Čtyři pády v `minuta.spec.ts` (zkušební hodiny pod zátěží) prošly, když běžel soubor sám (7 ze 7). Zůstává `snimky.spec.ts` › `video-390-den`, známý rozdíl jednoho pixelu na výšku jen na Macu (398 místo 397 px). Snímky 390 a 1440 px ve světlém i tmavém režimu (`scripts/snimky-tvoje-stredovek.mjs`) jsou v `Claude outputs/stredovek-k3/` a v souborech projektu `celek-15/snimky-k3/`.
