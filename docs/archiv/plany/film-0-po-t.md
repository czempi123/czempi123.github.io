# Větev film-0: oddíl Po T

Oddělený z `docs/plany/film-0.md` 26. 11. 2026 (krok R), aby plán pro Projekt Claude zůstal pod 35 kB.

## Po T

Krok T 26. 11. 2026. Texty filmu jsou načisto v `src/content/bloky/augustin-hrusky.yaml`, popis oddílu Film v `src/pages/dilna/bloky/index.mdx`. Snímky všech záběrů po T: `Claude outputs/film-0-t/` (montáže `Claude outputs/film-0-t-390-svetly.jpg`, `-tmavy.jpg`).

**Co se změnilo:**

- **Titulky a citát zůstaly beze změny.** Každé tvrzení sedí na podklady (b, c, e): „skoro šestnáct“, „kolem roku 370“, „nelákají vzhledem ani chutí“, „Lepších má Augustin doma dost“, „Pár jich snědí“, „Zbytek hodí prasatům“, „asi o třicet let později, už jako biskup“. Citát je doslova převod II, 9, 17. Na 390 px má každý titulek nejvýš dva řádky, citát dva řádky nad titulkem o dvou řádcích (snímky, test). CAPS1 a CAPS2 ve `film.js` tak zůstaly, jak jsou: odpovídají YAML slovo od slova.
- **Popisy obrazu podle kresby:** záběr 1 „malého města Thagaste“ a domy jen s dveřmi; 2 „Koruna se zachvěje“ (pohyb je celé koruny, ne listí); 4 a 5 „Tři kluci“; 5 kousne „prostřední“; 6 za zdí „jen hlavy tří kluků“; 7 „Tatáž hrušeň, už bez jediné hrušky“ místo „holá“ (holý strom je bez listí, kresba listí má) a parta „malá u pravého okraje“; 8 lampa stojí na stole a písař má tabulku „na kolenou“.
- **Zpětné vazby:** každá má jinou stavbu a začíná jinak (hlad: důvod, pak co nesedí; zábava: scéna smíchu, pak Augustinova zkouška „sám“; parta: Augustinova nejčastější odpověď, pak jeho vlastní pochybnost; zákaz: co vyřeší, Augustinův obraz zajatce, pak jeho omezení). Opravy proti podkladům: „napálili majitele“ → „napálili lidi, kteří by to od nich nečekali“ (II, 9, 17 majitele nejmenuje); „parta je jen pár kluků, z nichž by sám nešel žádný“ připisovalo ostatním to, co Augustin říká jen o sobě (b10), teď „Parta jsou přece jednotliví kluci, tak kdo z nich to vlastně chtěl?“. Parta dostala Augustinovo „přátelství až moc nepřátelské“ a nerozpletený uzel (II, 9, 17; II, 10, 18), zákaz jeho zajatce, který lstí napodobí svobodu (II, 6, 14). Zábava končí otázkou na cizí škodu: drží Augustinovu „chuť škodit“ (g) a nezlehčuje ji. Poslední otázky se střídají (Co…? Proč…? kdo…? Lákalo by…?). Žádná vazba necituje, nesoudí ani neomlouvá; slova „hřích“ a „Bůh“ ve filmu nejsou.
- **Popis oddílu Film:** tři krátké věty, nově „bez zvuku“ a že Augustinovu větu student uvidí až po volbě.
- **Beze změny po přečtení:** otázka zastavení a čtyři možnosti, výzva a popisek věty po filmu („Kdyby v té partě stál ještě jeden kluk…“, „Jeho věta“), nadtitulek „Pusť si film“, název, popisky rámu („Tohle si myslím“, „Celý film slovy“, „Tady se film zastaví a ptá se:“, „Co kdybys zvolil jinak?“ jako ve Volbě), perex dílny.
- **Testy:** žádný se neměnil; `film.spec.ts` hledá slova, která zůstala („žaludek“, „zákaz sám“, „ohrada“, „olejové lampy“, „poslední hruška“). Film 9/9; celé `npm test` zelené (kontrola typů bez chyb, Vitest 1688, Playwright 940).

**Nad čím jsem váhal:**

- *Výzva po filmu bez „Představ si…“.* `CLAUDE.md` chce u vymyšlené situace tu značku; „Kdyby v té partě stál…“ je ale vymyšlená postava v příběhu a podmínka to říká sama. Nechal jsem ji, test ji drží začátkem.
- *„Diktuje“ v popisu záběru 8* je víc, než kresba ukáže (muž s rukou k písaři). Podklady (d) diktování volí a bez slovesa by čtečka nevěděla, co se děje.
- *Záběr 3* nemá nohy stolu, jen desku pod mísou; „Na stole v domě“ jsem nechal.
- *Zpětná vazba Parta* je nejdelší (čtyři věty). Kratší by ztratila buď Augustinovu pochybnost, nebo otázku.

**Otázky pro autora:** žádné. K videu na YouTube platí oddíl Video na YouTube: nahrát obě části jako neveřejná videa (před nahráním video znovu vyrenderovat, `sh build.sh`; titulky jsou už konečné).
