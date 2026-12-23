# Časté pasti

Chyby, které se při vyplňování dat osob opakovaly, a jak se jim vyhnout.

- **Dvě věty v „proč“**: „Vedl Akademii. Psal o číslech.“ se nevejde; spoj je, nebo vyber to podstatnější. Zkratky „př. n. l.“ a „n. l.“ větu nekončí, test je pozná.
- **„Proč“ opakuje atribut** (Zénón: „Stoikové mají jméno podle sloupoví“ a atribut „sloupoví“): na stránce stojí obojí pod sebou. „Proč“ říká myšlenku nebo čin, atribut předmět. Než větu napíšeš, porovnej „proč“ s atributem a se vztahy osoby.
- **Věta končící zkratkou letopočtu** („…konzul roku 63 př. n. l.“): test ji počítá jako nula vět, protože zkratky větu nekončí. Přeformuluj ji tak, aby poslední slovo nebyla zkratka.
- **Stejné jméno, jiný člověk** (Plútarchos z Athén v BEA o Hypatii, Plútarchos z Chairóneie v datech): vztah zapisuj, až ověříš, o kterého jde.
- **Rok u místa bez `priblizne`**, když ho má osoba přibližný: test `kontrolaCasu` pak hlásí rok mimo život.
- **Vztah opačným směrem.** `ucitel`: `od` je učitel, `k` žák. `vliv-textem`: `od` je ten, koho čtou. `polemika`: `od` je ten, kdo polemizoval.
- **Poznámka u vztahu jako věta.** Píše se malým písmenem bez tečky a sedí na obou stránkách (u polemiky otázka, o kterou šlo: „je člověk měřítkem všech věcí?“).
- **YAML:** text s dvojtečkou nebo uvozovkami dej do uvozovek (`proc: "Svobodu vysvětloval na válci: …"`); jednořádkové záznamy `{ … }` drž v tom tvaru, v jakém jsou.
- **Vzdálené místo** (Kition na Kypru) zvětší výřez mini mapy a zmenší ostatní popisky. Je to v pořádku, jen to zkontroluj na snímku.
- Medailonek dostane jen to, co nese pramen z `zdroje`: když pramen osobě žádné místo nedává (Lucretius v SEP), medailonek nevznikne a místo se neodhaduje.
- Poznámka u vztahu je studentský text: neodporuje popisku typu vztahu („znal ho z textů · … od Kratyla“) a neodkazuje na místa v díle.
- Text u desky (atribut, popisek) čte student dřív než první kapitolu: nesmí stát na slově, které stránka teprve vyloží (ctnost).
- Když se změní atribut nebo výklad osobnosti, přečti i `kdo` a `proc` v `lide.yaml`. Ukazuje je karta v Mapě a čase a stará věta tam přežije („ctnost je střed mezi dvěma krajnostmi“).
- Delší atribut je na telefonu o řádek víc: nové znění atributu přeměř testem hlavičky (odstavec nad lištou) dřív, než ho přijmeš jako hotové.
- Co má stránka ukázat (třeba „vypráví se“ u tradovaného vztahu), ověř ve vykreslené stránce, ne v kartě Mapy a času: karta příznak čte, řádky Doby a lidí ne.
- Slovo, které k vztahu přidává komponenta („ · vypráví se“ u tradovaného vztahu), nepiš i do poznámky v datech: na stránce se zdvojí („vypráví se · vypráví se, že…“). Poznámka tradovaného vztahu začíná rovnou dějem (medailonky, O).
- Rozdíl dvou přibližných letopočtů z pramene není údaj z pramene: „o deset let mladší“ z hlaviček „c. 620“ a „c. 610“ pramen netvrdí.
- Test, který tvrdí, že konkrétní člověk odkaz nebo stránku nemá („Zénón z Kitia odkaz nemá“), spadne, jakmile mu data stránku dají. Kde jde o pravidlo, vybírej člověka bez stránky z dat (`medailonek` a kolekce `osobnosti`); kde jde o konkrétní stránku, uprav test v témže commitu jako data (medailonky, M0).
- Test, který čte seznam odkazů podle jmen (`otazka.spec.ts`, `cesta8.spec.ts`, hledání v `prohlidka.spec.ts`), padá s každým novým medailonkem: po vlně pusť celé `npm test` a uprav jen ty, které padnou kvůli novému odkazu. Test Mapy a času nebere `MEDAILONKY[0]`: první osoba v datech nemusí v daném roce žít.
- Při hledání vztahu pro osobu, která žádný nemá, hlídej stejná jména (Stejné jméno, jiný člověk výš). Platónova nebo Xenofóntova scéna je vždy `tradovany`; vztah, který pramen opatřuje „may have been“, se nezapisuje.
- **Místa do sta kilometrů od sebe** (Thagaste, Madaura a Hippo u Augustina, Řím a Ostia) se na mini mapě vedle sebe nevejdou: když se jejich popisky potkají, dostanou jeden společný popisek jen se jmény (`popiskyMist` v `src/lib/mapa.ts`). Role a roky pak nese jen popis mapy a Přehrát život. Novou osobu s blízkými místy přidej do `PROFILY` v `tests/e2e/mini-mapa.spec.ts` a mini mapu si vyfoť (`node scripts/snimky-prvek.mjs /osobnost/<id>/ '.minimapa' …`) (celek 11, P7).
- **Nový citát přeskládá hry na medailoncích.** Hra Kdo to řekl? bere citáty lidí kolem medailonku a míchá je; nový citát (Platón pro otázku 10) změní výběr i jinde a vytáhne citát bez věty `oCem`. Po přidání citátů pusť `tests/data/herna-k4.test.ts` a chybějící `oCem` doplň skillem `atlas-psani`, aby neopakovala slova citátu (`prozrazuje`) (celek 12, P7).
- **Profil bez jediného vztahu** (Hildegarda, celek 12) má v Době a lidech jen Současníky a Dva životy, žádný odkaz: zapiš ho mezi výjimky `BEZ_VZTAHU` v `tests/e2e/doba-odkazy.spec.ts` a s prvním vztahem ho odtud smaž (celek 12, P7).
- **Pobyt, který končí před smrtí,** pošle osobu bez zapsaného místa úmrtí v Přehrát život zpátky do rodiště nebo na první místo. Poslední pobyt proto dotáhni do roku smrti, nebo konec vynech; zkontroluj výpisem `scripts/zivot-na-mape-vypis.ts` (medailonky středověku, D).
- **Hra Kdo to řekl? u medailonku** bere citát lidí kolem sama. Když vybere větu, která s osobou nesouvisí, zapiš k vztahu nepovinné pole `citat` (id citátu jednoho z dvojice, nejlépe z díla, které osoba četla); hra ho vezme přednostně a `kontroly.ts` hlídá, že k dvojici patří (medailonky středověku, D).
- **Polemika současníků bez doloženého setkání** (Ockham a Duns Scotus) dostane u vztahu `naDalku: true`. Jinak stránka i Mapa a čas tvrdí, že se spolu přeli (medailonky středověku, R).
- **Role podle věku:** kdo do města přišel jako dítě, tam nejdřív pobýval. Christine de Pizan „působila“ v Paříži ve čtyřech letech, dokud se pobyt nerozdělil na dva řádky (medailonky středověku, R).
