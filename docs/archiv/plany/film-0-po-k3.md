# Větev film-0: oddíl Po K3

Oddělený z `docs/plany/film-0.md` 28. 11. 2026, aby plán pro Projekt Claude zůstal pod 35 kB. Zadání K3 je v `docs/plany/film-0-zadani.md`.

## Po K3

Krok K3 28. 11. 2026. Commity ve větvi `film-0`, na GitHubu nic. Snímky: `Claude outputs/film-0-k3/` (stavy 1 před klepnutím, 2 s prostorem na zamyšlení, 3 s odhadem po části 2, 4 po obnovení; 390 a 1440 px, den a noc), montáže `montaz-390-den.jpg`, `montaz-390-noc.jpg`, `montaz-1440-den.jpg`, `montaz-1440-noc.jpg`; znovu je udělá `node scripts/snimky-video.mjs` (potřebuje `npx astro preview --port 4323 --ignore-lock`).

**V dílně:** `http://localhost:4321/dilna/bloky/#augustin-hrusky` (oddíl Film).

**Co vzniklo**

- **Scéna pryč.** Značka `film-0-scena` na 61ba74f (lokálně). Smazané `Film.svelte`, `FilmHrusky.svelte`, `src/lib/film.ts`, `bloky/Film.astro`, schéma `BlokFilm`, `kontrolaFilmu`, `tests/e2e/film.spec.ts`, `tests/data/film.test.ts`, snímek `film-390-den` a `scripts/snimky-film.mjs`. Druh zápisu `film` je teď `video` (`src/lib/denik.ts`), regex Pramenů zná `Video` (`src/lib/prameny-stranky.ts`).
- **Logika** `src/lib/video.ts` bez DOM a bez závislostí: `ID_VIDEA`, `jeIdVidea`, `adresaPrehravace`, `ALLOW_PREHRAVACE`, `delkaVidea`, `platnyStavVidea`, `maOdhad`, `odemceno`, `odpovedOdhadu`, `nadpisZapisu`; Vitest `tests/data/video.test.ts` (14 testů, i blok s jednou částí bez `mezi`).
- **Schéma** `BlokVideo` (`src/lib/bloky-schema.ts`): `casti` 1 až 2 (`youtube`, `delka`, `titulek`, `nahled`, `slovy[]` s `obraz`, `titulek` a `citat: true` u záběru s citátem, nepovinný `citat`), `mezi` (`otazka`, `vyzva`, `tipy` 0 až 4, `popisek`) právě u dvou částí. `kontrolaVidea` (`src/lib/kontroly.ts`): prameny, pramen citátu a náhled jako obrázek se souborem v `public/video/`.
- **Ostrov a blok:** `src/components/ostrovy/Video.svelte` (437 řádků, 19,4 kB zdroje; sestavený 4,3 kB gzip), `src/components/bloky/Video.astro` (`<Video id="…" />`). Průchod: náhled a „Pustit video · asi minuta“, řádek „Video běží na YouTube a má zvuk…“, přehrávač až po klepnutí (tlačítko nebo náhled) s fokusem, prostor na zamyšlení po klepnutí nebo po otevření Video slovy, tipy s `aria-pressed`, „Nebo vlastními slovy“, Uložit odhad → zápis v deníku a část 2 s fokusem na „Pustit pokračování · 17 sekund“; pod ní Pokračování slovy a Tvůj odhad (uloženo, Upravit odhad), po otevření části 2 Augustinova věta, zpětná vazba tipu a „A co ostatní tipy?“; Kam dál, Začít znovu; tisk bez přehrávače s náhledem a přepisem.
- **Náhledy:** `public/video/augustin-hrusky-1.jpg` (hrušeň za vinicí, část 1 ve 13,85 s, 108 kB) a `-2.jpg` (diktát u lampy, část 2 v 0,8 s, 116 kB), 1280 × 720, vlastní snímky z mp4 (ffmpeg, zmenšení sips). V `zdroje.yaml › obrazky` jako `augustin-hrusky-1` a `-2`: autor Vojtěch Czempka, vlastní video pro Atlas myšlení, licence CC BY-NC-SA 4.0, odkaz na video. Licence stojí u obrázku na konci přepisu každé části (dílna nemá Prameny a `tests/e2e/obrazky-licence.spec.ts` čte celý `dist/`), na stránkách s Prameny i v nich.
- **YAML** `augustin-hrusky.yaml` přepsaný na druh `video`: Video slovy slovo od slova podle CAPS1 a CAPS2 (s úvodní kartou „Vyznání, kniha II“), co je vidět podle videa (dřevoryt, `kontakt.jpg` a snímky z mp4), citát II, 9, 17 v části 2, čtyři tipy ze zastavení scény.
- **Texty** (`atlas-psani`): nadtitulek „Film o dvou částech“, výzva „Augustin si tu otázku po letech položil taky. Než si pustíš jeho odpověď, zkus vlastní.“, popisek „Nebo vlastními slovy“, zástupný text „Stačí pár slov…“. Každá zpětná vazba z T dostala jednu větu, která navazuje na Augustinovu větu z pokračování (stud před partou, „Pojďme!“), a končí otázkou; žádná neříká, který tip je správný. Dílna: popis oddílu Film a perex („film o dvou částech“).
- **Testy:** `tests/e2e/video.spec.ts` (9 testů: průchod s tipem na 390 a 1440 px v obou režimech s axe a cíli 44 px, Video slovy a vlastní slova, deník, omezený pohyb a Klidný režim, tisk; síť YouTube a Google blokovaná `page.route` a hlídaná `page.on('request')`), referenční snímek `video-390-den`; `snimky.spec.ts` čeká na líně načtené obrázky v prvku.
- **Dokumentace:** výjimka v `CLAUDE.md` › Technika, řádek Video v `docs/design.md` › Komponenty, záznam v `docs/rozhodnuti.md` (28. 11. 2026), sedm poučení v `docs/pouceni.md` (jedno v Blocích, šest v Technice) (film-0, K3). Profil (`StrankaProfilu.astro`) bere prameny a náhledy bloku Video, až tam přijdou filmy osobností.

**Odchylky od oddílu Blok Video**

1. Stav má navíc `videl2`: zpětná vazba a citát pod částí 2 se ukážou až po jejím otevření (přehrávač nebo Pokračování slovy) a pak zůstanou i po obnovení. Plán chtěl zpětnou vazbu „až po části 2“; uložení odhadu ji ještě neodkryje.
2. Prostor na zamyšlení po uložení zmizí a odhad se upravuje pod částí 2 (Upravit odhad otevře tytéž tipy a pole). Jedno místo na psaní.
3. Augustinova věta stojí vedle odhadu u vlastních slov i u tipu (plán ji jmenoval jen u slov): zpětné vazby na ni odkazují („ve své větě“).
4. „A co ostatní tipy?“: zpětné vazby ostatních tipů v rozbalení, jako „Co kdybys zvolil jinak?“ u scény.
5. Přepis části 2 se jmenuje „Pokračování slovy“, ať se dva souhrny se stejným názvem nepletou čtečce.
6. Náhled spouští video i klepnutím do obrazu (myš, prst); klávesnice a čtečka mají jen tlačítko pod ním, náhled není druhá zastávka tabulátoru.
7. Řádek o YouTube stojí pod oběma částmi už před klepnutím: říká, co klepnutí udělá.
8. Blok s jednou částí má jen Vitest schématu a logiky; v dílně žádný není (první přijde s filmem osobnosti).

**Nad čím jsem váhal**

- **Licence náhledů.** Zapsal jsem CC BY-NC-SA 4.0 jako u obsahu atlasu a jako autora tebe. Jestli chceš u videí jinou licenci nebo jiného autora (třeba i nástroj, kterým video vzniklo), je to jeden řádek v `zdroje.yaml`.
- **Kvalita náhledů.** Zrno dřevorytu se do 120 kB vešlo jen s kvalitou JPEG 25 a 16; při běžném zvětšení to vidět není, při přiblížení ano. Druhá možnost je WebP (polovina velikosti), zadání ale chtělo JPEG.
- **Náhled části 1** je hrušeň plná hrušek bez titulku (13,85 s), ne `poster.jpg` (záběr 4 s titulkem „Přesto jdou hrušeň otřást.“): titulek by v náhledu prozradil děj a četl by se jako text stránky.
- **Nadtitulek** „Film o dvou částech“ místo „Pusť si video“: tlačítko pod ním už „Pustit video“ říká.
- **Zpětná vazba Měli hlad** končí otázkou „Proč by se člověk styděl zůstat slušný?“: převádí citát „stydíme se nebýt nestoudní“ do slov šestnáctiletého; R2 ať posoudí, jestli to nezní jako výčitka.
- **Kritérium 5 (co stojí další film):** blok je napsaný jednou (ostrov, logika, schéma, asi 560 řádků); další film je scénář, video, nahrání na YouTube, dva náhledy a jeden YAML bloku, v atlasu bez nového kódu.
