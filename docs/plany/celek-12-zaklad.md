# Plán větve celek-12: základ

Část plánu `docs/plany/celek-12.md` (rozdělený kvůli velikosti pro Projekt v Claude, pokyn autora ze 14. 11. 2026): co atlas měl na začátku větve a odpovědi před prvním krokem.

## Co už atlas má (7. 12. 2026)

Výpis z repozitáře:

- **Z celku 11:** Úryvek s otázkou (`src/components/ostrovy/Uryvek.svelte`, `bloky/Uryvek.astro`), Řetěz, Volba bez ukládání do deníku (`ukladat: false`, ukázka `dilna-volba-bez-ukladani.yaml`), Mapa při čtení a nálada stránky u portrétů a profilů (`osobnost/MapaPriCteni.astro`, `osobnost/NaladaStranky.astro`, `src/lib/mapa-pri-cteni.ts`, místo, rok a nálada kapitoly v `src/lib/osobnost-schema.ts`), pole `zaver` v přehledu cesty (věta na odchod). Stránka období Středověk (`src/content/obdobi/stredovek.mdx`) a křesťanství (`src/content/nabozenstvi/krestanstvi.mdx`, pole `nabozenstvi` u osoby, `LideTradice.astro`).
- **Video:** `bloky/Video.astro`, `ostrovy/Video.svelte`, vzor `src/content/bloky/augustin-hrusky.yaml`; náhledy v `zdroje.yaml`.
- **Kresby s pohybem:** společný rám `ostrovy/Kresba.svelte` (zastavení, stav omezeného pohybu, popis pro čtečky, styl koláže z papíru; global.css › Kresba s pohybem). Kolo Štěstěny bude další kresba v tomto rámu.
- **Bloky** (`src/components/bloky/`): mimo jiné Příběh, Volba, Odkryj, Roztřiď, Spor, Slož argument, Kdo by to řekl?, Najdi slabé místo, Tipni si, Páry, Do hodiny, Návrat, Závěr cesty, Úryvek. **Dialog chybí.**
- **Otázky:** `ma-zivot-smysl.mdx` (otázka 3, pět hlasů; cesty 8 „Proč se bát smrti?“ a 33 „Co když přijde to nejhorší?“), `proc-nas-neco-dojima.md` (otázka 10, jen záhlaví: číslo, otázka, disciplína).
- **Lidé:** Platón, Aristotelés (portréty, EN v `zdroje.yaml`: `aristoteles-etika`, `aristoteles-etika-i-6`, `aristoteles-etika-vii` a další), Augustin (portrét). Boëthius ani Hildegarda v datech nejsou.
- **Redesign** (`redesign-v4`, sloučený 7. 12. 2026): nový blok a kresba vznikají rovnou ve stylu redesignu (`docs/design.md`, tokeny v `src/styles/`).

## Co rozhodnout před prvním krokem

Prázdná odpověď znamená souhlas s doporučením. U bodu 6 ne.

1. **Celá cesta 12 jako Dialog** s vloženým Kolem Štěstěny, Sporem a Návratem? Doporučuji ano (plán období, kostra rozhovor).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

2. **Spor Boëthius × Aristotelés** (Priamos, EN I, 10, a člověk na mučidle, EN VII, 13)? Doporučuji ano; P6 ověří místa a když nesedí, navrhne jiného protivníka z lidí v datech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

3. **Profil Boëthia jako rozhovor** (kapitoly vedené otázkami Filozofie, odpovědi jeho citáty) a **profil Hildegardy obrazem a hudbou slovy, zatím bez zvuku**? Doporučuji ano.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

4. **Stránka otázky 10 jen s hlasy** (Platón, Aristotelés, Augustin, Boëthius, Hildegarda), bez cesty? Doporučuji ano (bod 4 plánu období).
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

5. **Film:** v kroku V navrhnu dvě až tři scény (návrh z plánu období: Boëthius v cele v Pavii, k lůžku přijde Filozofie, zvrat „Co ti vlastně vzali?“). Doporučuji počkat s výběrem na P6, aby scény stály na ověřených podkladech.
   Odpověď: (prázdná, 7. 12. 2026 = souhlas s doporučením)

6. **Obrázky:** P6 navrhne obraz Boëthia (doporučuji iluminaci z rukopisu Útěchy, třeba Filozofie u vězně nebo kolo Štěstěny) a Hildegardy (iluminace ze Sciviasu nebo Rupertsberský kodex), každý se zdrojem a licencí. **Stahuje se až s tvým výslovným souhlasem po P6; prázdná odpověď tady souhlas není.**
   Odpověď: (prázdná, 7. 12. 2026; souhlas ke stažení nedán, nic se nestahovalo; návrh v Co rozhodnout po P6)
