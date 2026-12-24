# Dluh antiky

Větev `antika-dluh` (z `main`, 5e25079), worktree `.claude/worktrees/antika-dluh`. Založeno 24. 12. 2026 na pokyn autora. Podklady: `docs/podklady/antika-dluh.md`. Plán období, ze kterého dluh pochází: `docs/plany/stredovek.md`.

Osm lidí z antiky má podle architektury dostat profil a zatím má jen medailonek. K nim patří dva myšlenkové pokusy. Až budou hotové, antika odpovídá architektuře až na dvě vědomé výjimky (níž).

## Co opravdu chybí (ověřeno v repozitáři 24. 12. 2026)

| Co | Stav |
| --- | --- |
| Thalés | **hotový** od 22. 12. 2026 (větev `thales`), proto osm profilů, ne devět |
| Zénón z Eleje, Démokritos, Zénón z Kitia, Chrýsippos, Pyrrhón, Cicero, Hypatia, Plótínos | v `lide.yaml` mají `hloubka: profil`, ale jen `medailonek: true`; soubor v `src/content/osobnosti/` chybí |
| Achilles a želva, Karneadova deska | v `src/content/pokusy/` nejsou (stojí tam Gýgův prsten, Zrcadlo času a Létající člověk) |
| Pýthagorás a Lucretius | bez stránky zůstávají záměrně (rozhodnutí 17. 10. 2026), dokud pramen nedá vztah a místo |
| Buddhismus, čínská tradice | patří do větve `jinde-asie` |

## Kroky

Osm lidí najednou by byla dlouhá větev. Práce jde po třetinách a každá se dá sloučit sama.

| Krok | Co | Model | Stav |
| --- | --- | --- | --- |
| P6a | Tenhle plán; podklady: Zénón z Eleje, Démokritos, Pyrrhón, Achilles a želva | podklady Sonnet 5.5 · high se skillem `atlas-overeni` | hotovo 24. 12. 2026 |
| K1 | Kresby: Závod s želvou, Zastav šíp, Stejná písmena, Váhy | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | hotovo 24. 12. 2026 (zatím jen v dílně) |
| P7a | Tři profily, stránka pokusu Achilles a želva, hlas Pyrrhóna na otázce 7 | Opus 5.5 · high se skilly `atlas-osobnost`, `atlas-cesta` a `atlas-psani` | hotovo 24. 12. 2026 |
| R1 | Revize první třetiny, opravy, celé `npm test`; schválení a sloučení | Opus 5.5 · high se skillem `atlas-revize` | hotovo 24. 12. 2026 (`docs/revize/antika-dluh-r1-2026-12-24.md`); schváleno a sloučeno do hlavní větve 24. 12. 2026 |
| P6b | Podklady: Zénón z Kitia, Chrýsippos, Cicero, Karneadova deska | Sonnet 5.5 · high; Karneadés Opus 5.5 · high (sporný pramen) | na řadě |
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
| Achilles a želva | Kdo počítá kousky, nedoběhne. | „nejdřív si musím…“ a úkol pořád nezačal |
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
| Achilles a želva (pokus) | kresba **Závod s želvou** | klepe doběh po doběhu a náskok nikdy nezmizí; pak pustí čas a želva prohraje | Najdi slabé místo |
| Zénón z Eleje | kresba **Zastav šíp** | zastavuje letící šíp a hledá okamžik, ve kterém se hýbe | Volba: co odpovíš na důkaz, který nesedí |
| Démokritos | kresba **Stejná písmena** | přeskládá tatáž písmena v jiná slova (kost, skot, stok), jako se podle něj skládají věci z atomů | Dialog smyslů s rozumem kolem zlomku B125 |
| Pyrrhón | kresba **Váhy** | pokládá důvody na dvě misky, dokud se nevyrovnají; potom zkusí případ, kde se vyrovnat nemají | Změň jednu věc: prasátko v bouři |
| Zénón z Kitia | **Příběh v obrazech** (nový formát z katalogu) | listuje od ztroskotání ke knihkupci | Seřaď na ose |
| Chrýsippos | kresba **Válec** | strká do válce, kužele a krychle a hádá, co se rozkutálí | Kdo je na tvé straně |
| Cicero | **Obhaj opak** (nový formát z katalogu) | dostane stranu, se kterou nesouhlasí, a vybere její dva nejsilnější důvody | Doplň citát |
| Karneadova deska (pokus) | **Změň jednu věc** | mění, kdo na desce drží a kdo připlaval | Kdo by to řekl? |
| Plótínos | kresba **Socha** | odsekává z kamene, co na sobě nechce, a vidí, co zbylo | Úryvek s otázkou |
| Hypatia | kresba **Astroláb** | zaměří hvězdu a odečte výšku | Kde to bylo? |

Zastav šíp a Závod s želvou stojí na dvou různých stránkách, ale obě patří Zénónovi. V K1 vyšly dost jinak, takže zůstaly obě.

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

## Po K1 (24. 12. 2026)

Čtyři kresby stojí v dílně `/dilna/bloky/`. Každá má ostrov v `src/components/ostrovy/`, texty a počty v `src/lib/`, jednotkové testy a společný průchod `tests/e2e/kresby-antika.spec.ts`.

| Kresba | Vložení | Jak dopadla |
| --- | --- | --- |
| Závod s želvou | `<ZavodSZelvou id="zavod-s-zelvou" />`, `zavod.ts` | Po každém doběhu se kamera desetkrát přiblíží, takže obrázek vypadá pořád stejně. Doběhů je nejvýš šest. Pustit čas jde od třetího: dvanáct skutečných sekund, zastavit nebo posouvat posuvníkem. |
| Zastav šíp | `<ZastavSip id="zastav-sip" />`, `sip.ts` | Student vystřelí, zastaví šíp a odpoví, jestli se teď hýbe. Kdo nestihne, má šíp v terči a střílí znovu. Tři okamžiky zůstanou na proužcích a potom je porovná. |
| Stejná písmena | `<StejnaPismena id="stejna-pismena" />`, `pismena.ts` | Nápovědy ke kosti, skotu a stoku, prohazování klepnutím nebo šipkami. Potom tvar (A, N), pořadí (AN, NA) a poloha (otočené d je p). |
| Váhy | `<Vahy id="vahy" />`, `vahy.ts` | Kdo vynesl snímek zprávy: váhy se srovnají. Schovávaný batoh: každý zvážený důvod je další den, ten leží na misce Ozvat se, a váhy se nesrovnají. |

**Nad čím jsem váhal**

- **Proč se druhé váhy nesrovnají.** Lehčí důvody na jedné misce by působily jako podvod. Váží proto čas: zatímco student zvažuje, křivda se děje dál. Den váží 0,4 důvodu (`VAHA_DNE`).
- **Příklad na polohu.** Aristotelův třetí příklad mají rukopisy různě, proto je tu naše d a p. Text ho Aristotelovi nepřipisuje.
- **Co prozradit dřív.** Závod neřekne, kdy se oba potkají, dokud student nepustí čas. Šíp nejmenuje Aristotela, dokud student okamžiky neporovná.

**Pro P7a**

- Závěr závodu se ptá „Který krok důkazu tedy neplatí?“. Hned za kresbu patří Najdi slabé místo.
- Text před Vahami nesmí říct, že druhá situace dopadne jinak. Metodu dvou stejně silných důvodů připisuje kresba Pyrrhónovým pokračovatelům; stránka musí taky.
- Kresby neopakují citáty. Zlomky B125 a B191, prasátko a pes jsou volné pro text.
- Až budou kresby na stránkách, zkontroluj katalog hodin a `docs/design.md`.

## Po P7a (24. 12. 2026)

Hotové stránky: `/osobnost/zenon-z-eleje/`, `/osobnost/demokritos/`, `/osobnost/pyrrhon/`, `/pokus/achilles-a-zelva/` a Pyrrhónův hlas na `/otazka/jak-poznam-pravdu/`. Průchod klávesnicí hlídá `tests/e2e/antika-dluh.spec.ts`.

**Nad čím jsem váhal**

- **Volba u Zénóna.** Příklad se zapomínáním před písemkou je náš. Platónův příběh je teď až odpověď na otázku, co by student udělal sám.
- **Druhá myšlenka Zénóna.** Vybral jsem urážku a chválu (DL IX, 29), protože se týká každého. Tyran má jednu větu v Době a lidech.
- **Dialog smyslů s rozumem.** Rozum je postava, ne Démokritos, a jeho repliky jsou naše. Pointu nese až zlomek B125 za blokem.
- **Konec zlomku B191.** Radí dívat se na ty, kdo jsou na tom hůř. Text to říká a ptá se, jestli je v pořádku utěšovat se cizím neštěstím.
- **Třetí kapitola Pyrrhóna končí bažinou.** Ukazuje, kde klid přestává být ctnost, a pochvalu od učitele nechává posoudit studentovi.

**Co je k zapamatování**

- Dvě místa v datech stojí jen na podkladech z P6a, protože jsem jejich text znovu neotevřel: Sextos, Základy I (malíř Apellés, zdvojené trápení) a DL IX, 36 (Démokritos v Athénách).
- Blok Dialog katalog hodin nenabízí nikde, ani u cesty 12. Učitel tak dialog smyslů s rozumem do hodiny samostatně nepřidá, jen celou kapitolu.
- Rámeček příběhu u pokusu nemá obrázek, ukazuje Zénónovo razítko s želvou.
- `main` se během P7a posunul na bba7f5f (pět předělaných kreseb). Drobné konflikty čekej v `src/lib/kresby.ts` a `docs/plan-vetve.md`; v testech tahu posouvej k plátnu s `behavior: 'instant'`.
- Z testů v prohlížeči běžely jen dotčené (281). Celá sada čeká na R1; na Macu trvá asi dvě hodiny.
- V `npx playwright test` nepiš filtr `antika-dluh`: odpovídá cestě worktree a pustí celou sadu. Piš `antika-dluh.spec`.

## Po R1 (24. 12. 2026)

Verdikt: připraveno ke schválení; autor 24. 12. 2026 schválil zveřejnění. Záznam `docs/revize/antika-dluh-r1-2026-12-24.md`.

**Co je k zapamatování**

- Atlas píše **Achilles** (2. pád Achilla), ne Achilleus: přání autora. Pokus má adresu `/pokus/achilles-a-zelva/`.
- Co k příběhu vztahujeme my, nesmí text připsat prameni. Prasátko v bouři a zdvojené trápení u Sexta spolu v prameni nestojí.
- `scripts/kontrola-fokus.mjs` hlásí na 390 px u některých profilů překryv obsahu se spodní lištou (i u Parmenida); na snímku není.

## Zadání dalšího kroku: P6b

```text
Pokračuj ve větvi antika-dluh: krok P6b, podklady druhé třetiny (Zénón z Kitia, Chrýsippos, Cicero a myšlenkový pokus Karneadova deska).
Model a úsilí: Sonnet 5.5 · high, Karneadova deska Opus 5.5 · high (sporný pramen); skill atlas-overeni.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git a npm přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív převezmi do větve main, pokud se posunul.

Čti jen: CLAUDE.md, docs/styl.md, docs/plany/antika-dluh.md (tabulky a Po R1), z docs/podklady/antika-dluh.md stavbu jako vzor, záznamy tří lidí v src/data/lide.yaml a jejich vztahy, stránku směru stoicismus a profil Kratéta a Hipparchie (scéna s hrncem polévky).

Udělej:
1. Ke každému člověku: příběhy s typem (doložený, tradovaný, sporný) a místem v prameni, tvrzení s doporučenou formulací, dva až čtyři citáty s originálem a vlastním překladem, myšlenky a co si student odnese do života.
2. Ověř místa, která plán jen předpokládá: Diogenés Laertios VII (Zénón z Kitia, Chrýsippos), Cicero, O osudu 41–43 (válec), O povinnostech III, 89–90 (deska), O státě III, Lactantius, Božské instituce V, 16. Co je Karneadovo, co Hekatónovo a co pozdější, napiš výslovně.
3. Ověř řádky tabulky Co si student odnese do života pro tyhle čtyři stránky. Co prameny neunesou, navrhni jinak.
4. Hlídej opakování: stoicismus už nese směr, cesty 5, 33 a 34, Stoický týden a portréty Epiktéta, Marca Aurelia a Seneky.
5. Citlivá místa: smrt Zénóna, Chrýsippa a Cicerona. Žádná rada smířit se s křivdou; „záleží na tobě, jak se pokutálíš“ nesmí znít jako vina toho, komu někdo ubližuje.
6. Zapiš podklady do docs/podklady/antika-dluh-2.md, neověřené do docs/podklady/k-overeni.md, stav a rozhodnutí do plánu. Na konec napiš plné zadání kroku K2 (kresba Válec, formáty Příběh v obrazech a Obhaj opak).

Hranice: commit česky do větve. Bez výslovného souhlasu nic neslučuj ani neposílej na GitHub. Obrázky nestahuj bez souhlasu. Nové osoby nepřidávej.
```
