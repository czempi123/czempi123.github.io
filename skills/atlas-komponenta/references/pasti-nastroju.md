# Pasti nástrojů

Chyby v zsh, v Desktop Commanderu, v náhledu `npm run dev`, v kontrolách na GitHubu a v nástrojích na Macu.

- Po přidání stránky, bloku nebo změně dat restartuj běžící `npm run dev`. Starý náhled ukáže stránku bez obsahu a odkazy na kotvy nikam nevedou.
- V zsh se proměnná nerozdělí na slova: `for a in "390 light odkryt"; do node scripts/snimky-cesta.mjs slug $a` předá skriptu jeden argument a skript spadne na `NaN`; piš `${=a}` (interaktivita-v1, K1).
- V zsh nepiš `echo =====` (zsh to bere jako příkaz) ani proměnnou s hranatou závorkou v řetězci (`$s[`, glob). Víc kroků nad daty piš jako krátký skript v Pythonu (`python3 - <<'EOF'`). `sed -i` na macOS chce příponu (`sed -i ''`); soubory s hranatými závorkami v cestě (`[cesta]`) upravuj Pythonem.
- Ručně psaný typ pluginu v JSDoc (`sazbaMdast`) se rozešel s typem v knihovně satteri a lokální `npm test` to dřív nepoznal, protože `astro check` nepouštěl: kontroly na GitHubu byly od prvního běhu 2. 10. 2026 červené. Typ cizího pluginu ber z balíčku (`@type {MdastPluginDefinition}`), `npm test` kontrolu typů pouští, a po každém pushi se podívej, jestli kontroly prošly (interaktivita-v1, K0).
- Desktop Commander (`write_file`) zapíše escape `\u00a0` v obsahu jako skutečnou nezlomitelnou mezeru. Po zápisu ji v testech a TypeScriptu vrať na escape (`grep -c $'\xc2\xa0'`, Python `replace`), jinak ji další úprava změní na obyčejnou mezeru (interaktivita-v1, K2).
- Restartovaný `npm run dev` vracel 500 na každé stránce (`kamDal` undefined, „perex chybí“): stará mezipaměť obsahu bez výchozích hodnot schématu. Pomohlo `npm run dev -- --force`; sestavení (`npm run build`) tím netrpí (interaktivita-v2, K1).
- Vestavěný prohlížeč ve skrytém panelu aplikace nekreslí snímky (`requestAnimationFrame` stojí), takže přechod mezi stránkami v něm po 4 s odpadne a nic neříká o webu. Přechod listu a let fotky ověřuj ve viditelném okně Chromu: `node scripts/overeni-prechodu.mjs` (Playwright s `headless: false`; design-v2, K3 dodatek).
- Ověření VoiceOverem potřebuje autora u Macu: zapnout čtečku a její ovládání AppleScriptem je nastavení přístupnosti, které Claude sám měnit nesmí; naplánuj ho jako krok s autorem (design-v2, O).
