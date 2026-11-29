# Prvky z dat a Přehrát život

Co se z dat osob skládá samo (Dva životy, Kdo žil dřív?, Život na mapě), proč proto musí být úplná a co zkontrolovat po změně vztahů, stránek nebo míst.

## Prvky z dat

Medailonek nemá text, ale data ano. Z dat se skládají prvky, které dostanou všechny stránky osob najednou a bez psaní: 34 medailonků antiky i stovka dalších (`docs/design.md` › Komponenty › Dva životy a Bloky › Kdo žil dřív?; pravidla jsou pevná, ne náhodná, v `src/lib/dvojice.ts`):

- **Dva životy** v Době a lidech na každé stránce osoby: dva pruhy na jedné ose a věta „Žili současně…“ nebo „Dělí je…“. Výchozí dvojici vybere `vychoziDvojice`: první učitel osoby, pak první žák, pak `vliv-textem` (nejdřív koho osoba četla, potom kdo četl ji; z lidí s vlastní stránkou ten nejbližší v čase), teprve potom nejbližší současník s vlastní stránkou. Student si pak vybere kohokoli jiného.
- **Kdo žil dřív?** na medailonku: druhého člověka vybere pevné pravidlo `druhyKdoZilDriv` (pro všechny medailonky najednou `druziKdoZilDriv`), ne náhodný současník. Je to osoba s profilem nebo portrétem bez vztahu s osobou stránky, kterou s ní dělí aspoň 20 let, nejbližší podle poloviny života, a každá nejvýš na třech medailoncích (přiděluje se v pořadí `lide.yaml`). Kdo takovou osobu nemá, dostane nejbližší známou osobu bez vztahu. Odpověď je tak A, nebo B, a odkrytí řekne „Dělí je…“.

Proto drž roky (s `priblizne`, kde jsou přibližné), místa s rolí a `od`/`do` a vztahy s typem úplné i tam, kde je dnešní stránka neukazuje. Chybějící vztah je vidět: kdo v datech nemá učitele, žáka ani autora, kterého četl, dostane v Dvou životech současníka, se kterým ho nic nespojuje.

**Nový vztah nebo nová stránka změní dvojice.** Nový `ucitel` nebo `vliv-textem` přepíše výchozí dvojici Dvou životů. Nový profil nebo vztah může změnit druhého člověka Kdo žil dřív? na jednom i na několika medailoncích (kvůli stropu tří se přidělení posune), a s ním id bloku (`kdo-<osoba>-<druhý>-poradi`) a zastavení v hodinách, které si učitelé uložili se starým id. Po každé změně vztahů nebo stránek si proto dvojice vypiš (`VYPIS=1 npx vitest run tests/data/dvojice.test.ts`) a porovnej je s posledním výpisem v plánu větve, pusť `tests/e2e/dva-zivoty.spec.ts` (drží konkrétní dvojice) a po `npm run build` `node scripts/hodiny-katalog.mjs`. Změněná id zapiš do plánu větve.

Narazíš-li při vyplňování na dvojici, u které by takový prvek něco naučil (žili současně a nepotkali se, dělí je staletí a přesto na sebe navazují), zapiš ji do podkladů vlny jako námět. Měřítko: student něco udělá a uvidí myšlenku, kterou by z textu pochopil hůř; ozdoba ani hra na body ne. Nové prvky staví `atlas-komponenta`.
- Odkrytí hry z dat řekne, o čem věta je (`oCem` u citátu), ne jen vztah: rub „Theofrastos se učil u Aristotela“ učil hádat podle stránky, ne podle myšlenky (herna-v1, R).
- Hra z dat bez vztahu (Tipni si z dlouhého života, Sókratova věta o soudci u Parmenida) je kvíz o letech nebo o jménu: výsledek výběru si u každé stránky přečti jako stránku, ne jako počty druhů (herna-v1, R).

## Místa pro Přehrát život

Karta člověka v Mapě a čase vypráví z míst život jako cestu (Život na mapě, `src/lib/zivot-na-mape.ts`): zastávky vznikají z `kdeVRoce` rok po roku. Co v datech chybí nebo je nejisté, student čte jako příběh.

- **Pobyt jen s „do“** (Seneca v Římě `do: 41`) platí od osmnácti let, nebo od konce předchozího pobytu s časem, až do roku „do“; u člověka bez rodiště v datech od narození. Rok příchodu karta neukáže. Když pramen začátek pobytu dává, zapiš `od`: pravidlo je náhrada, ne zdroj.
- **`priblizne` u místa** nese „asi“ až do karty: u roku zastávky, u věku a u návratu po takovém pobytu. Bez značky karta tvrdí přesný rok, který pramen nemá; s ní mini mapa i karta říkají o tomtéž roce totéž.
- **Dva pobyty se stejným začátkem**: vyhrává ten, který začíná nejpozději, a při shodě ten pozdější v datech (Platónova cesta na Sicílii `rok: -387` zmizí pod Akademií `od: -387`, která v datech stojí za ní). Krátká cesta v roce, kdy začíná delší pobyt, proto patří v datech až za ten pobyt.
- **Po každé vlně** si vypiš zastávky všech lidí s oddílem (`npx vite-node scripts/zivot-na-mape-vypis.ts --podrobne`) a přečti je jako životopis: pořadí míst, „asi“, návraty („zpátky doma“), tenké trasy (místa bez času). Co nesedí s pramenem, oprav v datech, ne v kartě.
