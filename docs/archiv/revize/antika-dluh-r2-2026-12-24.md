# Revize druhé třetiny dluhu antiky

24. 12. 2026 · R2 · skilly `atlas-revize` a `atlas-psani` · větev `antika-dluh`

Předmět: profily Zénóna z Kitia, Chrýsippa a Cicerona, pokus Karneadova deska, kresba Válec a formáty Příběh v obrazech a Obhaj opak.

**Verdikt: připraveno ke schválení.** Čtyři důležité nálezy jsou opravené, dva drobné zůstávají zapsané níž. Výsledek testů: kontrola typů bez chyb, 2 232 jednotkových testů a 1 321 testů v prohlížeči prošlo (24. 12. 2026, před převzetím hlavní větve). Po převzetí přehrávání období prošlo znovu 2 235 jednotkových a 406 dotčených testů v prohlížeči; v jeho datech je opravená věta, že u knihkupce četl Zénón.

## Co bylo ověřeno

- **Prameny, které P7b vzal jen z podkladů.** Cicero, O státě III, 8 (latinsky), Diogenés Laertios VII, 179–181, a Plútarchos, Cicero 4 (obojí řecky i anglicky, PerseusDL) sedí s textem stránek. Navíc znovu čteno O povinnostech III, 51–57: tam jeden důvod neseděl (níž).
- **Citlivá místa.** Zénón ztratil náklad, ne člověka, a stránka to říká. U Tullie není rada, jak truchlit. Deska nechválí sebeobětování, utonutí nelíčí a Hekatónovo vážení životů zazní jen s námitkou.
- **Opakování.** Válec stojí i na otázce 4, profil na ni jen odkáže a citát neopakuje. Hrnec polévky zůstává u Kratéta, „kdyby nebylo Chrýsippa“ u stoicismu. S otázkami 2 a 8 se stránky nepřekrývají. Pýthagorovi žáci jsou krátce i v Argumentačních klamech, kam odkaz z Cicerona vede.
- **Kdo je na tvé straně u Chrýsippa.** Před odpovědí oddíl čeká, po odpovědi ukáže zastánce, po Začít znovu zase čeká, po jiné odpovědi se zastánce vymění a po obnovení stránky zůstane. Bez JavaScriptu jsou vidět oba. Čtečka se o něm nedozvěděla (níž, opraveno). Zkoušeno ve stromu přístupnosti Chromia, ne ve VoiceOveru.
- **Prohlížeč.** Čtyři stránky na 390 a 1440 px ve světlém i tmavém režimu, axe bez nálezu. `scripts/kontrola-fokus.mjs` hlásí na 390 px u Chrýsippa a Cicerona překryv obsahu se spodní lištou, stejně jako v R1 u hotových profilů, a u desky „Zpět na Otázky“ pod patou bloku. Na snímcích překryv není.

## Opraveno rovnou

### [důležité] Chrýsippos: slova jako by nemohla ublížit
- **Kde:** kapitola Strčení, věta pod Válcem.
- **Co bylo špatně:** „Jestli do tebe někdo nestrčil slovem, ale opravdu ti ublížil“ stavělo slova proti opravdovému ublížení.
- **Proč to vadí studentovi:** komu se ve třídě posmívají, ten čte, že o nic nejde.
- **Oprava:** „Jestli ti někdo opravdu ublížil, ať rukou, nebo slovem, o tobě tenhle pokus není.“

### [důležité] Cicero: pochybnost o kamarádce, které někdo ublížil
- **Kde:** myšlenka 1.
- **Co bylo špatně:** „Kamarádka ti vypráví, co jí kdo provedl… Slyšel jsi zatím jednu řeč ze dvou.“
- **Proč to vadí studentovi:** dalo se to číst jako rada nevěřit tomu, kdo se svěřil.
- **Oprava:** dva kamarádi se hádají, kdo z nich pokazil společný projekt.

### [důležité] Chrýsippos: důvod, který učitel u Cicerona neřekl
- **Kde:** Kdo je na tvé straně, odpovědi B a C.
- **Co bylo špatně:** učitel měl říct, že kdyby mlčení bylo zatajování, nic by se nedalo prodat. V prameni (III, 53) říká, že kdyby si nikdo nesměl nic nechat pro sebe, věci by se daly jen darovat.
- **Proč to vadí studentovi:** dostal slabší důvod, než učitel měl.
- **Oprava:** „Kdybys druhým dlužil všechno, co se jim hodí, mohl bys podle něj věci jen rozdávat.“

### [důležité] Zastánce se objevil a čtečka mlčela
- **Kde:** `src/components/ostrovy/Strany.svelte`, oddíl na stejné stránce jako blok.
- **Co bylo špatně:** po odpovědi zmizela věta „Nejdřív si nahoře vyber“ a oddíl nad ní se ukázal bez ohlášení.
- **Proč to vadí studentovi:** kdo nevidí, neví, že mu někdo dává za pravdu.
- **Oprava:** skrytá oblast ohlásí první větu zastánce; po obnovení stránky mlčí. Hlídá test.

### Drobné
- **Osa v Kdo žil dřív?:** u Cicerona se na notebooku slily popisky „400 př. n. l.“ a „300 př. n. l.“. Popisek se teď ke kraji zarovnává, jen když by přetekl. Změřeno u všech šesti profilů s touhle hrou.
- **Kdo by to řekl? u desky:** pokyn se ptal „Kdo by tu větu podepsal?“, ale Karneadés by ji jen hájil. Nový pokyn: „Věřit té větě nemusel, stačí, že by ji uměl hájit.“
- **Deska:** „nikdo ho nemá právo soudit od stolu“ byl verdikt. Nově „od stolu se to soudí snadno“.
- **Zénón:** „po čase mu to nestačilo“ je důvod, který v prameni není; škrtnuto.
- **Cicero:** nesrozumitelné „nic nejde vzít zpátky špatně“. **Chrýsippos:** „hledá vinu detektiv“ a kostrbatá věta o vadách zboží.

## Nálezy, které zůstávají

### [drobné] Chrýsippos má na profilu razítko, i když atlas jeho hlavu má
- **Kde:** hlavička `/osobnost/chrysippos/`; obrázek `chrysippos-met` (CC0) je na stránce stoicismu.
- **Proč to vadí studentovi:** profil je chudší, než musí být.
- **Oprava:** `obrazek: chrysippos-met` v `lide.yaml` a výstřižek podle `docs/svety.md`. Změna se nejspíš propíše i do mapy a karet, proto patří do K3 nebo Uzavření.

### [drobné] Pokyn „Kdo by tu větu podepsal?“ je výchozí pro všechny bloky
- **Kde:** `src/lib/bloky-schema.ts`, blok Kdo by to řekl?
- **Co je špatně:** hodí se, jen když by ji filozof opravdu podepsal.
- **Oprava:** při revizi obsahu projít ostatní bloky; vlastní `pokyn` jde zapsat v YAML.
