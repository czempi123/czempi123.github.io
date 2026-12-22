# Celek 15: provedená zadání, druhá část

Pokračování `docs/plany/celek-15-zadani.md` (ten by s dalším zadáním přesáhl 35 kB).

## Zadání O

Opus 5.5 · high se skilly `atlas-komponenta` a `atlas-psani`. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas).

```text
Pracuješ v repozitáři atlas na mém Macu, ve worktree /Users/vojtechczempka/Atlas/.claude/worktrees/celek-15 (větev celek-15). Hlavní kopie a ostatní worktree patří jiným krokům: na ně nesahej a nikdy nespouštěj git worktree prune. Vzdálené souborové nástroje pod .claude/ nezapisují: piš přes device_bash, git, npm a testy přes Desktop Commander (zsh na Macu). Úkol: krok O celku 15, opravy po revizi. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. git status bez necommitnutých změn (složka Claude outputs je mimo git). Přečti v docs/plany/celek-15.md tabulku kroků, Po R a Co rozhodnout po R (obojí autor schválil 22. 12. 2026 podle doporučení) a celý záznam docs/revize/celek-15-2026-12-22.md. Skilly atlas-komponenta a atlas-psani.
1. Nález 1 (schváleno): svědectví „Otec“ do Poroty místo Zikmunda (zůstane 8 svědectví, porota.spec.ts) a zastánce odpovědi „Podepíšu“ v kroku 8 (bez pole osoby, v datech není). Znění je v revizi. Pramen (Novotný č. 137, Workman a Pope 1904, s. 237–241) doplň do docs/podklady/celek-15.md a src/data/zdroje.yaml. Ověř, že se po odchodu Zikmunda nikde neodkazuje na jeho svědectví.
2. Nález 2 (schváleno, znění v revizi): Tvoje prohlášení a otázka závěru v kroku 8. Zkontroluj, jak závěr vypadá v deníku a v Tvoje středověk.
3. Nález 3: v deníku ukaž u Sporu i jeho otázku (src/components/denik/_katalog-obdobi.ts; týká se Tvoje antika, Tvoje středověk i Moje filozofie). Snímek 390 px před a po.
4. Nález 4: kvíz Co ti zůstalo? vezme u hlasu s citátem důvod z myšlenky (src/lib/herna/zustalo-data.ts). Projdi výpis pro antiku i středověk (npx vite-node scripts/zustalo-vypis.ts).
5. Ikony tablets (Anselm), straw (Tomáš) a razor (Ockham), schválené 13. 12. 2026: dokresli podle docs/podklady/atributy.md, dej atributy do lide.yaml a osoby vyřaď z src/lib/cekajici.ts. Věta proc nesmí opakovat atribut. Snímek ve světlém i tmavém režimu.
6. Moje připomínky k celku, pokud jsem nějaké napsal: zapracuj podle docs/styl.md. Před změnou textu grep v tests/ a test uprav v tomtéž commitu.
7. Poučení zapiš do referencí skillů a do docs/pouceni/ (rozcestník docs/pouceni.md): deník ukazuje ze Sporu první argument, musí to být důvod, ve kterém se myslitel liší; text Strany v posledním kroku jmenuje případ (ne „jí“, „uprostřed“, „z videa“), protože ho student čte i v deníku; datum listu a datum události ověřuj každé zvlášť; u soudu a sporu hledej v rešerši i hlas protistrany, který radí ustoupit; závěr cesty nesmí počítat s jednou z odpovědí; věta kdo v lide.yaml stojí na první obrazovce; u výzvy Zkus to žít zkontroluj, kdo mluví; prvek s container-type inline-size ve flexu potřebuje šířku, jinak se smrskne na nulu.
8. npm run build a celé npm test: astro check a sestavení nikdy zároveň; Playwright na dvě poloviny souběžně (--shard=1/2 a 2/2, --workers=2, každá svůj volný PW_PORT přes lsof a svůj --output, PW_BEZ_BUILDU=1), spuštěné odpojeně (nohup zsh skript &). Průběžně hlas stav. Po pádu pouštěj znovu jen to, co spadlo. Známé: snimky.spec.ts video-390-den (1 px, jen Mac); občas kolísají minuta.spec.ts, herna-k4.spec.ts:230 a spor-reflexe.spec.ts:77, při opakování procházejí.
9. Do plánu Po O, tabulka kroků: O hotovo s datem, Zadání O k provedeným zadáním, Po R do záznamů po krocích (když by soubor přesáhl 35 kB, založ druhý) a hotové zadání Uzavření (Opus 5.5 · medium; sloučení do hlavní větve a push jen s mým výslovným souhlasem). Commit v celek-15, česky a stručně. Na GitHub nic neposílej.
10. Pak se zastav a napiš mi krátce, co jsi opravil a co nevyšlo, případná rozhodnutí jako kartičky (krátký kontext, 2 až 4 možnosti s důsledkem, doporučení) a hotové zadání Uzavření s modelem a úsilím.
```
