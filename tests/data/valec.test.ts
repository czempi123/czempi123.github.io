// Kresba Válec (antika-dluh, K2): texty a geometrie ze src/lib/valec.ts.
import { describe, expect, it } from 'vitest';
import { DRAHY, NAMITKA, ROZHOVOR, SOUHRN, TELESA, UDELALO, VYKLAD, naPlatno, obal, poStrceni, stopa, tvarTelesa } from '../../src/lib/valec';

const body = (d: string) => [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
const stredX = (d: string) => body(d).reduce((a, [x]) => a + x, 0) / body(d).length;

describe('válec: tělesa', () => {
  it('každé těleso má svou dráhu a dráhy se neopakují', () => {
    expect(TELESA.map((t) => t.draha)).toEqual(['rovne', 'zatoci', 'stane']);
    expect(new Set(DRAHY.map((d) => d.id)).size).toBe(3);
    expect(Object.keys(UDELALO)).toEqual(TELESA.map((t) => t.id));
  });
  it('úvod výsledek neprozradí, věta po strčení řekne, jak sedí tip', () => {
    for (const t of TELESA) expect(t.uvod).not.toMatch(/rovně|oblouk|zato|zastav|stojí/);
    expect(poStrceni(0, 'rovne')).toContain('Tvůj tip vyšel.');
    expect(poStrceni(1, 'stane')).toContain('„Hned se zastaví“');
    expect(poStrceni(1, 'zatoci')).not.toContain(SOUHRN);
    expect(poStrceni(2, 'stane')).toContain(SOUHRN);
  });
  it('krychli Chrýsippovi nepřipisuje a říká, že za cizí ránu nikdo nemůže', () => {
    expect(VYKLAD.join(' ')).toContain('o válci a káče');
    expect(VYKLAD.join(' ')).not.toMatch(/krychl/i);
    expect(VYKLAD[1]).toContain('není to tvoje chyba');
    expect(NAMITKA.otazka).toContain('nevybral');
  });
  it('každá odpověď má vazbu, která se ptá dál', () => {
    for (const o of [...ROZHOVOR.odpovedi, ...NAMITKA.odpovedi]) expect(o.vazba).toMatch(/\?/);
  });
});

describe('válec: geometrie', () => {
  it('konvexní obal vynechá vnitřní body', () => {
    expect(obal([[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]])).toHaveLength(4);
  });
  it('válec jede rovně, kužel se stočí k nám, krychle skoro stojí', () => {
    const v = body(stopa('valec', 1));
    expect(v.at(-1)![1]).toBe(v[0][1]);
    expect(v.at(-1)![0] - v[0][0]).toBeGreaterThan(200);
    const k = body(stopa('kuzel', 1));
    expect(Math.max(...k.map(([x]) => x))).toBeGreaterThan(k[0][0] + 80);
    expect(k.at(-1)![1]).toBeGreaterThan(k[0][1] + 80);
    const c = body(stopa('krychle', 1));
    expect(c.at(-1)![0] - c[0][0]).toBeLessThan(20);
  });
  it('kužel leží špičkou k nám a špička je na stole', () => {
    const dotyk = naPlatno([0, 50, 0]);
    expect(Math.max(...body(tvarTelesa('kuzel', 0).obrys).map(([, y]) => y))).toBeCloseTo(dotyk[1], 0);
  });
  it('všechno zůstane na plátně', () => {
    for (const t of TELESA) for (let c = 0; c <= 1; c += 0.05) for (const [x, y] of body(tvarTelesa(t.id, c).obrys)) {
      expect(x).toBeGreaterThan(0); expect(x).toBeLessThan(400);
      expect(y).toBeGreaterThan(0); expect(y).toBeLessThan(240);
    }
  });
  it('těleso se po strčení opravdu pohne', () => {
    for (const t of TELESA) expect(stredX(tvarTelesa(t.id, 1).obrys)).not.toBeCloseTo(stredX(tvarTelesa(t.id, 0).obrys), 0);
  });
});
