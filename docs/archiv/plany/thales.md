# Větev `thales`: profil Thaléta

Zadání autora (22. 12. 2026): udělat profil Thaléta a dát do něj interaktivní prvek. Větev vychází z `main` (0dacf10), worktree `.claude/worktrees/thales`. Běží mimo celky a nedotýká se celků 14 a 15.

## Co je hotové

- Profil `src/content/osobnosti/thales.mdx`: úvod (den změněný v noc), kapitoly Stín, Voda a Magnet, dvě myšlenky, výzva Stejný metr. Medailonek Thaléta zanikl.
- Kresba Stín pyramidy (`<StinPyramidy />`), i v dílně bloků.
- Odkryj `thales-jedna-latka`, Roztřiď `thales-co-zije`, Kdo žil dřív? Thalés, nebo Konfucius.
- Podklady `docs/podklady/thales.md`, čtyři citáty a čtyři prameny v `zdroje.yaml`.
- Vedlejší změna: medailonek Anaximandra má teď hru Kdo to řekl? s citátem `dl-i-36` (vybírá ji pravidlo z dat). Medailonků je 33.

## Při sloučení

- Celky 14 a 15 mění stejné seznamy: `src/components/bloky/index.ts`, `src/lib/kresby.ts`, dílna bloků, `STRANKY` v `prohlidka.spec.ts`, počet kreseb v `ctverec.spec.ts`, počet medailonků v `herna-k4`.

## Na později

- Fotka do záhlaví (žádný obrázek se nestahoval, záhlaví nese razítko se studnou).
- Řecké znění citátu `o-dusi-405a` (`docs/podklady/k-overeni.md`).

## Další krok

Větev je uzavřená: autor sloučení a zveřejnění schválil 22. 12. 2026. Celky 14 a 15 si změny převezmou při svém sloučení s hlavní větví.
