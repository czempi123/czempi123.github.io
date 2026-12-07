# Designový průchod (větev `design-pruchod`)

Doladění hotového vzhledu před celkem 12, ne přestavba (zadání autora 4. 12. 2026). Skilly `awwwards`, `motionsites-web-builder` a `landing-page-design` posloužily jako čočky pro prohlídku; kde odporovaly pravidlům atlasu (`docs/design.md`, skill `atlas-komponenta`), platil atlas.

| Krok | Co | Stav |
| --- | --- | --- |
| D1 | Prohlídka Domů, přehledu cesty, kroku, profilu Augustina, Středověku a Otázek na 390 a 1440 px, den i noc | hotovo 5. 12. 2026 |
| D2 | Úpravy (níž) a testy | hotovo 5. 12. 2026 |
| D3 | Schválení autorem a sloučení do `main` | schváleno a sloučeno 7. 12. 2026 |

## Co se změnilo

- **Domů, hlavička:** zlom v nadpisu „Velké otázky mají / dlouhé dějiny.“ jen na širokém displeji. Vytržený list se stáhne k nadpisu jako na Otázkách a vpravo nezůstane prázdná půlka listu. Na telefonu láme `text-wrap: balance` sám.
- **Domů, rozcestník (Mapa a čas, Otázky, Lidé a směry):** ikona vlevo, název se šipkou, věta tiskem čtení (Newsreader 16 px) jako na ostatních věcech stolu. Karty jsou nízké jako lístky, na telefonu skoro o polovinu kratší. Lístky „na začátek“ mají větu taky tiskem čtení.
- **Ležící karty (`.lezi-odkaz`):** natočení násobí `--natoceni`, takže se v Klidném režimu narovnají (dřív zůstávaly natočené karty Kam dál na celém webu). Rozcestník a lístky „na začátek“ jsou teď `.lezi-odkaz`: stín najetí se mění jen průhledností vrstev, ne `box-shadow` (pravidlo z `docs/design.md` › Stavy prvků).
- **Přehled cesty:** název cesty na vytrženém listu jako otázka na stránce velké otázky (obálka cesty), ve velikosti h1. Kam dál jsou ležící karty `KamDal` s nadtitulkem (Další cesta, Celý příběh, Mapa a čas, Velká otázka) místo podtržených odkazů v odrážkách; nadpis ve stupni Kroky. `KamDal` umí volitelné `atributy` a `atributyTextu` (skript Další cesty podle deníku).
- Referenční snímek `prehled-cesty-390-den` obnovený.

## Nad čím jsem váhal

- **Co ze skillů nevzít:** písma Geist/Manrope, zákaz kurzívy, Tailwind stupnice, plovoucí průhledná lišta, odhalování oddílů při posouvání a slovo po slovu se rozsvěcující slogan. Všechno odporuje atlasu (vlastní písma, pohyb jen po činu studenta, papír místo skla). Ze skillů zůstalo: zlom nadpisu tam, kde se láme myšlenka, pestrý rytmus místo stejných karet, jeden typ písma pro jednu roli, plné stavy prvků a „podívej se jednou a oprav dvě nejslabší místa“.
- **Obálka cesty:** list s pruhem jako na profilu by byl těžký; stačí list bez pruhu, pruh nese člověk.
- **Lidé a směry na stránce období** stojí v širokém pásu (960 px) a s jedním člověkem (Středověk) vypadají posunuté doleva. Nechal jsem to: s celky 12 až 15 přibudou lidé a pás se zaplní.
- **Mini mapa v širokém pásu** má popisky větší než text (SVG se zvětší s pásem). Nechal jsem; stálo by za úvahu, až bude na stránce období víc míst.

## Co zůstává na později

- Rozdíl snímku bloku Video (390 px, světlý režim) na GitHubu jen na Linuxu: na Macu snímek sedí, opravu bez pohledu na linuxový výstup jsem nedělal.

## Zadání dalšího kroku

Další krok je Z12 plánu středověku. Znění je v `docs/plany/stredovek.md` › Zadání Z12; před ně patří krok sloučení:

Opus 5.5 · medium.

```text
Nejdřív slouč schválenou větev design-pruchod: git switch main, git merge --no-ff design-pruchod (zpráva „Sloučení větve design-pruchod: designový průchod“), v docs/plan-vetve.md u designového průchodu „schváleno a sloučeno“ s datem, docs/plany/design-pruchod.md do docs/archiv/plany/, commit a git push origin main. Pak pokračuj krokem Z12 přesně podle docs/plany/stredovek.md › Zadání Z12.
```
