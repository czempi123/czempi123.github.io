# Pasti ostrovů, skriptů a her z dat

Chyby v ostrovech, ve skriptech stránky a ve výběru her z dat, na kterých stavba už jednou spadla.

- Pravidlo výběru, které jednomu druhu hry vezme kandidáty, přeskládá celou řadu sousedů, a nový požadavek na data (oCem) jako filtr nabídky taky, protože do `pouzite` jdou citáty všech kandidátů: výpis aktivit před a po změně porovnej `diff` a požadavek na vybranou hru hlídej kontrolou při sestavení (herna-v1, O).
- Kvíz z dat (Co ti zůstalo?) má v jedné otázce tři možnosti, ne celou sadu jako Páry: pojem, který vysvětlení správného jmenuje („slast je klid“, „v naší moci jsou naše soudy“), je druhá správná odpověď. Takové pojmy vyřaď podle dat (`blizkePojmy`); u obrazů to z dat nejde, velké otázky, na které by kresba poctivě odpovídala taky, drží ruční seznam s důvodem (`BLIZKE_OTAZKY_KRESEB`), a kresba, které nezbudou dvě jiné otázky, do kvízu nepatří (denik-v2, T).
- Kvíz o třech možnostech z hlasů téže stránky potřebuje kontrolu blízkosti i u hlasů, ne jen u pojmů a kreseb: dva myslitelé, kteří se liší jinde, můžou v jedné odpovědi říct totéž (Platón a Aristotelés o tom, co v nás myslí), a z dat se to nepozná, proto ruční `BLIZKE_HLASY` s důvodem (denik-v2, R).
- Věta „co v kresbě děláš“ vybraná skriptem z odstavce nad kresbou sedla u tří kreseb z jedenácti: nad kresbou bývá konec vyprávění („Nebe snese nejdřív v noci.“) nebo věta, která uvádí citát dvojtečkou. Kde se úsek textu skládá do hry, vyber ho ručně doslova z kroku a test ať hlídá, že tam stojí (`VETY_KRESEB`; denik-v2, K2).
