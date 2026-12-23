// Sdílený podklad mini mapy (src/lib/podklad-sdileny.ts): obrys pobřeží s id „p“, řeky „r1“ až „r3“ podle velikosti
// a jezera „j“ (src/lib/vodstvo.ts), všechno bez barev, ty dává
// <use> v MiniMapa.astro a v CestaKnihy.svelte (vlastnosti se do klonu dědí).
import type { APIRoute, GetStaticPaths } from 'astro';
import { podklad, type Vyrez } from '../../lib/mapa';
import { vodstvoVyrezu } from '../../lib/vodstvo';
import { sdileneVyrezy } from '../../lib/podklad-sdileny';
import { vyrezyCestKnihy } from '../../lib/cesta-knihy-mapa';

// Mini mapy osob a výřezy bloků Cesta knihy (podle zastávek); stejný klíč znamená stejný obrys.
export const getStaticPaths: GetStaticPaths = async () => {
  const vse = new Map([...sdileneVyrezy(), ...(await vyrezyCestKnihy())]);
  return [...vse].map(([klic, v]) => ({ params: { klic }, props: { v } }));
};

export const GET: APIRoute = ({ props }) => {
  const v = props.v as Vyrez;
  const { reky, jezera } = vodstvoVyrezu(v);
  const voda = [...reky.map((d, i) => [`r${i + 1}`, d]), ['j', jezera]].filter(([, d]) => d).map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v.sirka} ${v.vyska}"><path id="p" d="${podklad(v).pevnina}"/>${voda}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
