# Plán větve celek-11: Po P9

Druhá část podkladů plánu `docs/plany/celek-11.md` (rozdělený, aby šel nahrát do Projektu; první část je `docs/plany/celek-11-podklady.md`): co P9 zvažoval a co je po něm potřeba rozhodnout. Odpovědi autora tu platí dál.

## Po P9

Augustinův portrét je jeden příběh s ústřední myšlenkou „chtěl, a nemohl“ (pole `myslenka`). Úvod ji vysloví otázkou („Jak můžeš něco chtít celým srdcem, a roky to neudělat? A co tě nakonec pustí?“) a citát VIII, 11, 27 pojmenuje protivníka. Hrušky: poprvé udělá, co nechce („Ne naposledy.“). Kartágo (nový titulek „Dej mi to, ale ještě ne.“): Hortensius, modlitba „ale ještě ne“ (VIII, 7, 17) a výmluva manichejců, že nehřeší člověk, ale něco cizího v něm. Milán („Vidět cíl, nevidět cestu.“): Ambrož, žebrák, kariéra až k místodržiteli, nevěsta, poslaná družka, řetěz, který táhne sám, a knihy platoniků (VII, 21, 27). Zahrada: Victorinus a dva úředníci v Trevíru, „před vlastní tvář“ (VIII, 7, 16), hlasy zvyku a zlom; výmluva manichejců dostane odpověď. Ostia a Hippo ukážou, co z proměny zbylo. Podklady jsou v `docs/podklady/celek-11.md` › l (18 tvrzení s latinským místem), tři nové citáty v `zdroje.yaml`. Co jsem zvažoval:

- **Šest kapitol, ne sedm.** Obrat (Victorinus, Trevír) nese kapitola Zahrada: Augustin oba příběhy slyšel těsně před zahradou, Ponticianus přišel týž den. Skill `atlas-osobnost` dává portrétu 4 až 6 kapitol. Zahrada je proto nejdelší (12 odstavců a tři citáty); kdyby byla moc dlouhá, šla by rozdělit na „Ti, kdo odešli“ a „Zahrada“, obě v Miláně (bod 1).
- **Co vypadlo:** Ambrož čte potichu (posouval jen zvědavost, ne spor) a citát „pravda, pravda“ (III, 6, 10; ustoupil výmluvě manichejců, která na zahradu navazuje). Obojí zůstává v podkladech a v datech (bod 2).
- **Přímá řeč:** Victorinus („Copak dělají křesťany zdi?“), úředník v Trevíru („přítelem Boha se stanu hned teď“) a hlasy zvyku jsou nepřímou řečí. Nová osoba do dat nepřibyla; Victorinus a Antonius jsou jen jména v textu, Simplicianus „starý kněz, kterého měl Ambrož rád jako otce“, Ponticianus „krajan z Afriky“, Alypius „přítel“.
- **Nevěsta:** věk (asi deset let, VI, 13, 23) v textu není, jen „na svatbu byla ještě mladá a čekalo se na ni dva roky“.
- **Místo, rok a nálada kapitol** (pro K3): Hrušky Thagaste 370, 0.45; Kartágo 373, 0.6; Milán 384, 0.85; Zahrada Milán 386, 0.7; Ostia 387, 0.05; Hippo Regius 410, 0.3. Milán je ve dvou kapitolách za sebou, takže Mapa při čtení mezi nimi trasu nekreslí. Rok Hippa je 410 (pád Říma a Boží obec), ne 391 (bod 4). Zahrada má jednu hodnotu jako zlom mezi Milánem a Ostií; K3 může náladu mezi kapitolami plynule prolínat podle polohy čtení (bod 3).
- **Schéma:** pole osobnosti jsou ve `src/lib/osobnost-schema.ts` (dřív přímo v `content.config.ts`), test `tests/data/osobnosti.test.ts` hlídá schéma, místo mezi místy osoby, rok v jejím životě, náladu u všech kapitol nebo u žádné a kotvy kapitol v textu. Kotva `#zahrada`, na kterou vede cesta 10, zůstala.
- **Citáty v celku:** nové tři jsou jen v portrétu; VIII, 12, 28, II, 9, 17 a XIV, 28 dál nejvýš dvakrát. Řetěz VIII, 5, 10 a „ještě chvilku“ VIII, 5, 12 nese cesta; portrét má jen obraz řetězu z VI, 12, 21 bez citátu.
- **Testy:** build, dotčené testy v Playwrightu (prohlidka, nove-stranky, mini-mapa: 203 prošlo) a celé `npm test` 4. 12. 2026: kontrola typů bez chyb, 1757 testů dat a 971 testů v Playwrightu, vše prošlo. Snímky celé stránky na 390 a 1440 px ve světlém i tmavém režimu jsou v `Claude outputs/p9/`.

## Co rozhodnout po P9

Prázdná odpověď znamená souhlas s doporučením. Nové osoby ani stahování P9 nenavrhuje.

1. **Obrat v kapitole Zahrada, portrét má šest kapitol.** Druhá možnost: samostatná kapitola „Ti, kdo odešli“ (Milán, 386) před zahradou. Doporučuji šest.
   Odpověď:
2. **Bez Ambrože, který čte potichu, a bez citátu „pravda, pravda“.** Doporučuji ano.
   Odpověď:
3. **Nálada kapitol** 0.45, 0.6, 0.85, 0.7, 0.05, 0.3 a v K3 plynulé prolínání mezi kapitolami podle polohy čtení. Doporučuji ano.
   Odpověď:
4. **Rok kapitoly Hippo 410** (lišta Mapy při čtení „Hippo Regius, 410“). Doporučuji ano.
   Odpověď:
