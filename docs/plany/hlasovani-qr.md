# Větev `hlasovani-qr`: třída hlasuje z telefonu

Zadání autora (26. 12. 2026): studenti si v hodině načtou kód QR a hlasují. Službu na hlasy vybral autor týž den: vlastní malá služba u Cloudflare.

Větev vychází z `main` (feb7dac), worktree `.claude/worktrees/hlasovani-qr`.

## Jak to běží

1. U každého hlasování vzorové hodiny má plátno vedle počítadel tlačítko Hlasovat telefonem.
2. Plátno ukáže kód QR, adresu `/hlas/` a šestimístný kód k opsání. Vidět je jen, kolik hlasů přišlo.
3. Telefon ukáže otázku a možnosti. Hlas jde změnit, dokud se hlasuje.
4. Ukázat výsledek hlasování zavře a počty zapíše do stejných počítadel jako ruce. Srovnání s prvním hlasem proto funguje dál.
5. Druhé hlasování téže hodiny jde do telefonů, které už jsou připojené.

| Část | Kde |
| --- | --- |
| Pravidla místnosti a zpráv | `src/lib/hlasovani.ts` |
| Spojení, návrat po výpadku, adresa služby | `src/lib/hlasy-spojeni.ts` |
| Stav plátna, jeden pro celou hodinu | `src/lib/hlasy-platno.svelte.ts` |
| Plátno | `src/components/hodina/trida/Hlasovani.svelte` |
| Telefon | `src/pages/hlas/`, `src/components/hlas/Hlas.svelte` |
| Služba, zkouška a nasazení | `sluzba/` |

## Co jsem vážil

- **Výsledek až po zavření.** Průběžné sloupce by napovídaly tomu, kdo ještě nehlasoval.
- **Telefon jen u hlasování.** Prsty, čára a Kdo ještě stojí? jsou postavené na tom, že se třída hýbe.
- **Do služby nejde žádný text.** Telefon dostane id otázky a znění si najde na webu, takže nikdo nemůže na plátno poslat vzkaz.
- **Hlas se nepíše do deníku.** Hlasuje třída, ne student sám pro sebe.
- **Bez adresy služby se tlačítko neukáže** a testy `hlas.spec.ts` se přeskočí.
- **Kdo chce hlasovat dvakrát,** otevře si druhé okno beze stopy. Učitel to pozná z počtu telefonů; přísnější ochrana by chtěla účty.

## Stav

| Krok | Stav |
| --- | --- |
| Web, služba a testy na počítači | hotovo 26. 12. 2026 (30 telefonů naráz proti místní službě) |
| Účet a nasazení na Cloudflare, adresa do `SLUZBA` | hotovo 26. 12. 2026: `https://agora-hlasy.atlas-agora.workers.dev` |
| Celé testy po převzetí `main` (a2dbdf6) | hotovo 26. 12. 2026 v cloudu: 1 379 z 1 381; dva snímky (`denik-kapitoly-390-noc`, `hra-serad-390-den`) se tam o 1 až 2 px liší i na čistém `main`, který na GitHubu prošel |
| Schválení, sloučení, zkouška s opravdovými telefony | zbývá |
