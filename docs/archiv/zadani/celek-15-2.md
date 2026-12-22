# Celek 15: provedená zadání, druhá část

Pokračování `docs/archiv/zadani/celek-15.md` (ten by s dalším zadáním přesáhl 35 kB).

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

## Zadání Uzavření

Opus 5.5 · medium. Pusť jako nové vlákno v projektu Atlas filozofie (složka /Users/vojtechczempka/Atlas), až celek schválíš. Sloučení a push jdou jen s tvým výslovným souhlasem v bodě 1.

```text
Uzavření větve celek-15 (celek 15 „Smím neposlechnout, když mi to zakazuje svědomí?“, poslední celek středověku). Slučuje se v hlavní kopii /Users/vojtechczempka/Atlas (má být na main); worktree celek-15 jen čti. Jiné worktree neměň, git worktree prune nespouštěj. Git, npm a testy přes Desktop Commander. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit). Archiv nečti.

0. V hlavní kopii git status a git branch --show-current (nesledované soubory a „Claude outputs/“ nech být; když tam pracuje jiné vlákno nebo kopie není na main, zastav se a napiš mi), ve worktree celek-15 git status bez necommitnutých změn. Přečti v docs/plany/celek-15.md tabulku kroků a Po O. Zjisti, co v main od Sloučení 2 přibylo (git log celek-15..main --oneline; čekám rozdělení testů na GitHubu, opravu snímku videa a referenční snímky pro Linux). Bez mého souhlasu v bodě 1 nic neslučuj a nic neposílej na GitHub; jen se mě zeptej kartičkou.
1. Když jsem celek schválil: v hlavní kopii git merge --no-ff celek-15 s českou zprávou (konflikty ve výčtech bloků a dat: ponechat obojí), npm run build a celé npm test: astro check a sestavení nikdy zároveň, Playwright na dvě poloviny souběžně (--shard=1/2 a 2/2, --workers=2, každá svůj volný PW_PORT přes lsof a svůj --output, PW_BEZ_BUILDU=1), spuštěné odpojeně (nohup zsh skript &), průběžně hlas stav; po pádu znovu jen to, co spadlo. Občas kolísají minuta.spec.ts, herna-k4.spec.ts:230 a spor-reflexe.spec.ts:77, při opakování procházejí. Pak git push origin main a ověř přes curl api.github.com/repos/czempi123/czempi123.github.io/actions/runs, že kontroly i Pages doběhly (když na GitHubu padají jen snímky *-linux.png, obnov je workflow snimky-linux.yml), a že se načte https://czempi123.github.io/cesta/smim-neposlechnout-kdyz-mi-to-zakazuje-svedomi/, /osobnost/hus/, /osobnost/abelard-a-heloisa/, /smer/scholastika/ a /denik/stredovek/.
2. Změny ve skills/ z větve (git diff main~1..main --stat -- skills/) předej koordinátorovi k návrhu do účtu nástrojem propose_skills (vlákno ho nemá), každý skill zvlášť.
3. Plán docs/plany/celek-15.md, celek-15-po-krocich.md a celek-15-po-krocich-2.md přesuň do docs/archiv/plany/, celek-15-zadani.md a celek-15-zadani-2.md i s tímhle zadáním do docs/archiv/zadani/ a záznam revize docs/revize/celek-15-2026-12-22.md do docs/archiv/revize/; podklady zůstanou. V docs/plan-vetve.md, docs/plan.md a docs/plany/stredovek.md zapiš celek 15 jako hotový a středověk jako období se všemi pěti cestami; na řadě je větev medailonky-stredovek a třetí část větve revize-atlasu (docs/plany/svety.md na jejím worktree), která na sloučení celku 15 čeká. Odkazy na přesunuté soubory oprav (grep). Commit v main, push jen v rámci souhlasu z bodu 1.
4. V Projektu Claude odeber plán celku 15 a nahraj aktualizovaný docs/plan-vetve.md, docs/plan.md a docs/plany/stredovek.md.
5. Pak se zastav a napiš mi krátce, co je sloučené a nasazené, a hotový prompt dalšího kroku s modelem a úsilím. Co jde první, medailonky, nebo nový vzhled, nabídni jako kartičku s doporučením.
```
