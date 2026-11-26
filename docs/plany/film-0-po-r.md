# Větev film-0: oddíl Po R

Oddělený z `docs/plany/film-0.md` 26. 11. 2026 (obrat po R), aby plán pro Projekt Claude zůstal pod 35 kB. Nálezy 1 a 8 až 10 se týkají scény v kódu, která se po obratu nepoužije; nálezy 2 až 5 převzal oddíl Blok Video a krok K3. Otázky o YouTube jsou teď v oddílu Blok Video.

## Po R

Krok R 26. 11. 2026. Záznam revize: `docs/revize/film-0-2026-11-26.md`. Snímky všech záběrů, zastavení a celého filmu po volbě (i v Klidném režimu): `Claude outputs/film-0-r/`, montáže `Claude outputs/film-0-r-390-svetly.jpg`, `-390-tmavy.jpg`, `-1440-svetly.jpg`, `-1440-tmavy.jpg`.

**Verdikt: po opravách.** Nic blokujícího. Titulky a citát sedí na podklady slovo od slova, žádná zpětná vazba nesoudí, neomlouvá ani nepřipisuje důvody ostatním klukům, film nic nenačítá zvenku a jen klávesnicí, s omezeným pohybem i v Klidném režimu dojde až k větě. Fokus pod lištou v pořádku (129 prvků na obou šířkách), `herna.spec.ts` na Macu 15/15 i s `CI=1`, celé `npm test` zelené.

**Nálezy** (podrobně v záznamu revize):

1. *Důležité:* po volbě nic nevede k záběru 8 (Augustinova odpověď je o obrazovku výš) a věta po filmu se objeví asi dvě obrazovky pod plátnem. Oprava: tlačítko „Co na to Augustin?“ pod zpětnou vazbou a věta hned pod ovládáním.
2. *Důležité, návrh V:* video stojí vedle scény a k otázce se po něm nedá dojít bez proklikání sedmi záběrů. Iframe patří na místo plátna a otázka hned po klepnutí na část 1.
3. *Důležité, návrh V:* titulky ve videu vyjdou na telefonu asi na 10 px a návrh nepovoluje celou obrazovku (`fullscreen`, `allowfullscreen`).
4. *Důležité, návrh V:* koncová obrazovka, karta nebo playlist na YouTube by mohly nabídnout část 2 před volbou.
5. *Drobné, návrh V:* fokus po klepnutí, `autoplay=1`, Začít znovu, výjimka v `CLAUDE.md` › Technika, seznam testů navíc.
6. *Drobné, opraveno:* zpětná vazba zákazu „nelákalo dost“ → „nelákalo vůbec“ (II, 9, 17 „prorsus non“); opraveno i v podkladech.
7. *Drobné, opraveno:* Celý film slovy opakoval otázku záběru 7; teď „Tady se film zastaví a čeká na tvou odpověď.“, test hlídá přesné znění.
8. *Drobné:* se čtečkou je přehrávání 48 s ticha; hlásit zdvořile titulek nového záběru.
9. *Drobné:* vinice v záběru 2 vypadá jako tráva, Augustin v záběru 8 sedí ve vzduchu.
10. *Drobné:* prvních 19 s se skoro nic neděje; záběr 2 na 6 s, v záběru 3 se překulí hruška.

**Kritérium (oddíl 6), odpovědi revize:** 2 ano (nesmyslnost krádeže nese obraz: hrušky prasatům, holý strom a poslední hruška), 3 ano po opravě nálezu 1 (tři skutečná vysvětlení, každé s Augustinovou námitkou), 4 ano (listování ukazuje konec pohybu, Celý film slovy nese i otázku), 5 ano pro kód (rám asi 740 řádků a 34 kB napsaný jednou; scéna 318 řádků a 19,2 kB a YAML 60 řádků; ostrov 9,3 kB gzip, z toho asi 5 kB rám), celý film ale stojí P6, K a T. Otázka 1 je tvoje.

**Videa na YouTube** (kanál „Agora filozofický atlas“): část 1 `pf2Y8Qu4nx8` („Svatý Augustin - hrušky“), část 2 `QkHUZwcoXDY` („Svatý augustin - hrušky - část 2“). Obě jdou vložit; titulky v nich odpovídají YAML, znovu renderovat netřeba. Krok V tím nečeká na nahrání, jen na tvé odpovědi níž a na O, které přepíše návrh podle nálezů 2 až 5.

**Nad čím jsem váhal:** citát v záběru 8 je nejblíž možnosti Kvůli partě, ale drží i zákaz a zpětná vazba party sama říká, že Augustinovi parta nestačila, takže ho nechávám; „Tady ale nesedí“ u hladu zní jako verdikt, ale hned dává důvod; natočený lístek se čtyřmi větami je vzor celého atlasu (Volba), ne nález filmu.

**Otázky pro autora** (prázdná odpověď = souhlas s doporučením):

1. **Nastavení videí na YouTube.** Doporučuji obě nechat neveřejná, bez koncové obrazovky a karet a mimo playlist, aby přehrávač nenabídl část 2 dřív, než student odpoví. Prázdná odpověď: takhle je nastavíš (nebo už jsou) a V s tím počítá.
   Odpověď:
2. **Názvy videí na YouTube.** Doporučuji „Augustinovy hrušky (1/2)“ a „Augustinovy hrušky (2/2)“, jako se film jmenuje v atlasu, se stejným velkým písmenem. Atlas dá přehrávači vlastní popisek tak jako tak. Prázdná odpověď: přejmenuješ je takhle.
   Odpověď:
