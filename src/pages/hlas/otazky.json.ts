// Otázky pro hlasování telefonem: /hlas/otazky.json. Služba posílá telefonu jen id prvku, text si telefon najde tady.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { OtazkaHlasu } from '../../components/hlas/Hlas.svelte';

export const GET: APIRoute = async () => {
  const otazky: Record<string, OtazkaHlasu> = {};
  for (const h of await getCollection('hodiny')) {
    for (const p of h.data.prvky) if (p.druh === 'hlasovani') otazky[p.id] = { otazka: p.otazka, moznosti: p.moznosti, obdobi: h.data.obdobi };
  }
  return new Response(JSON.stringify(otazky), { headers: { 'Content-Type': 'application/json' } });
};
