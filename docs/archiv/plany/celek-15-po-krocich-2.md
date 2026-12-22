# Celek 15: záznamy po krocích, druhá část

Pokračování `docs/archiv/plany/celek-15-po-krocich.md` (ten by s dalším záznamem přesáhl 35 kB).

## Po R (22. 12. 2026)

**Verdikt: po opravách.** Obsah drží, nic neblokuje. Celý záznam s tím, co bylo ověřeno a opraveno rovnou, je v `docs/archiv/revize/celek-15-2026-12-22.md`.

**Nálezy podle dopadu**
1. **Žaloba v Porotě nemá svůj nejsilnější důvod** a odpověď „Podepíšu“ nemá v kroku 8 zastánce (bod 1 níže).
2. **Závěrečné prohlášení počítá s Husovým postojem** (bod 2 níže).
3. V deníku stojí postoj ze Sporu bez otázky, na kterou odpovídá (krok O).
4. Kvíz u Maimonida nevysvětlí, proč je odpověď správná (krok O).

**Nový pramen.** List neznámého člena koncilu Husovi (kolem 20. 6. 1415, Novotný, Korespondence, č. 137, s. 283–284, anglicky Workman a Pope 1904, s. 237–241 i s Husovými odpověďmi). P6 ho neměl. Latinsky ověřeno: „non moveat vos istud, quod condempnetis veritates, quia non vos, sed ipsi dampnant, qui sunt maiores vestri“, „Multi scienciosi et conscienciosi viri sunt in concilio“, „Illud periurium eciam si esset, non redundaret in vos, sed in illos, qui exigunt“, „Ego pluries credidi aliqua me bene intelligere, in quibus defeci; correctus exultanter revertebar“, „Paulus submissus est in sporta per murum ad procurandum meliora“.

**Testy.** `astro check` 0 chyb, Vitest 2100 z 2100, sestavení prošlo, klávesnice na 390 i 1440 px v pořádku. Playwright: dotčené soubory, 313 testů: 311 prošlo napoprvé, dva pády (`herna-k4.spec.ts:230` o jeden rok na ose, `spor-reflexe.spec.ts:77` poloha pole) při dalších bězích prošly. Celé `npm test` pustí krok O.

## Co rozhodnout po R

Prázdná odpověď znamená souhlas s doporučením.

1. **Doplnit žalobě list muže, který Husovi radil odvolat?** (a) V Porotě místo Zikmunda i v kroku 8 u odpovědi „Podepíšu“, (b) jen v kroku 8, (c) nechat. Doporučuji (a).
   Odpověď: Do Poroty i do závěru cesty (22. 12. 2026).

2. **Přepsat závěrečné prohlášení, aby ho mohl napsat i ten, kdo by podepsal?** (a) Nové znění „Na čem trváš? A co by tě přimělo to odvolat?“, (b) jen zrušit věty opakované z cest 9 a 36, (c) nechat. Doporučuji (a).
   Odpověď: Nové znění (22. 12. 2026).
