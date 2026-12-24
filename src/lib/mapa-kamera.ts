// Kamera Mapy a času: mapa leží pod celou plochou nástroje a karta člověka, řeka životů a výprava jsou papíry nad ní.
// Tady je logika bez DOM: výchozí pohled na období ve volné části mapy, přiblížení kolem bodu, meze posunu,
// posun, který dostane bod do volné části, a štítky lidí mimo výřez podél okraje. Ostrov: src/components/mapa/Mapa.svelte.
import type { Obdelnik } from './mapa-listky';

/** Levý horní roh plochy v jednotkách podkladu a počet px na jednotku. */
export interface Kamera { x: number; y: number; s: number }
/** Volná část mapy v px plochy (bez karty vpravo a bez osy dole). */
export interface Volno { x: number; y: number; w: number; h: number }
interface Rozmer { sirka: number; vyska: number; rezerva?: [number, number] }

/** O kolik smí výchozí pohled oříznout výřez období, aby ve volné části nezbýval prázdný pruh. */
const ORIZ = { notebook: 1.22, telefon: 1.06 };
/** Nejmenší a největší přiblížení proti výchozímu pohledu. */
export const MEZE_PRIBLIZENI = { min: 0.85, max: 6 };

export function vychoziPohled(p: Rozmer, v: Volno, telefon: boolean): Kamera {
  const [a, b] = [v.w / p.sirka, v.h / p.vyska];
  const s = Math.min(Math.max(a, b), Math.min(a, b) * ORIZ[telefon ? 'telefon' : 'notebook']);
  return { s, x: p.sirka / 2 - (v.x + v.w / 2) / s, y: p.vyska / 2 - (v.y + v.h / 2) / s };
}

const mez = (x: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, x)));

/** Přiblížení v mezích a volná část jen nad nakresleným podkladem (výřez období a jeho rezerva). */
export function omezKameru(k: Kamera, p: Rozmer, v: Volno, telefon: boolean): Kamera {
  const doma = vychoziPohled(p, v, telefon).s;
  const s = mez(k.s, doma * MEZE_PRIBLIZENI.min, doma * MEZE_PRIBLIZENI.max);
  const [rx, ry] = p.rezerva ?? [0, 0];
  return {
    s,
    x: mez(k.x, -rx - v.x / s, p.sirka + rx - (v.x + v.w) / s),
    y: mez(k.y, -ry - v.y / s, p.vyska + ry - (v.y + v.h) / s),
  };
}

/** Přiblíží `krat`násobně tak, aby bod plochy (px, py) zůstal na místě. */
export function pribliz(k: Kamera, krat: number, px: number, py: number): Kamera {
  const s = k.s * krat;
  return { s, x: k.x + px / k.s - px / s, y: k.y + py / k.s - py / s };
}

/** Nejmenší posun, po kterém bod podkladu leží ve volné části aspoň `okraj` px od kraje. */
export function dostanDoVolna(k: Kamera, bod: [number, number], v: Volno, okraj: [number, number]): Kamera {
  const px = (bod[0] - k.x) * k.s;
  const py = (bod[1] - k.y) * k.s;
  const nx = mez(px, v.x + okraj[0], v.x + v.w - okraj[0]);
  const ny = mez(py, v.y + okraj[1], v.y + v.h - okraj[1]);
  return { s: k.s, x: k.x + (px - nx) / k.s, y: k.y + (py - ny) / k.s };
}

/** Kolik volné části má zabrat život člověka a pod kolik je tak nahloučený, že se k němu mapa přiblíží. */
const ZIVOT = { cil: 0.58, malo: 0.36, krat: 4.5 };
/**
 * Pohled na vybraného člověka: když by jeho místa ležela při výchozím pohledu na sobě (Hus mezi Prahou a Kostnicí),
 * přiblíží mapu tak, aby byl celý jeho život vidět rozložený. Jinak vrací undefined a mapa zůstane, jak je.
 */
export function pohledNaZivot(body: [number, number][], p: Rozmer, v: Volno, telefon: boolean): Kamera | undefined {
  if (body.length < 2) return undefined;
  const [xs, ys] = [body.map((b) => b[0]), body.map((b) => b[1])];
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const doma = vychoziPohled(p, v, telefon).s;
  const zabira = Math.max(((x1 - x0) * doma) / v.w, ((y1 - y0) * doma) / v.h);
  if (zabira < 1e-3 || zabira >= ZIVOT.malo) return undefined;
  const s = doma * Math.min(ZIVOT.krat, ZIVOT.cil / zabira);
  return omezKameru({ s, x: (x0 + x1) / 2 - (v.x + v.w / 2) / s, y: (y0 + y1) / 2 - (v.y + v.h / 2) / s }, p, v, telefon);
}

const protina = (a: Obdelnik, b: Obdelnik) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

/** Jak zblízka vyprávění období ukazuje jedno místo a kolik volné části smí zabrat dvojice míst. */
const PRIBEH = { krat: 1.7, cil: 0.6 };
/**
 * Pohled na scénu vyprávění: jedno místo zblízka uprostřed volné části, dvě místa (odkud čára vede a kam) obě
 * najednou, nejvýš stejně zblízka. Lísteček potřebuje kolem místa prostor, proto dvojice nesmí vyplnit celou plochu.
 */
export function pohledNaBody(body: [number, number][], p: Rozmer, v: Volno, telefon: boolean): Kamera {
  const doma = vychoziPohled(p, v, telefon).s;
  const [xs, ys] = [body.map((b) => b[0]), body.map((b) => b[1])];
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const vejde = Math.min((v.w * PRIBEH.cil) / Math.max(1, x1 - x0), (v.h * PRIBEH.cil) / Math.max(1, y1 - y0));
  const s = Math.max(doma * MEZE_PRIBLIZENI.min, Math.min(doma * PRIBEH.krat, vejde));
  return { s, x: (x0 + x1) / 2 - (v.x + v.w / 2) / s, y: (y0 + y1) / 2 - (v.y + v.h / 2) / s };
}

export interface StitekKraje { id: string; x: number; y: number; w: number; h: number }
/**
 * Štítky lidí mimo výřez: každý na okraji volné části ve směru svého místa. Když tam stojí jiný štítek nebo ovládání,
 * poodejde podél okraje na nejbližší volné místo. Vrací střed štítku a úhel šipky ke skutečnému místu.
 */
export function rozmistiKraje(stitky: StitekKraje[], v: Volno, prekazky: Obdelnik[], okraj = 10): Map<string, { x: number; y: number; uhel: number; box: Obdelnik }> {
  const out = new Map<string, { x: number; y: number; uhel: number; box: Obdelnik }>();
  const obsazeno = [...prekazky];
  const [cx, cy] = [v.x + v.w / 2, v.y + v.h / 2];
  for (const z of stitky) {
    const mx = Math.max(1, v.w / 2 - okraj - z.w / 2);
    const my = Math.max(1, v.h / 2 - okraj - z.h / 2);
    const [dx, dy] = [z.x - cx, z.y - cy];
    const t = Math.min(mx / Math.max(1e-6, Math.abs(dx)), my / Math.max(1e-6, Math.abs(dy)));
    // Obvod jako jedna čára: poloha 0 až obvod, začíná vlevo nahoře po směru hodinových ručiček.
    const [w, h] = [2 * mx, 2 * my];
    const obvod = 2 * (w + h);
    const bod = (o: number): [number, number] => {
      const q = ((o % obvod) + obvod) % obvod;
      if (q <= w) return [q - mx, -my];
      if (q <= w + h) return [mx, q - w - my];
      if (q <= 2 * w + h) return [mx - (q - w - h), my];
      return [-mx, my - (q - 2 * w - h)];
    };
    const [ex, ey] = [dx * t, dy * t];
    const start = Math.abs(ey + my) < 0.5 ? ex + mx : Math.abs(ex - mx) < 0.5 ? w + ey + my : Math.abs(ey - my) < 0.5 ? w + h + mx - ex : 2 * w + h + my - ey;
    let nej: [number, number] = bod(start);
    let volne = false;
    const box = ([x, y]: [number, number]): Obdelnik => [cx + x - z.w / 2, cy + y - z.h / 2, cx + x + z.w / 2, cy + y + z.h / 2];
    for (let krok = 0; krok <= obvod / 2 && !volne; krok += 8) {
      for (const smer of krok ? [1, -1] : [1]) {
        const b = bod(start + smer * krok);
        const r = box(b);
        if (!obsazeno.some((o) => protina([r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4], o))) { nej = b; volne = true; break; }
      }
    }
    const r = box(nej);
    obsazeno.push(r);
    const [x, y] = [cx + nej[0], cy + nej[1]];
    out.set(z.id, { x, y, box: r, uhel: (Math.atan2(z.y - y, z.x - x) * 180) / Math.PI });
  }
  return out;
}

/** Rozvinutý lísteček u bodu plochy: na kterou stranu se otevírá a kolik má místa. */
export interface Rozvinuti { doleva: boolean; nahoru: boolean; w: number; h: number }

/**
 * Kam rozvinout lísteček široký `w` z bodu (x, y): ze čtyř směrů ten, kde je do kraje volné části nebo do ovládání
 * nejvíc výšky. Stejně dobrý směr dolů má přednost (název zůstane nahoře). `smer` drží směr, který už je zvolený.
 */
export function rozvinListek(bod: [number, number], w: number, v: Volno, prekazky: Obdelnik[], smer?: { doleva: boolean; nahoru: boolean }, potreba = 340): Rozvinuti {
  const [x, y] = bod;
  // Místo leží 9 px od rohu lístečku (SPENDLIK v mapa-listky.ts).
  const presah = -9;
  let nej: Rozvinuti = { doleva: false, nahoru: false, w: 0, h: -1 };
  let nejBody = -Infinity;
  for (const nahoru of smer ? [smer.nahoru] : [false, true]) {
    for (const doleva of smer ? [smer.doleva] : [false, true]) {
      const misto = (doleva ? x + presah - v.x : v.x + v.w - x + presah) - 8;
      const sirka = Math.min(w, misto);
      const [a, b] = doleva ? [x + presah - sirka, x + presah] : [x - presah, x - presah + sirka];
      let h = (nahoru ? y + presah - v.y : v.y + v.h - y + presah) - 8;
      for (const o of prekazky) {
        if (o[0] >= b || o[2] <= a) continue;
        if (nahoru ? o[1] < y + presah : o[3] > y - presah) h = Math.min(h, nahoru ? y + presah - o[3] : o[1] - y + presah);
      }
      h = Math.max(0, h);
      const body = Math.min(h, potreba) - Math.max(0, w - sirka) * 2;
      if (body > nejBody + 0.5) [nej, nejBody] = [{ doleva, nahoru, w: sirka, h }, body];
    }
  }
  return nej;
}

/** Nejbližší místo ve volné části, kam bod posunout, aby se u něj lísteček `w` × `h` rozvinul celý (jinak co nejvíc); radši dolů, ať je název nahoře. */
export function mistoKRozvinuti(bod: [number, number], w: number, h: number, v: Volno, prekazky: Obdelnik[]): { bod: [number, number]; smer: Rozvinuti } {
  const okraj = Math.min(40, v.w / 8, v.h / 8);
  const uvnitr: [number, number] = [mez(bod[0], v.x + okraj, v.x + v.w - okraj), mez(bod[1], v.y + okraj, v.y + v.h - okraj)];
  let nej = { bod: uvnitr, smer: rozvinListek(uvnitr, w, v, prekazky, undefined, h) };
  let nejCena = Infinity;
  const cena = (b: [number, number], s: Rozvinuti) => Math.hypot(b[0] - bod[0], b[1] - bod[1]) + Math.max(0, h - s.h) * 20 + Math.max(0, w - s.w) * 20 + (s.nahoru ? 140 : 0);
  nejCena = cena(nej.bod, nej.smer);
  for (let i = 0; i <= 12; i++) {
    for (let j = 0; j <= 12; j++) {
      const b: [number, number] = [v.x + okraj + ((v.w - 2 * okraj) * i) / 12, v.y + okraj + ((v.h - 2 * okraj) * j) / 12];
      const s = rozvinListek(b, w, v, prekazky, undefined, h);
      const c = cena(b, s);
      if (c < nejCena) [nej, nejCena] = [{ bod: b, smer: s }, c];
    }
  }
  return nej;
}
