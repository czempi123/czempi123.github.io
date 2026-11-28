// Blok Video (film-0, K3): adresa přehrávače, kontrola id, co je odemčené, platný stav, zápis do deníku,
// schéma (dvě části s prostorem na zamyšlení i jedna část bez něj, filmy osobností) a kontrola pramenů a náhledů.
import { describe, it, expect } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { parse } from 'yaml';
import {
  ALLOW_PREHRAVACE, jeIdVidea, adresaPrehravace, delkaVidea, platnyStavVidea, maOdhad, odemceno, odpovedOdhadu,
  nadpisZapisu, PRAZDNY_STAV, PUVOD_PREHRAVACE, zpravaPoslouchej, stavZeZpravy, jeZpravaPrehravace, poZprave,
} from '../../src/lib/video';
import { BlokVideo } from '../../src/lib/bloky-schema';
import { kontrolaVidea } from '../../src/lib/kontroly';

const yaml = parse(readFileSync(new URL('../../src/content/bloky/augustin-hrusky.yaml', import.meta.url), 'utf8'));
const zdroje = parse(readFileSync(new URL('../../src/data/zdroje.yaml', import.meta.url), 'utf8')) as {
  prameny: { id: string }[];
  obrazky: { id: string; soubor: string; licence: string; autor: string }[];
};
const prameny = new Set(zdroje.prameny.map((p) => p.id));
const obrazky = new Map(zdroje.obrazky.map((o) => [o.id, o]));

/** Blok s jednou částí bez prostoru na zamyšlení (tvar filmu osobnosti). */
const jednaCast = {
  druh: 'video',
  obdobi: 3,
  nazev: 'Marcus píše v noci',
  zdroje: [],
  casti: [{ youtube: 'pf2Y8Qu4nx8', delka: 50, titulek: 'Marcus píše v noci', nahled: 'augustin-hrusky-1', slovy: [{ obraz: 'Stan u Dunaje.' }] }],
};

describe('přehrávač', () => {
  it('id videa má 11 znaků z A–Z, a–z, 0–9, _ a -', () => {
    expect(jeIdVidea('pf2Y8Qu4nx8')).toBe(true);
    expect(jeIdVidea('QkHUZwcoXDY')).toBe(true);
    expect(jeIdVidea('a_b-c1234XY')).toBe(true);
    expect(jeIdVidea('pf2Y8Qu4nx')).toBe(false);
    expect(jeIdVidea('pf2Y8Qu4nx8x')).toBe(false);
    expect(jeIdVidea('pf2Y8Qu4n?8')).toBe(false);
    expect(jeIdVidea(undefined)).toBe(false);
  });
  it('adresa: youtube-nocookie.com, rel=0, playsinline=1, autoplay=1', () => {
    expect(adresaPrehravace('pf2Y8Qu4nx8')).toBe('https://www.youtube-nocookie.com/embed/pf2Y8Qu4nx8?rel=0&playsinline=1&autoplay=1');
    expect(() => adresaPrehravace('x"><script>')).toThrow();
  });
  it('adresa s původem stránky: enablejsapi=1 a origin; podivný původ se vynechá', () => {
    expect(adresaPrehravace('pf2Y8Qu4nx8', 'https://czempi123.github.io')).toBe(
      'https://www.youtube-nocookie.com/embed/pf2Y8Qu4nx8?rel=0&playsinline=1&autoplay=1&enablejsapi=1&origin=https%3A%2F%2Fczempi123.github.io',
    );
    expect(adresaPrehravace('pf2Y8Qu4nx8', 'http://localhost:4321')).toContain('&origin=http%3A%2F%2Flocalhost%3A4321');
    expect(adresaPrehravace('pf2Y8Qu4nx8', 'null')).toBe('https://www.youtube-nocookie.com/embed/pf2Y8Qu4nx8?rel=0&playsinline=1&autoplay=1');
    expect(adresaPrehravace('pf2Y8Qu4nx8', 'https://a.cz/"><x')).not.toContain('enablejsapi');
  });
});

describe('zprávy přehrávače', () => {
  it('poslouchej: protokol widgetu', () => {
    expect(JSON.parse(zpravaPoslouchej(1))).toEqual({ event: 'listening', id: 1, channel: 'widget' });
  });
  it('stav ze zprávy: onStateChange, infoDelivery, initialDelivery; jiné nic', () => {
    expect(stavZeZpravy('{"event":"onStateChange","info":0,"id":1,"channel":"widget"}')).toBe(0);
    expect(stavZeZpravy({ event: 'onStateChange', info: 1 })).toBe(1);
    expect(stavZeZpravy('{"event":"infoDelivery","info":{"playerState":0,"currentTime":55.5}}')).toBe(0);
    expect(stavZeZpravy('{"event":"initialDelivery","info":{"playerState":-1}}')).toBe(-1);
    expect(stavZeZpravy('{"event":"infoDelivery","info":{"currentTime":3}}')).toBeUndefined();
    expect(stavZeZpravy('{"event":"onReady","info":null}')).toBeUndefined();
    expect(stavZeZpravy('{"event":"onStateChange","info":"0"}')).toBeUndefined();
    expect(stavZeZpravy('ne json')).toBeUndefined();
    expect(stavZeZpravy(null)).toBeUndefined();
    expect(stavZeZpravy(0)).toBeUndefined();
  });
  it('zpráva pro blok jen z youtube-nocookie.com a od vlastního okna', () => {
    const okno = {};
    expect(jeZpravaPrehravace(PUVOD_PREHRAVACE, okno, okno)).toBe(true);
    expect(jeZpravaPrehravace('https://www.youtube.com', okno, okno)).toBe(false);
    expect(jeZpravaPrehravace('http://localhost:4321', okno, okno)).toBe(false);
    expect(jeZpravaPrehravace(PUVOD_PREHRAVACE, {}, okno)).toBe(false);
    expect(jeZpravaPrehravace(PUVOD_PREHRAVACE, undefined, undefined)).toBe(false);
    expect(jeZpravaPrehravace(PUVOD_PREHRAVACE, null, null)).toBe(false);
  });
  it('konec až po přehrávání; úvodní nula ani pauza nezavře', () => {
    let s = { hralo: false };
    expect(poZprave(s, 0).konec).toBe(false);
    expect(poZprave(s, -1).konec).toBe(false);
    s = poZprave(s, 3).sledovani;
    s = poZprave(s, 1).sledovani;
    expect(poZprave(s, 2)).toEqual({ sledovani: { hralo: true }, konec: false });
    expect(poZprave(s, undefined)).toEqual({ sledovani: { hralo: true }, konec: false });
    const k = poZprave(s, 0);
    expect(k.konec).toBe(true);
    // další nula (infoDelivery po onStateChange) už podruhé nezavírá
    expect(poZprave(k.sledovani, 0).konec).toBe(false);
  });
  it('allow povolí celou obrazovku a autoplay', () => {
    expect(ALLOW_PREHRAVACE.split('; ')).toEqual(expect.arrayContaining(['autoplay', 'fullscreen', 'encrypted-media', 'picture-in-picture']));
  });
  it('délka na tlačítku', () => {
    expect(delkaVidea(55.5)).toBe('asi minuta');
    expect(delkaVidea(16.5)).toBe('17 sekund');
    expect(delkaVidea(3)).toBe('3 sekundy');
    expect(delkaVidea(1)).toBe('1 sekunda');
    expect(delkaVidea(130)).toBe('asi 2 minuty');
    expect(delkaVidea(400)).toBe('asi 7 minut');
  });
});

describe('stav a odemčení', () => {
  it('platný stav: tip v rozsahu, slova oříznutá, prázdný stav nic', () => {
    expect(platnyStavVidea({ tip: 2, odhad: '  ', videl2: true }, 4)).toEqual({ tip: 2, odhad: '', videl2: true });
    expect(platnyStavVidea({ tip: null, odhad: ' Chtěli se předvést ' }, 4)).toEqual({ tip: null, odhad: 'Chtěli se předvést', videl2: false });
    expect(platnyStavVidea({ tip: 4, odhad: '' }, 4)).toBeUndefined();
    expect(platnyStavVidea({ tip: 1.5 }, 4)).toBeUndefined();
    expect(platnyStavVidea({ tip: null, odhad: '' }, 4)).toBeUndefined();
    expect(platnyStavVidea('cizí', 4)).toBeUndefined();
    expect(platnyStavVidea(null, 4)).toBeUndefined();
  });
  it('odhad je tip nebo vlastní slova', () => {
    expect(maOdhad(PRAZDNY_STAV)).toBe(false);
    expect(maOdhad({ tip: 0, odhad: '' })).toBe(true);
    expect(maOdhad({ tip: null, odhad: 'parta' })).toBe(true);
  });
  it('prostor na zamyšlení až po otevření části 1, část 2 až po odhadu, zpětná vazba až po části 2', () => {
    expect(odemceno(2, PRAZDNY_STAV, false)).toEqual({ prostor: false, cast2: false, odhad: false, zpetna: false });
    expect(odemceno(2, PRAZDNY_STAV, true)).toEqual({ prostor: true, cast2: false, odhad: false, zpetna: false });
    expect(odemceno(2, { tip: 1, odhad: '', videl2: false }, false)).toEqual({ prostor: false, cast2: true, odhad: true, zpetna: false });
    expect(odemceno(2, { tip: null, odhad: 'parta', videl2: true }, true)).toEqual({ prostor: false, cast2: true, odhad: true, zpetna: true });
  });
  it('jedna část nic neodemyká', () => {
    expect(odemceno(1, PRAZDNY_STAV, true)).toEqual({ prostor: false, cast2: false, odhad: false, zpetna: false });
  });
  it('zápis do deníku', () => {
    expect(odpovedOdhadu('Kvůli partě.', '')).toBe('Kvůli partě.');
    expect(odpovedOdhadu(undefined, ' Chtěli se předvést ')).toBe('Chtěli se předvést');
    expect(odpovedOdhadu('Kvůli partě.', 'Chtěli se předvést.')).toBe('Kvůli partě. Chtěli se předvést.');
    expect(odpovedOdhadu('Kvůli partě', 'Báli se.')).toBe('Kvůli partě. Báli se.');
    expect(nadpisZapisu('Augustinovy hrušky', 'Proč to udělali?')).toBe('Augustinovy hrušky: Proč to udělali?');
  });
});

describe('schéma a obsah', () => {
  it('Augustinovy hrušky: dvě části, čtyři tipy, citát v části 2, prameny a náhledy v datech', () => {
    const b = BlokVideo.parse(yaml);
    expect(b.casti.map((c) => c.youtube)).toEqual(['pf2Y8Qu4nx8', 'QkHUZwcoXDY']);
    expect(b.mezi?.otazka).toBe('Proč to udělali?');
    expect(b.mezi?.tipy.map((t) => t.text)).toEqual(['Měli hlad.', 'Pro zábavu.', 'Kvůli partě.', 'Lákalo je, že se to nesmí.']);
    expect(b.casti[1].citat?.misto).toBe('II, 9, 17');
    expect(b.casti[0].slovy[0].titulek).toBe('Vyznání, kniha II');
    expect(b.casti[0].slovy.at(-1)?.titulek).toBe('Proč to udělali?');
    expect(kontrolaVidea('augustin-hrusky', b, prameny, obrazky)).toEqual([]);
  });
  it('náhledy jsou vlastní snímky 1280 × 720 v public/video/, každý do 120 kB, s licencí', () => {
    const b = BlokVideo.parse(yaml);
    for (const c of b.casti) {
      const o = obrazky.get(c.nahled)!;
      expect(o.soubor).toMatch(/^video\/.+\.jpg$/);
      expect(o.autor).toContain('vlastní video');
      expect(o.licence.length).toBeGreaterThan(1);
      const soubor = new URL(`../../public/${o.soubor}`, import.meta.url);
      expect(statSync(soubor).size).toBeLessThanOrEqual(120 * 1024);
      // Rozměr z hlavičky JPEG (značka SOF0/SOF2: výška, šířka).
      const d = readFileSync(soubor);
      let i = 2;
      while (i < d.length && !(d[i] === 0xff && (d[i + 1] === 0xc0 || d[i + 1] === 0xc2))) i += d[i] === 0xff && d[i + 1] !== 0xff && d[i + 1] !== 0 ? 2 + d.readUInt16BE(i + 2) : 1;
      expect([d.readUInt16BE(i + 7), d.readUInt16BE(i + 5)]).toEqual([1280, 720]);
    }
  });
  it('jedna část bez prostoru na zamyšlení projde (filmy osobností)', () => {
    const b = BlokVideo.parse(jednaCast);
    expect(b.casti).toHaveLength(1);
    expect(b.mezi).toBeUndefined();
  });
  it('dvě části bez prostoru, jedna s ním, špatné id a citát bez záběru neprojdou', () => {
    const cast = jednaCast.casti[0];
    expect(() => BlokVideo.parse({ ...jednaCast, casti: [cast, cast] })).toThrow();
    expect(() => BlokVideo.parse({ ...jednaCast, mezi: { otazka: 'Proč?', vyzva: 'Tipni.', popisek: 'Vlastními slovy', tipy: [] } })).toThrow();
    expect(() => BlokVideo.parse({ ...jednaCast, casti: [{ ...cast, youtube: 'kratke' }] })).toThrow();
    const citat = yaml.casti[1].citat;
    expect(() => BlokVideo.parse({ ...jednaCast, zdroje: ['augustin-vyznani-ii'], casti: [{ ...cast, citat }] })).toThrow();
    expect(() => BlokVideo.parse({ ...jednaCast, casti: [{ ...cast, citat, slovy: [{ obraz: 'Lampa.', citat: true }] }] })).toThrow();
    expect(BlokVideo.parse({ ...jednaCast, zdroje: ['augustin-vyznani-ii'], casti: [{ ...cast, citat, slovy: [{ obraz: 'Lampa.', citat: true }] }] }).casti[0].citat?.zdroj).toBe('augustin-vyznani-ii');
  });
  it('kontrola odhalí neznámý pramen, náhled mimo data i náhled mimo public/video/', () => {
    const b = BlokVideo.parse(jednaCast);
    expect(kontrolaVidea('x', { ...b, zdroje: ['neni'] }, prameny, obrazky)).toHaveLength(1);
    expect(kontrolaVidea('x', { ...b, casti: [{ ...b.casti[0], nahled: 'neni' }] }, prameny, obrazky)).toHaveLength(1);
    expect(kontrolaVidea('x', { ...b, casti: [{ ...b.casti[0], nahled: 'sokrates-louvre' }] }, prameny, obrazky)).toHaveLength(1);
  });
});
