# Větev film-0: oddíl Po K2

Oddělený z `docs/plany/film-0.md` 26. 11. 2026 (krok T), aby plán pro Projekt Claude zůstal pod 35 kB.

## Po K2

Krok K2 26. 11. 2026. Film je v dílně: `http://localhost:4321/dilna/bloky/#augustin-hrusky`. Snímky všech záběrů na 390 a 1440 px ve světlém i tmavém režimu: `Claude outputs/film-0-k2/` (montáže `Claude outputs/film-0-k2-390-svetly.jpg` a `-tmavy.jpg`), skript `scripts/snimky-film.mjs`.

**Co vzniklo:**

- **Obsah** `src/content/bloky/augustin-hrusky.yaml`: osm záběrů (6 + 7 + 6 + 8 + 7 + 7 + 6 + 8 = 55 s) s titulky z podkladů (e) a popisy obrazu, které odpovídají kresbě; zastavení po záběru 7 se čtyřmi možnostmi a pracovními zpětnými vazbami z podkladů (f), bez citátů a bez soudu; citát II, 9, 17 v záběru 8; věta po filmu z K1.
- **Scéna** `src/components/ostrovy/FilmHrusky.svelte`: koláž ze tří tónů (nebe `k-tma`, domy, zeď, koruna a zem `k-stin`, měsíc a kluci v měsíčním světle `k-svetlo`), barvu období nese jen hruška. Kluci jsou výstřižky bez tváří (tunika, ruce, nohy, hlava). Pohyb jeden na záběr: kluci přejdou (1), koruna se zachvěje (2), žádný (3), strom se kymácí a devět hrušek spadne (4), kousnutá hruška odletí do trávy (5), tři hrušky přeletí zeď k prasatům (6), poslední hruška spadne (7), plamen lampy (8, smyčka, v Klidném režimu stojí).
- **Režie z videa:** hrušeň je jeden snippet `strom` ve čtyřech záběrech: plná za vinicí (2), zblízka (4), holá na stejném místě jako ve 2 (7) a jako stín na zdi u lampy (8). Pod otázkou je jediná věc v barvě období: poslední hruška v trávě (test to hlídá).
- **Blok a dílna:** `Film.astro` zná jen `augustin-hrusky`; zkušební film z K1 (`dilna-film-zkouska.yaml`, `FilmZkouska.svelte`) je smazaný. Oddíl Film v dílně má jednu větu popisu, perex dílny počítá třináct kreseb a film.
- **Testy:** `tests/e2e/film.spec.ts` (9) na film hrušek: všech sedm záběrů před zastavením s titulkem a obrazem jen klávesnicí, k zastavení Projít film a šestkrát Další, záběr 8 a jeho řádek v Celém filmu slovy až po volbě, omezený pohyb (kluci došli, hrušky v trávě, poslední hruška jediná barevná), Zastavit hned po Pustit, přehrávání dojede na zastavení samo (od záběru 7), citát o dvou řádcích nad titulkem na 390 px; testy rámu z K1 zůstaly. `tests/data/film.test.ts` ověřuje schéma na `augustin-hrusky.yaml`. Referenční snímek `film-390-den` v `tests/e2e/snimky.spec.ts`.

**Odchylky a rozhodnutí:**

- **Klidný obraz před Pustit film ukazuje konec záběru 1** (kluci už stojí na ulici), ne prázdnou ulici. Je to totéž, co vidí student s omezeným pohybem, a prázdná ulice by popisu obrazu („pět kluků“) odporovala. Parametr snippetu navíc tak nebyl potřeba.
- **Zastavit ukáže konec pohybu záběru**, ne zamrzlý okamžik (pravidlo kreseb, `docs/pouceni.md` › Technika): kdo zastaví hned po Pustit, viděl by prázdnou ulici. Pokračovat pustí pohyb záběru znovu od začátku. Řeší to scéna (`animation-name: none` pod `.film--pohyb:not(.kresba--bezi)`), rám se nezměnil. Plamen jen stojí.
- **Záběr 8 je bez barvy období:** stín na zdi je stín holé hrušně, plamen je světlý s tenkým obrysem tužkou. Plamen v barvě období z K1 by porušil pravidlo, že barvu nese jen hruška.
- **Stěna v interiérech je `k-svetlo`, ne `k-list`:** v tmavém režimu byl stín hrušně světlejší než zeď a Augustin na ní mizel.
- **Kluci jsou světlé výstřižky** (měsíční světlo) jako ve zkušebním filmu z K1, ne černé: černý výstřižek na černém nebi by zmizel.
- **Měření videa Playwrightem neproběhlo** (rozhodnutí 26. 11. 2026); velikost ostrovu je v oddílu 1. Formát.

**Nad čím jsem váhal:**

- *Kousnutí v záběru 5* je černý výkus na hrušce, který se objeví u úst a s hruškou odletí. Na telefonu je malý; čitelnost nese spíš titulek „Pár jich snědí“ a hruška v trávě.
- *Kluci za zdí v záběru 6* jsou vidět jen od ramen nahoru. Odpovídá to podkladům (hází přes zeď), ale hod jako pohyb paže vidět není; letí jen hrušky.
- *Pracovní zpětné vazby* mají všechny čtyři stejnou stavbu (co vysvětluje, Augustinova námitka, otázka). Doladí T.

**Otázky pro autora:** žádné nové k filmu. K videu na YouTube viz další oddíl.
