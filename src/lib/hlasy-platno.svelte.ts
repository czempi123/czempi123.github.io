// Místnost pro hlasování telefonem na straně plátna. Jedna pro celou hodinu: druhé hlasování jde do stejných telefonů.
// Všechny prvky stránky sdílejí jeden stav; kód a klíč drží karta prohlížeče (sessionStorage), takže vydrží přechod
// na další zastavení i znovunačtení.
import { spoj, zalozMistnost, type Spojeni, type StavSpojeni } from './hlasy-spojeni';
import type { ProPlatno } from './hlasovani';
import { nactiStav, smazStav, ulozStav } from './trida-stav';

const KLIC = 'mistnost';
type Udaje = { kod: string; klic: string };
const jsouUdaje = (x: unknown): x is Udaje => !!x && typeof (x as Udaje).kod === 'string' && typeof (x as Udaje).klic === 'string';

export const platno = $state<{ kod: string | null; stav: StavSpojeni | null; trida: ProPlatno | null; chyba: boolean }>({ kod: null, stav: null, trida: null, chyba: false });

let spojeni: Spojeni | null = null;
let fronta: { prvek: string; moznosti: string[] } | null = null;

function pripoj(u: Udaje) {
  platno.kod = u.kod;
  spojeni = spoj(u.kod, { t: 'ucitel', klic: u.klic }, (z) => {
    if (z.t !== 'trida') return;
    platno.trida = z;
    if (fronta) { const f = fronta; fronta = null; spojeni?.posli({ t: 'otevri', ...f }); }
  }, (s) => {
    platno.stav = s;
    if (s !== 'konec' && s !== 'neni') return;
    spojeni = null;
    platno.kod = null;
    platno.trida = null;
    smazStav(KLIC);
    // Místnost z minulé hodiny mezitím vypršela: hlasování, které učitel právě pustil, dostane novou.
    if (fronta) { const f = fronta; void otevriHlasovani(f.prvek, f.moznosti); }
  });
}

/** Po načtení stránky se vrátí do rozběhnuté místnosti; bez ní se nikam nepřipojuje. */
export function vratSe() {
  if (spojeni) return;
  const u = nactiStav(KLIC, jsouUdaje);
  if (u) pripoj(u);
}

export async function otevriHlasovani(prvek: string, moznosti: string[]) {
  platno.chyba = false;
  if (spojeni && platno.stav === 'pripojeno') { spojeni.posli({ t: 'otevri', prvek, moznosti }); return; }
  fronta = { prvek, moznosti };
  if (spojeni) return;
  try {
    const u = await zalozMistnost();
    ulozStav(KLIC, u);
    pripoj(u);
  } catch {
    fronta = null;
    platno.chyba = true;
  }
}
export const zavriHlasovani = () => spojeni?.posli({ t: 'zavri' });
