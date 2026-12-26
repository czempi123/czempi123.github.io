// Rozeber vůz (jinde-asie, K1): stav, texty pod kresbou a rozhovor z pramene (src/lib/rozeber-vuz.ts).
// Průchod v prohlížeči hlídá tests/e2e/okno-jinde.spec.ts.
import { describe, expect, it } from 'vitest';
import { data } from '../../src/lib/data';
import { POHLEDY, PRAZDNY, ROZHOVOR, bezCeho, ceka, jeHotovo, odeber, odpovez, pohledVozu, popisVozu, zbyva, type Stav } from '../../src/lib/rozeber-vuz';

const vuz = pohledVozu('vuz');
const ja = pohledVozu('ja');
/** Odebere kusy v pořadí a na každý odpoví. */
const projdi = (p: typeof vuz, tahy: [string, boolean][]): Stav => tahy.reduce((s, [id, a]) => odpovez(odeber(p, s, id), a), PRAZDNY);

describe('stav kresby', () => {
  it('dva pohledy po čtyřech kusech', () => {
    expect(POHLEDY.map((p) => p.kusy.map((k) => k.id))).toEqual([['kola', 'naprava', 'oj', 'korba'], ['jmeno', 'telo', 'vzpominky', 'povaha']]);
  });
  it('další kus jde odebrat až po odpovědi', () => {
    const s = odeber(vuz, PRAZDNY, 'oj');
    expect(ceka(s)).toBe(true);
    expect(odeber(vuz, s, 'kola')).toBe(s);
    const o = odpovez(s, true);
    expect(ceka(o)).toBe(false);
    expect(zbyva(vuz, o).map((k) => k.id)).toEqual(['kola', 'naprava', 'korba']);
    expect(odpovez(o, false)).toBe(o);
  });
  it('neznámý ani odebraný kus nic nezmění', () => {
    const s = projdi(vuz, [['kola', true]]);
    expect(odeber(vuz, s, 'kola')).toBe(s);
    expect(odeber(vuz, s, 'jmeno')).toBe(s);
  });
});

describe('text pod kresbou', () => {
  it('po kusu se ptá, po Ano shrne, co chybí, po Ne vrátí námitku', () => {
    expect(popisVozu(vuz, odeber(vuz, PRAZDNY, 'kola'))).toBe('Kola leží na zemi a vůz nikam nedojede. Je to pořád vůz?');
    expect(popisVozu(vuz, projdi(vuz, [['kola', true], ['oj', true]]))).toBe('Takže pořád vůz, i bez kol a bez oje. Odeber další kus.');
    expect(popisVozu(vuz, projdi(vuz, [['kola', false]]))).toMatch(/^Vozem ho tedy dělala kola\? Samotná kola ale vůz nejsou\./);
  });
  it('výklad pramene přijde až po poslední odpovědi', () => {
    const tri = projdi(vuz, [['kola', true], ['oj', false], ['korba', false]]);
    for (const s of [PRAZDNY, tri, odeber(vuz, tri, 'naprava')]) expect(popisVozu(vuz, s)).not.toContain('Král s mnichem');
    const konec = odpovez(odeber(vuz, tri, 'naprava'), false);
    expect(jeHotovo(vuz, konec)).toBe(true);
    expect(popisVozu(vuz, konec)).toMatch(/^Podle tebe to přestal být vůz bez kol a bez oje\./);
    expect(popisVozu(vuz, konec)).toContain('jméno, které používáme');
  });
  it('u druhého pohledu stojí vedle Nágasény i ten, kdo nesouhlasí', () => {
    const s = projdi(ja, [['jmeno', true], ['telo', true], ['vzpominky', true], ['povaha', true]]);
    expect(popisVozu(ja, s)).toMatch(/^Podle tebe jsi to pořád ty.*Nágasény.*Šankara by nesouhlasil/);
  });
  it('výčet bez čeho', () => {
    expect(bezCeho(vuz, ['kola'])).toBe('bez kol');
    expect(bezCeho(vuz, ['kola', 'oj', 'korba'])).toBe('bez kol, bez oje a bez korby');
  });
  it('věty mají nejvýš 25 slov', () => {
    const texty = POHLEDY.flatMap((p) => [p.uvod, p.zaver, ...p.kusy.flatMap((k) => [k.stalo, k.namitka])]);
    for (const v of texty.flatMap((t) => t.split(/(?<=[.?!])\s+/))) expect(v.split(/\s+/).length, v).toBeLessThanOrEqual(25);
  });
});

it('rozhovor má pramen v zdroje.yaml a každý mluví ve své replice', () => {
  expect(data.zdroje.prameny.some((z) => z.id === ROZHOVOR.zdroj)).toBe(true);
  expect(ROZHOVOR.vety.map((v) => v.kdo)).toEqual(['Nágaséna', 'Král', 'Nágaséna', 'Král']);
});
