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
| P6b | Podklady: Zénón z Kitia, Chrýsippos, Cicero, Karneadova deska | Sonnet 5.5 · high; Karneadés Opus 5.5 · high (sporný pramen) | hotovo 24. 12. 2026 (`docs/podklady/antika-dluh-2.md`) |
| K2 | Kresba Válec, formáty Příběh v obrazech a Obhaj opak | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | hotovo 24. 12. 2026 (zatím jen v dílně) |
| P7b | Tři profily, stránka pokusu Karneadova deska, opravy hotových stránek | Opus 5.5 · high se skilly `atlas-osobnost`, `atlas-cesta` a `atlas-psani` | hotovo 24. 12. 2026 |
| R2 | Revize druhé třetiny, celé `npm test`; schválení a sloučení | Opus 5.5 · high se skillem `atlas-revize` | hotovo 24. 12. 2026 (`docs/revize/antika-dluh-r2-2026-12-24.md`); schváleno a sloučeno do hlavní větve 24. 12. 2026 |
| P6c | Podklady: Plótínos, Hypatia | Sonnet 5.5 · high; Hypatiina smrt Opus 5.5 · high | hotovo 24. 12. 2026 (`docs/podklady/antika-dluh-3.md`) |
| K3 | Kresby Socha a Astroláb | Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani` | hotovo 24. 12. 2026 (zatím jen v dílně) |
| P7c | Profily Plótína a Hypatie, opravy hotových míst | Opus 5.5 · high se skilly `atlas-osobnost`, `atlas-data` a `atlas-psani` | hotovo 24. 12. 2026 |
| R3 | Revize třetí třetiny, celé `npm test`; schválení a sloučení | Opus 5.5 · high se skillem `atlas-revize` | hotovo 26. 12. 2026 (`docs/revize/antika-dluh-r3-2026-12-26.md`); schváleno a sloučeno do hlavní větve 26. 12. 2026 |
| Uzavření | Architektura, plán středověku, archiv, poučení do skillů | Opus 5.5 · medium | čeká |

**Proč v tomhle pořadí**

- **První trojice sdílí otázku** „Dá se věřit tomu, co vidím?“ (otázky 6 a 7). Zénón ukáže rozpor v pohybu, Démokritos dá smyslům i rozumu slovo a Pyrrhón soud zdrží.
- **Druhá trojice je o jednání:** dva zakladatelé Stoy a Cicero, který jejich myšlenky zachoval. Karneadova deska k nim patří: Cicero má její stoickou obdobu (Hekatón) a samu desku připisuje Karneadovi až Lactantius.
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
| Chrýsippos | Strčit do tebe může kdokoli. Jak se rozjedeš, ukazuje, jaký jsi. | „on si začal“ |
| Cicero | Než se rozhodneš, nech promluvit obě strany. I tu, které nevěříš. | hádka, kde druhý „nemá žádné argumenty“ |
| Karneadova deska | Co je rozumné a co je správné, se může rozejít. | poslední místo, které chcete oba |
| Plótínos | Na sobě se dá pracovat jako na soše: ubírat, co se na tebe jen nalepilo. | „takový prostě jsem“ |
| Hypatia | Učit se dá i společně s těmi, kdo věří něčemu jinému. | třída nebo rodina, kde se neshodnete |

Řádky Zénóna z Kitia, Chrýsippa, Cicerona a desky ověřil P6b; u Chrýsippa a Cicerona je znění změněné, protože původní pramen neunesl. Plótína a Hypatii ověřil P6c; u Plótína je znění změněné.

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
| Plótínos | kresba **Socha** | u hotových cedulek rozhoduje, co je nános, a odsekává ho; někde se dláto zastaví | Úryvek s otázkou |
| Hypatia | kresba **Astroláb** | zaměří hvězdu, odečte výšku a o chvíli později pozná, jestli stoupá | Kde to bylo? |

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

## Po P6b (24. 12. 2026)

Podklady: `docs/podklady/antika-dluh-2.md`.

**Nad čím jsem váhal**

- **Čí je deska.** Stránka si nechá dnešní název, ale řekne, že příběh Karneadovi připisuje až křesťanský spisovatel Lactantius. Hekatónova úloha (dva moudří, jedna deska) na ní bude druhý hlas.
- **Válec, nebo závod u Chrýsippa.** Hlavní prvek zůstává válec. Hlavní citát je závod (O povinnostech III, 42), protože citát o válci už nese otázka 4.
- **Smrt.** U Zénóna a Chrýsippa ji podklady doporučují vynechat, u Cicerona stačí jedna věta.

**Co je k zapamatování**

- V prameni je válec a káča, krychle je naše. Válec je odpověď viníkovi, který se vymlouvá na osud, ne rada tomu, komu někdo ublížil.
- Hekatónovo „ustoupí ten, na jehož životě záleží míň“ se studentovi nepředkládá jako volba.
- Obhaj opak jen pro otázky, kde mají obě strany slušné důvody.
- U knihkupce četl knihkupec, ne Zénón. Stránka stoicismu a profil Kratéta a Hipparchie to mají obráceně, opraví P7b. Věk „asi třicet“ na stránce stoicismu nesedí s daty.
- Lactantius má v latinském vydání desku v V, 16, 10, v anglickém překladu v kapitole 17.

## Po K2 (24. 12. 2026)

Tři prvky stojí v dílně `/dilna/bloky/`. Texty a počty jsou v `src/lib/`, obsah bloků v `src/content/bloky/`, společný průchod je `tests/e2e/kresby-antika-2.spec.ts`.

| Prvek | Vložení | Jak dopadl |
| --- | --- | --- |
| Válec | `<Valec id="valec" />`, `valec.ts` | Tip tlačítkem nebo klepnutím na šipku, pak strčení tažením ruky nebo tlačítkem. Kužel se valí bez prokluzu kolem špičky. Potom věta „To byla blbá přihrávka.“ a tři odpovědi, výklad a námitka. |
| Příběh v obrazech | `<PribehVObrazech id="zenon-ztroskotani" />`, `obrazy.ts` | Pět kreslených scén a otázka před čtvrtou. Bez odpovědi se dál nedá. Listuje se tlačítky, čísly, šipkami i tažením. |
| Obhaj opak | `<ObhajOpak id="cicero-telefony" />`, `obhajoba.ts` | Názor, opačná strana, dva důvody z pěti, co umí a kde mají slabinu, a jestli se názor pohnul. |

**Nad čím jsem váhal**

- **Situace u Válce.** Výtka po zápase je záměrně lehká. Urážka nebo rána by zněla, jako by za odpověď mohl ten, komu někdo ublížil. Kresba to navíc říká výslovně.
- **Jestli má otázka u Zénóna listování zastavit.** Zastaví ho, jinak by čtvrtý obraz odpověď prozradil.
- **Důvody pro telefony a proti nim jsou naše** a neopírají se o žádný výzkum. Otázku může autor vyměnit v YAML.

**Pro P7b**

- Text před Válcem nesmí prozradit, co udělá kužel, a text před Příběhem v obrazech nesmí zmínit Kratéta.
- Příběh v obrazech sám vypráví loď, knihkupce i sloupoví. Stránka je neopakuje, jen na ně naváže.
- Oba bloky ukládají odpověď do deníku; stejné `id` na dvou stránkách by sdílelo stav.
- Nová scéna do Příběhu v obrazech: jméno do `src/lib/sceny-obrazu.ts` a kresba do `ScenaObrazu.svelte`.

## Po P7b (24. 12. 2026)

Hotové stránky: `/osobnost/zenon-z-kitia/`, `/osobnost/chrysippos/`, `/osobnost/cicero/` a `/pokus/karneadova-deska/`. Opravené: stoicismus a profil Kratéta a Hipparchie (četl knihkupec). Průchod klávesnicí hlídá `tests/e2e/antika-dluh.spec.ts`.

**Nad čím jsem váhal**

- **Kdo je na tvé straně u Chrýsippa.** Podklady k závodu nemají dvě strany. Nesou je dva pozdější stoikové u Cicerona (obchodník s obilím na Rhodu, O povinnostech III, 50–57). Příklad s termínem přihlášky je náš.
- **Oddíl hned pod blokem.** V cestách stojí zastánci až v posledním kroku. Tady čeká na odpověď (`cekani`) a přeskládá se bez obnovení stránky; když student odpověď změní, vymění se i zastánce.
- **Stín u Cicerona je celá kapitola.** Popravy bez soudu patří přímo k jeho pravidlu slyšet obě strany. U Plútarcha (21) navíc Cicero v senátu mluvil pro oba návrhy.
- **Otázka u desky zní „Smíš si desku vzít?“,** ne „Co bys udělal?“. Student posuzuje pravidlo a nemusí psát, jestli by se obětoval. Zpětné vazby nechválí ani jednu odpověď.
- **Lactantiova odpověď** stojí v Karneadově hlasu, protože Lactantius v datech není.
- **Kdo by to řekl? stojí až pod hlasy.** Pokus proto dostal pole `hra` jako stránky otázek a období.
- **Rhodos v místech Cicerona není,** protože není v `mista.yaml`; přibyl jen pobyt v Athénách. V textu Rhodos je.

**Co je k zapamatování**

- Lactantius V, 16, 10 sedí s vydáním CSEL 19 (s. 451), Zénónova ruka s Lucullem 145 a O povinnostech III, 89–90 s latinou v PerseusDL.
- Změň jednu věc unese od teď čtyři změny (`src/lib/bloky-schema.ts`).
- Seřaď na ose v profilu patří v katalogu hodin celé stránce, ne poslední kapitole (`src/lib/hodiny.ts`).
- Z testů v prohlížeči běžely jen dotčené a sousední (548 testů). Celá sada čeká na R2.

## Po R2 (24. 12. 2026)

Verdikt: připraveno ke schválení; autor 24. 12. 2026 schválil zveřejnění. Záznam `docs/revize/antika-dluh-r2-2026-12-24.md`.

**Co je k zapamatování**

- Slova taky ubližují. Věta, která odděluje „jen slovo“ od „opravdového“ ublížení, do atlasu nepatří.
- Rada vyslechnout obě strany nesmí stát na příkladu, kde se někdo svěřuje s křivdou.
- Oddíl Kdo je na tvé straně na stránce bloku ohlašuje zastánce čtečce. Bere první větu odstavce, proto má být krátká a dávat smysl sama.
- Chrýsippova hlava (Met, CC0) by šla dát i na profil; viz záznam revize.

## Po P6c (24. 12. 2026)

Podklady: `docs/podklady/antika-dluh-3.md`.

**Nad čím jsem váhal**

- **Co se ze sochy odsekává.** Ne „co na sobě nechce“, jak měl plán. Plótínos myslí závist, zbabělost a nespravedlnost. Tělo, povaha a smutek zůstávají a kresba to říká.
- **Jestli napsat, že Hypatii zabili křesťané.** Ano, „dav křesťanů“, a hned vedle, že křesťan byl i místodržící, její žák i ten, kdo vraždu odsoudil.
- **Astroláb.** Měření výšky popisuje až Filoponos, sto let po Hypatii. Kresba nesmí říct, že takhle měřila ona.
- **Porfyriovy myšlenky na smrt** podklady doporučují vynechat, i když jde o silný příběh.

**Co je k zapamatování**

- Řádek Plótína nově: „Na sobě se dá pracovat jako na soše: ubírat, co se na tebe jen nalepilo.“ Řádek Hypatie platí.
- „Socha už v kameni je“ Plótínos neříká (V, 8, 1 tvrdí opak).
- Z Hypatie se nedochovala ani věta. Citáty na její stránce jsou o ní.
- Guthrieho překlad Porfyria má v kapitole 3 chybu: do Říma přišel ve čtyřiceti, ne v padesáti.
- P7c opraví větu `proc` u Hypatie a nadpis její scény v Přehrát období.

## Po K3 (24. 12. 2026)

Dvě kresby stojí v dílně `/dilna/bloky/`. Texty a počty jsou v `src/lib/`, společný průchod je `tests/e2e/kresby-antika-3.spec.ts`.

| Kresba | Vložení | Jak dopadla |
| --- | --- | --- |
| Socha | `<Socha id="socha" />`, `socha.ts` | Šest vět po jedné. Závist, výmluva a zbabělost odpadnou na zem a pod nimi je zlato. U ticha, smutku a jiné řeči se dláto zastaví a ukáže jen vryp zlata. Nechat být jde všechno. Na konci otázka, kdo určí, co je nános. |
| Astroláb | `<Astrolab id="astrolab" />`, `astrolab.ts` | Kotouč se po puštění srovná vlastní vahou. Student zaměří Arktúros, zapíše 38 stupňů, počká půl hodiny, zaměří znovu a ze dvou čísel pozná, že stoupá. |

**Nad čím jsem váhal**

- **Šest cedulek místo sedmi.** Vypadl smích vtipu, který mi vtipný nepřijde: podklad k němu nemá Plótínovo slovo a sedm kol už bylo dlouhých.
- **Strach.** Odpadá zbabělost, ne strach. Kresba to říká výslovně, aby si bojácný student nemyslel, že má na sobě nános.
- **Smutek** nemá otázku na konec, jen radu říct o něm někomu, komu věří.
- **Kdo nechá nános být,** není vedle. Uslyší, co by řekl Plótínos, a dláto může použít dodatečně.
- **Hvězda je na nebi vidět celou dobu.** Úloha není ji najít, ale trefit ji oběma dírkami; výřez vpravo ukazuje, o kolik je pravítko vedle.
- **Maják** v pozadí je jen naznačení Alexandrie, text o něm nemluví.

**Pro P7c**

- Socha sama říká „zlato, na kterém je hlína“ i to, že dláto nepatří na tělo, smutek a ticho. Text před ní nesmí prozradit, kde se dláto zastaví, a za ní nesmí tytéž věty opakovat.
- Kresba neříká, že Plótínos chce i narovnat křivé a rozjasnit tmavé. To má říct text, nebo Úryvek s otázkou.
- Citáty kresby neopakují, `enn-i-6-9-socha` a `enn-i-6-5-zlato` jsou volné.
- Text u Astrolábu nesmí říct, že takhle měřila Hypatia. Že s její pomocí Synésios astroláb navrhl, kresba neříká, musí to stát před ní.
- Obě kresby mají náhradu bez JavaScriptu (`BEZ_SKRIPTU` v `src/lib/`): po změně textů ji srovnej.
- Až budou kresby na stránkách, zkontroluj katalog hodin a řádky v `docs/design.md` (Patří do profilu → Stojí v profilu).
- Port pro Playwright si před během ověř (`lsof -nP -iTCP:<port>`): na 4377 mezitím vlákno `jinde-asie` pustilo náhled a testy šly tiše proti cizímu webu.

## Po P7c (24. 12. 2026)

Hotové stránky: `/osobnost/plotinos/` a `/osobnost/hypatia/`. Osm profilů a dva pokusy z tabulky dluhu tím stojí. Průchod klávesnicí hlídá `tests/e2e/antika-dluh.spec.ts`.

**Nad čím jsem váhal**

- **Citáty u Hypatie nemají v datech osobu Hypatia,** ale `bezOsoby: true`: řekli je Sókratés Scholastikos a Synésios. Jinak by hry a sbírka připsaly jejich slova jí.
- **Kde to bylo? umí místo, kde osoba sama nebyla** (pole `veta`). Hypatia má v datech jediné město, proto se blok ptá, odkud přijel Synésios. Synésios do dat nepřibyl.
- **Listy 81 a vztah k moci** stojí ve velké myšlence, ne v kapitole o společném učení: kapitola by měla tři dopisy za sebou.
- **Vražda nemá blok.** Dvě věty z podkladů, citát křesťana a otázka, co s pomluvou. Úkol na tom místě by byl nevhodný.
- **Druhá myšlenka Hypatie** (Chybu najde ten druhý) je náš závěr z nadpisu, ve kterém otec uvedl, že text po něm přečetla. Text jí ji nepřipisuje.
- **Plótínův stud za tělo** text zmíní a hned řekne, že z jeho otázky neplyne.

**Co je k zapamatování**

- Citáty z Plótína jsem znovu porovnal s řeckým textem (First1KGreek), sedí. Z V, 1, 6 přibyl oheň, sníh a vonné věci.
- `enn-i-6-9-socha` a `enn-i-6-5-zlato` jsou v datech, ale na stránce nestojí: celé místo o soše nese Úryvek s otázkou a zlato kresba.
- Že slunce ztrácí hmotu, je dnešní fyzika, ne podklad z P6c.
- Podvržené výroky Hypatie do `pripsani` nepřibyly: podklady chtějí nejdřív otevřít Hubbardovu knihu (1908).
- Prošly jednotkové testy (2253) a dotčené testy v prohlížeči (194). Celá sada čeká na R3.

## Po R3 (26. 12. 2026)

Záznam: `docs/revize/antika-dluh-r3-2026-12-26.md`. Verdikt: připraveno ke schválení. Větev má v sobě hlavní větev feb7dac (vzorové hodiny, druhá čtveřice).

**Nad čím jsem váhal**

- **Synésios.** V Listu 105 slibuje, že své přesvědčení skrývat nebude, a zároveň chce venku vyprávět příběhy. Text teď říká obojí a nehodnotí to.
- **Věty, kterými se student shazuje,** do sbírky „já jsem prostě…“ nepatří. Druhá možnost byla nechat je a změnit otázku, výzva by pak ale měla dva úkoly.
- **Úvod Pyrrhóna a Zénóna z Kitia** jsem rozdělil taky, i když jsou schválené: slova se nezměnila, jen se citát na telefonu neodřízne od uvozovací věty.

**Co je k zapamatování**

- První odstavec úvodu profilu nesmí končit dvojtečkou: na telefonu za něj jde popisek „Proč …?“ a lišta Obsah. Hlídá `tests/data/uvod-profilu.test.ts`.
- Popisek atributu stojí na telefonu mezi prvním odstavcem a citátem, proto nesmí citát předem říct.
- Zůstává: hlas Plótína na otázce 6 (revize obsahu) a trojí hlášení her pro čtečku (až po zkoušce s VoiceOverem).

## Zadání dalšího kroku: Uzavření

```text
Uzavři větev antika-dluh. Model a úsilí: Opus 5.5 · medium.

Kde: worktree /Users/vojtechczempka/Atlas/.claude/worktrees/antika-dluh. Git, npm i zápis souborů přes Desktop Commander. Jiné worktree neměň, git worktree prune nespouštěj. Nejdřív ověř, že třetí třetinu autor schválil a že je v hlavní větvi; když ne, zeptej se kartičkou a nic neslučuj. Pak do větve převezmi main.

Čti jen: CLAUDE.md, docs/plany/antika-dluh.md (Kroky a oddíly „Po …“), tři záznamy docs/revize/antika-dluh-r*.md a řádky o větvi v docs/plan-vetve.md, docs/plany/stredovek.md a docs/architektura.md.

Udělej:
1. docs/architektura.md: období 1 a 2 odpovídají návrhu až na vědomé výjimky (Pýthagorás a Lucretius bez stránky). Dopiš pokusy Achilles a želva a Karneadova deska.
2. docs/plan-vetve.md a docs/plany/stredovek.md: řádek antika-dluh jako hotový se třemi záznamy revizí; na řadě jsou jinde-asie a revize-stredoveku.
3. Přesuň plán do docs/archiv/plany/antika-dluh.md a záznamy revizí do docs/archiv/revize/, oprav odkazy na ně (grep -rn "antika-dluh" docs skills CLAUDE.md). Podklady zůstávají v docs/podklady/.
4. Poučení z R1 až R3 zapiš do referencí skillů, které je uplatní, a jednou větou se značkou domova do docs/pouceni/: první odstavec úvodu nekončí dvojtečkou a popisek atributu neříká citát předem (atlas-osobnost); slova a „opravdové“ ublížení se nestaví proti sobě, „slyšet obě strany“ se neučí na kamarádovi, který se svěřil, a výzva, která sbírá věty o sobě, vynechá ty, kterými se student shazuje (atlas-revize, atlas-osobnost); vlastní věta u Kde to bylo? (atlas-komponenta). Nejdřív ověř, co z toho tam už je. SKILL.md drž pod 8 000 B.
5. Zbylé drobné nálezy z R1 až R3 (hlava Chrýsippa na profilu, pokyn „Kdo by tu větu podepsal?“, hlas Plótína na otázce 6, trojí hlášení her) zapiš do docs/navraty.md.
6. Spusť npx vitest run --testTimeout=30000 (hlídá skilly a odkazy) a npm run build. Playwright jen tehdy, když se změnil web.

Hranice: commit česky do větve. Sloučení a poslání na GitHub až po souhlasu autora na kartičce. Worktree ani větev nemaž bez souhlasu. Změny SKILL.md navrhne do účtu koordinátor projektu.
```
