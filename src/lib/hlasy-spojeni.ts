// Spojení se službou pro hlasování telefonem: jedna adresa, WebSocket, který se po výpadku sám vrátí
// (telefon zhasne, wifi vypadne). Pravidla místnosti jsou v src/lib/hlasovani.ts, služba v sluzba/.
import { ctiKod, KONEC, NENI, type OdKlienta, type OdSluzby } from './hlasovani';

/** Adresa služby (nasazení: sluzba/README.md). PUBLIC_HLASY při sestavení ji přepíše; prázdná hlasování telefonem schová. */
export const SLUZBA: string = import.meta.env.PUBLIC_HLASY ?? 'https://agora-hlasy.atlas-agora.workers.dev';

export type StavSpojeni = 'pripojuju' | 'pripojeno' | 'konec' | 'neni';
export interface Spojeni { posli(z: OdKlienta): void; zavri(): void }

const PAUZY = [500, 1000, 2000, 4000, 8000];
const PULS = 30_000;

export function spoj(kod: string, uvod: OdKlienta, zprava: (z: OdSluzby) => void, stav: (s: StavSpojeni) => void): Spojeni {
  let ws: WebSocket | null = null;
  let pokus = 0;
  let pryc = false;
  let cekani: ReturnType<typeof setTimeout> | undefined;
  let odpoved = true;

  function pripoj() {
    clearTimeout(cekani);
    if (pryc) return;
    stav('pripojuju');
    const s = new WebSocket(`${SLUZBA.replace(/^http/, 'ws')}/mistnost/${kod}`);
    ws = s;
    odpoved = true;
    s.onopen = () => s.send(JSON.stringify(uvod));
    s.onmessage = (e) => {
      if (s !== ws) return;
      odpoved = true;
      if (e.data === 'o') return;
      pokus = 0;
      stav('pripojeno');
      try { zprava(JSON.parse(e.data)); } catch { /* cizí zpráva */ }
    };
    s.onclose = (e) => {
      if (s !== ws || pryc) return;
      ws = null;
      if (e.code === KONEC || e.code === NENI) { ukonci(); stav(e.code === KONEC ? 'konec' : 'neni'); return; }
      stav('pripojuju');
      cekani = setTimeout(pripoj, PAUZY[Math.min(pokus++, PAUZY.length - 1)]);
    };
  }
  // Mrtvé spojení (telefon přešel z wifi na data) prohlížeč sám nemusí poznat: bez odpovědi na puls ho zavřeme.
  const puls = setInterval(() => {
    if (ws?.readyState !== WebSocket.OPEN) return;
    if (!odpoved) { const s = ws; ws = null; s.close(); pripoj(); return; }
    odpoved = false;
    ws.send('p');
  }, PULS);
  const vidno = () => { if (document.visibilityState === 'visible' && !ws) pripoj(); };
  document.addEventListener('visibilitychange', vidno);

  function ukonci() {
    pryc = true;
    clearTimeout(cekani);
    clearInterval(puls);
    document.removeEventListener('visibilitychange', vidno);
  }
  pripoj();
  return {
    posli: (z) => { if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(z)); },
    zavri: () => { const s = ws; ukonci(); ws = null; s?.close(); },
  };
}

/** Založí místnost; vrátí její kód a klíč, který má jen plátno. */
export async function zalozMistnost(): Promise<{ kod: string; klic: string }> {
  const r = await fetch(`${SLUZBA}/mistnost`, { method: 'POST', signal: AbortSignal.timeout(10_000) });
  if (!r.ok) throw new Error(String(r.status));
  const x = await r.json() as { kod?: unknown; klic?: unknown };
  const kod = typeof x.kod === 'string' ? ctiKod(x.kod) : null;
  if (!kod || typeof x.klic !== 'string') throw new Error('odpověď služby');
  return { kod, klic: x.klic };
}
