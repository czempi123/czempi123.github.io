# Pasti stylů a rozvržení

Chyby v CSS a rozvržení, na kterých komponenty v atlasu už jednou spadly, a jak se jim vyhnout.

- Zvýraznění přes dva řádky, mezi kterými stojí popisek (společná léta v Dvou životech), přetne jméno a roky čárkovaným okrajem. Popisky dej nad a pod pruhy a zvýraznění jen mezi ně (interaktivita-v1, K2).
- Text `vizualne-skryte` je absolutně umístěný: v posuvném panelu bez umístěného předka (karta člověka na telefonu) se umístí vůči stránce a ta dostane svislý posuvník (o 486 px). Oddíl s takovým textem dostane `position: relative`; test nástroje celé obrazovky hlídá přetečení do stran i dolů (interaktivita-v2, K2).
- Pravidlo v `@container` nemá vyšší váhu než pravidlo mimo něj: záložky otázek zůstaly pod sebou, protože `.vstupy-osoby--otazky ul` přebilo `ul:not(:has(…))`. Selektor uvnitř dotazu začínej stejnou třídou jako výchozí pravidlo (design-v2, K3).
- Slib „deska a první odstavec na první obrazovce“ změř dřív, než ho zadáš: na 390 × 844 hlavička profilu odsune úvod pod obrazovku i bez záložek otázek (design-v2, K3 dodatek).
- Absolutně umístěný kroužek uvnitř mřížky s `place-items: center` (písmeno ve Volbě, číslo kroku na lístku cesty) posune mřížka o kus doleva, když má polohu z insetů a šířku navíc: stalo se dvakrát (K4a, K5) a autor to pokaždé poznal na první pohled. Polohu dávej od středu (`left: 50%; top: 50%; translate: -50% -50%`) a střed hlídej testem proti středu textu (`Range` nad číslem; design-v2, K5).
- `ui/Pojem.astro` má styly `is:global`: `:global(…)` v nich zůstane v CSS doslova a pravidlo nic nechytí (design-v2, O).
- Linky linkovaného listu jako pozadí celého listu nesedí pod řádky textu, protože každý řádek má jinou výšku: linky má nést sama věta s výškou řádku jako jejich krokem (herna-v1, K3).
- Prvek přes roh (otisk razítka s `right: -12px`) vystrčí na 390 px stránku o pixel do strany, i když jeho `getBoundingClientRect` leží uvnitř okna: přetečení hledej schováváním potomků jednoho po druhém a test přetečení dělej až po činu studenta, ne jen po načtení (herna-v1, K5).
- Pravidlo kroku cesty `.krok__obsah :global(h2)` dá každému h2 v kroku velikost a okraje nadpisu kroku, i nadtitulku lístku: h2 v komponentě do kroku styluj dvojitou třídou (herna-v1, K5).
- Tlačítka `.blok__tl--hlavni`, `--vedlejsi` a `.vystouple` mají v `::before` a `::after` vrstvy stínu: plocha na klepnutí se přes ně roztáhnout nedá. Klepnutí do náhledu videa dělá obal s `onclick` a klávesnice má tlačítko pod ním (film-0, K3).
- `inline-block` s dlouhým nadpisem (vytržený list `.titulek`) se po zalomení roztáhne na celou dostupnou šířku a vpravo zůstane prázdný papír: zlom dej do nadpisu tam, kde se láme myšlenka (`<br>`, na telefonu skrytý, kde láme `text-wrap: balance`), pak se list stáhne k nejdelšímu řádku (design-pruchod).
- Natočení ležícího papíru vždy násob `--natoceni`, i v proměnné (`calc(var(--nat) * var(--natoceni))`): jinak se v Klidném režimu nenarovná. Karta, která vede jinam, je `.lezi-odkaz`, ne vlastní `box-shadow` s najetím (design-pruchod).
- Prvek s `container-type: inline-size` ve flexu neurčuje šířku podle obsahu a bez vlastní šířky se smrskne na nulu: dej mu `width` nebo `flex: 1 1 <šířka>` (lístek cesty v portrétu dvojice na 1440 px; celek 15, R).
- `--pp` je barva pole doby a je tmavá v obou režimech; na papíře v tmavém režimu zmizí (pruh vybraného člověka v Současnících). Co leží na papíře, bere `--p`, které má denní i noční podobu (medailonky středověku, R).
