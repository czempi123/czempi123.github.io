---
name: "atlas-zkouska"
description: "Zkouška Atlasu myšlení se čtenáři: příprava, vedení, záznam pozorování a převod na nálezy podle dopadu. Použij, když autor řekne „zkouška“, „vyzkoušet se studenty“, „mám čtenáře“ nebo přinese poznámky z hodiny."
---

# Zkouška atlasu se čtenáři

Zkouška odpovídá na otázky, které revize jen odhaduje: kde čtenář přestane, co přeskočí, čemu nerozumí a co si odnese. Stačí tři až pět lidí. Třída není podmínka; první zkouška může být s kýmkoli ve věku 15 až 19 let a s jedním učitelem.

Zkouška je hotová, když existuje záznam v `docs/zkousky/<datum>.md`, nálezy jsou seřazené podle dopadu a každý má krok v plánu, nebo větu, proč se neřeší.

## Postup

1. **Otázky zkoušky.** Před zkouškou napiš nejvýš pět otázek, na které má odpovědět (třeba: dočtou cestu delší než 25 minut? píšou do polí, nebo jen klikají? čtou zpětnou vazbu?). Co se nezeptáš předem, po zkoušce z poznámek nevyčteš.
2. **Výběr.** Jedna krátká cesta (cesta 1) a jedna dlouhá, jeden portrét, pro učitele příprava hodiny. Čtenář dostane odkaz a jedinou větu zadání: „Projdi si to, jako by ti to někdo poslal.“ Nic nevysvětluj předem.
3. **Pozorování.** Když můžeš být u toho, mlč a piš: čas na krok, kde zaváhal, co přeskočil, co řekl nahlas. Neraď. Když u toho nejsi, pošli po průchodu tři otázky: kde jsi přestal a proč, co tě překvapilo, co bylo nejasné.
4. **Rozhovor po průchodu** (pět minut): co by řekl kamarádovi, o čem to bylo; co si zapsal jako své pravidlo; šel by na další cestu?
5. **Záznam** do `docs/zkousky/<datum>.md`: kdo (jen věk a zařízení, žádná jména nezletilých), co prošel, časy, doslovné výroky v uvozovkách, pozorování oddělená od výkladu.
6. **Nálezy.** Z pozorování udělej nálezy ve tvaru skillu `atlas-revize` (kde, co se stalo, u kolika čtenářů, návrh). Dopad: zásadní (čtenář skončil nebo pochopil opak), důležité (zdrželo, přeskočil), drobné. Jeden čtenář je podnět, dva a víc nález.
7. **Do plánu.** Zásadní a důležité nálezy dostanou krok ve větvi oprav; co potvrzuje dosavadní rozhodnutí (třeba o délce), zapiš do `docs/rozhodnuti.md` s odkazem na záznam.

## Zásady

- Atlas nic neměří a neodesílá. Žádné sledování v prohlížeči kvůli zkoušce nepřidávej; deník čtenář ukáže, jen když chce.
- Ptej se na to, co udělal, ne co by udělal. „Dočetl jsi poslední krok?“ je lepší než „Je to moc dlouhé?“
- Chvála není nález. Zapiš ji jednou větou a hledej, kde se zastavil.
- Výroky čtenářů neuhlazuj. „Tohle jsem přeskočil, bylo toho moc“ je cennější než shrnutí.
- Citlivé téma (smrt, strach, rodina) nezkoušej s člověkem, o kterém nevíš, čím prochází; vyber jinou cestu.

## Šablona záznamu

```
# Zkouška <datum>
Otázky zkoušky: 1… 2… 3…

## Čtenář A (17 let, telefon)
Prošel: cesta 1 celá (16 min), cesta 7 do kroku 5 (22 min)
Pozorování: …
Výroky: „…“

## Odpovědi na otázky zkoušky
1. … (kolik čtenářů, podle čeho)

## Nálezy
### [zásadní | důležité | drobné] Název
- Kde: … · U kolika: … · Co se stalo: … · Návrh: …
```