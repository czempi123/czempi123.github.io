# Stránky skládané z dat

Co platí pro stránky období, směru, pokusu, úvodu a tradice a pro přehled období v deníku.

Pět typů stránek nad hotovou látkou (období, směr, myšlenkový pokus, úvod oddílu, náboženská tradice) a přehled období v deníku (Tvoje antika) vznikly ve větvi `antika-doplnky`. Šablony a API popisuje `docs/archiv/design-2026-11-15.md` › Stránky období, směru, pokusu, úvodu a tradice; schémata jsou v `src/lib/stranky-schema.ts`, adresy a oddíly v `src/lib/stranky.ts`, seznam existujících stránek v `src/lib/stranky-typu.ts`.

- **Odkaz na novou stránku se objeví sám**, jakmile stránka existuje (`adresaObdobi`, `adresaSmeru`, `adresaOtazky`): do té doby vede tam, kam dosud. Ručně psaný odkaz na stránku, která ještě není, je slepá ulička (karta „Je Bůh?“ vedla na řádek přehledu bez odkazu). Do vzniku stránky vede na existující stránku, která na téma navazuje, a návrat odkazu zapiš do plánu.
- **Vazba stránky na lidi patří do dat**, ne do konstanty v komponentě: tradice zná své osoby polem `tradice` (judaismus má `tradice: zidovska`) a medailonek z něj skládá kartu Kam dál (`kamDalMedailonku`).
- **Prameny se skládají z textu** (`pramenyZTextu`): citáty a bloky. Pramen výkladu v próze nebo v Odkryj zapiš do `zdroje` ve frontmatteru (úvody), jinak v Pramenech chybí.
- **Mapka s blízkými body** (Javne a Jeruzalém leží padesát kilometrů od sebe): kde pod mapkou stojí seznam míst s rolí a roky, nese mapka jen jména (`MistaTradice.astro`). Popisek západnějšího z blízkých bodů jde doleva sám (`stranyPopisku`); ověř snímkem na 390 px a testem, že se obdélníky názvů nepotkají.
- **Nová stránka** patří do `STRANKY` v `tests/e2e/nove-stranky.spec.ts` (390 a 1440 px, světlý a tmavý režim, axe, oddíly) a do katalogu hodin; ten ověř skriptem `scripts/hodiny-katalog.mjs` proti `dist/`.
- **Přehled období v deníku** (`TvojeObdobi.svelte`, logika `src/lib/tvoje-obdobi.ts`, stránka `src/pages/denik/antika.astro`) ukazuje jen to, co student udělal: žádná procenta, typy ani „chybí ti“, s prázdným, částečným i plným deníkem. Student ho čte o týdny později, bez kroku cesty: u myslitele stojí nejdřív odkud (cesta · tvoje odpověď), pak věta, proč je blízko, protože ta často začíná větou kroku („Jestli nemáš…“). Testy hledají podle tříd, ne podle pořadí. Další období dostane vlastní stránku deníku nad stejnou logikou.
- **`scripts/kontrola-fokus.mjs`** vynechává prvky, pro které `checkVisibility()` vrací false: odkazy v zavřeném `<details>` mají v Chromiu rozměry a hlásily se jako překryv.
- Popisek vztahu psaný pod nadpisem skupiny („znal ho z textů“ pod „Koho četl“) nepřenášej tam, kde jméno stojí za ním bez nadpisu: v kartě Kam dál čte student jméno jako podmět („Znal ho z textů · Platón“ na stránce Cicerona). Nadtitulek karty pojmenuje, kdo je ve vztahu činný (medailonky, revize R).
- Popisky vztahů a nadpisy skupin musí znát rod obou lidí („Hypatia navázal“, „Koho četl“ u Hypatie); vzor je `tvar()` v `KartaCloveka.svelte`.
