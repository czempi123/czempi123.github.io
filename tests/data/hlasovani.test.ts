// Pravidla místnosti pro hlasování telefonem (src/lib/hlasovani.ts).
import { describe, expect, it } from 'vitest';
import { ctiKod, ctiZpravu, hlasuj, kolikHlasovalo, napisKod, NEJVIC_HLASU, novaMistnost, novaZnacka, novyKod, otevri, proPlatno, proTelefon, zavri } from '../../src/lib/hlasovani';

const A = 'a'.repeat(32), B = 'b'.repeat(32);
const m0 = () => otevri(novaMistnost(A), 'utect-hlas-pred', ['uteku', 'zustanu']);

describe('místnost', () => {
  it('jeden telefon má jeden hlas a smí ho změnit', () => {
    let m = hlasuj(m0(), A, 'utect-hlas-pred', 'uteku');
    m = hlasuj(m, B, 'utect-hlas-pred', 'uteku');
    m = hlasuj(m, A, 'utect-hlas-pred', 'zustanu');
    expect(proPlatno(zavri(m), 2)).toMatchObject({ hlasovalo: 2, pocty: { uteku: 1, zustanu: 1 } });
    expect(proTelefon(m, A).muj).toBe('zustanu');
  });
  it('počty dostane plátno až po zavření', () => {
    const m = hlasuj(m0(), A, 'utect-hlas-pred', 'uteku');
    expect(proPlatno(m, 1).pocty).toBeNull();
    expect(JSON.stringify(proPlatno(zavri(m), 1))).not.toContain(A);
  });
  it('po zavření, k jiné otázce a s neznámou možností se nehlasuje', () => {
    const m = m0();
    expect(hlasuj(zavri(m), A, 'utect-hlas-pred', 'uteku').hlasy).toEqual({});
    expect(hlasuj(m, A, 'jina', 'uteku')).toBe(m);
    expect(hlasuj(m, A, 'utect-hlas-pred', 'nevim')).toBe(m);
  });
  it('nová otázka smaže staré hlasy', () => {
    const m = otevri(hlasuj(m0(), A, 'utect-hlas-pred', 'uteku'), 'utect-hlas-po', ['uteku', 'zustanu']);
    expect(m.hlasy).toEqual({});
    expect(proTelefon(m, A)).toEqual({ t: 'otazka', prvek: 'utect-hlas-po', otevreno: true, muj: null });
  });
  it('víc hlasů, než se vejde do počítadla, nepřijme', () => {
    let m = m0();
    for (let i = 0; i < NEJVIC_HLASU + 5; i++) m = hlasuj(m, String(i).padStart(32, '0'), 'utect-hlas-pred', 'uteku');
    expect(Object.keys(m.hlasy)).toHaveLength(NEJVIC_HLASU);
  });
});

describe('kód a zprávy', () => {
  it('kód jde přečíst z adresy i z pole', () => {
    expect(ctiKod('#K7M2PQ')).toBe('K7M2PQ');
    expect(ctiKod(' k7m 2pq ')).toBe('K7M2PQ');
    for (const x of ['', 'K7M2P', 'K7M2P0', 'K7M2PQR']) expect(ctiKod(x)).toBeNull();
    expect(napisKod('K7M2PQ')).toBe('K7M 2PQ');
    for (let i = 0; i < 50; i++) expect(ctiKod(novyKod())).not.toBeNull();
    expect(novaZnacka()).toMatch(/^[0-9a-f]{32}$/);
  });
  it('cizí zpráva neprojde', () => {
    for (const x of ['', 'x', '[]', 'null', '{"t":"hlas"}', '{"t":"telefon","z":"1"}', '{"t":"otevri","prvek":"a","moznosti":["a"]}', '{"t":"otevri","prvek":"a","moznosti":["a","a"]}', new ArrayBuffer(2)]) expect(ctiZpravu(x)).toBeNull();
    expect(ctiZpravu(JSON.stringify({ t: 'hlas', prvek: 'a', volba: 'b', jmeno: 'x' }))).toEqual({ t: 'hlas', prvek: 'a', volba: 'b' });
  });
  it('věta pod kódem', () => {
    expect(kolikHlasovalo(0, 0)).toBe('Zatím se nikdo nepřipojil.');
    expect(kolikHlasovalo(17, 24)).toBe('Hlasů: 17, telefonů: 24.');
    expect(kolikHlasovalo(5, 3)).toBe('Hlasů: 5, telefonů: 5.');
  });
});
