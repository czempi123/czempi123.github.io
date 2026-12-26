# Služba pro hlasování telefonem

Web atlasu je statický a hlasy z telefonů přijmout neumí. Přijímá je tahle malá služba na Cloudflare (Worker a Durable Object, tarif Free). Pravidla místnosti jsou v `src/lib/hlasovani.ts`, web s ní mluví přes `src/lib/hlasy-spojeni.ts`.

## Co ukládá

- Kód místnosti, tajný klíč plátna, id běžící otázky a jejích možností.
- U hlasu id možnosti a náhodnou značku telefonu, aby jeden telefon neměl dva hlasy. Plátno ji nedostane.
- Nová otázka smaže hlasy té předchozí. Celá místnost zmizí po čtyřech hodinách.
- Data místnosti drží Cloudflare v EU (`jurisdiction('eu')`). Jméno, účet ani text od studenta služba nezná. Adresu IP vidí Cloudflare jako každý provozovatel spojení; služba ji nečte a záznamy má vypnuté.

## Zkouška na počítači

```
cd sluzba && npx wrangler@4 dev --port 8791 --var MISTNE:1 --var WEBY:http://localhost:4391
node sluzba/zkouska.mjs http://localhost:8791 http://localhost:4391
PUBLIC_HLASY=http://localhost:8791 npm run build
HLASY_ZIVE=1 PW_PORT=4391 PW_BEZ_BUILDU=1 npx playwright test tests/e2e/hlas.spec.ts
```

`MISTNE` vypne omezení na EU, které místní běh neumí. Na Cloudflare se nenastavuje.

## Nasazení

```
cd sluzba && npx wrangler@4 login && npx wrangler@4 deploy
```

Adresu, kterou příkaz vypíše, zapiš do `SLUZBA` v `src/lib/hlasy-spojeni.ts`. Pak pusť `zkouska.mjs` proti ní s webem `https://czempi123.github.io`.

Tarif Free má denní limit požadavků a po jeho vyčerpání služba do půlnoci UTC odmítá. Nic neúčtuje. Atlas pak nabídne hlasování rukama.
