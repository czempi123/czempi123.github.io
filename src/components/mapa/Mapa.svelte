<script lang="ts">
  // Mapa Mapy a času (velká mapa, část 3 světů dob): leží pod celou plochou nástroje, karta člověka, řeka životů,
  // osa s rokem a výprava jsou papíry položené nad ní. Volnou část (co nezakrývají) dostává v `volno`.
  // Mapa se posouvá tažením, přibližuje kolečkem, dvěma prsty, dvojím klepnutím, tlačítky i klávesami (šipky, +, −, 0).
  // Lidé, kteří ve zvoleném roce žijí, jsou na přišpendlených lístečcích: jeden lísteček na místo, na něm název
  // a na notebooku i kdo tu je. Klepnutí lísteček rozvine (jména, u potkaných razítko) a ukáže, co tu bylo dřív.
  // Kam se lísteček nevejde, zůstane špendlík: klepnutí mapu přiblíží a místo rozvine. Po přiblížení se ukážou i tichá
  // místa (nikdo z atlasu tu zrovna není) a klepnutí řekne, kdo tu kdy byl.
  // Kdo je mimo volnou část, má štítek se šipkou u okraje. Vybraný člověk má na mapě celou trasu života.
  // Při posunu mapy se rozmístění lístečků nemění (jen jedou s mapou), přepočítá se, až mapa stojí.
  // Kamera a rozmístění bez DOM: src/lib/mapa-kamera.ts, src/lib/mapa-listky.ts.
  import { onMount, onDestroy, untrack, tick } from 'svelte';
  import type { PodkladObdobi } from '../../lib/mapa';
  import type { OsobaV, MistoV, UdalostV } from '../../lib/mapa-vstup';
  import { kdeVRoce, odkudPrisla, vekVRoce, zivotOsoby, poznamkaVRoce, let_ } from '../../lib/cas-mapy';
  import type { Zastavka } from '../../lib/zivot-na-mape';
  import { rok as rokText } from '../../lib/casy';
  import { rozmistiListky, sirkaListku, coTuBylo, kdoTuKdy, razitkoOsoby, SPENDLIK, type Roh, type Obdelnik as Box } from '../../lib/mapa-listky';
  import { vychoziPohled, omezKameru, pribliz, dostanDoVolna, pohledNaZivot, pohledNaBody, rozmistiKraje, rozvinListek, mistoKRozvinuti, type Kamera, type Volno } from '../../lib/mapa-kamera';
  import RazitkoCloveka from '../ui/RazitkoCloveka.svelte';

  interface Props {
    podklad: PodkladObdobi | null;
    lide: OsobaV[];
    /** všichni lidé z atlasu (pro „Tady dřív“ a tichá místa) */
    vsichni: OsobaV[];
    udalosti: UdalostV[];
    stinLide: OsobaV[];
    mista: Map<string, MistoV>;
    rok: number;
    vybrany?: string;
    /** zastávky vybraného člověka: trasa jeho života na mapě */
    zastavky?: Zastavka[];
    stin: boolean;
    potkani: Set<string>;
    telefon: boolean;
    zprava: string | null;
    omezitPohyb: boolean;
    /** co z mapy zakrývají papíry nad ní, v px (karta vpravo, osa s řekou dole) */
    zakryto: { vpravo: number; dole: number };
    /** obdélníky ovládání položeného na mapě (výprava, tlačítka), v px mapy */
    ovladani: Box[];
    onvyber: (id: string) => void;
    /** vybere člověka v daném roce (z tichého místa) */
    onvyberroku: (id: string, rok: number) => void;
    onstin: (zapnout: boolean) => void;
    /** na mapě a v řece jen hlavní postavy */
    jenHlavni: boolean;
    onjenhlavni: (zapnout: boolean) => void;
    /** scéna vyprávění období: koho zvýraznit, kam letět, odkud vede čára a kde už vyprávění bylo */
    pribeh?: { id: string; osoby: string[]; misto?: string; nazev?: string; odkud?: string; odkudKdo?: string; prosle: string[] } | null;
    /** student mapu posunul nebo přiblížil sám */
    onrukou?: () => void;
  }
  let {
    podklad, lide, vsichni, udalosti, stinLide, mista, rok, vybrany, zastavky = [], stin, potkani, telefon, zprava, omezitPohyb,
    zakryto, ovladani, onvyber, onvyberroku, onstin, jenHlavni, onjenhlavni, pribeh = null, onrukou,
  }: Props = $props();

  type Vyrez = { x: number; y: number; w: number; h: number };

  /** Kdo je na mapě v popředí: vybraný člověk, nebo lidé právě vyprávěné scény. */
  const jeVybrany = (o: OsobaV) => o.id === vybrany || !!pribeh?.osoby.includes(o.id);
  const maVybraneho = (z: { lide: OsobaV[] }) => z.lide.some(jeVybrany);

  let plocha: HTMLDivElement | undefined = $state();
  let sirka = $state(0);
  let vyska = $state(0);
  let volno = $derived<Volno>({ x: 0, y: 0, w: Math.max(120, sirka - zakryto.vpravo), h: Math.max(120, vyska - zakryto.dole) });

  // ── Kamera ─────────────────────────────────────────────────────────────────
  let zobrazeny: PodkladObdobi | null = $state(null);
  let odchazejici: PodkladObdobi | null = $state(null);
  let vbOdchazejici: Vyrez | null = $state(null);
  let prechod = $state(0); // 0 = klid, (0,1) = mapa jede do jiného období
  /** kamera právě teď a kamera, pro kterou jsou rozmístěné lístečky (až mapa stojí) */
  let kam = $state<Kamera>({ x: 0, y: 0, s: 1 });
  let stoji = $state<Kamera>({ x: 0, y: 0, s: 1 });
  let hybe = $state(false);
  /** kam kamera právě jede (v klidu totéž co `kam`): další změna navazuje na cíl, ne na půlku cesty */
  let mirim: Kamera = { x: 0, y: 0, s: 1 };
  /** student si mapu posunul nebo přiblížil sám: další změny kolem ji nevracejí na výchozí pohled */
  let rucne = $state(false);
  /** student chtěl celou mapu, i když má někoho vybraného */
  let cela = false;
  let animace = 0;
  let odlozenyKlid: ReturnType<typeof setTimeout> | undefined;

  const vyrez = (k: Kamera): Vyrez => ({ x: k.x, y: k.y, w: sirka / k.s, h: vyska / k.s });
  const kameraZ = (r: Vyrez): Kamera => ({ x: r.x, y: r.y, s: sirka / r.w });
  const doStarych = (r: Vyrez, t: [number, number, number]): Vyrez => ({ x: (r.x - t[1]) / t[0], y: (r.y - t[2]) / t[0], w: r.w / t[0], h: r.h / t[0] });
  const doNovych = (r: Vyrez, t: [number, number, number]): Vyrez => ({ x: r.x * t[0] + t[1], y: r.y * t[0] + t[2], w: r.w * t[0], h: r.h * t[0] });
  const mezi = (a: Vyrez, b: Vyrez, k: number): Vyrez => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k });
  const plynule = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  function postav(k: Kamera) {
    cancelAnimationFrame(animace);
    clearTimeout(odlozenyKlid);
    kam = k;
    mirim = k;
    stoji = k;
    hybe = false;
  }
  function jed(cil: Kamera, delka = 420) {
    if (!zobrazeny || !sirka) return;
    cil = omezKameru(cil, zobrazeny, volno, telefon);
    mirim = cil;
    clearTimeout(odlozenyKlid);
    if (omezitPohyb || (Math.abs(cil.s / kam.s - 1) < 1e-3 && Math.hypot(cil.x - kam.x, cil.y - kam.y) * kam.s < 1)) return postav(cil);
    const [od, kam2] = [vyrez(kam), vyrez(cil)];
    const zacatek = performance.now();
    hybe = true;
    cancelAnimationFrame(animace);
    const krok = (ted: number) => {
      const k = Math.min(1, (ted - zacatek) / delka);
      if (k === 1) return postav(cil);
      kam = kameraZ(mezi(od, kam2, plynule(k)));
      animace = requestAnimationFrame(krok);
    };
    animace = requestAnimationFrame(krok);
  }
  const bodVybraneho = (p: PodkladObdobi): [number, number] | undefined => (mistoVybraneho ? p.mista[mistoVybraneho] : undefined);
  const okrajVyberu = (): [number, number] => [Math.min(telefon ? 70 : 150, volno.w / 3), Math.min(telefon ? 56 : 90, volno.h / 3)];
  /** Výchozí pohled na období; vybraný člověk je vždy ve volné části. */
  function domov(p: PodkladObdobi): Kamera {
    const k = vychoziPohled(p, volno, telefon);
    const b = bodVybraneho(p);
    return omezKameru(b ? dostanDoVolna(k, b, volno, okrajVyberu()) : k, p, volno, telefon);
  }
  /** Pohled po výběru člověka: jeho nahloučený život zblízka, jinak celé období. Celá mapa ho do dalšího výběru vypne. */
  function pohled(p: PodkladObdobi): Kamera {
    if (pribeh) return pohledPribehu(p);
    const k = vybrany && !cela ? pohledNaZivot([...new Set(zastavky.map((z) => z.misto))].flatMap((m) => (p.mista[m] ? [p.mista[m]] : [])), p, volno, telefon) : undefined;
    const b = bodVybraneho(p);
    return k ? omezKameru(b ? dostanDoVolna(k, b, volno, okrajVyberu()) : k, p, volno, telefon) : domov(p);
  }
  /** Pohled na scénu vyprávění: její místo zblízka, i s místem, odkud vede čára; bez místa celé období. */
  function pohledPribehu(p: PodkladObdobi): Kamera {
    const body = [pribeh?.odkud, pribeh?.misto].flatMap((m) => (m && p.mista[m] ? [p.mista[m]] : []));
    return body.length ? omezKameru(pohledNaBody(body, p, volno, telefon), p, volno, telefon) : omezKameru(vychoziPohled(p, volno, telefon), p, volno, telefon);
  }
  // Nová scéna: mapa letí za ní, i když ji předtím student posunul rukou.
  $effect(() => {
    if (!pribeh?.id) return;
    untrack(() => {
      rucne = false;
      otevreny = null;
      if (zobrazeny && !prechod && sirka) jed(pohled(zobrazeny), 1400);
    });
  });
  function celaMapa() {
    if (!zobrazeny) return;
    rucne = false;
    cela = true;
    jed(domov(zobrazeny));
  }

  $effect(() => {
    const novy = podklad;
    if (!novy || !sirka || !vyska) return;
    untrack(() => { if (novy !== zobrazeny) zmenaPodkladu(novy); });
  });
  function zmenaPodkladu(novy: PodkladObdobi) {
    const stary = zobrazeny;
    const t = stary?.prevody[novy.obdobi];
    rucne = false;
    if (!stary || stary.druh !== novy.druh || stary.obdobi === novy.obdobi || omezitPohyb || !t) {
      zobrazeny = novy;
      odchazejici = null;
      prechod = 0;
      postav(pohled(novy));
      return;
    }
    // Plynulý přesun (--d-kamera): starý podklad jede ke svému obrazu nového výřezu, nový ze svého obrazu starého.
    const odStary = vyrez(kam);
    const cil = pohled(novy);
    const doNovy = vyrez(cil);
    const doStary = doStarych(doNovy, t);
    const odNovy = doNovych(odStary, t);
    odchazejici = stary;
    zobrazeny = novy;
    kam = kameraZ(odNovy);
    const zacatek = performance.now();
    cancelAnimationFrame(animace);
    clearTimeout(odlozenyKlid);
    const krok = (ted: number) => {
      const k = Math.min(1, (ted - zacatek) / 700);
      if (k === 1) {
        odchazejici = null;
        prechod = 0;
        return postav(cil);
      }
      const e = plynule(k);
      vbOdchazejici = mezi(odStary, doStary, e);
      kam = kameraZ(mezi(odNovy, doNovy, e));
      prechod = Math.max(0.001, k);
      animace = requestAnimationFrame(krok);
    };
    prechod = 0.001;
    animace = requestAnimationFrame(krok);
  }
  // Změna plochy (okno, otevřená řeka): dokud student mapu neposunul sám, zůstane vidět celé období.
  $effect(() => {
    void [sirka, vyska, volno.h];
    untrack(() => {
      if (!zobrazeny || prechod || !sirka) return;
      if (rucne) jed(kam);
      else jed(pohled(zobrazeny));
    });
  });
  // Nově vybraný člověk: mapa se přiblíží k jeho životu, když je nahloučený; po zavření karty se vrátí k celému období.
  $effect(() => {
    void vybrany;
    untrack(() => {
      cela = false;
      if (!zobrazeny || prechod || !sirka) return;
      if (vybrany) {
        const k = pohled(zobrazeny);
        if (k.s > kam.s * 1.02) { rucne = false; jed(k, 560); }
      } else if (!rucne) jed(pohled(zobrazeny), pribeh ? 1400 : 420);
    });
  });
  // Karta se otevřela nebo vybraný člověk odešel jinam: mapa se posune, jen když ho není vidět.
  let mistoVybraneho = $derived.by(() => {
    const m = vybrany ? lide.find((o) => o.id === vybrany) : undefined;
    return m ? kdeVRoce(m, rok)?.misto : undefined;
  });
  $effect(() => {
    void [mistoVybraneho, volno.w];
    untrack(() => {
      if (!zobrazeny || prechod || !sirka) return;
      if (pribeh) { if (!rucne) jed(pohled(zobrazeny), 1400); return; }
      const b = bodVybraneho(zobrazeny);
      if (b) jed(dostanDoVolna(mirim, b, volno, okrajVyberu()));
    });
  });
  onDestroy(() => {
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(animace);
    clearTimeout(odlozenyKlid);
  });

  // ── Posun a přiblížení rukou ───────────────────────────────────────────────
  const stred = (): [number, number] => [volno.x + volno.w / 2, volno.y + volno.h / 2];
  function zmenPriblizeni(krat: number) {
    onrukou?.();
    rucne = true;
    jed(pribliz(kam, krat, ...stred()), 260);
  }
  function rukou(k: Kamera) {
    if (!zobrazeny || prechod) return;
    onrukou?.();
    cancelAnimationFrame(animace);
    rucne = true;
    hybe = true;
    kam = omezKameru(k, zobrazeny, volno, telefon);
    mirim = kam;
  }
  function dojelo(zaMs = 0) {
    clearTimeout(odlozenyKlid);
    odlozenyKlid = setTimeout(() => postav(kam), zaMs);
  }
  const prsty = new Map<number, [number, number]>();
  let odkud: { kam: Kamera; bod: [number, number]; roztec: number } | null = null;
  let tazeno = false;
  let tahne = $state(false);
  const vPlose = (e: { clientX: number; clientY: number }): [number, number] => {
    const b = plocha!.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top];
  };
  function zacatekTahu() {
    const p = [...prsty.values()];
    if (!p.length) { odkud = null; return; }
    const bod: [number, number] = p.length > 1 ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2] : p[0];
    odkud = { kam: { ...kam }, bod, roztec: p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 };
  }
  function dolu(e: PointerEvent) {
    if (e.button !== 0 || (e.target as Element).closest('button, .listek, .nastroje, .vrstvy')) return;
    if (!prsty.size) tazeno = false;
    prsty.set(e.pointerId, vPlose(e));
    plocha!.setPointerCapture(e.pointerId);
    zacatekTahu();
  }
  function pohyb(e: PointerEvent) {
    if (!odkud || !prsty.has(e.pointerId)) return;
    prsty.set(e.pointerId, vPlose(e));
    const p = [...prsty.values()];
    const bod: [number, number] = p.length > 1 ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2] : p[0];
    const [dx, dy] = [bod[0] - odkud.bod[0], bod[1] - odkud.bod[1]];
    if (!tazeno && p.length < 2 && Math.hypot(dx, dy) < 5) return;
    tazeno = true;
    tahne = true;
    let k = odkud.kam;
    if (p.length > 1 && odkud.roztec) k = pribliz(k, Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / odkud.roztec, ...odkud.bod);
    rukou({ s: k.s, x: k.x - dx / k.s, y: k.y - dy / k.s });
  }
  function nahoru(e: PointerEvent) {
    if (!prsty.delete(e.pointerId)) return;
    zacatekTahu();
    if (prsty.size) return;
    tahne = false;
    if (tazeno) dojelo();
    else otevreny = null;
  }
  function dvojklik(e: MouseEvent) {
    if ((e.target as Element).closest('button, .listek, .nastroje, .vrstvy')) return;
    rucne = true;
    jed(pribliz(kam, 1.9, ...vPlose(e)), 260);
  }
  function kolecko(e: WheelEvent) {
    if ((e.target as Element).closest('.listek__telo, .vrstvy')) return;
    e.preventDefault();
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    rukou(pribliz(kam, Math.exp(-Math.max(-120, Math.min(120, dy)) * (e.ctrlKey ? 0.012 : 0.0022)), ...vPlose(e)));
    dojelo(160);
  }
  function klavesaMapy(e: KeyboardEvent) {
    if (e.target !== e.currentTarget) return;
    const krok = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (krok) {
      rucne = true;
      jed({ s: kam.s, x: kam.x + (krok[0] * 120) / kam.s, y: kam.y + (krok[1] * 120) / kam.s }, 200);
    } else if (e.key === '+' || e.key === '=') zmenPriblizeni(1.5);
    else if (e.key === '-') zmenPriblizeni(1 / 1.5);
    else if (e.key === '0') celaMapa();
    else return;
    e.preventDefault();
  }
  /** Zaletí k místu, přiblíží ho a rozvine (hledání v kartě, špendlík bez lístečku). Vrací false, když na mapě období není. */
  export async function ukazMisto(misto: string, krat = 2.2): Promise<boolean> {
    const b = zobrazeny?.mista[misto];
    if (!zobrazeny || !b) return false;
    const doma = vychoziPohled(zobrazeny, volno, telefon).s;
    const s = Math.max(kam.s, doma * krat);
    rucne = true;
    rozvin(misto, b, stred(), s, 560);
    await tick();
    return true;
  }

  const px = (b: [number, number], k: Kamera): [number, number] => [(b[0] - k.x) * k.s, (b[1] - k.y) * k.s];
  const vbText = (r: Vyrez) => `${r.x.toFixed(1)} ${r.y.toFixed(1)} ${r.w.toFixed(1)} ${r.h.toFixed(1)}`;

  // ── Lidé na mapě: jeden lísteček na místo ─────────────────────────────────
  /** Kdo se na štítku jmenuje první a čí místo dostane štítek dřív: hlavní postavy, pak podle hloubky. */
  const priorita = (o: OsobaV) => (o.hlavni ? -1 : { portret: 0, profil: 1, medailonek: 2 }[o.hloubka]);
  /** Hlavní postavy na jednom místě stojí od nejstarší: žák až za učitelem. */
  const narozeni = (o: OsobaV) => zivotOsoby(o)?.od ?? 0;
  const maHlavni = (z: { lide: OsobaV[] }) => Number(z.lide.some((o) => o.hlavni));
  /** Místo s lidmi: bod v podkladu a poloha na ploše, když mapa stojí. */
  type Misto = { misto: string; bod: [number, number]; x: number; y: number; lide: OsobaV[]; uvnitr: boolean };

  let klid = $derived(!prechod && zobrazeny && sirka > 0);
  const veVolnu = (x: number, y: number) => x > volno.x + 14 && x < volno.x + volno.w - 14 && y > volno.y + 14 && y < volno.y + volno.h - 14;
  let znacky = $derived.by((): Misto[] => {
    if (!zobrazeny) return [];
    const p = zobrazeny;
    const podleMista = new Map<string, OsobaV[]>();
    for (const o of lide) {
      const kde = kdeVRoce(o, rok);
      if (!kde || !p.mista[kde.misto]) continue;
      const s = podleMista.get(kde.misto) ?? [];
      s.push(o);
      podleMista.set(kde.misto, s);
    }
    return [...podleMista].map(([misto, l]) => {
      const bod = p.mista[misto];
      const [x, y] = px(bod, stoji);
      l.sort((a, b) => Number(jeVybrany(b)) - Number(jeVybrany(a)) || (pribeh && jeVybrany(a) ? pribeh.osoby.indexOf(a.id) - pribeh.osoby.indexOf(b.id) : 0) || priorita(a) - priorita(b) || (a.hlavni && b.hlavni ? narozeni(a) - narozeni(b) : 0) || a.jmeno.localeCompare(b.jmeno, 'cs'));
      return { misto, bod, x, y, lide: l, uvnitr: veVolnu(x, y) };
    });
  });
  let uvnitr = $derived(znacky.filter((z) => z.uvnitr));

  // Šířka lístečku změřená jeho písmem; do načtení písma odhad.
  let mereni: CanvasRenderingContext2D | null = null;
  let pismoPripraveno = $state(0);
  onMount(() => {
    mereni = document.createElement('canvas').getContext('2d');
    pismoPripraveno += 1;
    document.fonts?.ready.then(() => (pismoPripraveno += 1));
    plocha?.addEventListener('wheel', kolecko, { passive: false });
    return () => plocha?.removeEventListener('wheel', kolecko);
  });
  function sirkaTextu(text: string, pismo: string, odhad: number) {
    void pismoPripraveno;
    if (!mereni) return text.length * odhad;
    mereni.font = pismo;
    return mereni.measureText(text).width;
  }
  /** Kdo na místě je, na druhý řádek lístečku: jedno nebo dvě jména; kolik jich je celkem, říká číslo na barevném poli štítku. */
  function jmenaMista(vsichniTu: OsobaV[], plny = true): string {
    // Ve vyprávění a u místa s hlavní postavou stojí na štítku jen ti, o které jde; zbytek řekne číslo na poli.
    const vPopredi = vsichniTu.filter((o) => pribeh?.osoby.includes(o.id));
    const hlavni = vsichniTu.filter((o) => o.hlavni);
    const l = vPopredi.length ? vPopredi : hlavni.length ? hlavni : vsichniTu;
    if (!plny && !vPopredi.length) return l[0].jmeno;
    if (vPopredi.length) return vPopredi.map((o) => o.jmeno).join(telefon ? ',\n' : ', ');
    if (l !== vsichniTu) return l.length > 1 && l[0].jmeno.length + l[1].jmeno.length < 22 ? `${l[0].jmeno}, ${l[1].jmeno}` : l[0].jmeno;
    const dve = l.length > 1 && l[0].jmeno.length + l[1].jmeno.length < 22 ? 2 : 1;
    return l.slice(0, dve).map((o) => o.jmeno).join(', ') + (l.length > dve ? '…' : '');
  }
  /** Štítek, který má být vidět první: hlavní postava, ve vyprávění jen lidé scény. */
  const vyrazny = (z: Misto) => (pribeh ? maVybraneho(z) : !!maHlavni(z));
  const velky = (z: Misto) => !telefon && z.lide.length >= 4;
  function rozmer(z: Misto, plny: boolean): { w: number; h: number } {
    const nazev = mista.get(z.misto)?.nazev ?? '';
    if (!mereni) return { w: sirkaListku(nazev, z.lide.length, telefon), h: telefon ? 44 : 36 };
    const v = plny && velky(z);
    if (vyrazny(z)) {
      // Místo hlavní postavy: její jméno velké, město pod ním drobně.
      // Dva lidé jedné scény stojí na telefonu pod sebou, vedle sebe by se štítek nevešel.
      const radky = jmenaMista(z.lide, plny).split('\n');
      const jmeno = Math.max(...radky.map((t) => sirkaTextu(t, `600 ${telefon ? 17 : 19}px Newsreader, serif`, 9.5)));
      const mesto = sirkaTextu(nazev, "500 13px 'Instrument Sans', sans-serif", 7);
      return { w: Math.ceil(Math.max(jmeno, mesto)) + (telefon ? 34 : 40) + 23, h: (telefon ? 44 : 48) + (radky.length - 1) * 19 };
    }
    const hlava = sirkaTextu(nazev, `500 ${v ? 21 : 17}px Newsreader, serif`, 8.5);
    const jmena = plny ? sirkaTextu(jmenaMista(z.lide), "400 13px 'Instrument Sans', sans-serif", 7) : 0;
    // Barevné pole 32 px (velké město 40 px) a odsazení textu.
    return { w: Math.ceil(Math.max(hlava, jmena)) + (v ? 40 : 32) + 23, h: plny ? (v ? 56 : 48) : telefon ? 44 : 34 };
  }

  // ── Štítky lidí mimo volnou část ───────────────────────────────────────────
  let vyskaMeritka = $state(0);
  let sirkaMeritka = $state(0);
  let levyDolni = $derived<Box>([0, volno.h - (telefon ? 52 : 80), (telefon ? 62 : 96) + sirkaMeritka, volno.h]);
  const textKraje = (l: OsobaV[]) => `${l[0].jmeno}${l.length > 1 ? ` +${l.length - 1}` : ''}`;
  let okraj = $derived.by(() => {
    const mimo = znacky.filter((z) => !z.uvnitr).sort((a, b) => Number(maVybraneho(b)) - Number(maVybraneho(a)) || maHlavni(b) - maHlavni(a) || b.lide.length - a.lide.length);
    const kde = rozmistiKraje(
      mimo.map((z) => ({ id: z.misto, x: z.x, y: z.y, w: Math.ceil(sirkaTextu(textKraje(z.lide), "600 14px 'Instrument Sans', sans-serif", 8)) + 54, h: telefon ? 44 : 34 })),
      volno, [...ovladani, levyDolni],
    );
    return mimo.map((z) => ({ ...z, ...kde.get(z.misto)! }));
  });

  // Navazující: zesnulí vybledle (razítko bez obvodu) v místě, kde zemřeli.
  let stiny = $derived.by(() => {
    if (!zobrazeny || !stin) return [];
    const p = zobrazeny;
    return stinLide
      .map((o) => {
        const kde = kdeVRoce(o, zivotOsoby(o)!.do)?.misto;
        const bod = kde ? p.mista[kde] : undefined;
        if (!bod) return null;
        const [x, y] = px(bod, stoji);
        return veVolnu(x, y) ? { o, bod, x, y, dx: 0 } : null;
      })
      .filter((s): s is NonNullable<typeof s> => !!s)
      .map((s, _i, vse) => ({ ...s, dx: vse.slice(0, vse.indexOf(s)).filter((t) => Math.abs(t.x - s.x) < 12 && Math.abs(t.y - s.y) < 12).length }));
  });

  let prekazky = $derived.by((): Box[] => [
    ...ovladani,
    levyDolni,
    ...(pribeh ? [] : okraj.map((z) => z.box)),
    ...stiny.map((s): Box => [s.x - 32 - s.dx * 16, s.y - 32, s.x - 6 - s.dx * 16, s.y - 6]),
  ]);

  /** Rozmístění pro stojící mapu: poloha lístečku proti svému místu. Kam se nevejde se jmény, zkusí se jen s názvem. */
  type Polozeni = { roh: Roh; dx: number; dy: number; w: number; h: number; posun: number; plny: boolean; jenSpendlik: boolean; box: Box };
  let umisteni = $derived.by((): Map<string, Polozeni> => {
    const out = new Map<string, Polozeni>();
    if (!sirka || !vyska) return out;
    const sVybranym = (z: Misto) => Number(maVybraneho(z));
    const serazene = [...uvnitr].sort((a, b) => sVybranym(b) - sVybranym(a) || maHlavni(b) - maHlavni(a) || b.lide.length - a.lide.length || priorita(a.lide[0]) - priorita(b.lide[0]));
    // Na telefonu a mimo vyprávěnou scénu zůstává jen název města (hlavní postava své jméno nese vždycky).
    const male = new Set<string>(serazene.filter((z) => telefon || (pribeh && !maVybraneho(z))).map((z) => z.misto));
    for (let kolo = 0; kolo < 6; kolo++) {
      const rozmery = new Map(serazene.map((z) => [z.misto, rozmer(z, !male.has(z.misto))]));
      const u = rozmistiListky(
        serazene.map((z) => ({ id: z.misto, x: z.x, y: z.y, prednost: !!sVybranym(z), ...rozmery.get(z.misto)! })),
        volno.w, volno.h, 10, 6, prekazky, telefon ? 2 : 1, 44,
      );
      const nevesly = serazene.filter((z) => u.get(z.misto)?.jenSpendlik && !male.has(z.misto));
      if (nevesly.length && kolo < 5) {
        // Uvolní místo: bez jmen zůstanou ty, co se nevešly, a nejbližší soused každého z nich.
        for (const z of nevesly) {
          male.add(z.misto);
          const soused = serazene.filter((s) => s !== z && !male.has(s.misto) && !velky(s)).sort((a, b) => Math.hypot(a.x - z.x, a.y - z.y) - Math.hypot(b.x - z.x, b.y - z.y))[0];
          if (soused && Math.hypot(soused.x - z.x, soused.y - z.y) < 170) male.add(soused.misto);
        }
        continue;
      }
      for (const z of serazene) {
        const m = u.get(z.misto)!;
        if (pribeh && m.jenSpendlik && maVybraneho(z)) {
          // Člověk vyprávěné scény svůj štítek dostane vždycky: nejde-li vedle bodu, stojí nad ním nebo pod ním.
          const r = rozmery.get(z.misto)!;
          const x = Math.max(8, Math.min(volno.w - r.w - (telefon ? 66 : 80), z.x - r.w / 2));
          const dolu = z.y + 14 + r.h < volno.h - 6;
          const y = dolu ? z.y + 14 : z.y - 14 - r.h;
          out.set(z.misto, { roh: dolu ? 'pd' : 'pn', posun: 0, box: [x, y, x + r.w, y + r.h], dx: x - z.x, dy: y - z.y, ...r, plny: true, jenSpendlik: false });
          continue;
        }
        out.set(z.misto, { roh: m.roh, posun: m.posun, box: m.box, dx: m.box[0] - z.x, dy: m.box[1] - z.y, ...rozmery.get(z.misto)!, plny: !male.has(z.misto), jenSpendlik: !!m.jenSpendlik });
      }
      break;
    }
    return out;
  });

  // Tichá místa: po přiblížení i ta, kde zrovna nikdo z atlasu není (drobný bod s názvem, jen kde se vejde).
  let priblizeno = $derived(zobrazeny && sirka ? stoji.s / vychoziPohled(zobrazeny, volno, telefon).s : 1);
  let poctyMist = $derived.by(() => {
    const m = new Map<string, number>();
    for (const o of vsichni) for (const id of new Set((o.mista ?? []).map((x) => x.misto))) m.set(id, (m.get(id) ?? 0) + 1);
    return m;
  });
  let ticha = $derived.by(() => {
    if (!zobrazeny || priblizeno < 1.5 || pribeh) return [];
    const obsazeno: Box[] = [...prekazky];
    for (const z of uvnitr) {
      const u = umisteni.get(z.misto);
      obsazeno.push([z.x - 16, z.y - 16, z.x + 16, z.y + 16]);
      if (u && !u.jenSpendlik) obsazeno.push(u.box);
    }
    const out: { misto: string; bod: [number, number]; vlevo: boolean; w: number }[] = [];
    const vysokost = telefon ? 22 : 15;
    for (const [misto] of [...poctyMist].sort((a, b) => b[1] - a[1])) {
      const bod = zobrazeny.mista[misto];
      if (!bod || znacky.some((z) => z.misto === misto)) continue;
      const [x, y] = px(bod, stoji);
      if (!veVolnu(x, y)) continue;
      const w = Math.ceil(sirkaTextu(mista.get(misto)?.nazev ?? '', '500 15px Newsreader, serif', 7)) + 32;
      for (const vlevo of [false, true]) {
        const b: Box = vlevo ? [x + 13 - w, y - vysokost, x + 13, y + vysokost] : [x - 13, y - vysokost, x - 13 + w, y + vysokost];
        if (b[0] < 6 || b[2] > volno.w - 6 || obsazeno.some((o) => b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3])) continue;
        out.push({ misto, bod, vlevo, w });
        obsazeno.push(b);
        break;
      }
    }
    return out;
  });

  // Názvy krajů a moří, které by ležely pod lístečkem nebo ovládáním, se schovají celé: přes sebe nejdou přečíst.
  let zakryteKrajiny = $derived.by(() => {
    const out = new Set<string>();
    if (!zobrazeny || !sirka) return out;
    const boxy: Box[] = [...prekazky];
    for (const z of uvnitr) {
      const u = umisteni.get(z.misto);
      if (u && !u.jenSpendlik) boxy.push(u.box);
      boxy.push([z.x - 9, z.y - 9, z.x + 9, z.y + 9]);
    }
    for (const t of ticha) {
      const [x, y] = px(t.bod, stoji);
      boxy.push(t.vlevo ? [x - t.w, y - 12, x + 8, y + 12] : [x - 8, y - 12, x + t.w, y + 12]);
    }
    const nazvy: Box[] = [];
    for (const k of zobrazeny.krajiny) {
      const [x, y] = px(k.xy, stoji);
      const more = k.druh === 'more';
      const nazev = more ? k.nazev : k.nazev.toLocaleUpperCase('cs');
      const w = Math.max(
        sirkaTextu(nazev, more ? 'italic 400 19px Newsreader, serif' : "500 12px 'Instrument Sans', sans-serif", 9) + nazev.length * (more ? 1.5 : 2.2),
        k.dnes ? sirkaTextu(`(${k.dnes})`, "500 12px 'Instrument Sans', sans-serif", 7) : 0,
      ) / 2;
      const b: Box = [x - w, y - 15, x + w, y + (k.dnes ? 18 : 5)];
      if ([...boxy, ...nazvy].some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) out.add(k.id);
      else nazvy.push(b);
    }
    return out;
  });

  // Cesty: tečkovaná čára z místa, odkud člověk v tomto roce přišel; u vybraného celá trasa života.
  const oblouk = ([x1, y1]: [number, number], [x2, y2]: [number, number]) => `M${x1} ${y1} Q${(x1 + x2) / 2 - (y2 - y1) * 0.18} ${(y1 + y2) / 2 + (x2 - x1) * 0.18} ${x2} ${y2}`;
  let cesty = $derived.by(() => {
    if (!zobrazeny) return [];
    const p = zobrazeny;
    const out: { id: string; obdobi: number; d: string }[] = [];
    for (const o of lide) {
      if (o.id === vybrany && zastavky.length) continue;
      const od = odkudPrisla(o, rok);
      const kam = kdeVRoce(o, rok)?.misto;
      if (od && kam && p.mista[od] && p.mista[kam]) out.push({ id: o.id, obdobi: o.obdobi, d: oblouk(p.mista[od], p.mista[kam]) });
    }
    return out;
  });
  // Vyprávění období: čára od toho, na koho scéna navazuje, a tečky v místech, kde už vyprávění bylo.
  let caraPribehu = $derived.by(() => {
    if (!zobrazeny || !pribeh) return null;
    const p = zobrazeny;
    const [od, k] = [pribeh.odkud ? p.mista[pribeh.odkud] : undefined, pribeh.misto ? p.mista[pribeh.misto] : undefined];
    // Jméno stojí na druhé straně bodu, než kde visí štítek místa.
    const u = pribeh.odkud ? umisteni.get(pribeh.odkud) : undefined;
    return { id: pribeh.id, nahore: !!u && !u.jenSpendlik && spodni(u.roh), d: od && k ? oblouk(od, k) : undefined, od, tady: pribeh.nazev && k ? { bod: k, nazev: pribeh.nazev } : undefined, kdo: pribeh.odkudKdo, prosle: pribeh.prosle.flatMap((m) => (m !== pribeh!.misto && p.mista[m] ? [p.mista[m]] : [])) };
  });
  let trasa = $derived.by(() => {
    if (!zobrazeny || !vybrany || !zastavky.length) return null;
    const p = zobrazeny;
    const body = zastavky.filter((z) => p.mista[z.misto]);
    return {
      obdobi: vsichni.find((o) => o.id === vybrany)?.obdobi ?? p.obdobi,
      useky: body.slice(1).map((z, i) => ({ d: oblouk(p.mista[body[i].misto], p.mista[z.misto]), byl: z.rok <= rok })),
      body: [...new Map(body.map((z) => [z.misto, { bod: p.mista[z.misto], byl: z.rok <= rok }]).reverse()).values()],
    };
  });

  // ── Otevřený lísteček ──────────────────────────────────────────────────────
  let otevreny: string | null = $state(null);
  $effect(() => {
    const [u, t] = [uvnitr, znacky];
    untrack(() => {
      // Kdo z místa odešel, toho lísteček se zavře; jen posunutá mapa ho nezavírá, dokud je místo vidět.
      if (!zobrazeny || !otevreny || hybe) return;
      if (t.some((z) => z.misto === otevreny) ? !u.some((z) => z.misto === otevreny) : !ticheOtevrene) otevreny = null;
    });
  });
  let ticheOtevrene = $derived.by(() => {
    if (!otevreny || !zobrazeny?.mista[otevreny] || znacky.some((z) => z.misto === otevreny)) return null;
    return { misto: otevreny, bod: zobrazeny.mista[otevreny], kdo: kdoTuKdy(otevreny, vsichni) };
  });
  function prepni(z: Misto) {
    if (otevreny === z.misto) { otevreny = null; return; }
    if (umisteni.get(z.misto)?.jenSpendlik) { void ukazMisto(z.misto, 2.4); return; }
    // Místo u kraje nebo pod ovládáním se při rozvinutí posune, aby se lísteček vešel.
    rozvin(z.misto, z.bod, px(z.bod, kam), kam.s, 260);
  }
  function vyberZListku(id: string) {
    onvyber(id);
    if (telefon) otevreny = null;
  }
  const dalsiZMista = (misto: string) => coTuBylo(misto, rok, vsichni, udalosti);

  // Vrstvy: co navíc ukázat. Vysvětlení říká, co dělá stinOdkazu v src/lib/cas-mapy.ts.
  let vrstvy = $state(false);
  let tlVrstvy: HTMLButtonElement | undefined = $state();
  /** Panel leží v nejvyšší vrstvě prohlížeče (popover), takže ho nezakryje výprava, hledání ani osa. Otevře se vedle
      svého tlačítka; když by přesáhl volnou část mapy, posune se nahoru, nejvýš k hraně nástrojů. */
  function panelVrstev(panel: HTMLElement) {
    panel.showPopover();
    $effect(() => {
      void [sirka, vyska, volno.h, zakryto.vpravo];
      const tl = tlVrstvy!.getBoundingClientRect();
      const nastroje = tlVrstvy!.parentElement!.getBoundingClientRect();
      const dno = (panel.parentElement as HTMLElement).getBoundingClientRect().top + volno.h - 10;
      const vpravo = document.documentElement.clientWidth - nastroje.left + (telefon ? 10 : 14);
      panel.style.right = `${vpravo}px`;
      panel.style.maxWidth = `calc(100vw - ${vpravo + 10}px)`;
      // Vedle karty je nahoře volno (hledání je v kartě) a níž by panel zakryl vybraného člověka.
      const chci = zakryto.vpravo ? nastroje.top : tl.top;
      panel.style.top = `${Math.max(nastroje.top, Math.min(chci, dno - panel.offsetHeight))}px`;
    });
  }
  function klepnuti(e: PointerEvent) {
    const t = e.target as Element | null;
    if (vrstvy && !t?.closest?.('.vrstvy, .nastroj--vrstvy')) vrstvy = false;
  }
  function klavesa(e: KeyboardEvent) {
    if (e.key !== 'Escape') return;
    if (vrstvy) {
      vrstvy = false;
      tlVrstvy?.focus();
    } else if (otevreny) {
      const m = otevreny;
      otevreny = null;
      void tick().then(() => (document.querySelector(`[data-listek="${m}"] .listek__hlava, [data-tiche="${m}"]`) as HTMLElement | null)?.focus());
    }
  }
  const vekKratce = (o: OsobaV) => {
    const v = vekVRoce(o, rok);
    return v === null ? '' : `${o.narozen?.priblizne ? 'asi ' : ''}${let_(v)}`;
  };
  const lidi = (n: number) => (n === 1 ? 'člověk' : n < 5 ? 'lidé' : 'lidí');

  // Lísteček se objeví a zmizí s posunem roku (--d-listek, --k-papir); při omezeném pohybu je tam hned.
  function listekPrichod(_uzel: Element) {
    return { duration: omezitPohyb ? 0 : 240, css: (t: number) => `opacity:${t};scale:${0.92 + 0.08 * t}` };
  }
  function listekOdchod(_uzel: Element) {
    return { duration: omezitPohyb ? 0 : 160, css: (t: number) => `opacity:${t}` };
  }
  const vpravo = (r: Roh) => r === 'pd' || r === 'pn';
  const spodni = (r: Roh) => r === 'pd' || r === 'ld';
  /** Styl rozvinutého lístečku: visí na špendlíku a roste tam, kde je víc místa. */
  // Směr rozvinutí se volí při otevření a drží se i při posunu mapy; výška končí u kraje nebo u ovládání.
  let smerListku: { doleva: boolean; nahoru: boolean } | undefined;
  const sirkaRozvinuteho = () => Math.min(telefon ? 236 : 300, volno.w - 24);
  /** Rozvine místo a posune mapu tak, aby se lísteček vešel vedle ovládání. `chci` je bod plochy, u kterého má stát. */
  function rozvin(misto: string, bod: [number, number], chci: [number, number], s: number, delka: number) {
    const lidiTu = znacky.find((z) => z.misto === misto)?.lide.length ?? kdoTuKdy(misto, vsichni).length;
    const h = Math.min(telefon ? 300 : 400, 110 + lidiTu * (telefon ? 45 : 37));
    const m = mistoKRozvinuti(chci, sirkaRozvinuteho(), h, volno, ovladani);
    smerListku = { doleva: m.smer.doleva, nahoru: m.smer.nahoru };
    otevreny = misto;
    jed({ s, x: bod[0] - m.bod[0] / s, y: bod[1] - m.bod[1] / s }, delka);
  }
  function styl(x: number, y: number) {
    const { nahoru, doleva, w, h } = rozvinListek([x, y], sirkaRozvinuteho(), volno, ovladani, smerListku);
    return {
      nahoru, doleva,
      css: `${doleva ? `right:${sirka - x - SPENDLIK[0]}px` : `left:${x - SPENDLIK[0]}px`};${nahoru ? `bottom:${vyska - y - SPENDLIK[1]}px` : `top:${y - SPENDLIK[1]}px`};`
        + `--max-v:${Math.max(130, h)}px;--max-s:${Math.max(170, w)}px`,
    };
  }
</script>

<svelte:window onkeydown={klavesa} onpointerdown={klepnuti} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="mapa"
  class:mapa--tahne={tahne}
  bind:this={plocha}
  bind:clientWidth={sirka}
  bind:clientHeight={vyska}
  style:--k={1 / kam.s}
  onpointerdown={dolu}
  onpointermove={pohyb}
  onpointerup={nahoru}
  onpointercancel={nahoru}
  ondblclick={dvojklik}
>
  <!-- Fokus mapy pro klávesnici: posun šipkami, přiblížení + a −, 0 celé období. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div class="platno" role="application" tabindex="0" aria-label="Mapa. Šipky ji posunou, plus a minus přiblíží a oddálí, nula ukáže celé období." onkeydown={klavesaMapy}></div>
  {#if odchazejici && vbOdchazejici}
    {@render podkladSvg(odchazejici, vbOdchazejici, 1 - Math.min(1, Math.max(0, (prechod - 0.35) / 0.4)), false)}
  {/if}
  {#if zobrazeny && sirka}
    {@render podkladSvg(zobrazeny, vyrez(kam), odchazejici ? Math.min(1, Math.max(0, (prechod - 0.35) / 0.4)) : 1, !!klid)}

    <!-- V úzké mapě stojí měřítko nad ušima osy, nad otevřeným listem na telefonu se do ní nevejde. -->
    {#if !telefon || volno.h > 320}
    <div class="rozek" style:bottom="{zakryto.dole + (telefon ? 10 : volno.w < 800 ? 60 : 18)}px">
      <span class="ruzice" aria-hidden="true">
        <svg viewBox="0 0 56 56"><circle cx="28" cy="30" r="17" fill="none" stroke="currentColor" stroke-width="1" /><path d="M28 9 32 30 28 51 24 30Z" fill="none" stroke="currentColor" stroke-width="1.2" /><path d="M28 9 32 30H24Z" fill="currentColor" /><path d="M7 30 28 26 49 30 28 34Z" fill="none" stroke="currentColor" stroke-width="1" /><text x="28" y="7" text-anchor="middle" font-size="9" font-weight="600" fill="currentColor">S</text></svg>
      </span>
      <div class="meritko" aria-hidden="true" bind:clientWidth={sirkaMeritka} bind:clientHeight={vyskaMeritka}>
        <span class="meritko__cara" style:width="{zobrazeny.meritko.px * kam.s * (zobrazeny.meritko.px * kam.s > 220 ? 0.5 : 1)}px"></span>
        <span>{zobrazeny.meritko.km * (zobrazeny.meritko.px * kam.s > 220 ? 0.5 : 1)} km · Natural Earth</span>
      </div>
    </div>
    {/if}
  {/if}

  {#if klid}
    <div class="vrstva" role="group" aria-label="Lidé na mapě v roce {rokText(rok)}">
      <svg class="nite" aria-hidden="true">
        {#each uvnitr as z (z.misto)}
          {@const u = umisteni.get(z.misto)}
          {#if u && (!u.jenSpendlik || otevreny === z.misto)}
            {@const [x, y] = px(z.bod, kam)}
            <g class="svet-{z.lide[0].obdobi}">
              {#if otevreny !== z.misto}<line x1={x} y1={y} x2={x + u.dx + (vpravo(u.roh) ? 3 : u.w - 3)} y2={y + u.dy + (spodni(u.roh) ? 3 : u.h - 3)} />{/if}
              <circle cx={x} cy={y} r="5" />
            </g>
          {/if}
        {/each}
      </svg>

      {#each ticha as t (t.misto)}
        {#if otevreny !== t.misto}
          {@const [x, y] = px(t.bod, kam)}
          <button type="button" class="tiche" class:tiche--vlevo={t.vlevo} data-tiche={t.misto} style:left="{t.vlevo ? x + 13 - t.w : x - 13}px" style:top="{y}px" style:width="{t.w}px" aria-label="{mista.get(t.misto)?.nazev}: kdo tu kdy byl" onclick={() => rozvin(t.misto, t.bod, px(t.bod, kam), kam.s, 260)}>
            <span class="tiche__bod" aria-hidden="true"></span><span>{mista.get(t.misto)?.nazev}</span>
          </button>
        {/if}
      {/each}

      {#each stiny as s (s.o.id)}
        {@const [x, y] = px(s.bod, kam)}
        <button
          type="button"
          class="stin"
          style:left="{x - 30 - s.dx * 16}px"
          style:top="{y - 30}px"
          aria-label="{s.o.jmeno}, {poznamkaVRoce(s.o, rok)}"
          title="{s.o.jmeno} · {poznamkaVRoce(s.o, rok)}"
          onclick={() => onvyber(s.o.id)}
        >
          <RazitkoCloveka razitko={razitkoOsoby(s.o, mista)} obdobi={s.o.obdobi} velikost={24} />
        </button>
      {/each}

      {#each uvnitr as z (z.misto)}
        {@const u = umisteni.get(z.misto)}
        {#if u}
          {@const sel = maVybraneho(z)}
          {@const otevren = otevreny === z.misto}
          {@const nazev = mista.get(z.misto)?.nazev ?? ''}
          {@const drive = otevren ? dalsiZMista(z.misto) : null}
          {@const [x, y] = px(z.bod, kam)}
          {@const popis = `${nazev}: ${z.lide.length} ${lidi(z.lide.length)}${sel ? ', je tu vybraný člověk' : ''}`}
          {#if u.jenSpendlik && !otevren}
            <!-- Lísteček se k místu nevešel: špendlík s počtem; klepnutí mapu přiblíží a místo rozvine. -->
            <button
              type="button"
              class="jen-spendlik svet-{z.lide[0].obdobi}"
              class:jen-spendlik--vybrany={sel}
              class:jen-spendlik--hlavni={vyrazny(z)}
              class:jen-spendlik--tlumeny={!!pribeh && !sel}
              data-listek={z.misto}
              style:left="{x}px"
              style:top="{y}px"
              title={nazev}
              aria-expanded="false"
              aria-label={popis}
              onclick={() => prepni(z)}
              in:listekPrichod
              out:listekOdchod
            ><span class="mince" aria-hidden="true">{#if z.lide.length > 1}{z.lide.length}{/if}</span></button>
          {:else}
            {@const o = styl(x, y)}
            <div
              class="listek obdobi-{z.lide[0].obdobi} svet-{z.lide[0].obdobi}"
              class:listek--vybrany={sel}
              class:listek--otevren={otevren}
              class:listek--hlavni={vyrazny(z) && !otevren}
              class:listek--tlumeny={!!pribeh && !sel && !otevren}
              class:listek--velky={u.plny && velky(z) && !vyrazny(z)}
              class:listek--vlevo={otevren ? o.doleva : !vpravo(u.roh)}
              class:listek--nahoru={otevren ? o.nahoru : !spodni(u.roh)}
              data-listek={z.misto}
              style={otevren ? `--w:${u.w}px;${o.css}` : `--w:${u.w}px;left:${x + u.dx}px;top:${y + u.dy}px;height:${u.h}px`}
              in:listekPrichod
              out:listekOdchod
            >
              <button type="button" class="listek__hlava" aria-expanded={otevren} aria-controls="listek-{z.misto}" aria-label={popis} onclick={() => prepni(z)}>
                <span class="listek__pole" aria-hidden="true">
                  {#if z.lide.length > 1}{z.lide.length}{:else if z.lide[0].atribut}<svg viewBox="0 0 24 24"><use href="/ikony/atributy.svg#{z.lide[0].atribut.ikona}" /></svg>{:else}{z.lide[0].jmeno[0]}{/if}
                </span>
                <span class="listek__text">
                  <span class="listek__nazev">{nazev}</span>
                  {#if (u.plny || vyrazny(z)) && !otevren}<span class="listek__kdo">{jmenaMista(z.lide, u.plny)}</span>{/if}
                </span>
              </button>
              {#if otevren}
                <div class="listek__telo" class:rozlozit={!omezitPohyb} id="listek-{z.misto}">
                  <ul class="listek__lide" aria-label="Lidé v místě {nazev}">
                    {#each z.lide as o (o.id)}
                      {@const potkal = potkani.has(o.id)}
                      <li class="obdobi-{o.obdobi}">
                        <button
                          type="button"
                          class="listek__clovek"
                          class:listek__clovek--hlavni={o.hlavni}
                          aria-pressed={o.id === vybrany}
                          aria-label="{o.jmeno}{vekKratce(o) ? `, ${vekKratce(o)}` : ''}{potkal ? ', razítko ve sbírce' : ''}"
                          onclick={() => vyberZListku(o.id)}
                        >
                          {#if potkal}<RazitkoCloveka razitko={razitkoOsoby(o, mista)} obdobi={o.obdobi} velikost={24} />{/if}
                          <span>{o.jmeno}</span><small>{vekKratce(o)}</small>
                        </button>
                      </li>
                    {/each}
                  </ul>
                  {#if drive && (drive.drive.length || drive.udalosti.length)}
                    <div class="listek__drive">
                      <p class="listek__nadpis">Tady dřív</p>
                      {#if drive.udalosti.length}
                        <ul class="listek__udalosti">
                          {#each drive.udalosti.slice(0, 2) as d (d.id)}
                            <li>{d.nazev}, {rokText(d.od)}</li>
                          {/each}
                        </ul>
                      {/if}
                      {#if drive.drive.length}
                        <p class="listek__dalsi">
                          {#each drive.drive.slice(0, 4) as o, i (o.id)}{#if i > 0}{', '}{/if}<button type="button" class="listek__odkaz" onclick={() => vyberZListku(o.id)}>{o.jmeno}</button>{/each}{#if drive.drive.length > 4}{` a další ${drive.drive.length - 4}`}{/if}
                        </p>
                      {/if}
                    </div>
                  {/if}
                </div>
              {/if}
            </div>
          {/if}
        {/if}
      {/each}

      {#if ticheOtevrene}
        {@const t = ticheOtevrene}
        {@const [x, y] = px(t.bod, kam)}
        {@const o = styl(x, y)}
        <div class="listek listek--otevren listek--tichy" class:listek--vlevo={o.doleva} class:listek--nahoru={o.nahoru} data-listek={t.misto} style="--w:180px;{o.css}" in:listekPrichod>
          <button type="button" class="listek__hlava" aria-expanded="true" aria-controls="listek-{t.misto}" aria-label="{mista.get(t.misto)?.nazev}: zavřít" onclick={() => (otevreny = null)}>
            <span class="listek__text"><span class="listek__nazev">{mista.get(t.misto)?.nazev}</span></span>
          </button>
          <div class="listek__telo" class:rozlozit={!omezitPohyb} id="listek-{t.misto}">
            {#if t.kdo.length}
              <p class="listek__nadpis">Kdo tu kdy byl</p>
              <ul class="listek__lide">
                {#each t.kdo as k (k.o.id)}
                  <li class="obdobi-{k.o.obdobi}"><button type="button" class="listek__clovek" onclick={() => { onvyberroku(k.o.id, k.rok); otevreny = telefon ? null : t.misto; }}><span>{k.o.jmeno}</span><small>{rokText(k.rok)}</small></button></li>
                {/each}
              </ul>
            {:else}
              <ul class="listek__udalosti">
                {#each udalosti.filter((u) => u.misto === t.misto).slice(0, 4) as d (d.id)}<li>{d.nazev}, {rokText(d.od)}</li>{/each}
              </ul>
            {/if}
          </div>
        </div>
      {/if}

      {#if !hybe && !pribeh}
        {#each okraj as z (z.misto)}
          {@const jeden = z.lide.length === 1 || z.lide.some((o) => o.id === vybrany)}
          <button
            type="button"
            class="okraj svet-{z.lide[0].obdobi}"
            class:okraj--vybrany={maVybraneho(z)}
            class:okraj--hlavni={maHlavni(z)}
            style:left="{z.x}px"
            style:top="{z.y}px"
            aria-label="Mimo výřez: {z.lide.map((o) => o.jmeno).join(', ')} ({mista.get(z.misto)?.nazev})"
            onclick={() => { if (jeden) { rucne = true; onvyber(z.lide[0].id); jed(dostanDoVolna(kam, z.bod, volno, okrajVyberu())); } else void ukazMisto(z.misto, 1); }}
          >
            <span class="okraj__pole" aria-hidden="true"><svg class="okraj__sipka" width="16" height="16" viewBox="0 0 14 14" style:rotate="{z.uhel}deg" aria-hidden="true"><path d="M2 7h9M7 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
            <span>{textKraje(z.lide)}</span>
          </button>
        {/each}
      {/if}
    </div>
  {/if}

  <!-- Ovládání mapy: přiblížit, oddálit, celé období a co navíc ukázat. -->
  <div class="nastroje" class:nastroje--nizke={telefon && volno.h < 200} data-prekazka style:right="{zakryto.vpravo + (telefon ? 10 : 18)}px" role="group" aria-label="Ovládání mapy">
    <button type="button" class="nastroj" aria-label="Přiblížit mapu" onclick={() => zmenPriblizeni(1.6)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button>
    <button type="button" class="nastroj" aria-label="Oddálit mapu" onclick={() => zmenPriblizeni(1 / 1.6)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12" /></svg></button>
    <button type="button" class="nastroj" aria-label="Ukázat celé období" onclick={celaMapa}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" /></svg></button>
    <button type="button" class="nastroj nastroj--vrstvy" bind:this={tlVrstvy} aria-label="Co na mapě ukázat" aria-expanded={vrstvy} aria-controls="mapa-vrstvy" class:nastroj--zapnuty={stin || jenHlavni} onclick={() => (vrstvy = !vrstvy)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3 18 7.5 10 12 2 7.5ZM3 11.5 10 15.5 17 11.5" /></svg></button>
  </div>
  {#if vrstvy}
    <div class="vrstvy" id="mapa-vrstvy" popover="manual" {@attach panelVrstev}>
      <label class="prepinac-stinu">
        <input type="checkbox" checked={jenHlavni} onchange={(e) => onjenhlavni((e.currentTarget as HTMLInputElement).checked)} />
        <span>Ukázat jen hlavní postavy</span>
      </label>
      <label class="prepinac-stinu">
        <input type="checkbox" checked={stin} aria-describedby="stin-vysvetleni" onchange={(e) => onstin((e.currentTarget as HTMLInputElement).checked)} />
        <span>Ukázat i ty, na které někdo navazuje</span>
      </label>
      <p id="stin-vysvetleni">Kdo zemřel, z mapy zmizí. Takhle tam vybledle zůstane, dokud žije někdo, kdo ho znal, četl, učil se u něj nebo se s ním přel.</p>
    </div>
  {/if}

  <div class="zprava" role="status" aria-live="polite" style:left="{volno.w / 2}px">
    {#if zprava}<p>{zprava}</p>{/if}
  </div>
</div>

{#snippet podkladSvg(p: PodkladObdobi, r: Vyrez, pruhlednost: number, sCestami: boolean)}
  <svg class="podklad" viewBox={vbText(r)} preserveAspectRatio="xMidYMid slice" style:opacity={pruhlednost} role="img" aria-label="Mapa: {p.popis}">
    <defs><path id="pevnina-{p.obdobi}-{p.druh}" d={p.pevnina} /></defs>
    <path d={p.sit} class="sit" />
    <!-- Vodní linka: jeden tah tužkou podél pobřeží, uvnitř papír moře. -->
    <use href="#pevnina-{p.obdobi}-{p.druh}" class="linka" />
    <use href="#pevnina-{p.obdobi}-{p.druh}" class="mezera" />
    <use href="#pevnina-{p.obdobi}-{p.druh}" class="pevnina" />
    {#if p.voda}
      <!-- Menší řeky až zblízka: v celém období by z nich byla jen šmouha. -->
      {#each p.voda.reky as d, i (i)}
        {#if d && p.voda.meritko * kam.s >= [0, 1400, 3000][i]}<path {d} class="reka reka--{i + 1}" />{/if}
      {/each}
      <path d={p.voda.jezera} class="jezero" />
    {/if}
    {#each p.krajiny as k (k.id)}
      <text x={k.xy[0]} y={k.xy[1]} class="krajina krajina--{k.druh}" class:krajina--zakryta={zakryteKrajiny.has(k.id)} text-anchor="middle">
        {k.druh === 'more' ? k.nazev : k.nazev.toLocaleUpperCase('cs')}
        {#if k.dnes}<tspan x={k.xy[0]} dy="1.25em" class="krajina__dnes">({k.dnes})</tspan>{/if}
      </text>
    {/each}
    {#if sCestami}
      {#each cesty as c (c.id)}
        <path d={c.d} class="cesta obdobi-{c.obdobi}" />
      {/each}
      {#if caraPribehu}
        <g class="pribeh-stopa obdobi-{p.obdobi}">
          {#each caraPribehu.prosle as b, i (i)}<circle cx={b[0]} cy={b[1]} r={4.5 / kam.s} />{/each}
          {#if caraPribehu.tady}
            <circle class="pribeh-stopa__tady" cx={caraPribehu.tady.bod[0]} cy={caraPribehu.tady.bod[1]} r={8 / kam.s} />
            <text class="pribeh-stopa__nazev" x={caraPribehu.tady.bod[0]} y={caraPribehu.tady.bod[1] - 18 / kam.s} text-anchor="middle">{caraPribehu.tady.nazev}</text>
          {/if}
          {#if caraPribehu.d && caraPribehu.od}
            {#key caraPribehu.id}<path d={caraPribehu.d} pathLength="1" />{/key}
            <circle class="pribeh-stopa__od" cx={caraPribehu.od[0]} cy={caraPribehu.od[1]} r={6 / kam.s} />
            <text x={caraPribehu.od[0]} y={caraPribehu.od[1] + (caraPribehu.nahore ? -14 : 24) / kam.s} text-anchor="middle">{caraPribehu.kdo}</text>
          {/if}
        </g>
      {/if}
      {#if trasa}
        <g class="trasa obdobi-{trasa.obdobi}">
          {#each trasa.useky as u, i (i)}<path d={u.d} class="trasa__usek" class:trasa__usek--byl={u.byl} />{/each}
          {#each trasa.body as b, i (i)}<circle cx={b.bod[0]} cy={b.bod[1]} r={5.5 / kam.s} class="trasa__bod" class:trasa__bod--byl={b.byl} />{/each}
        </g>
      {/if}
    {/if}
  </svg>
{/snippet}

<style>
  .mapa {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    /* Moře nese tón doby, ve které mapa právě je; pevnina je čistý papír. */
    --more: color-mix(in srgb, var(--pp) 17%, color-mix(in srgb, var(--tuzka) 9%, var(--list)));
    background: var(--more);
    font-family: var(--font-sans);
    contain: strict;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .mapa--tahne { cursor: grabbing; }
  .platno { position: absolute; inset: 0; z-index: 2; }
  .platno:focus { outline: none; }
  .platno:focus-visible { outline: 3px solid var(--ink); outline-offset: -6px; }
  .podklad { position: absolute; inset: 0; width: 100%; height: 100%; }
  .sit { fill: none; stroke: var(--tuzka); stroke-width: calc(1px * var(--k)); opacity: 0.22; }
  .linka { fill: none; stroke: var(--tuzka); stroke-linejoin: round; stroke-width: calc(11px * var(--k)); opacity: 0.34; }
  .mezera { fill: none; stroke: var(--more); stroke-linejoin: round; stroke-width: calc(8px * var(--k)); }
  .pevnina { fill: var(--list); stroke: var(--ink-2); stroke-width: calc(1.3px * var(--k)); stroke-linejoin: round; }
  .reka, .jezero { --voda: color-mix(in srgb, color-mix(in srgb, var(--pero) 45%, var(--tuzka)) 52%, var(--list)); fill: none; stroke: var(--voda); stroke-linejoin: round; stroke-linecap: round; stroke-width: calc(1.2px * var(--k)); }
  .reka--1 { stroke-width: calc(2.4px * var(--k)); }
  .reka--2 { stroke-width: calc(1.8px * var(--k)); }
  .jezero { fill: var(--more); }
  .krajina { font-family: var(--font-sans); font-size: calc(12px * var(--k)); font-weight: 500; letter-spacing: 0.18em; fill: var(--ink-3); paint-order: stroke; stroke: var(--list); stroke-width: calc(4px * var(--k)); stroke-linejoin: round; transition: opacity var(--d-listek); }
  .krajina--more { font-family: var(--font-serif); font-style: italic; font-size: calc(19px * var(--k)); font-weight: 400; letter-spacing: 0.08em; fill: var(--ink-2); stroke: var(--more); }
  .krajina--zakryta { opacity: 0; }
  :global(:root[data-klidny]) .krajina { transition: none; }
  .krajina__dnes { font-family: var(--font-sans); font-style: normal; font-size: calc(12px * var(--k)); font-weight: 500; letter-spacing: 0.02em; text-transform: none; }
  .cesta { fill: none; stroke: var(--p); stroke-width: calc(2px * var(--k)); stroke-dasharray: calc(1px * var(--k)) calc(5px * var(--k)); stroke-linecap: round; opacity: .75; }
  /* Trasa života vybraného: kudy už šel plně, kam teprve půjde čárkovaně. */
  .trasa__usek { fill: none; stroke: var(--p); stroke-width: calc(2.5px * var(--k)); stroke-linecap: round; stroke-dasharray: calc(1px * var(--k)) calc(7px * var(--k)); opacity: .7; }
  .trasa__usek--byl { stroke-width: calc(3px * var(--k)); stroke-dasharray: none; opacity: 1; }
  .trasa__bod { fill: var(--list); stroke: var(--p); stroke-width: calc(2.5px * var(--k)); }
  .trasa__bod--byl { fill: var(--p); }

  .pribeh-stopa circle { fill: var(--p); opacity: .45; }
  .pribeh-stopa path { fill: none; stroke: var(--p); stroke-width: calc(3px * var(--k)); stroke-linecap: round; }
  .pribeh-stopa .pribeh-stopa__od { fill: var(--list); stroke: var(--p); stroke-width: calc(3px * var(--k)); opacity: 1; }
  .pribeh-stopa text { font-family: var(--font-sans); font-size: calc(14px * var(--k)); font-weight: 600; fill: var(--ink); paint-order: stroke; stroke: var(--list); stroke-width: calc(5px * var(--k)); stroke-linejoin: round; }
  .pribeh-stopa .pribeh-stopa__tady { fill: var(--pole); stroke: var(--ink); stroke-width: calc(2.5px * var(--k)); opacity: 1; }
  .pribeh-stopa .pribeh-stopa__nazev { font-family: var(--font-serif); font-size: calc(24px * var(--k)); }
  @media (prefers-reduced-motion: no-preference) {
    :global(:root:not([data-klidny])) .pribeh-stopa path { stroke-dasharray: 1; animation: cara-pribehu 1100ms 700ms ease-in-out both; }
  }
  @keyframes cara-pribehu { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

  .rozek { position: absolute; left: 18px; z-index: 3; display: flex; align-items: flex-end; gap: 14px; color: var(--ink-2); pointer-events: none; }
  .ruzice { width: 52px; height: 52px; }
  .ruzice svg { display: block; width: 100%; height: 100%; font-family: var(--font-sans); }
  .meritko { display: flex; flex-direction: column; gap: 4px; padding-bottom: 2px; font-size: 13px; white-space: nowrap; }
  .meritko__cara { height: 6px; border: 1.2px solid var(--ink-2); background: linear-gradient(90deg, var(--ink-2) 0 50%, var(--list) 50% 100%); }

  .vrstva { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
  .vrstva > :not(.nite) { pointer-events: auto; }
  .nite { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .nite line { stroke: var(--ink); stroke-width: 1.5; }
  .nite circle { fill: var(--pole); stroke: var(--ink); stroke-width: 1.5; }

  .listek, .okraj, .jen-spendlik { --klidne: color-mix(in srgb, var(--pole) 24%, var(--list)); }
  /* Štítek místa: ústřižek papíru, na straně k místu má pole v barvě doby. Na poli je ikona člověka, nebo kolik lidí
     tu je. Papír i jeho stín kreslí ::after a ::before střihem, aby byla hrana ustřižená a fokus zůstal rovný. */
  .listek, .okraj {
    --hrana: var(--ink-3);
    --cara: 1px;
    --rez: polygon(0 1px, 34% 0, 71% 1.5px, 100% 0, calc(100% - 1.5px) 46%, 100% 100%, 58% calc(100% - 1.5px), 23% 100%, 1px calc(100% - 1px), 0 52%);
    position: absolute;
    isolation: isolate;
    cursor: auto;
  }
  .listek { z-index: 2; width: var(--w); }
  :is(.listek, .okraj)::before, :is(.listek, .okraj)::after { content: ''; position: absolute; z-index: -1; pointer-events: none; clip-path: var(--rez); }
  :is(.listek, .okraj)::before { inset: calc(-1 * var(--cara)) calc(-1 * var(--cara) - 1.5px) calc(-1 * var(--cara) - 2.5px) calc(-1 * var(--cara)); background: linear-gradient(var(--hrana), var(--hrana)); }
  :is(.listek, .okraj)::after { inset: 0; background: var(--zrno) var(--list); }
  .listek:nth-child(even) { --rez: polygon(1px 0, 42% 1.5px, 100% 0, 100% 40%, calc(100% - 1.5px) 100%, 64% calc(100% - 1.5px), 30% 100%, 0 calc(100% - 1px), 1.5px 60%); }
  .listek--vybrany { z-index: 3; --hrana: var(--ink); --cara: 2.5px; }
  .listek--otevren { --hrana: var(--ink); --cara: 1.5px; z-index: 6; display: flex; flex-direction: column; width: max-content; min-width: min(max(var(--w), 210px), var(--max-s)); max-width: var(--max-s); max-height: var(--max-v); filter: drop-shadow(0 10px 14px rgb(0 0 0 / .22)); }
  @media (hover: hover) { .listek:hover { z-index: 5; --hrana: var(--ink); --cara: 2px; } .listek--otevren:hover { z-index: 6; --cara: 1.5px; } }
  /* Co se do otevřeného lístečku nevejde, posune se v něm; okraj vyblední jen v odsazení. */
  .listek--otevren .listek__telo { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 8px, #000 calc(100% - 10px), transparent); mask-image: linear-gradient(180deg, transparent 0, #000 8px, #000 calc(100% - 10px), transparent); }
  .listek--otevren.listek--nahoru .listek__hlava { order: 2; }
  .listek--otevren.listek--nahoru .listek__telo { order: 1; }
  .listek__hlava {
    display: flex;
    align-items: stretch;
    width: 100%;
    height: 100%;
    min-height: 34px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--ink);
    text-align: left;
    cursor: pointer;
  }
  .listek--vlevo .listek__hlava { flex-direction: row-reverse; }
  .listek__pole {
    flex: none;
    display: grid;
    place-items: center;
    width: 32px;
    background: var(--zrno-pole) var(--pole);
    clip-path: polygon(0 1px, 100% 0, calc(100% - 2px) 100%, 1px calc(100% - 1px));
    color: var(--na);
    font-family: var(--font-serif);
    font-size: 18px;
    font-weight: 500;
    line-height: 1;
    font-variant-numeric: lining-nums;
  }
  .listek--vlevo .listek__pole { clip-path: polygon(2px 0, 100% 1px, calc(100% - 1px) 100%, 0 calc(100% - 1px)); }
  .listek__pole svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
  .listek--velky .listek__pole { width: 40px; font-size: 24px; }
  .listek__text { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 1px; padding: 0 12px 0 10px; }
  /* Odsazení nahoře: ořez jinak vezme čárku nad velkým písmenem (Élis, Íos). */
  .listek__nazev { margin-top: -.25em; padding-top: .25em; overflow: hidden; text-overflow: ellipsis; font-family: var(--font-serif); font-weight: 500; font-size: 17px; line-height: 1.15; white-space: nowrap; }
  .listek--velky .listek__nazev { font-size: 21px; }
  .listek__kdo { overflow: hidden; text-overflow: ellipsis; font-size: 13px; line-height: 1.25; white-space: nowrap; color: var(--ink-2); }
  /* Hlavní postava období: její jméno velké a tučné, město pod ním, plné pole doby a silnější hrana. Ostatní místa
     mají pole jen v tónu doby, takže na mapě zůstávají vidět, ale nekřičí. Rozdíl nenese jen barva. */
  .listek--hlavni { --hrana: var(--ink); --cara: 1.5px; }
  .listek--hlavni.listek--vybrany { --cara: 3px; }
  .listek--hlavni .listek__pole { width: 40px; font-size: 22px; }
  .listek--hlavni .listek__pole svg { width: 26px; height: 26px; }
  .listek--hlavni .listek__kdo { order: -1; margin-top: -.2em; padding-top: .2em; font-family: var(--font-serif); font-size: 19px; font-weight: 600; line-height: 1.1; color: var(--ink); }
  .listek--hlavni .listek__nazev { margin: 0; padding: 0; font-family: var(--font-sans); font-size: 13px; line-height: 1.25; color: var(--ink-2); }
  .listek:not(.listek--hlavni, .listek--otevren) .listek__pole { background: var(--klidne); color: var(--ink); }
  .listek--tlumeny .listek__nazev { font-size: 15px; color: var(--ink-2); }
  @media (max-width: 899px) {
    .listek--hlavni .listek__pole { width: 34px; }
    .listek--hlavni .listek__pole svg { width: 22px; height: 22px; }
    .listek--hlavni .listek__kdo { font-size: 17px; white-space: pre; }
  }
  .listek__hlava:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  /* Rozvinutý: celá hlava je pole doby, pod ní seznam na papíře. */
  .listek--otevren .listek__hlava { flex: none; height: 48px; background: var(--zrno-pole) var(--pole); clip-path: polygon(0 1px, 34% 0, 71% 1.5px, 100% 0, 100% 100%, 0 100%); color: var(--na); }
  .listek--otevren.listek--nahoru .listek__hlava { clip-path: none; }
  .listek--otevren .listek__hlava:focus-visible { outline-color: var(--na); outline-offset: -5px; }
  .listek--otevren .listek__pole { width: 44px; background: none; font-size: 22px; }
  .listek--otevren .listek__pole + .listek__text { padding-left: 0; }
  .listek--otevren.listek--vlevo .listek__pole + .listek__text { padding: 0 0 0 16px; }
  .listek--otevren .listek__nazev { font-size: 22px; }
  .listek--tichy { --pole: var(--ink); --na: var(--na-inkoustu); }
  .listek--tichy .listek__text { padding-left: 16px; }
  .listek__telo { padding: 8px 14px 12px 14px; }
  .listek__lide { margin: 0; padding: 0; list-style: none; }
  .listek__lide li + li { border-top: 1px solid var(--linka); }
  .listek__clovek {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 36px;
    padding: 2px 4px;
    border: 0;
    background: none;
    font-size: 16px;
    line-height: 1.2;
    color: var(--ink);
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
  }
  .listek__clovek--hlavni > span { font-weight: 600; }
  .listek__clovek small { margin-left: auto; padding-left: 14px; font-size: 13px; color: var(--ink-3); }
  @media (hover: hover) { .listek__clovek:hover > span { text-decoration: underline; text-decoration-color: var(--p); text-decoration-thickness: 2px; text-underline-offset: 3px; } }
  .listek__clovek[aria-pressed='true'] > span { font-weight: 700; text-decoration: underline; text-decoration-color: var(--p); text-decoration-thickness: 2px; text-underline-offset: 3px; }
  .listek__clovek:focus-visible, .listek__odkaz:focus-visible { outline: 2px solid var(--ink); outline-offset: 1px; }
  .listek__drive { max-width: 260px; margin-top: 6px; padding-top: 8px; border-top: 1px dashed var(--tuzka); font-size: 13px; line-height: 1.4; color: var(--ink-2); }
  .listek__nadpis { margin: 0 0 2px; font-size: 13px; font-weight: 600; color: var(--ink-3); }
  .listek__udalosti { margin: 0 0 2px; padding: 0; list-style: none; font-size: 13px; line-height: 1.4; }
  .listek__dalsi { margin: 0; }
  .listek__odkaz { padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: var(--tuzka); text-underline-offset: 3px; cursor: pointer; }

  /* Jen špendlík: dotykový cíl 44 px přímo na místě, na hlavičce počet lidí. */
  .jen-spendlik { position: absolute; z-index: 1; width: 44px; height: 44px; margin: -22px 0 0 -22px; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; }
  .mince { position: absolute; left: 10px; top: 10px; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--pole); box-shadow: 0 0 0 2px var(--list), 0 0 0 3px var(--ink-3); color: var(--na); font-family: var(--font-serif); font-size: 15px; font-weight: 600; line-height: 1; font-variant-numeric: lining-nums; }
  .jen-spendlik:not(.jen-spendlik--hlavni) .mince { left: 12px; top: 12px; width: 20px; height: 20px; background: var(--klidne); color: var(--ink); font-size: 13px; }
  .jen-spendlik--hlavni .mince { left: 8px; top: 8px; width: 28px; height: 28px; box-shadow: 0 0 0 2px var(--list), 0 0 0 4px var(--ink); font-size: 17px; }
  .jen-spendlik--vybrany .mince { box-shadow: 0 0 0 2px var(--list), 0 0 0 5px var(--ink); }
  @media (hover: hover) { .jen-spendlik:hover { z-index: 5; } .jen-spendlik:hover .mince { box-shadow: 0 0 0 2px var(--list), 0 0 0 4px var(--ink); } }
  /* Prvek s fokusem z klávesnice se vytáhne nad otevřený lísteček, aby fokus byl vidět. */
  .jen-spendlik:focus-visible { z-index: 8; outline: 2px solid var(--ink); outline-offset: -4px; }
  .okraj:focus-visible, .tiche:focus-visible { z-index: 8; outline: 2px solid var(--ink); outline-offset: 2px; }
  .listek:focus-within { z-index: 7; }

  .tiche { position: absolute; display: flex; align-items: center; gap: 4px; height: 30px; margin-top: -15px; padding: 0 0 0 7px; border: 0; background: none; font-family: var(--font-serif); font-size: 15px; font-weight: 500; line-height: 1; color: var(--ink-2); white-space: nowrap; cursor: pointer; }
  .tiche--vlevo { flex-direction: row-reverse; padding: 0 7px 0 0; }
  .tiche span:last-child { padding: 1px 3px; border-radius: 2px; background: color-mix(in srgb, var(--list) 82%, transparent); }
  .tiche__bod { flex: none; width: 12px; height: 12px; border: 2px solid var(--ink-2); border-radius: 50%; background: var(--list); }
  @media (hover: hover) { .tiche:hover { color: var(--ink); } .tiche:hover span:last-child { text-decoration: underline; text-underline-offset: 3px; } .tiche:hover .tiche__bod { background: var(--ink); } }

  .stin { position: absolute; z-index: 1; padding: 0; border: 0; background: none; opacity: 0.5; cursor: pointer; }
  @media (hover: hover) { .stin:hover { opacity: 0.9; } }
  .stin:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; opacity: 1; }
  /* Štítek člověka mimo výřez: stejný ústřižek, na poli místo ikony šipka tím směrem a jméno tiskem, ne názvem místa. */
  .okraj { display: flex; align-items: stretch; translate: -50% -50%; height: 34px; padding: 0; border: 0; background: none; color: var(--ink); font-size: 14px; font-weight: 600; white-space: nowrap; cursor: pointer; }
  .okraj__pole { flex: none; display: grid; place-items: center; width: 32px; background: var(--zrno-pole) var(--pole); clip-path: polygon(0 1px, 100% 0, calc(100% - 2px) 100%, 1px calc(100% - 1px)); color: var(--na); }
  .okraj > span:last-child { align-self: center; padding: 0 12px 0 10px; }
  @media (hover: hover) { .okraj:hover { --hrana: var(--ink); --cara: 2px; } }
  .okraj:not(.okraj--hlavni, .okraj--vybrany) { font-weight: 500; }
  .okraj:not(.okraj--hlavni, .okraj--vybrany) .okraj__pole { background: var(--klidne); color: var(--ink); }
  .okraj--vybrany { --hrana: var(--ink); --cara: 2.5px; }

  .nastroje { position: absolute; top: 18px; z-index: 12; display: flex; flex-direction: column; border-radius: 4px; background: var(--list); box-shadow: 0 0 0 1px var(--tuzka), 2px 3px 0 0 var(--karton); cursor: auto; }
  .nastroj { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; }
  .nastroj + .nastroj { border-top: 1px solid var(--linka); }
  .nastroj svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  @media (hover: hover) { .nastroj:hover { background: var(--listek); } }
  .nastroj:focus-visible { outline: 2px solid var(--ink); outline-offset: -4px; }
  .nastroj[aria-expanded='true'], .nastroj--zapnuty { background: var(--ink); color: var(--na-inkoustu); }
  .vrstvy { position: fixed; inset: auto; margin: 0; border: 0; width: 290px; color: var(--ink); padding: var(--s-3) var(--s-4) var(--s-4); background: var(--list); box-shadow: 0 0 0 1px var(--tuzka), 2px 3px 0 0 var(--karton), var(--lezi); cursor: auto; }
  .prepinac-stinu { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: var(--fs-ovladani); font-weight: 600; line-height: 1.25; color: var(--ink); cursor: pointer; }
  .prepinac-stinu input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--ink); }
  .vrstvy p { margin: 4px 0 0; font-size: var(--fs-drobny); line-height: 1.45; color: var(--ink-2); }

  .zprava { position: absolute; top: 18px; translate: -50% 0; z-index: 20; pointer-events: none; }
  .zprava p { margin: 0; padding: 8px 16px; border-radius: 3px; background: var(--ink); color: var(--na-inkoustu); font-size: 15px; font-weight: 500; white-space: nowrap; box-shadow: var(--lezi); }
  @media (max-width: 899px) {
    .rozek { left: 10px; gap: 10px; }
    .ruzice { width: 34px; height: 34px; }
    .meritko { font-size: var(--fs-popisek); }
    .listek__hlava { min-height: 44px; }
    .listek__clovek { min-height: 44px; }
    .listek__odkaz { min-height: 32px; }
    .okraj { height: 44px; }
    .tiche { height: 44px; margin-top: -22px; }
    .nastroje { top: 10px; }
    /* Nad otevřeným listem na nízkém telefonu by poslední tlačítko zajelo pod osu: nástroje stojí po dvou. */
    .nastroje--nizke { display: grid; grid-template-columns: 44px 44px; }
    .nastroje--nizke .nastroj:nth-child(2) { border-top: 0; }
    .nastroje--nizke .nastroj:nth-child(even) { border-left: 1px solid var(--linka); }
    .zprava { top: 70px; }
    .zprava p { white-space: normal; text-align: center; width: max-content; max-width: 78vw; }
  }
</style>
