// Tichý tón na konci Minuty ve vzduchu (celek 14, K2 dodatek): student má zavřené oči, konec minuty musí slyšet.
// Tón se skládá v prohlížeči (Web Audio, žádný soubor ani nic zvenku): dva měkké údery jako miska, potichu.
// Kontext zvuku se musí založit při klepnutí studenta (Safari jinak zvuk nepustí), proto pripravTon() volá
// tlačítko Začít minutu a zahrajTon() konec minuty. Bez Web Audio (starý prohlížeč, test) se nic nestane.
// Na telefonu, kde to jde, se navíc krátce zavibruje.

type Kontext = AudioContext;

export function pripravTon(): Kontext | null {
  const Trida = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
  if (!Trida) return null;
  try {
    const ctx = new Trida();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Jeden úder: základní tón a jeho tichá oktáva, rychlý náběh a dlouhé doznění. */
function uder(ctx: Kontext, zacatek: number, hlasitost: number) {
  for (const [frekvence, podil] of [[528, 1], [1056, 0.25]] as const) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = frekvence;
    g.gain.setValueAtTime(0.0001, zacatek);
    g.gain.exponentialRampToValueAtTime(hlasitost * podil, zacatek + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, zacatek + 2.6);
    osc.connect(g).connect(ctx.destination);
    osc.start(zacatek);
    osc.stop(zacatek + 2.7);
  }
}

export function zahrajTon(ctx: Kontext | null) {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate?.([180, 120, 180]);
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const t = ctx.currentTime + 0.05;
  uder(ctx, t, 0.18);
  uder(ctx, t + 1.3, 0.14);
}
