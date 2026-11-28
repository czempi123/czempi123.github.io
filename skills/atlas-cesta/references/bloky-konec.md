# Bloky: konec cesty a po ní

Jak psát Zkus to žít v posledním kroku, kartu Do hodiny, sebehodnocení a případ pro Návrat.

- **Zkus to žít v posledním kroku** (`ZkusToZitKarta`) jen tam, kde výzva stojí na radě filozofa cesty (Aristotelovo křivé dřevo v cestě 4). Karta stojí hned za citátem s radou, dovoluje nezkoušet nic, nenapovídá, jak má pokus dopadnout, a nemíří na druhého člověka. Cesta bez takové rady končí jen vlastním pravidlem.
- **Karta Do hodiny** (lístek pro učitele, student ji vidí jen při promítání): `src/content/do-hodiny/<slug cesty>.yaml` s poli `dvojice` a `trida` a `<DoHodiny />` na konci posledního kroku. Otázka do dvojice řekne, co spolu dva udělají; otázka pro třídu míří na to, co cesta opravdu dělala. Bez rodu studenta, věty do 25 slov, nic, co by ve dvojici bylo zpovědí. Příklad: `dvojice: "Každý napíše jednu starost z tohoto týdne. Druhý ji rozdělí na dvě půlky: co je v rukou toho, kdo ji napsal, a co ne. Souhlasíte?"`
- **Sebehodnocení** (Co už umím, Co mi ještě není jasné) vkládá `ZaverCesty` sám pod závěrečné pravidlo; do MDX se nepíše a cesta ho nemusí nijak ohlásit.
- **Návrat:** krátký nový případ, který deník nabídne pár dní po dokončení cesty. Student na něm zkouší své závěrečné pravidlo; není to opakování cvičení.
  - *Případ* (`scena`): „Představ si…“, dva krátké odstavce, bez historických osob a bez tvrzení, která by potřebovala pramen. Situace ze života studenta, ve které se musí rozhodnout. Poslední věta ho v ní nechá stát („Máš před sebou sešit a rozhoduješ se, jestli ho zavřít.“).
  - *Musí jít posoudit jakýmkoli pravidlem,* které si student z cesty mohl odnést, i tím, které s filozofem cesty nesouhlasí. Případ nesmí napovídat, co je správně.
  - *Neopakuje* nové případy cesty, karty z Roztřiď ani úvod stránky velké otázky. Změň to, na čem případ stojí: bunda v kroku 3 stála na ceně a teple, telefon v návratu na tom, že ho mají druzí. Vedlejší důvod, který by otázku rozmělnil, z případu odeber (na telefon má student našetřeno, aby nešlo o cenu).
  - *Otázku* „Platí tvoje pravidlo i tady?“ a možnosti Ano / Upravím ho / Nevím píše blok. Ty píšeš `po`: ke každé odpovědi jednu větu do 25 slov, která končí otazníkem a ptá se dál. Po Ano, co pravidlo v tom případu říká udělat. Po Upravím ho, co mu chybělo. Po Nevím, na čem to vázne. Žádná nehodnotí a žádná nečeká změnu názoru: nechat si pravidlo je stejně dobrý výsledek.
  - *Rod:* věty piš v přítomném nebo budoucím čase („Co do něj připíšeš…?“), ať rod neřeší. `nazev` je krátký název případu do deníku („Nový telefon“).
