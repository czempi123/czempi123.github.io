// Katalog zastavení pro přípravu hodiny: /hodina/katalog.json. Skládá se při sestavení (src/lib/katalog-atlasu.ts);
// skladatel hodiny i stránka hodiny si ho stáhnou. Po sestavení ověří kotvy proti dist/ skript scripts/hodiny-katalog.mjs.
import type { APIRoute } from 'astro';
import { katalogAtlasu } from '../../lib/katalog-atlasu';
import { VERZE_HODINY } from '../../lib/hodiny';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ verze: VERZE_HODINY, zastaveni: await katalogAtlasu() }), { headers: { 'Content-Type': 'application/json' } });
