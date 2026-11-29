---
name: atlas-komponenta
description: Stavba nové komponenty nebo interaktivního bloku Atlasu myšlení (Svelte ostrov v Astru) a každá změna UI — podle design tokenů, s přístupností, testy v Playwrightu a snímky ve světlém i tmavém režimu. Použij VŽDY, když vzniká nebo se mění blok knihovny (Volba s důvodem, Odkryj, Spor…), stránka s interakcí nebo ostrov, a když uživatel řekne „postav komponentu“, „nový blok“, „uprav rozhraní“, „oprav vzhled“.
---

# Komponenta Atlasu myšlení

Komponenta je hotová, když ji autor vloží do MDX jedním řádkem, student ji ovládá prstem i klávesnicí, vypadá stejně dobře ve světlém i tmavém režimu a testy to dokazují. Tón a pravidla obsahu platí i pro texty uvnitř komponent (`CLAUDE.md`, `docs/styl.md`).

## Postup

1. **Přečti** `docs/design.md` (Tokeny, Papír, Pohyb, Komponenty, Přístupnost) a `skills/atlas-komponenta/references/papir-a-pohyb.md`, `docs/plan.md` (tabulka bloků v oddílu Mechanismy učení) a popis aktivity v `skills/atlas-cesta/references/aktivity.md`, podobné hotové ostrovy v `src/components/` a sdílenou logiku v `src/lib/`. Nejdřív hledej, co už existuje (deník, letopočty, časová logika mapy); nic nepiš dvakrát.
2. **Navrhni rozhraní** dřív než kód: props, sloty/snippety pro MDX, co blok ukládá (deník, localStorage) a jak vypadá stav po obnovení stránky. Jednu ukázku použití v MDX napiš hned na začátek souboru komponenty jako komentář.
3. **Logiku odděl do `src/lib/`** jako čisté funkce bez DOM a Astra (vyhodnocení, převody, formátování). Ty dostanou jednotkové testy ve Vitestu.
4. **Postav ostrov** podle `skills/atlas-komponenta/references/vzor-komponenty.md`: Svelte 5 (runes), jen tokeny, barva období přes třídu `obdobi-N`, fokus jen při klávesnici, dotykové cíle aspoň 44 px, pohyb vypnutý při omezeném pohybu.
5. **Vyzkoušej v prohlížeči** na 390 a 1440 px, světlý i tmavý režim, jen klávesnicí, a jednou se zpomaleným procesorem, pokud komponenta reaguje na tažení nebo psaní. Snímky si prohlédni; obrázek v testu nestačí, musíš ho vidět.
6. **Před testy** projdi každý nový nebo změněný `.svelte` ostrov skillem `svelte` (svelte-code-writer, autofixer), pokud je k dispozici. Nálezy z háčku `impeccable` oprav, nebo je zdůvodni v předávce. Kde se `impeccable` rozchází s tímto skillem nebo s design tokeny, platí atlas. Pak **napiš testy** podle `skills/atlas-komponenta/references/kontrolni-seznam.md` a spusť celé `npm test` (ne jen nové testy).
7. **Zapiš** API a ukázku použití do úvodního komentáře souboru komponenty, do `docs/design.md` (oddíl Komponenty) jen řádek, co komponenta dělá a kde je, zásadní volbu do `docs/rozhodnuti.md`. Commituj česky po ucelených krocích ve vlastní větvi.
8. **Předej** snímky obou šířek v obou režimech, seznam odchylek od `docs/design.md` s důvodem, neopravené nálezy `impeccable` s důvodem a co zůstalo na později.

## Reference

- `skills/atlas-komponenta/references/graphify.md`: jak se ptát konektoru Graphify na kód a co graf nezná. Čti před krokem 1, když je konektor v sezení připojený.
- `skills/atlas-komponenta/references/papir-a-pohyb.md`: třídy a tokeny papíru, pravidlo střídmosti a kdy a jak se smí hýbat. Čti v kroku 1 a drž se jí v kroku 4.
- `skills/atlas-komponenta/references/vzor-komponenty.md`: kostra ostrovu. Čti v kroku 4.
- `skills/atlas-komponenta/references/caste-pasti.md`: chyby, na kterých stavba už jednou spadla. Projdi ji před krokem 4 a znovu, když v kroku 5 nebo 6 něco nefunguje, jak má.
- `skills/atlas-komponenta/references/pasti-stylu.md`: pasti CSS a rozvržení (mřížka, `@container`, vrstvy stínu, skrytý text). Čti spolu s `caste-pasti.md` před krokem 4.
- `skills/atlas-komponenta/references/pasti-ostrovu.md`: pasti ostrovů, skriptů stránky a her z dat. Čti před krokem 4, když ostrov skládá text nebo hru z dat, čeká na snímek nebo mění stránku po hydrataci.
- `skills/atlas-komponenta/references/kontrolni-seznam.md`: co testovat. Čti v kroku 6.
- `skills/atlas-komponenta/references/pasti-testu.md`: pasti Playwrightu a snímků. Čti v kroku 6 a znovu, když test padá jen někdy nebo jen na GitHubu.
- `skills/atlas-komponenta/references/pasti-nastroju.md`: zsh, Desktop Commander, náhled `npm run dev` a kontroly na GitHubu. Čti, než pustíš první příkaz na autorově Macu.
- `skills/atlas-komponenta/references/video.md`: blok Video a co potřebuje další film. Čti, když se staví nebo mění blok Video nebo přibývá film.
- `skills/atlas-komponenta/references/stranky-z-dat.md`: stránky období, směru, pokusu, úvodu a tradice a přehled období v deníku. Čti, když se mění některá z nich nebo přibývá nová.

## Zásady

- **Student první.** Odpověď a zpětná vazba se odkrývají až po vlastním pokusu. Zpětná vazba hodnotí důvody, nikdy souhlas s filozofem; nic se neboduje, nic se nesoutěží.
- **Nic neodkrývej dřív, než se student rozhodne.** Když blok po pokusu klade další otázku (volbu, odhad), nesmí nad ní stát odpověď, místo, kam míří jiní, ani zvýraznění, které ji napovídá: student by zvolil to zvýrazněné. Co by odkrytí řeklo, přijde až za jeho volbu, i když to znamená zastavení navíc (Slož argument: zpětná vazba → „Ukázat chybějící větu“ → volba → Kde se dá argument napadnout a silnější okraj řádku). Otázka ve zpětné vazbě nemá odpověď o řádek výš. Každé zastavení vydrží obnovení stránky.
- **„Začít znovu“ ve všech blocích.** Tlačítko, které smaže stav bloku i zápis v deníku, se jmenuje všude stejně (tiché tlačítko v `blok__akce`); „Zkusit znovu“ zní jako druhý pokus u zkoušky. Výjimkou je jen odhad Kdo žil dřív?, kde tlačítko dává nový odhad a nic nemaže.
- **Žádná redakce v rozhraní.** Popisky tlačítek a nápovědy jsou krátké pokyny („Porovnat se Sókratem“), ne vysvětlování, jak je blok udělaný.
- **Soukromí.** Odpovědi zůstávají v prohlížeči (`src/lib/denik.ts`), nikam se neodesílají; komponenta musí fungovat i bez localStorage.
- **Bez externích závislostí za běhu.** Žádné CDN, písma a ikony lokálně (`public/ikony/*.svg`).
- **Data z `src/data`, ne ručně.** Jména, roky a vztahy ber z dat přes `src/lib/data.ts` nebo z výtahu předaného ostrovu; text v komponentě nesmí odporovat datům.

## Když nemáš terminál na autorově počítači

Pracuj v kopii repozitáře a hotovou větev předej jako git bundle do složky Atlas (do `.git` zapisovat nelze): `git bundle create mapa.bundle <zakladni-vetev>..<nova-vetev>` a autorovi napiš jeden příkaz, jak ji načíst (`git fetch ./soubor.bundle vetev:vetev`, nebo `git pull ./soubor.bundle vetev`, pokud je větev zrovna vybraná). Postup si nejdřív ověř na kopii.
