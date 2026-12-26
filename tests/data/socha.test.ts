// Kresba Socha (antika-dluh, K3): cedulky a texty ze src/lib/socha.ts.
import { describe, expect, it } from 'vitest';
import { BEZ_SKRIPTU, CEDULKY, NAMITKA, PLATNO_SOCHY, VYKLAD, hrouda, otazkaCedulky, popisKonce, poUderu, vazbaKusu, type IdCedulky, type StavKusu } from '../../src/lib/socha';

const vsude = [...CEDULKY.flatMap((c) => [c.text, c.uder, c.nechat]), VYKLAD, NAMITKA.otazka, NAMITKA.zaver, ...NAMITKA.odpovedi.flatMap((o) => [o.text, o.vazba]), ...BEZ_SKRIPTU];

describe('socha: cedulky', () => {
  it('nános odpadne, povaha, smutek a řeč dláto zastaví', () => {
    expect(CEDULKY.filter((c) => poUderu(c) === 'odseknuto').map((c) => c.id)).toEqual(['zavist', 'bracha', 'strach']);
    expect(CEDULKY.filter((c) => poUderu(c) === 'narazilo').map((c) => c.id)).toEqual(['ticho', 'smutek', 'rec']);
    for (const c of CEDULKY.filter((c) => !c.nanos)) for (const t of [c.uder, c.nechat]) expect(t).toMatch(/[Tt]ohle není nános/);
  });
  it('žádná cedulka není o vzhledu ani o těle', () => {
    for (const c of CEDULKY) expect(c.text).not.toMatch(/tělo|hubn|tlust|váž|postav|vlas|pleť|nos\b|krásn|oškliv|vypad/i);
  });
  it('otázka cituje cedulku a neprozradí, jak to dopadne', () => {
    CEDULKY.forEach((c, i) => {
      expect(otazkaCedulky(i)).toContain(`„${c.text}“`);
      expect(otazkaCedulky(i)).not.toMatch(/zlat|odpad|zastav|narazí/);
      expect(otazkaCedulky(i)).toMatch(/\?$/);
    });
  });
  it('kdo nechá nános být, dostane důvod, a ne výtku', () => {
    for (const c of CEDULKY) {
      expect(vazbaKusu(c, 'nechano')).toBe(c.nechat);
      expect(vazbaKusu(c, 'nechano')).not.toBe(vazbaKusu(c, poUderu(c)));
    }
    expect(vsude.join(' ')).not.toMatch(/[Ss]právně|[Šš]patně|chybně/);
  });
});

describe('socha: konec', () => {
  const stavy = (o: (id: IdCedulky) => StavKusu) => Object.fromEntries(CEDULKY.map((c) => [c.id, o(c.id)])) as Record<IdCedulky, StavKusu>;
  it('řekne, co leží na zemi, a tvář neslíbí', () => {
    const vse = popisKonce(stavy((id) => poUderu(CEDULKY.find((c) => c.id === id)!)));
    expect(vse).toContain('Na zemi leží závist, výmluva a zbabělost.');
    expect(vse).toContain('Tvář socha nemá');
    expect(popisKonce({ ...stavy(() => 'nechano'), zavist: 'odseknuto' })).toContain('Na zemi leží závist.');
    const nic = popisKonce(stavy(() => 'nechano'));
    expect(nic).toContain('Na zemi neleží nic');
    expect(nic).not.toContain('svítí zlato');
  });
  it('drží podklad: zlato pod hlínou, dva obrazy, socha v kameni nečeká', () => {
    expect(VYKLAD).toContain('zlato, na kterém je hlína');
    expect(VYKLAD).toContain('oba obrazy');
    expect(vsude.join(' ')).not.toMatch(/v (tom )?kameni/);
    expect(NAMITKA.zaver).toContain('ctností');
    for (const o of NAMITKA.odpovedi) expect(o.vazba).toMatch(/\?$/);
  });
});

describe('socha: kresba', () => {
  it('kusy se nepřekrývají a leží nad podstavcem', () => {
    CEDULKY.forEach((a, i) => {
      expect(a.y + a.r).toBeLessThan(PLATNO_SOCHY.zem - 22);
      for (const b of CEDULKY.slice(i + 1)) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(a.r + b.r);
    });
  });
  it('hrouda je pokaždé stejná', () => expect(hrouda(18, 2)).toBe(hrouda(18, 2)));
});
