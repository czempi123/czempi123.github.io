<script lang="ts">
  // Mapa a čas: mapa, posuvník roku, řeka životů a karta člověka jako jeden nástroj.
  // Stav (rok, období, vybraný člověk, srovnání, stín odkazu) nese adresa, takže jde sdílet a funguje Zpět.
  // Přehrát život (karta člověka, oddíl Život na mapě): rok projede život vybraného člověka a na každé zastávce
  // vteřinu postojí. Adresa se během přehrávání přepisuje; do historie přibude jediný záznam (první posun roku),
  // který na konci nese rok, kde přehrávání skončilo. Zastaví ho jakýkoli zásah do času, jiný člověk i zavření karty.
  // Mapa leží pod celou plochou (velká mapa, část 3 světů dob). Ostatní jsou papíry nad ní, které se rozklikávají:
  // vpravo karta (vybraný člověk, nebo hledání a kdo právě žije), dole osa s rokem a pod ní řeka životů, vlevo nahoře
  // výprava. Na telefonu je karta a řeka v jednom listu zespodu. Kolik mapy zakrývají, měří `zmer` a předává Mapě,
  // která drží lidi ve volné části. Otevřenou řeku si pamatuje localStorage (na telefonu ne).
  // U lidí, které student už potkal (deník: stránky a prošlé cesty), je razítko.
  // Výpravy (herna-v1, K4): lístek s otázkou pro období na pásu, ověření na mapě (vybraný člověk v roce výpravy),
  // razítko „sedí“ a odpověď z dat; rozpracovaná a splněné výpravy si pamatuje localStorage (src/lib/herna/vypravy.ts).
  // Přehrát období: vyprávění po zastaveních (src/data/prehravani.yaml, src/lib/prehravani.ts). Mapa letí za člověkem,
  // rok doběhne do jeho doby a papír vpravo (na telefonu dole) řekne, s čím přišel a na koho navázal. Vlastní zásah
  // (rok, výběr člověka, řeka) vyprávění odloží a ucho nabídne Pokračovat; posunutá mapa ho jen pozastaví.
  // Při omezeném pohybu a v Klidném režimu se nic samo nehýbe: student scény obrací sám.
  import { onMount, onDestroy, untrack, tick } from 'svelte';
  import type { PodkladObdobi } from '../../lib/mapa';
  import type { VstupMapy, OsobaV } from '../../lib/mapa-vstup';
  import {
    zijeVRoce, zivotOsoby, obdobiProRok, oknoReky, zpravaOSmrti, stinOdkazu, naAstro, zAstro, omezRok, kdeVRoce, vekVRoce, let_,
  } from '../../lib/cas-mapy';
  import { rok as rokText } from '../../lib/casy';
  import { prectiAdresu, zapisAdresu } from '../../lib/adresa-mapy';
  import {
    zastavkyZivota, maZastavky, planPrehravani, rokVCase, rokyMeziSnimky, casProRok, PREHRAVANI, type NastaveniPrehravani,
  } from '../../lib/zivot-na-mape';
  import { vypravyObdobi, dalsiVyprava, splnenaVyprava, platnyStavVyprav, KLIC_VYPRAVY, type VypravaV, type StavVyprav } from '../../lib/herna/vypravy';
  import { dobaSceny, TEMPO, TEXTY_PRIBEHU as TO, type PribehV } from '../../lib/prehravani';
  import Mapa from './Mapa.svelte';
  import PribehObdobi from './PribehObdobi.svelte';
  import Posuvnik from './Posuvnik.svelte';
  import Reka from './Reka.svelte';
  import PasObdobi from './PasObdobi.svelte';
  import KartaCloveka from './KartaCloveka.svelte';
  import RazitkoCloveka from '../ui/RazitkoCloveka.svelte';
  import { razitkoOsoby, KLIC_MAPA_VIC, type Obdelnik } from '../../lib/mapa-listky';
  import { potkaniFilozofove, type MapaPotkanych } from '../../lib/zapisnik';
  import { nacti } from '../../lib/denik';
  import { obarviLogo } from '../../lib/logo';
  import { svetStranky } from '../../lib/svety';

  interface Props {
    vstup: VstupMapy;
    vychoziRok?: number;
    /** adresy stránek osob a filozofové cest: z deníku se pozná, koho student potkal */
    potkaniMapa?: MapaPotkanych;
    /** výpravy pro období na pásu (src/data/vypravy.yaml, texty hotové) */
    vypravy?: VypravaV[];
    /** vyprávění období pro Přehrát období (src/data/prehravani.yaml, scény složené z dat) */
    pribehy?: PribehV[];
  }
  let { vstup, vychoziRok = -360, potkaniMapa, vypravy = [], pribehy = [] }: Props = $props();

  const podleId = new Map(vstup.lide.map((o) => [o.id, o]));
  const mista = new Map(vstup.mista.map((m) => [m.id, m]));
  const kotvy = vstup.udalosti.filter((u) => u.druh === 'kotva');

  // ── Stav ───────────────────────────────────────────────────────────────────
  let rok = $state(untrack(() => vychoziRok));
  let obdobi = $state(obdobiProRok(untrack(() => vstup.obdobi), untrack(() => vychoziRok)));
  // Velké A v logu hlavičky nese papír zvoleného období (src/lib/logo.ts).
  $effect(() => obarviLogo(obdobi));
  // Stránka jde s rokem: hlavička a pás období dostanou barvu doby, ve které student právě je.
  $effect(() => { document.documentElement.dataset.svet = String(svetStranky(obdobi)); });
  let osobaId: string | undefined = $state();
  let srovnatId: string | undefined = $state();
  let stin = $state(false);
  let zprava: string | null = $state(null);
  let telefon = $state(false);
  let omezitPohyb = $state(false);
  let sirkaOkna = $derived(telefon ? 160 : 240);
  let okno: [number, number] = $state(oknoReky(untrack(() => vychoziRok), 240, untrack(() => vstup.rozsah)));
  let podklad: PodkladObdobi | null = $state(null);
  // Papíry nad mapou. Na telefonu je otevřený nejvýš jeden list zespodu.
  let karta = $state(false);
  let reka = $state(false);
  let vypravaOtevrena = $state(false);
  let potkani = $state(new Set<string>());
  function prepniReku() {
    odlozPribeh();
    reka = !reka;
    if (telefon) {
      if (reka) karta = false;
      return;
    }
    try { localStorage.setItem(KLIC_MAPA_VIC, reka ? '1' : '0'); } catch { /* bez úložiště jen pro tuto návštěvu */ }
  }
  async function prepniKartu() {
    odlozPribeh();
    karta = !karta;
    if (karta && telefon) reka = false;
    if (!karta || telefon || osobaId) return;
    await tick();
    document.getElementById('hledat-na-mape')?.focus({ preventScroll: true });
  }

  // ── Co papíry na mapě zakrývají ────────────────────────────────────────────
  let mac: HTMLDivElement;
  let mapa: ReturnType<typeof Mapa> | undefined = $state();
  let zakryto = $state({ vpravo: 0, dole: 0 });
  let ovladani = $state<Obdelnik[]>([]);
  let mereniCeka = 0;
  function zmer() {
    mereniCeka = 0;
    if (!mac) return;
    const plocha = mac.querySelector<HTMLElement>('.mac__mapa')!.getBoundingClientRect();
    const list = mac.querySelector<HTMLElement>('.mac__karta');
    const osa = mac.querySelector<HTMLElement>('.mac__posuvnik')!.getBoundingClientRect();
    const vpravo = !telefon && list ? list.offsetWidth : 0;
    const dole = Math.round(plocha.bottom - osa.top);
    if (vpravo !== zakryto.vpravo || dole !== zakryto.dole) zakryto = { vpravo, dole };
    const boxy = [...mac.querySelectorAll('[data-prekazka]')].map((e): Obdelnik => {
      const b = e.getBoundingClientRect();
      return [Math.round(b.left - plocha.left) - 6, Math.round(b.top - plocha.top) - 6, Math.round(b.right - plocha.left) + 6, Math.round(b.bottom - plocha.top) + 6];
    });
    if (JSON.stringify(boxy) !== JSON.stringify(ovladani)) ovladani = boxy;
  }
  function zmerBrzy() {
    if (!mereniCeka && typeof requestAnimationFrame !== 'undefined') mereniCeka = requestAnimationFrame(zmer);
  }
  $effect(() => {
    void [karta, reka, vypravaOtevrena, telefon, ukazVypravu, vyprava, vypravaSplnena, mezitim.length, telefon && (karta || reka), zakryto, vypravi, bezPohybu, zijici.length];
    zmerBrzy();
  });

  let osoba = $derived(osobaId ? podleId.get(osobaId) : undefined);
  let zastavky = $derived(osoba && maZastavky(osoba) ? zastavkyZivota(osoba) : []);
  // Výpravy: lístek pro období na pásu; splněná, když je vybraný její člověk v jejím roce (pak zůstane splněná).
  let stavVyprav = $state<StavVyprav>({ aktualni: {}, splnene: [] });
  let cerstvaVyprava = $state<string | null>(null);
  let seznamVyprav = $derived(vypravyObdobi(vypravy, obdobi));
  let vyprava = $derived(seznamVyprav.find((v) => v.id === stavVyprav.aktualni[String(obdobi)]) ?? seznamVyprav[0]);
  let poradiVypravy = $derived(vyprava ? seznamVyprav.indexOf(vyprava) + 1 : 0);
  let vypravaSplnena = $derived(!!vyprava && stavVyprav.splnene.includes(vyprava.id));
  // Dokud není vybraný nikdo jiný než člověk výpravy (karta pod ní má přednost).
  // Na telefonu nad otevřeným listem zůstává mapě málo místa: výprava se tam vrátí jen s razítkem „Sedí“.
  let ukazVypravu = $derived(!!vyprava && !vypravi && (!osobaId || osobaId === vyprava.osoba) && (!(telefon && (karta || reka)) || cerstvaVyprava === vyprava.id));
  function ulozVypravy() {
    try { localStorage.setItem(KLIC_VYPRAVY, JSON.stringify(stavVyprav)); } catch { /* bez úložiště jen pro tuto návštěvu */ }
  }
  $effect(() => {
    const v = vyprava;
    if (!v || !splnenaVyprava(v, osobaId, rok) || untrack(() => stavVyprav.splnene.includes(v.id))) return;
    stavVyprav = { ...untrack(() => stavVyprav), splnene: [...untrack(() => stavVyprav.splnene), v.id] };
    cerstvaVyprava = v.id;
    vypravaOtevrena = true;
    ulozVypravy();
  });
  async function dalsiVypravu() {
    if (!vyprava) return;
    const d = dalsiVyprava(seznamVyprav, vyprava.id);
    if (!d) return;
    stavVyprav = { ...stavVyprav, aktualni: { ...stavVyprav.aktualni, [String(obdobi)]: d.id } };
    cerstvaVyprava = null;
    ulozVypravy();
    await tick();
    document.getElementById('vyprava-otazka')?.focus();
  }
  let zijici = $derived(vstup.lide.filter((o) => zijeVRoce(o, rok)));
  // Jen hlavní postavy (panel Co na mapě ukázat): mapa a řeka; vybraný člověk zůstává vždycky. Platí pro tuto návštěvu.
  let jenHlavni = $state(false);
  const ukazat = (o: OsobaV) => !jenHlavni || !!o.hlavni || o.id === osobaId;
  let stinLide = $derived((stin ? stinOdkazu(vstup.lide, vstup.vztahy, rok) : []).filter(ukazat));

  // Na mapě jsou lidé, jejichž místo leží na podkladu období; kdo žije daleko mimo (Čína), je v kartě Mezitím jinde.
  const naPodkladu = (p: PodkladObdobi, o: OsobaV) => {
    const kde = kdeVRoce(o, rok);
    const xy = kde ? p.mista[kde.misto] : undefined;
    return !!xy && xy[0] > -p.sirka * 0.4 && xy[0] < p.sirka * 1.4 && xy[1] > -p.vyska * 0.6 && xy[1] < p.vyska * 1.6;
  };
  let naMape = $derived(podklad ? zijici.filter((o) => o.tradice === 'zapadni' || naPodkladu(podklad!, o)) : zijici.filter((o) => o.tradice === 'zapadni'));
  let mezitim = $derived(zijici.filter((o) => ukazat(o) && o.tradice !== 'zapadni' && !naMape.includes(o)));
  const KDE_JINDE: Record<string, string> = { cinska: 'v Číně', indicka: 'v Indii', islamska: 'v islámském světě', africka: 'v Africe' };
  // Lidé z víc zemí Asie v jedné kartě (Konfucius a Buddha) mají společný nadpis.
  let kdeJinde = $derived.by(() => {
    const kde = new Set(mezitim.map((o) => o.tradice as string));
    if (kde.size === 1) return KDE_JINDE[mezitim[0].tradice] ?? 'jinde';
    return [...kde].every((t) => t === 'cinska' || t === 'indicka') ? 'v Asii' : 'jinde';
  });
  let oknoAsie = $derived(mezitim.some((o) => o.tradice === 'cinska' || o.tradice === 'indicka') ? vstup.obdobi.find((o) => o.id === obdobi)?.oknoAsie : undefined);

  // ── Podklad mapy ───────────────────────────────────────────────────────────
  const podklady = new Map<string, Promise<PodkladObdobi>>();
  function nactiPodklad(id: number, druh: 'notebook' | 'telefon') {
    const klic = `${id}-${druh}`;
    if (!podklady.has(klic)) {
      podklady.set(klic, fetch(`/mapa/podklad/${klic}.json`).then((r) => {
        if (!r.ok) throw new Error(`Podklad ${klic} chybí`);
        return r.json();
      }));
    }
    return podklady.get(klic)!;
  }
  $effect(() => {
    const id = obdobi;
    const druh = telefon ? 'telefon' : 'notebook';
    nactiPodklad(id, druh)
      .then((p) => {
        if (id === obdobi && (telefon ? 'telefon' : 'notebook') === druh) podklad = p;
      })
      .catch(() => {});
  });

  // ── Adresa ─────────────────────────────────────────────────────────────────
  // První změna po načtení vždy založí nový záznam historie (i když přijde do 800 ms od načtení).
  let posledniZapis = -Infinity;
  let odlozenyZapis: ReturnType<typeof setTimeout> | undefined;
  function zapisAdresy(rezim: 'push' | 'replace' | 'auto' | 'tah' | 'prehravani') {
    clearTimeout(odlozenyZapis);
    // Při tažení i přehrávání se adresa přepisuje nejvýš pětkrát za vteřinu; první změna po klidu tažení
    // založí nový záznam historie, přehrávání jen přepisuje.
    if ((rezim === 'tah' || rezim === 'prehravani') && performance.now() - posledniZapis < 200) {
      odlozenyZapis = setTimeout(() => zapisAdresy('replace'), 200);
      return;
    }
    if (rezim === 'tah') rezim = 'auto';
    if (rezim === 'prehravani') rezim = 'replace';
    const hledani = zapisAdresu({ rok, obdobi, osoba: osobaId, srovnat: srovnatId, stin }, obdobiProRok(vstup.obdobi, rok));
    if (hledani === location.search) return;
    const ted = performance.now();
    const push = rezim === 'push' || (rezim === 'auto' && ted - posledniZapis > 800);
    posledniZapis = ted;
    const url = `${location.pathname}${hledani}`;
    if (push) history.pushState(null, '', url);
    else history.replaceState(null, '', url);
  }
  function prectiAdresy() {
    zastavPrehravani(false);
    pribeh = null;
    const s = prectiAdresu(location.search, {
      rok: vychoziRok,
      rozsah: vstup.rozsah,
      osoby: new Set(podleId.keys()),
      obdobi: new Set(vstup.obdobi.filter((o) => o.otevrene).map((o) => o.id)),
    });
    rok = s.rok;
    obdobi = s.obdobi && vstup.obdobi.some((o) => o.id === s.obdobi && s.rok >= o.okno.od && s.rok <= o.okno.do) ? s.obdobi : obdobiProRok(vstup.obdobi, s.rok, obdobi);
    osobaId = s.osoba && zijeVRoce(podleId.get(s.osoba)!, s.rok) ? s.osoba : undefined;
    srovnatId = s.srovnat;
    stin = s.stin;
    okno = oknoReky(rok, sirkaOkna, vstup.rozsah);
    zprava = null;
    return s;
  }

  // ── Změny ──────────────────────────────────────────────────────────────────
  let casovac: ReturnType<typeof setTimeout> | undefined;
  function ukazZpravu(text: string) {
    zprava = text;
    clearTimeout(casovac);
    casovac = setTimeout(() => (zprava = null), 4500);
  }
  onDestroy(() => clearTimeout(casovac));

  function drzOkno(r: number) {
    const a = naAstro(r);
    const [od, do_] = [naAstro(okno[0]), naAstro(okno[1])];
    const okraj = (do_ - od) * 0.12;
    if (a < od + okraj || a > do_ - okraj || do_ - od !== sirkaOkna) okno = oknoReky(r, sirkaOkna, vstup.rozsah);
  }

  function zmenaRoku(novy: number, zdroj: 'tah' | 'klavesa' | 'tlacitko' | 'konec-tahu' | 'skok') {
    let r = omezRok(novy, vstup.rozsah[0], vstup.rozsah[1]);
    if (r === 0) r = rok < 0 ? 1 : -1;
    const predtim = rok;
    rok = r;
    obdobi = obdobiProRok(vstup.obdobi, r, obdobi);
    if (zdroj !== 'tah' && zdroj !== 'konec-tahu') drzOkno(r);
    const o = osoba;
    if (o && zijeVRoce(o, predtim) && !zijeVRoce(o, r)) {
      const z = zivotOsoby(o)!;
      ukazZpravu(r > z.do ? zpravaOSmrti(o) : `${o.jmeno} se ${o.zena ? 'narodí' : 'narodí'} až roku ${rokText(z.od)}.`);
      osobaId = undefined;
    }
    zapisAdresy(zdroj === 'tlacitko' || zdroj === 'skok' ? 'push' : zdroj === 'konec-tahu' ? 'replace' : zdroj === 'tah' ? 'tah' : 'auto');
  }

  function vyber(id: string, odkud: 'mapa' | 'reka' | 'karta' = 'mapa') {
    const o = podleId.get(id);
    if (!o) return;
    if (id !== osobaId) zastavZivot();
    odlozPribeh();
    osobaId = id;
    if (srovnatId === id) srovnatId = undefined;
    if (!zijeVRoce(o, rok)) {
      // Člověk z řeky nebo ze vztahů, který v tomto roce nežije: posuň čas do jeho života.
      const z = zivotOsoby(o)!;
      const cil = rok < z.od ? z.od : z.do;
      rok = cil;
      obdobi = obdobiProRok(vstup.obdobi, cil, obdobi);
      drzOkno(cil);
    }
    // Na telefonu zůstane řeka otevřená, když se člověk vybral v ní; jinak se ukáže jeho karta.
    if (!telefon || odkud !== 'reka') {
      karta = true;
      if (telefon) reka = false;
    }
    zapisAdresy('push');
  }
  function zavrit() {
    zastavZivot();
    karta = false;
    if (!osobaId) return;
    osobaId = undefined;
    zapisAdresy('push');
  }
  /** Člověk v roce, kdy na místě byl (tiché místo na mapě). */
  function vyberVRoce(id: string, r: number) {
    const o = podleId.get(id);
    if (!o || !zijeVRoce(o, r)) return vyber(id, 'mapa');
    zastavPrehravani();
    rok = omezRok(r, vstup.rozsah[0], vstup.rozsah[1]);
    obdobi = obdobiProRok(vstup.obdobi, rok, obdobi);
    drzOkno(rok);
    vyber(id, 'mapa');
  }
  function ukazMisto(id: string) {
    if (telefon) karta = false;
    void mapa?.ukazMisto(id);
  }
  function vyberObdobi(id: number) {
    const ob = vstup.obdobi.find((o) => o.id === id);
    if (!ob || !ob.otevrene || id === obdobi) return;
    zastavPrehravani();
    pribeh = null;
    obdobi = id;
    if (rok < ob.okno.od || rok > ob.okno.do) {
      // Rok, ve kterém v období žije nejvíc lidí z atlasu.
      let nej = ob.okno.od;
      let pocet = -1;
      for (let r = ob.okno.od; r <= Math.min(ob.okno.do, vstup.rozsah[1]); r += 10) {
        const n = vstup.lide.filter((o) => o.obdobi === id && zijeVRoce(o, r === 0 ? 1 : r)).length;
        if (n > pocet) [nej, pocet] = [r === 0 ? 1 : r, n];
      }
      rok = nej;
      if (osoba && !zijeVRoce(osoba, rok)) osobaId = undefined;
    }
    okno = oknoReky(rok, sirkaOkna, vstup.rozsah);
    zapisAdresy('push');
  }

  // ── Přehrát život ──────────────────────────────────────────────────────────
  let prehrava = $state(false);
  let snimek = 0;
  let prvniPosun = false;
  /** Zastaví přehrávání života; adresa pak nese rok, kde skončilo. Při Zpět (`zapsat = false`) se adresa nepřepisuje. */
  function zastavZivot(zapsat = true) {
    if (!prehrava) return;
    prehrava = false;
    cancelAnimationFrame(snimek);
    if (zapsat && !prvniPosun) zapisAdresy('replace');
    else clearTimeout(odlozenyZapis);
  }
  /** Zastaví jakékoli přehrávání (život i období): každý zásah do času. */
  function zastavPrehravani(zapsat = true) {
    zastavZivot(zapsat);
    odlozPribeh();
  }
  function posunPrehravani(r: number, o: OsobaV) {
    rok = r;
    // Kamera drží období člověka, dokud rok leží v jeho okně (Aristotelés zůstane v Řecku i po roce 350).
    obdobi = obdobiProRok(vstup.obdobi, r, o.obdobi);
    drzOkno(r);
    if (prvniPosun) {
      prvniPosun = false;
      zapisAdresy('push');
    } else zapisAdresy('prehravani');
  }
  function prehrat() {
    const o = osoba;
    if (!o || omezitPohyb || !zastavky.length || prehrava) return;
    odlozPribeh();
    // Testy si přehrávání zkrátí: window.atlasPrehravani = { delka: 1000, zastaveni: 100 }.
    const nastaveni: NastaveniPrehravani = { ...PREHRAVANI, ...((globalThis as { atlasPrehravani?: Partial<NastaveniPrehravani> }).atlasPrehravani ?? {}) };
    const plan = planPrehravani(o, zastavky, nastaveni);
    if (!plan) return;
    const zacatek = performance.now() - casProRok(plan, rok);
    prehrava = true;
    prvniPosun = true;
    if (casProRok(plan, rok) === 0 && rok !== plan.od) posunPrehravani(plan.od, o);
    // Historie přehrávání: roky, kterými prošlo, i zastávky, které snímek při zátěži přeskočil (rokyMeziSnimky).
    // Testy ji čtou z háčku window.atlasPrehravani.historie, když háček existuje (jinak se nikam neukládá).
    const hacek = (globalThis as { atlasPrehravani?: { historie?: number[] } }).atlasPrehravani;
    const historie: number[] = [rok];
    if (hacek) hacek.historie = historie;
    let predtim = casProRok(plan, rok) - 1;
    const krok = (ted: number) => {
      if (!prehrava) return;
      const t = ted - zacatek;
      for (const h of rokyMeziSnimky(plan, predtim, t)) if (historie[historie.length - 1] !== h) historie.push(h);
      predtim = t;
      const r = rokVCase(plan, t);
      if (r !== rok) posunPrehravani(r, o);
      if (t >= plan.celkem) {
        prehrava = false;
        clearTimeout(odlozenyZapis);
        zapisAdresy('replace');
        return;
      }
      snimek = requestAnimationFrame(krok);
    };
    snimek = requestAnimationFrame(krok);
  }
  function naZastavku(r: number) {
    zastavPrehravani();
    zmenaRoku(r, 'tlacitko');
  }
  // Omezený pohyb zapnutý během přehrávání ho zastaví; vyprávění období zůstane otevřené a student ho obrací sám.
  $effect(() => {
    if (omezitPohyb) untrack(() => zastavZivot());
  });
  $effect(() => {
    if (bezPohybu) untrack(pozastavPribeh);
  });

  // ── Přehrát období: vyprávění ──────────────────────────────────────────────
  let klidny = $state(false);
  let bezPohybu = $derived(omezitPohyb || klidny);
  /** rozehrané vyprávění: období, scéna a jestli jede samo; `odlozeny` = papír je schovaný, ucho nabízí Pokračovat */
  let pribeh = $state<{ obdobi: number; i: number; bezi: boolean; odlozeny: boolean } | null>(null);
  /** jaká část scény už uběhla (0 až 1), pro proužek postupu */
  let postup = $state(0);
  /** rok na ose, dokud během letu mapy běží k roku scény */
  let rokOsy = $state<number | null>(null);
  let scenyObdobi = $derived(pribehy.find((p) => p.obdobi === (pribeh?.obdobi ?? obdobi))?.sceny);
  let vypravi = $derived(!!pribeh && !pribeh.odlozeny);
  let scena = $derived(vypravi ? scenyObdobi![pribeh!.i] : undefined);
  let dalsiObdobi = $derived(pribeh ? pribehy.map((p) => p.obdobi).find((id) => id > pribeh!.obdobi) : undefined);
  /** co z vyprávění potřebuje mapa: koho zvýraznit, kam letět a odkud vede čára */
  let pribehMapy = $derived(vypravi && scena ? {
    id: `${pribeh!.obdobi}-${scena.id}`,
    osoby: scena.osoby.map((o) => o.id),
    misto: scena.misto,
    // Zastavení bez člověka (Bagdád) má na mapě aspoň svůj název.
    nazev: scena.misto && !scena.osoby.length ? scena.nazevMista : undefined,
    odkud: scena.navazuje?.misto && scena.navazuje.misto !== scena.misto ? scena.navazuje.misto : undefined,
    odkudKdo: scena.navazuje?.kdo,
    prosle: [...new Set(scenyObdobi!.slice(0, pribeh!.i).flatMap((s) => (s.misto ? [s.misto] : [])))],
  } : null);
  let snimekPribehu = 0;
  function pozastavPribeh() {
    if (!pribeh?.bezi) return;
    pribeh.bezi = false;
    cancelAnimationFrame(snimekPribehu);
    rokOsy = null;
  }
  /** Student šel vlastní cestou: papír s vyprávěním se schová, scéna si zůstane pamatovaná. */
  function odlozPribeh() {
    if (!pribeh || pribeh.odlozeny) return;
    pozastavPribeh();
    pribeh.odlozeny = true;
  }
  function ukonciPribeh() {
    pozastavPribeh();
    pribeh = null;
    void tick().then(() => document.getElementById('obdobi-prehrat')?.focus());
  }
  /** U úvodu a závěru se tlačítka mění: fokus zůstane v ovládání vyprávění. */
  function drzFokusPribehu() {
    void tick().then(() => {
      const a = document.activeElement;
      if (!a || a === document.body || (a as HTMLButtonElement).disabled) (document.getElementById('pribeh-prehrat') ?? document.getElementById('pribeh-dal'))?.focus();
    });
  }
  /** Ukáže scénu: mapa i lidé skočí rovnou do jejího roku, na ose rok doběhne během letu. */
  function ukazScenu(i: number, adresa: 'push' | 'replace' = 'replace') {
    if (!pribeh) return;
    const s = scenyObdobi![i];
    const odRoku = rokOsy ?? rok;
    cancelAnimationFrame(snimekPribehu);
    pribeh.i = i;
    postup = 0;
    osobaId = undefined;
    rok = s.rok;
    obdobi = pribeh.obdobi;
    rokOsy = null;
    zapisAdresy(adresa);
    if (!pribeh.bezi) { drzOkno(s.rok); return; }
    // Testy vyprávění zrychlí: window.atlasPrehravaniObdobi = { tempo: 0.05 }.
    const tempo = (globalThis as { atlasPrehravaniObdobi?: { tempo?: number } }).atlasPrehravaniObdobi?.tempo ?? 1;
    const let_ = TEMPO.let * tempo;
    const celkem = let_ + dobaSceny(s) * tempo;
    const [a0, a1] = [naAstro(odRoku), naAstro(s.rok)];
    let t = 0;
    let predtim = performance.now();
    if (a0 !== a1) rokOsy = odRoku;
    const krok = (ted: number) => {
      if (!pribeh?.bezi) return;
      // Schovaná karta prohlížeče nebo zadrhnutí vyprávění neposune o víc než desetinu vteřiny.
      t += Math.min(100, Math.max(0, ted - predtim));
      predtim = ted;
      if (rokOsy !== null) {
        const k = Math.min(1, t / let_);
        const r = zAstro(Math.round(a0 + (a1 - a0) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2)));
        rokOsy = k === 1 ? null : r;
        drzOkno(r);
      }
      postup = Math.min(1, t / celkem);
      if (t >= celkem) {
        if (pribeh.i < scenyObdobi!.length - 1) ukazScenu(pribeh.i + 1);
        else {
          pozastavPribeh();
          drzFokusPribehu();
        }
        return;
      }
      snimekPribehu = requestAnimationFrame(krok);
    };
    snimekPribehu = requestAnimationFrame(krok);
  }
  async function prehratObdobi(id = obdobi) {
    const pokracuje = pribeh?.odlozeny && pribeh.obdobi === id;
    if (!pribehy.some((p) => p.obdobi === id)) return;
    zastavZivot();
    karta = false;
    if (reka) reka = false;
    pribeh = { obdobi: id, i: pokracuje ? pribeh!.i : 0, bezi: !bezPohybu, odlozeny: false };
    ukazScenu(pribeh.i, 'push');
    await tick();
    document.getElementById(bezPohybu ? 'pribeh-dal' : 'pribeh-prehrat')?.focus();
  }
  function prepniPribeh() {
    if (!pribeh) return;
    if (pribeh.bezi) return pozastavPribeh();
    if (bezPohybu) return;
    pribeh.bezi = true;
    ukazScenu(pribeh.i);
  }
  function krokPribehu(smer: 1 | -1) {
    if (!pribeh) return;
    const i = pribeh.i + smer;
    if (i < 0 || i >= scenyObdobi!.length) return;
    ukazScenu(i);
    drzFokusPribehu();
  }

  onMount(() => {
    const mqTelefon = matchMedia('(max-width: 899px)');
    const mqPohyb = matchMedia('(prefers-reduced-motion: reduce)');
    const zmenaMedii = () => {
      telefon = mqTelefon.matches;
      omezitPohyb = mqPohyb.matches;
      okno = oknoReky(rok, sirkaOkna, vstup.rozsah);
    };
    zmenaMedii();
    mqTelefon.addEventListener('change', zmenaMedii);
    mqPohyb.addEventListener('change', zmenaMedii);
    // Klidný režim (atribut na <html>, přepínač v záhlaví) vypne přehrávání období stejně jako omezený pohyb.
    const html = document.documentElement;
    const zmenaKlidu = () => (klidny = html.hasAttribute('data-klidny'));
    zmenaKlidu();
    const pozorovatel = new MutationObserver(zmenaKlidu);
    pozorovatel.observe(html, { attributes: true, attributeFilter: ['data-klidny'] });
    try {
      stavVyprav = platnyStavVyprav(JSON.parse(localStorage.getItem(KLIC_VYPRAVY) ?? 'null'), new Set(vypravy.map((v) => v.id)));
    } catch { /* bez úložiště nebo s poškozeným záznamem: výpravy od začátku */ }
    const stav = prectiAdresy();
    try {
      const d = nacti();
      if (potkaniMapa) potkani = new Set(potkaniFilozofove(d, potkaniMapa));
    } catch { /* bez deníku bez razítek */ }
    let pamet: string | null = null;
    try { pamet = localStorage.getItem(KLIC_MAPA_VIC); } catch {}
    karta = !!osobaId;
    reka = pamet === '1' && !telefon;
    // Výprava je napoprvé rozbalená; na telefonu a příště z ní zbyde lístek s otázkou.
    vypravaOtevrena = !telefon && pamet === null;
    const hlidac = new ResizeObserver(zmerBrzy);
    hlidac.observe(mac);
    for (const e of mac.querySelectorAll('.mac__posuvnik, .mac__usi, .vyprava')) hlidac.observe(e);
    document.fonts?.ready.then(zmerBrzy);
    // Z odkazu „Přehrát život na mapě“: karta otevřená, fokus na Přehrát (při omezeném pohybu na Další zastávka).
    if (stav.zivot && osobaId) {
      tick().then(() => document.getElementById(omezitPohyb ? 'zivot-dalsi' : 'zivot-prehrat')?.focus());
    }
    history.replaceState(null, '', `${location.pathname}${zapisAdresu({ rok, obdobi, osoba: osobaId, srovnat: srovnatId, stin }, obdobiProRok(vstup.obdobi, rok))}`);
    const zpet = () => {
      prectiAdresy();
      if (osobaId && !(telefon && reka)) karta = true;
    };
    addEventListener('popstate', zpet);
    return () => {
      mqTelefon.removeEventListener('change', zmenaMedii);
      mqPohyb.removeEventListener('change', zmenaMedii);
      pozorovatel.disconnect();
      hlidac.disconnect();
      cancelAnimationFrame(mereniCeka);
      removeEventListener('popstate', zpet);
      cancelAnimationFrame(snimek);
      cancelAnimationFrame(snimekPribehu);
    };
  });

  const obdobiNyni = $derived(vstup.obdobi.find((o) => o.id === obdobi));
  const vekKratce = (o: OsobaV) => {
    const v = vekVRoce(o, rok);
    return v === null ? '' : `${o.zena ? 'je jí' : 'je mu'} ${o.narozen?.priblizne ? 'asi ' : ''}${let_(v)}`;
  };
</script>

<div class="mac obdobi-{obdobi}" class:mac--reka={reka} class:mac--karta={karta || vypravi} class:mac--pribeh={vypravi} bind:this={mac}>
  <div class="mac__pas">
    <!-- Kartuše jako na staré mapě (redesign-v4): název a rozpětí zvoleného období vytištěné v rámečku na stránce atlasu. -->
    {#if obdobiNyni}<p class="mac__kartuse"><span class="mac__kartuse-nazev">{obdobiNyni.nazev}</span> <span class="mac__kartuse-okno">{obdobiNyni.oknoText}</span></p>{/if}
    <div class="mac__pasek">
    <PasObdobi
      obdobi={vstup.obdobi}
      aktivni={obdobi}
      rok={rokOsy ?? rok}
      {okno}
      hustota={vstup.hustota}
      dejiny={vstup.dejiny}
      rozsah={vstup.rozsah}
      onvyber={vyberObdobi}
      onskok={(r) => {
        zastavPrehravani();
        zmenaRoku(r, 'skok');
      }}
      onpripravuje={(o) => ukazZpravu(`${o.nazev}: připravujeme.`)}
    />
    </div>
  </div>

  <div class="mac__mapa">
    <Mapa
      bind:this={mapa}
      {podklad}
      lide={naMape.filter(ukazat)}
      {jenHlavni}
      onjenhlavni={(z) => (jenHlavni = z)}
      vsichni={vstup.lide}
      udalosti={vstup.udalosti}
      {stinLide}
      {mista}
      {rok}
      vybrany={osobaId}
      {stin}
      {potkani}
      {telefon}
      {zprava}
      omezitPohyb={bezPohybu}
      pribeh={pribehMapy}
      onrukou={pozastavPribeh}
      {zastavky}
      {zakryto}
      {ovladani}
      onvyberroku={vyberVRoce}
      onvyber={(id) => vyber(id, 'mapa')}
      onstin={(z) => {
        stin = z;
        zapisAdresy('push');
      }}
    />
    {#if mezitim.length && !(telefon && (karta || reka || vypravi))}
      <aside class="mezitim" data-prekazka style:right="{zakryto.vpravo + (telefon ? 10 : 18)}px" style:bottom="{zakryto.dole + (telefon ? 54 : 62)}px" aria-label="Mezitím jinde">
        <p class="mezitim__nadpis">Mezitím {kdeJinde}</p>
        <ul>
          {#each mezitim as o (o.id)}
            <li class="obdobi-{o.obdobi}">
              <button type="button" onclick={() => vyber(o.id, 'mapa')} aria-pressed={o.id === osobaId}>
                {#if potkani.has(o.id)}<RazitkoCloveka razitko={razitkoOsoby(o, mista)} obdobi={o.obdobi} velikost={28} />{/if}
                <span><strong>{o.jmeno}</strong> <small>{[vekKratce(o), mista.get(kdeVRoce(o, rok)?.misto ?? '')?.nazev].filter(Boolean).join(' · ')}</small></span>
              </button>
            </li>
          {/each}
        </ul>
        {#if oknoAsie}<a class="mezitim__okno" href={oknoAsie}>Co se tam dělo</a>{/if}
      </aside>
    {/if}
  </div>

  {#if ukazVypravu && vyprava}
    <!-- Výprava: lístek na mapě. Sbalená je jen otázka, celý lístek je tlačítko. -->
    <section class="vyprava" data-prekazka class:vyprava--sbalena={!vypravaOtevrena} class:vyprava--splnena={vypravaSplnena} class:vyprava--cerstva={cerstvaVyprava === vyprava.id} aria-labelledby="vyprava-otazka">
      <div class="vyprava__hlava">
        <p class="vyprava__nad">Výprava{#if seznamVyprav.length > 1}<span class="vyprava__pocet">{`${poradiVypravy} z ${seznamVyprav.length}`}</span>{/if}</p>
        <button type="button" class="vyprava__sbalit" aria-expanded={vypravaOtevrena} aria-controls="vyprava-telo" aria-label={vypravaOtevrena ? 'Sbalit výpravu' : 'Rozbalit výpravu'} onclick={() => (vypravaOtevrena = !vypravaOtevrena)}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 7l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </div>
      <h2 class="vyprava__otazka" id="vyprava-otazka" tabindex="-1">{vyprava.otazka}</h2>
      {#if vypravaOtevrena}
        <div id="vyprava-telo">
          {#if vypravaSplnena}
            <p class="vyprava__sedi" role="status"><span class="vyprava__razitko">Sedí</span> <span class="vyprava__odpoved">{vyprava.odpoved}</span></p>
          {:else}
            <p class="vyprava__pokyn">{vyprava.pokyn}</p>
          {/if}
          {#if seznamVyprav.length > 1}
            <button type="button" class="blok__tl blok__tl--vedlejsi vyprava__dalsi" onclick={dalsiVypravu}>Další výprava</button>
          {/if}
        </div>
      {/if}
    </section>
  {/if}

  {#if !karta && !vypravi}
    <button type="button" class="mac__kdo" data-prekazka aria-expanded="false" onclick={prepniKartu}>
      <svg width="20" height="20" aria-hidden="true"><use href="/ikony/ui.svg#hledat" /></svg>Najít člověka <span class="mac__kdo-pocet">právě žije {zijici.length}</span>
    </button>
  {/if}

  <!-- Uši nad osou: přehrát období a otevřít řeku. -->
  <div class="mac__usi" data-prekazka>
    {#if !vypravi && pribehy.some((p) => p.obdobi === obdobi)}
      <button type="button" class="po" id="obdobi-prehrat" onclick={() => prehratObdobi()}>
        <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9.5-5.5z" /></svg>{pribeh ? TO.pokracovat : bezPohybu ? TO.projit : TO.prehrat}
      </button>
    {/if}
    <button type="button" class="ucho" aria-expanded={reka} aria-controls="panel-reka" onclick={prepniReku}>
      <svg class="ucho__reka" width="20" height="16" viewBox="0 0 20 16" aria-hidden="true"><path d="M1 3h11M6 8h13M3 13h9" /></svg>Řeka životů
      <svg class="ucho__sip" width="14" height="14" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 11l5-5 5 5" /></svg>
    </button>
  </div>

  <div class="mac__posuvnik">
    <Posuvnik
      rok={rokOsy ?? rok}
      zije={zijici.length}
      {okno}
      rozsah={vstup.rozsah}
      {kotvy}
      onzmena={(r, zdroj) => {
        zastavPrehravani();
        zmenaRoku(r, zdroj);
      }}
      onokno={(o) => {
        zastavPrehravani();
        okno = o;
      }}
    />
  </div>

  <div class="mac__zalozky" role="tablist" aria-label="Panel">
    <button type="button" role="tab" id="tab-clovek" aria-controls="panel-karta" aria-selected={karta} onclick={prepniKartu}>{osoba ? `Člověk: ${osoba.jmeno}` : 'Najít člověka'}</button>
    <button type="button" role="tab" id="tab-reka" aria-controls="panel-reka" aria-selected={reka} onclick={prepniReku}>Řeka životů</button>
  </div>

  {#if reka}
    <div class="mac__reka" id="panel-reka" role={telefon ? 'tabpanel' : undefined} aria-labelledby={telefon ? 'tab-reka' : undefined}>
      <Reka lide={vstup.lide.filter(ukazat)} vztahy={vstup.vztahy} {mista} {rok} {okno} vybrany={osobaId} {telefon} obdobi={vstup.obdobi} onvyber={(id) => vyber(id, 'reka')} />
    </div>
  {/if}

  {#if vypravi && scena}
    <PribehObdobi
      sceny={scenyObdobi!}
      i={pribeh!.i}
      obdobi={obdobiNyni!}
      bezi={pribeh!.bezi}
      {postup}
      {bezPohybu}
      {telefon}
      dalsi={vstup.obdobi.find((o) => o.id === dalsiObdobi)}
      onprepni={prepniPribeh}
      onkrok={krokPribehu}
      onznovu={() => { pribeh!.bezi = !bezPohybu; ukazScenu(0); }}
      ondalsi={() => { if (dalsiObdobi) void prehratObdobi(dalsiObdobi); }}
      onzavrit={ukonciPribeh}
    />
  {/if}

  {#if karta}
  <aside class="mac__karta" id="panel-karta" role={telefon ? 'tabpanel' : undefined} aria-labelledby={telefon ? 'tab-clovek' : undefined} aria-label={telefon ? undefined : osoba ? 'Karta člověka' : 'Kdo právě žije'}>
    <KartaCloveka
      {osoba}
      {rok}
      lide={vstup.lide}
      {podleId}
      vztahy={vstup.vztahy}
      {mista}
      udalosti={vstup.udalosti}
      obdobi={vstup.obdobi}
      {zijici}
      srovnat={srovnatId}
      onvyber={(id) => vyber(id, 'karta')}
      onsrovnat={(id) => {
        srovnatId = id;
        zapisAdresy('push');
      }}
      onzavrit={zavrit}
      onmisto={ukazMisto}
      {zastavky}
      {prehrava}
      mohuPrehrat={!omezitPohyb}
      onprehrat={prehrat}
      onzastavit={() => zastavPrehravani()}
      onzastavka={naZastavku}
      {potkani}
    />
  </aside>
  {/if}
</div>

<style>
  /* Mapa vyplňuje všechno pod pásem období; osa, řeka, karta a výprava jsou papíry nad ní. */
  .mac {
    --zlab: 260px;
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 66px minmax(0, 1fr) 82px auto;
    height: calc(100dvh - var(--hlavicka) - 1px);
    min-height: 560px;
    /* Při omezeném pohybu dává global.css všemu přechod 0,01 ms: řádky mřížky by se o snímek opozdily za měřením. */
    transition-property: none;
  }
  /* Pás leží na poli doby; tlačítka a rozbalený přehled jsou papír a berou si barvy listu. Nese Přehled dějin, musí
     proto ležet nad mapou i papíry. */
  .mac__pas { --linka: var(--na2, var(--tuzka)); position: relative; z-index: 10; }
  .mac__kartuse { flex: none; display: inline-flex; flex-direction: column; justify-content: center; gap: 2px; margin: -2px var(--s-4) 0 0; padding: 0 var(--s-4) 0 0; border-right: 1.5px solid var(--linka); line-height: 1.05; }
  .mac__kartuse-nazev { font-family: var(--font-titul); font-size: var(--fs-titulek); font-weight: 500; color: var(--na, var(--ink)); white-space: nowrap; }
  .mac__kartuse-okno { font-family: var(--font-sans); font-size: var(--fs-popisek); color: var(--na2, var(--p)); font-weight: 600; white-space: nowrap; }
  .mac__pas { grid-area: 1 / 1 / 2 / -1; display: flex; align-items: flex-start; gap: var(--s-2); min-width: 0; padding: 14px var(--s-6) 0 var(--s-7); background: var(--zrno-pole) var(--pole, var(--papir)); }
  .mac__pasek { flex: 1; min-width: 0; height: 100%; }
  .mac__mapa { grid-area: 2 / 1 / -1 / -1; position: relative; min-width: 0; min-height: 0; }
  .mac__posuvnik, .mac__reka { grid-column: 1; z-index: 3; min-width: 0; background: var(--zrno) var(--list); }
  /* Rok je na obrazovce jednou, velký u posuvníku. Posuvník má stejný pravý okraj jako řeka pod ním: jezdec sedí na čáru roku. */
  .mac__posuvnik { --posuvnik-rok: 30px; grid-row: 3; padding: 0 var(--s-4) 6px var(--s-3); border-top: 1.5px solid var(--ink); }
  .mac__reka { grid-row: 4; height: clamp(200px, 34dvh, 320px); padding: 0 var(--s-4) 0 var(--s-3); border-top: 1px solid var(--linka); }
  .mac :global(.mac__karta) { grid-area: 2 / 2 / -1 / 3; z-index: 4; width: 420px; min-height: 0; overflow-y: auto; scrollbar-width: thin; overscroll-behavior: contain; padding: 0 var(--s-2) var(--s-4); background: var(--zrno) var(--papir); box-shadow: -1.5px 0 0 var(--ink), -14px 0 26px -18px rgb(0 0 0 / .5); }
  @media (prefers-reduced-motion: no-preference) {
    :global(:root:not([data-klidny])) :is(.mac__karta, .mac__reka) { animation: papir-prijede var(--d-listek) var(--k-papir); }
    :global(:root:not([data-klidny])) .mac__reka { --odkud: 0 24px; }
  }
  @keyframes papir-prijede { from { translate: var(--odkud, 32px 0); opacity: .4; } }
  .mac__zalozky { display: none; }

  .mac__kdo {
    grid-area: 2 / 1 / 3 / 2;
    justify-self: end;
    align-self: start;
    z-index: 4;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    margin: 18px 80px 0 0;
    padding: 0 16px 0 12px;
    border: 0;
    border-radius: 4px;
    background: var(--ink);
    box-shadow: 0 0 0 1px var(--list), 2px 4px 8px -2px rgb(0 0 0 / .4);
    color: var(--na-inkoustu);
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }
  .mac__kdo-pocet { padding-left: 10px; border-left: 1px solid color-mix(in srgb, var(--na-inkoustu) 40%, transparent); font-weight: 500; }
  @media (hover: hover) { .mac__kdo:hover { text-decoration: underline; text-underline-offset: 4px; } }
  .mac__kdo:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }

  /* Uši: papírové záložky, které vykukují nad osou. */
  .mac__usi { grid-area: 2 / 1 / 3 / 2; align-self: end; justify-self: end; z-index: 4; display: flex; align-items: flex-end; gap: 6px; margin-right: 18px; }
  .po, .ucho {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    height: 44px;
    padding: 0 14px;
    border: 1.5px solid var(--ink);
    border-bottom: 0;
    border-radius: 5px 5px 0 0;
    background: var(--list);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }
  .po, .ucho { gap: 9px; }
  .po svg { fill: var(--p); }
  .ucho svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .ucho__reka { color: var(--p); }
  .ucho__sip { transition: rotate var(--d-listek) var(--k-papir); }
  .ucho[aria-expanded='true'] .ucho__sip { rotate: 180deg; }
  .po:focus-visible, .ucho:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  @media (hover: hover) { .po:hover, .ucho:hover { background: var(--listek); } }

  .mezitim {
    position: absolute;
    z-index: 8;
    max-width: 260px;
    padding: var(--s-2) var(--s-3);
    border-radius: 3px;
    background: var(--zrno) var(--list);
    box-shadow: 0 0 0 1px var(--tuzka), 2px 3px 0 0 var(--karton);
    font-family: var(--font-sans);
  }
  .mezitim__nadpis { margin: 0 0 4px; font-size: 13px; font-weight: 600; color: var(--ink-3); }
  .mezitim ul { margin: 0; padding: 0; list-style: none; }
  .mezitim button { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 2px 0; border: 0; background: none; color: var(--ink); text-align: left; font-size: var(--fs-drobny); line-height: 1.25; cursor: pointer; }
  .mezitim button[aria-pressed='true'] strong { text-decoration: underline; text-decoration-color: var(--p); text-decoration-thickness: 2px; }
  .mezitim small { display: block; font-size: var(--fs-popisek); color: var(--ink-3); }
  .mezitim__okno { display: flex; align-items: center; min-height: 36px; color: var(--ink); font-size: var(--fs-drobny); font-weight: 600; text-decoration: underline; text-decoration-color: var(--tuzka); text-underline-offset: 0.15em; }
  .mezitim__okno:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  @media (hover: hover) { .mezitim button:hover strong { text-decoration: underline; } }

  /* Výprava: lístek v papíru doby vlevo nahoře na mapě; sbalená je jen otázka. */
  .vyprava { grid-area: 2 / 1 / 3 / 2; align-self: start; justify-self: start; position: relative; z-index: 4; width: min(350px, calc(100% - 420px)); max-height: calc(100% - 70px); overflow-y: auto; margin: 18px 0 0 18px; padding: 8px 8px 16px 18px; border-radius: 3px; background: var(--zrno) var(--list); box-shadow: inset 6px 0 0 var(--pp), 0 0 0 1px var(--tuzka), 2px 3px 0 0 var(--karton); font-family: var(--font-sans); }
  .vyprava--sbalena { padding-bottom: 10px; }
  .vyprava__hlava { display: flex; align-items: center; justify-content: space-between; }
  .vyprava__sbalit { display: grid; place-items: center; width: 44px; height: 36px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; }
  .vyprava__sbalit svg { transition: rotate var(--d-listek) var(--k-papir); rotate: 180deg; }
  .vyprava--sbalena .vyprava__sbalit svg { rotate: 0deg; }
  .vyprava--sbalena .vyprava__sbalit::after { content: ''; position: absolute; inset: 0; }
  .vyprava__sbalit:focus-visible { outline: 2px solid var(--ink); outline-offset: -3px; }
  .vyprava--sbalena .vyprava__otazka { font-family: var(--font-sans); font-size: 15px; font-weight: 600; line-height: 1.3; }
  .vyprava__dalsi { margin-top: var(--s-4); }
  .vyprava__nad { margin: 0; font-size: 13px; font-weight: 600; color: var(--ink-3); }
  .vyprava__otazka { margin: 0; font-family: var(--font-serif); font-size: var(--fs-h3); font-weight: 400; line-height: 1.15; color: var(--ink); }
  .vyprava__pocet { margin-left: .9em; font-weight: 500; }
  .vyprava__otazka:focus { outline: none; }
  .vyprava__otazka:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .vyprava__pokyn { margin: var(--s-2) 0 0; font-family: var(--font-ruka); font-size: var(--fs-ruka); line-height: var(--lh-ruka); color: var(--ruka); }
  /* Odpověď je vysvětlení z dat: tiskem, ne Kalamem (Kalamem jen pokyn a co píše student). */
  .vyprava__sedi { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 12px; margin: var(--s-3) 0 0; color: var(--ink); }
  .vyprava__odpoved { flex: 1 1 220px; font-size: var(--fs-maly); line-height: 1.45; }
  .vyprava__razitko {
    display: inline-block;
    padding: 2px 10px 3px;
    border: 2px solid var(--p);
    outline: 1px solid var(--p);
    outline-offset: 2px;
    border-radius: var(--r-razitko);
    color: var(--p);
    font-family: var(--font-sans);
    font-size: var(--fs-drobny);
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
    rotate: -6deg;
  }
  /* Razítko dopadne jen ve chvíli splnění (ne po obnovení stránky); při omezeném pohybu a v Klidném režimu stojí. */
  .vyprava--cerstva .vyprava__razitko { animation-name: razitko-dopad; animation-duration: var(--d-listek); animation-timing-function: var(--k-dopad); animation-fill-mode: both; }
  @media (prefers-reduced-motion: reduce) { .vyprava--cerstva .vyprava__razitko { animation: none; } }
  :global(:root[data-klidny]) .vyprava--cerstva .vyprava__razitko { animation: none; }

  @media (max-width: 1240px) and (min-width: 900px) {
    .mac { --zlab: 220px; }
    .mac :global(.mac__karta) { width: 380px; }
    .mac__posuvnik { --posuvnik-rok: 25px; }
    .mac--karta .vyprava { width: 280px; }
  }
  /* Telefon: mapa přes celou plochu, dole osa, záložky a pod nimi list, který vyjede přes mapu. */
  @media (max-width: 899px) {
    .mac {
      --zlab: 16px;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: 50px minmax(0, 1fr) 76px 48px 0;
      height: calc(100dvh - var(--hlavicka) - var(--spodni-lista) - env(safe-area-inset-bottom));
      min-height: 480px;
    }
    .mac--karta, .mac--reka { grid-template-rows: 50px minmax(0, 1fr) 76px 48px minmax(0, 46%); }
    .mac__kartuse, .ucho, .mac__kdo { display: none; }
    .mac__pas { padding: 8px var(--s-3) 0; }
    .mac__posuvnik { --posuvnik-rok: 22px; padding: 0; }
    .mac__zalozky { grid-area: 4 / 1; z-index: 4; display: grid; grid-template-columns: 1fr 1fr; background: var(--list); border-top: 1px solid var(--linka); }
    .mac__zalozky button { min-width: 0; min-height: 47px; padding: 0 var(--s-3); border: 0; border-bottom: 3px solid transparent; background: none; color: var(--ink); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
    .mac__zalozky button + button { border-left: 1px solid var(--linka); }
    .mac__zalozky button[aria-selected='true'] { background: var(--ink); color: var(--na-inkoustu); }
    .mac__zalozky button:focus-visible { outline: 2px solid var(--p); outline-offset: -4px; }
    .mac__reka, .mac :global(.mac__karta) { grid-area: 5 / 1; width: auto; height: auto; padding: 0; box-shadow: none; border-top: 0; --odkud: 0 40px; }
    .mac__usi { margin-right: 10px; }
    /* Nad otevřeným listem je mapa nízká: skoky v čase ustoupí doleva, ať nelezou pod nástroje mapy. */
    .mac--karta .mac__usi, .mac--reka .mac__usi { justify-self: start; margin: 0 0 0 10px; }
    /* Vyprávění: list zespodu zabere i místo záložek. */
    .mac--pribeh { grid-template-rows: 50px minmax(0, 1fr) 76px 0 minmax(0, 52%); }
    .mac--pribeh .mac__zalozky { display: none; }
    .mezitim { max-width: 200px; padding: 6px 10px; }
    .vyprava { width: calc(100% - 84px); margin: 10px 0 0 10px; padding: 4px 4px 12px 16px; max-height: calc(100% - 60px); }
    .vyprava__otazka { font-size: var(--fs-titulek); }
    .vyprava__sbalit { height: 44px; }
    /* Nad otevřeným listem zbývá na výpravu pár řádků: otázka drobně a odpověď vedle razítka, ať je vidět celá. */
    .mac--karta .vyprava { padding-top: 0; }
    .mac--karta .vyprava__otazka { font-family: var(--font-sans); font-size: 15px; font-weight: 600; line-height: 1.3; }
    .mac--karta .vyprava__sedi { flex-wrap: nowrap; margin-top: 6px; }
    .mac--karta .vyprava__odpoved { flex-basis: 0; font-size: 13px; line-height: 1.35; }
  }
</style>
