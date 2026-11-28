# Provedená zadání větve uklid-v1

Zadání kroků v pořadí, jak proběhly. Plán větve je v `docs/plany/uklid-v1.md`.

## Zadání S1 (provedeno 28. 11. 2026)

Model **Fable 5.2 · high**, v novém chatu projektu Atlas filozofie s Desktop Commanderem na Macu.

```text
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok S1 větve uklid-v1: seznam pravidel před úklidem a skilly atlas-cesta a atlas-psani do 8 kB s referencemi.

0. git switch uklid-v1 a git status (čisté kromě nesledované složky Claude outputs/). Přečti CLAUDE.md a v docs/plany/uklid-v1.md oddíly Co platí, S1 a Co rozhodnout (prázdná odpověď znamená souhlas s doporučením). Celé čti jen skills/atlas-cesta/SKILL.md a skills/atlas-psani/SKILL.md; v docs/plany/po-auditu.md jen Katalog aktivit a Pravidla pestrosti; v docs/revize/audit-2026-11-12.md jen nález 5. docs/pouceni.md, ostatní skilly a archiv nečti. Skilly ber z repozitáře, ne z účtu.
1. Seznam pravidel před: napiš scripts/pravidla.mjs podle plánu (S1, první odrážka) a ulož docs/revize/uklid-v1-pravidla-pred.tsv. Ověř, že --porovnej na nezměněném repozitáři nehlásí nic. Commit.
2. atlas-cesta: přesuň oddíly do skills/atlas-cesta/references/ podle plánu, doslova. Ve SKILL.md nech úvod, Postup s odkazy (cesta v repozitáři a kdy kterou referenci číst), krok výběru aktivit a kontroly pestrosti, odkaz na skills/atlas-obdobi/references/kontrola-kurikula.md (vznikne v S2) a Kdy je hotovo. aktivity.md poskládej z Katalogu aktivit a Pravidel pestrosti doslova. wc -c SKILL.md nejvýš 8000.
3. atlas-psani: totéž podle plánu; pravidlo rytmu vět podle nálezu 5 auditu krátce ve SKILL.md a jako řádek v Rychlé kontrole.
4. Kontrola: wc -c obou SKILL.md; každý odkaz vede na existující soubor; node scripts/pravidla.mjs --porovnej docs/revize/uklid-v1-pravidla-pred.tsv nehlásí nic kromě toho, co zapíšeš do Po S1 se zdůvodněním; git diff main --stat -- src public je prázdný. npm test pouštět netřeba, mění se jen skills/, docs/ a scripts/.
5. Do plánu Po S1 (co se přesunulo kam, velikosti před a po, nad čím jsi váhal, co by šlo jinak) a plné zadání S2 s modelem a úsilím; stav v docs/plan-vetve.md. Commit česky. V Projektu Claude nahraj docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic, do účtu nic.

Pak se zastav a napiš mi, co se přesunulo kam, kde jsi váhal, otázky (jestli nějaké jsou) a celý prompt kroku S2 s modelem a úsilím.
```
