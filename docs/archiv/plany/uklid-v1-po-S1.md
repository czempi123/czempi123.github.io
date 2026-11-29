# Plán větve uklid-v1: Po S1

Oddíl z `docs/plany/uklid-v1.md`, přesunutý po kroku R (Tvar plánu, `skills/atlas-obdobi/SKILL.md`, bod 10).

## Po S1

Hotovo 28. 11. 2026 v chatu projektu s Desktop Commanderem (Opus 5.5, zadání doporučovalo Fable 5.2 · high). Odpovědi 1 až 9 v Co rozhodnout zůstaly prázdné: platí doporučení, na GitHub nic. Provedené zadání S1 je v `docs/archiv/zadani/uklid-v1.md`, aby plán zůstal pod 35 kB.

**Seznam pravidel před.** `scripts/pravidla.mjs --uloz docs/revize/uklid-v1-pravidla-pred.tsv`: 1 104 řádků (skilly 827, poučení 207, `CLAUDE.md` 35, katalog a pestrost 28, kontrola kurikula 7). Existující seznam skript nepřepíše. `--porovnej` hledá otisk mezi všemi řádky `.md`, i v odstavcích; na nezměněném repozitáři hlásil „Všech 1104 řádků seznamu je doslova na místě“.

**Co se přesunulo kam** (velikost reference v B):

| Odkud | Kam (`skills/…/references/`) | B |
| --- | --- | --- |
| `atlas-cesta` › Postup 3: tabulka pořadí, „Ne každý blok…“, Stavba podle látky | `atlas-cesta/…/osnova.md` | 1 929 |
| › Postup 4: odrážky Přehled až Krok se dvěma bloky; Postup 5 Vstupy do cesty jako poslední odrážka | `atlas-cesta/…/soubory.md` | 5 735 |
| › Jak psát | `atlas-cesta/…/jak-psat.md` | 6 542 |
| › Jak psát bloky: Otázka až Roztřiď, Slož argument, řádek „Věty do 25 slov…“ | `atlas-cesta/…/bloky-uvazovani.md` | 7 877 |
| › Jak psát bloky: Studie a graf, Křivka, Kresba s pohybem, Kdo žil dřív?, Hry herny | `atlas-cesta/…/bloky-obraz-a-hry.md` | 6 059 |
| › Jak psát bloky: Zkus to žít, Do hodiny, Sebehodnocení, Návrat | `atlas-cesta/…/bloky-konec.md` | 2 827 |
| › Stránka velké otázky, Stránka myšlenkového pokusu | `atlas-cesta/…/stranky.md` | 6 096 |
| › Časté chyby | `atlas-cesta/…/caste-chyby.md` | 4 014 |
| `po-auditu.md` › Katalog aktivit, Pravidla pestrosti (zdroj zatím zůstává, krok D) | `atlas-cesta/…/aktivity.md` | 4 587 |
| `atlas-psani` › Úvody | `atlas-psani/…/uvody.md` | 4 238 |
| › Citáty, Příběh a informace dohromady | `atlas-psani/…/citaty-a-pribeh.md` | 3 739 |
| › Ať text nezní jako stroj | `atlas-psani/…/jako-stroj.md` | 8 126 |

**Velikosti `SKILL.md`:** `atlas-cesta` 44 914 → 6 224 B, `atlas-psani` 22 283 → 7 805 B. V `atlas-cesta` zůstal úvod, Postup v osmi krocích a Kdy je hotovo doslova. Kroky 1 Přečti, 2 Podklady a 8 Zapiš jsou doslova. Nový je krok 3, Vyber aktivity a zkontroluj pestrost, s odkazem na `skills/atlas-obdobi/references/kontrola-kurikula.md`. Kroky 4 až 7 odkazují na references a říkají, kdy kterou číst. V `atlas-psani` zůstal úvod, Kdy ho použít, Co dělá dobrou knihu, oba Postupy a Rychlá kontrola. Nový je oddíl Reference (tři soubory a kdy je číst), pravidlo Rytmus vět ve scéně pod bodem 5 a řádek v Rychlé kontrole.

**Co `--porovnej` hlásí (7 řádků, všechno odkazy):**

1. `atlas-cesta/SKILL.md:16` Navrhni si osnovu: místo „Osvědčené pořadí:“ odkaz na `osnova.md`, kde tabulka stojí doslova.
2. `:34` přehled (teď `soubory.md`): „`atlas-psani` › Úvody“ → `skills/atlas-psani/references/uvody.md`.
3. `:48` Návrat (teď `soubory.md`): „níž v Jak psát bloky“ → `skills/atlas-cesta/references/bloky-konec.md`.
4. `:51` Ověř: „viz Jak psát“ → `jak-psat.md`; „Pak skill `atlas-revize`.“ → „Pak projdi `…/caste-chyby.md` a spusť skill `atlas-revize`.“
5. `:60` Citát odpovídá na otázku kroku (teď `jak-psat.md`): „`atlas-psani` › Citáty“ → `…/citaty-a-pribeh.md`.
6. `atlas-psani/SKILL.md:160` Stroj: „oddíl Ať text nezní jako stroj“ → `…/jako-stroj.md`.
7. `:173` Úvody hodnoť…: tři oddíly → tři cesty k referencím.

**Mimo seznam** (odstavce a nadpisy; porovnal jsem všechny neprázdné řádky obou původních `SKILL.md`): Stavba podle látky má místo „níž v Jak psát bloky“ odkaz na `bloky-obraz-a-hry.md` › Kresba s pohybem. Z oddílu Čtivost a lidský hlas je druhý odstavec doslova v úvodu `SKILL.md`. První odstavec jen shrnoval `atlas-psani` a na které texty platí; sloučil jsem ho s druhým odstavcem úvodu, který totéž říká a na `atlas-psani` odkazuje (Co platí 2). Nové jsou úvodní věty referencí, „Osvědčené pořadí:“ a věta o návodu v `docs/design.md` v `soubory.md`. V `aktivity.md` nahradila větu „Platí od celku 11; do skillů je zapíše `uklid-v1`. Kopie je v…“ věta „Platí od celku 11. Hotová antika se podle nich nepřepisuje; to je fáze 5.“

**Kontroly:** každá cesta v repozitáři zmíněná v obou skillech a jejich references existuje, kromě `kontrola-kurikula.md` (vznikne v S2). `git diff main --stat -- src public` je prázdný. `npm test` se nepouštěl.

**Nad čím jsem váhal:**

1. **Bloky (16,3 kB) do tří souborů, ne do dvou.** Blok se čte, až když se píše, a tři skupiny (rozhodnutí a argument, obraz a hry, konec cesty) ušetří čtení. Slož argument šel k rozhodovacím blokům, kde stojí i rozbor argumentu před Sporem. Pořadí uvnitř skupin zůstalo. Řádek „Věty do 25 slov…“ platí pro všechny bloky a je i v `CLAUDE.md`; nechal jsem ho jen v `bloky-uvazovani.md`.
2. **Podrobnosti Postupu.** Plán neřekl, kam s nimi; vznikly `osnova.md` a `soubory.md`.
3. **Rytmus vět pod bodem 5, ne jako bod 9.** Bod 5 už o rytmu mluví, nové pravidlo je jeho druhá strana. Důvod z auditu (necelých deset slov na větu) jsem nechal v pravidle, aby bylo vidět, proč nestačí „za dlouhou větou krátká“.
4. **Katalog aktivit doslova, i když neodpovídá stavu** (otázka 10).
5. **Odkaz na kontrolu kurikula vede na soubor ze S2.** Výhled do té doby jsem nepsal, S2 by ho musel mazat. Kopie katalogu a pestrosti v `po-auditu.md` a `stredovek.md` zůstaly; odkaz místo nich má v plánu krok D.

**Co by šlo jinak:** bloky ve dvou souborech podle původního pořadí (8,9 a 7,4 kB) by se v R kontrolovaly snáz, ale četly by se déle. Postup mohl zůstat delší (rezerva 1,8 kB); kratší `SKILL.md` nechává místo pro budoucí kroky. Reference začínají nadpisem a hned pod ním větou, co v nich je.

**Odkazy na přesunuté oddíly v ostatních skillech:** `atlas-obdobi/SKILL.md:41` (› Stránka velké otázky → `skills/atlas-cesta/references/stranky.md`) a `atlas-revize/SKILL.md:163` (Ať text nezní jako stroj → `skills/atlas-psani/references/jako-stroj.md`, ověřit, že jde o odkaz) opraví S2. `atlas-data/SKILL.md:36` (→ `jako-stroj.md`) a `atlas-osobnost/SKILL.md:51` a `:102` (› Citáty, Příběh a informace, Ať text nezní jako stroj) opraví S3. Odkazy na `atlas-cesta` › Postup a `atlas-psani` › Postup při revizi platí dál.

**Otázka** (prázdná odpověď znamená souhlas s doporučením):

10. **Ztučnit v `aktivity.md` hotové formáty?** V atlasu už jsou (komponenty v `src/components`) Kdo to řekl?, Kdo by to řekl?, Doplň citát, Co ti zůstalo?, kartičky v deníku, Tipni si, Seřaď na ose, Kde to bylo?, Najdi slabé místo, Páry a Pravý, nebo podvržený?. Katalog z 12. 11. je tučně nemá. Doporučení: ano, v S2 vlastním commitem. Jinak by výběr aktivit pro celek 11 počítal s nimi jako s nehotovými.
   Odpověď:
