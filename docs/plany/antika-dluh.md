# Dluh antiky

Větev `antika-dluh` (z `main`, 5e25079), worktree `.claude/worktrees/antika-dluh`. Založeno 24. 12. 2026 na pokyn autora. Podklady: `docs/podklady/antika-dluh.md`. Plán období, ze kterého dluh pochází: `docs/plany/stredovek.md`.

Osm lidí z antiky má podle architektury dostat profil a zatím má jen medailonek. K nim patří dva myšlenkové pokusy. Až budou hotové, antika odpovídá architektuře až na dvě vědomé výjimky (níž).

## Co opravdu chybí (ověřeno v repozitáři 24. 12. 2026)

| Co | Stav |
| --- | --- |
| Thalés | **hotový** od 22. 12. 2026 (větev `thales`), proto osm profilů, ne devět |
| Zénón z Eleje, Démokritos, Zénón z Kitia, Chrýsippos, Pyrrhón, Cicero, Hypatia, Plótínos | v `lide.yaml` mají `hloubka: profil`, ale jen `medailonek: true`; soubor v `src/content/osobnosti/` chybí |
| Achilleus a želva, Karneadova deska | v `src/content/pokusy/` nejsou (stojí tam Gýgův prsten, Zrcadlo času a Létající člověk) |
| Pýthagorás a Lucretius | bez stránky zůstávají záměrně (rozhodnutí 17. 10. 2026), dokud pramen nedá vztah a místo |
| Buddhismus, čínská tradice | patří do větve `jinde-asie` |

## Kroky

Osm lidí najednou by byla dlouhá větev. Práce jde po třetinách a každá se dá sloučit sama.

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6a | Tenhle plán; podklady: Zénón z Eleje, Démokritos, Pyrrhón, Achilleus a želva | podklady Sonnet 5.5 · high se skillem `atlas-overeni` | hotovo 24. 12. 2026 |
| K1 | Kresby: Závod s želvou, Zastav šíp, Stejná písmena, Váhy | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | na řadě |
| P7a | Tři profily, stránka pokusu Achilleus a želva, hlas Pyrrhóna na otázce 7 | Opus 5.5 · high se skilly `atlas-osobnost`, `atlas-cesta` a `atlas-psani` | čeká na K1 |
| R1 | Revize první třetiny, opravy, celé `npm test`; schválení a sloučení | Opus 5.5 · high se skillem `atlas-revize` | čeká |
| P6b | Podklady: Zénón z Kitia, Chrýsippos, Cicero, Karneadova deska | Sonnet 5.5 · high; Karneadés Opus 5.5 · high (sporný pramen) | čeká; může běžet souběžně s K1 |
| K2, P7b, R2 | Kresby, tři profily, stránka pokusu, revize | jako první třetina | čeká |
| P6c | Podklady: Plótínos, Hypatia | Sonnet 5.5 · high; Hypatiina smrt Opus 5.5 · high | čeká |
| K3, P7c, R3 | Kresby, dva profily, revize celé větve | jako první třetina | čeká |
| Uzavření | Architektura, plán středověku, archiv, poučení do skillů | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí**

- **První trojice sdílí otázku** „Dá se věřit tomu, co vidím?“ (otázky 6 a 7). Zénón ukáže rozpor v pohybu, Démokritos dá smyslům i rozumu slovo a Pyrrhón soud zdrží.
- **Druhá trojice je o jednání:** dva zakladatelé Stoy a Cicero, který jejich myšlenky zachoval. Karneadova deska k nim patří, protože o ní víme přes Cicerona.
- **Plótínos a Hypatia nakonec.** Vedou z antiky k Augustinovi a Boëthiovi, kteří už stránku mají.
- **Kresby před texty,** aby se text psal kolem hotového prvku, jako u Thaléta.

## Co si student odnese do života

| Člověk nebo pokus | Myšlenka | Kdy se mu hodí |
| --- | --- | --- |
| Zénón z Eleje | Cítit, že argument nesedí, nestačí. Najdi krok, který odmítáš. | někdo tě přitlačí hezky sestaveným argumentem |
| Achilleus a želva | Kdo počítá kousky, nedoběhne. | „nejdřív si musím…“ a úkol pořád nezačal |
| Démokritos | U koho necháváš myšlenky, tomu závidíš. | hodina na cizích profilech |
| Pyrrhón | „Zatím nevím“ je poctivá odpověď. Když se ale děje křivda, mlčení pomáhá silnějšímu. | snímek obrazovky ve skupině a všichni už vědí, kdo za to může |
| Zénón z Kitia | Co ztratíš, nemusí být konec cesty. | nevyšla škola, tým nebo vztah |
| Chrýsippos | Strčit do tebe může kdokoli, jak se pokutálíš, záleží na tobě. | „on si začal“ |
| Cicero | Názoru rozumíš, až když umíš obhájit opačný. | hádka, kde druhý „nemá žádné argumenty“ |
| Karneadova deska | Co je rozumné a co je správné, se může rozejít. | poslední místo, které chcete oba |
| Plótínos | Na sobě se dá pracovat jako na soše: ubírat, co tam nepatří. | „takový prostě jsem“ |
| Hypatia | Učit se dá i společně s těmi, kdo věří něčemu jinému. | třída nebo rodina, kde se neshodnete |

Řádky od Zénóna z Kitia dál jsou návrh. P6b a P6c ověří, jestli je prameny unesou.

## Interaktivní prvky

Každý profil má jiný prvek než sousední. Žádný neopakuje hotovou kresbu: krájení už má Dvě půlky (`DvePulky`), dva vnímající Stejný vítr a zavřené oči Minuta.

| Stránka | Hlavní prvek | Co student dělá | Vedlejší blok |
| --- | --- | --- | --- |
| Achilleus a želva (pokus) | kresba **Závod s želvou** | klepe doběh po doběhu a náskok nikdy nezmizí; pak pustí čas a želva prohraje | Najdi slabé místo |
| Zénón z Eleje | kresba **Zastav šíp** | zastavuje letící šíp a hledá okamžik, ve kterém se hýbe | Volba: co odpovíš na důkaz, který nesedí |
| Démokritos | kresba **Stejná písmena** | přeskládá tatáž písmena v jiná slova (kost, skot, stok), jako se podle něj skládají věci z atomů | Dialog smyslů s rozumem kolem zlomku B125 |
| Pyrrhón | kresba **Váhy** | pokládá důvody na dvě misky, dokud se nevyrovnají; potom zkusí případ, kde se vyrovnat nemají | Změň jednu věc: prasátko v bouři |
| Zénón z Kitia | **Příběh v obrazech** (nový formát z katalogu) | listuje od ztroskotání ke knihkupci | Seřaď na ose |
| Chrýsippos | kresba **Válec** | strká do válce, kužele a krychle a hádá, co se rozkutálí | Kdo je na tvé straně |
| Cicero | **Obhaj opak** (nový formát z katalogu) | dostane stranu, se kterou nesouhlasí, a vybere její dva nejsilnější důvody | Doplň citát |
| Karneadova deska (pokus) | **Změň jednu věc** | mění, kdo na desce drží a kdo připlaval | Kdo by to řekl? |
| Plótínos | kresba **Socha** | odsekává z kamene, co na sobě nechce, a vidí, co zbylo | Úryvek s otázkou |
| Hypatia | kresba **Astroláb** | zaměří hvězdu a odečte výšku | Kde to bylo? |

Zastav šíp a Závod s želvou stojí na dvou různých stránkách, ale obě patří Zénónovi. Kdyby si byly v K1 moc podobné, zůstane závod a šíp se změní na Volbu.

## Hranice

- Nové osoby se nepřidávají (Leukippos, Tímón, Anaxarchos, Ainésidémos, Synésios). V textu smějí být popsaní tím, kým jsou.
- Obrázky se nestahují bez souhlasu autora.
- Mučení Zénóna z Eleje a Hypatiina smrt bez podrobností.
- Pyrrhón nesmí vyznít jako rada mlčet, když se někomu ubližuje.
- Scénu s hrncem polévky už vypráví profil Kratéta a Hipparchie. Zénón z Kitia na ni jen odkáže.

## Při sloučení

Větev `pruvodce` se slučuje souběžně a `main` se posune. Před K1 a před každou revizí převezmi `main` do větve. Konflikty čekej ve společných seznamech: `src/components/bloky/index.ts`, `src/lib/kresby.ts`, dílna bloků, `STRANKY` v `tests/e2e/prohlidka.spec.ts` a počty medailonků a kreseb v testech.

## Po P6a (24. 12. 2026)

**Nad čím jsem váhal**

- **Která trojice první.** Lákal Zénón z Kitia, protože stoicismus má v atlasu zvláštní váhu. Směr, cesty a Stoický týden ho ale už nesou, kdežto Zénón z Eleje má oba dluhy naráz, profil i pokus.
- **Pokus zvlášť, nebo v profilu.** Architektura chce samostatnou stránku. Profil na ni odkáže a sám ukáže šíp, aby se neopakovaly.
- **Med, nebo písmena u Démokrita.** Med mají i skeptikové a vítr už má Prótagorás. Písmena používá Aristotelés přímo o něm.

**Co je k zapamatování**

- U Aristotela želva není, jen „nejpomalejší“. Jméno má až u pozdějších autorů.
- Pyrrhónovy srázy jsou nejspíš pomluva. Bez Ainésidémovy odpovědi je nevyprávět.
- Rovnováha důvodů je metoda Pyrrhónových pokračovatelů, ne doložená Pyrrhónova.
- Zlomek B191 potřebuje před zápisem do dat přesné místo u Stobaia.

**Pro P6b a P6c, zatím neověřeno:** Cicero, O povinnostech III, 89–90 (deska) a O státě III; Lactantius, Božské instituce V, 16 (Karneadés a trosečník); Cicero, O osudu 41–43 (válec, v datech ano); Plótínos, Enneady I, 6, 9 (socha); Sókratés Scholastikos VII, 15 a Synésiovy dopisy (Hypatia).

## Zadání dalšího kroku: K1

```text
Pokračuj ve větvi antika-dluh: krok K1, čtyři kresby (Závod s želvou, Zastav šíp, Stejná písmena, Váhy).
Model a úsilí: Opus 5.5 · high, skilly atlas-komponenta a atlas-psani.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git a npm přes Desktop Commander, soubory piš přes device_bash. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md, v docs/podklady/antika-dluh.md oddíly b) až d) a tvrzení 3 a 4 z a), docs/svety.md. Vzor: kresba StinPyramidy a její zápis v src/lib/kresby.ts.

Udělej:
1. Závod s želvou: doběh po doběhu podle tabulky v oddílu b), potom spuštěný čas (10 sekund, 100 metrů).
2. Zastav šíp: student zastavuje letící šíp a zkouší najít okamžik, kdy se hýbe.
3. Stejná písmena: z týchž čtyř písmen kost, skot a stok; tvar, pořadí a poloha jako u Aristotela.
4. Váhy: důvody na dvou miskách, jeden případ, který se vyrovná, a jeden, kde někdo ubližuje a vyrovnat se nemá.
5. Každá kresba: klávesnice, omezený pohyb, 390 a 1440 px, světlý i tmavý režim, záznam v dílně bloků, testy dotčených částí. Snímky přilož.
6. Kresby zatím stojí jen v dílně. Do stránek je dá P7a.
7. Zapiš stav a zadání P7a do plánu.

Hranice: commit česky do větve, nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej. Rozhodnutí pokládej jako kartičky.
```
