// Blok Dialog (celek 12, K1): logika rozhovoru (src/lib/dialog.ts), schéma a ukázky v dílně.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokDialog } from '../../src/lib/bloky-schema';
import {
  prazdnyStav, zvol, odpovedetJinak, prepisUzlu, cekaNa, nabidka, hotovo, zapisDialogu, ukladanyUzel, uzelHotovy,
} from '../../src/lib/dialog';

const nacti = (id: string) => parse(readFileSync(new URL(`../../src/content/bloky/${id}.yaml`, import.meta.url), 'utf8'));
const blok = BlokDialog.parse(nacti('dilna-dialog'));
const zaver = BlokDialog.parse(nacti('dilna-dialog-zaver'));

describe('Dialog: stav rozhovoru', () => {
  it('na začátku je vidět jen první uzel a čeká na volbu', () => {
    const s = prazdnyStav(blok);
    expect(s.dosazeno).toBe(1);
    expect(cekaNa(blok, s, 0)).toBe('volba');
    expect(nabidka(blok, s, 0)).toHaveLength(4);
  });

  it('volba ukáže další uzel; na skrytý uzel volit nejde', () => {
    let s = prazdnyStav(blok);
    expect(zvol(blok, s, 1, 0)).toBe(s);
    s = zvol(blok, s, 0, 1);
    expect(s.dosazeno).toBe(2);
    s = zvol(blok, s, 1, 2);
    expect(s.dosazeno).toBe(3);
    expect(hotovo(blok, s)).toBe(false);
  });

  it('volba s doplňkem čeká na doplňující otázku, teprve pak je uzel hotový', () => {
    let s = zvol(blok, zvol(blok, prazdnyStav(blok), 0, 0), 1, 0);
    s = zvol(blok, s, 2, 0);
    expect(cekaNa(blok, s, 2)).toBe('doplnek');
    expect(nabidka(blok, s, 2).map((v) => v.text)).toEqual(['Nic.', 'Asi ještě něco. Jen nevím co.']);
    expect(uzelHotovy(blok, s, 2)).toBe(false);
    s = zvol(blok, s, 2, 0);
    expect(hotovo(blok, s)).toBe(true);
    // Hotový uzel další volbu nebere.
    expect(zvol(blok, s, 2, 1)).toBe(s);
  });

  it('Odpovědět jinak vrátí jen ten uzel, ostatní odpovědi a viditelné uzly zůstanou', () => {
    let s = zvol(blok, zvol(blok, prazdnyStav(blok), 0, 0), 1, 1);
    s = odpovedetJinak(s, 0);
    expect(s.odpovedi[0]).toBeNull();
    expect(s.odpovedi[1]).toEqual({ volba: 1, doplnek: null });
    expect(s.dosazeno).toBe(3);
    expect(cekaNa(blok, s, 0)).toBe('volba');
  });

  it('neplatná volba stav nezmění', () => {
    const s = prazdnyStav(blok);
    expect(zvol(blok, s, 0, 7)).toBe(s);
    expect(zvol(blok, s, 0, -1)).toBe(s);
  });
});

describe('Dialog: přepis', () => {
  it('před volbou scéna a replika s místem, po volbě řádek studenta, odpověď s proč a návrat', () => {
    const s0 = prazdnyStav(blok);
    expect(prepisUzlu(blok, s0, 0)).toEqual([
      { druh: 'scena', text: expect.stringContaining('Múzy') },
      { druh: 'mluvci', jmeno: 'Filozofie', text: 'Poznáváš mě? Proč mlčíš? Mlčíš studem, nebo úžasem?', misto: 'Útěcha filozofií I, 2' },
    ]);
    const p = prepisUzlu(blok, zvol(blok, s0, 0, 0), 0);
    expect(p.slice(2).map((r) => r.druh)).toEqual(['ty', 'mluvci', 'mluvci']);
    expect(p[3]).toEqual(expect.objectContaining({ proc: expect.stringContaining('I, 2') }));
    expect(p.at(-1)).toEqual(expect.objectContaining({ text: 'Je čas na lék, ne na nářek.', misto: 'Útěcha filozofií I, 2' }));
  });

  it('mlčení stojí v přepisu jako popis děje, ne jako řádek „Ty“', () => {
    const p = prepisUzlu(blok, zvol(blok, prazdnyStav(blok), 0, 3), 0);
    expect(p.slice(2, 4)).toEqual([{ druh: 'scena', text: 'Mlčíš.' }, { druh: 'scena', text: expect.stringContaining('osuší oči') }]);
  });

  it('doplněk: otázka, odpověď studenta a odpověď mluvčího před návratem', () => {
    let s = zvol(blok, zvol(blok, prazdnyStav(blok), 0, 0), 1, 0);
    s = zvol(blok, s, 2, 0);
    expect(prepisUzlu(blok, s, 2).at(-1)!.druh).toBe('mluvci');
    expect(prepisUzlu(blok, s, 2).map((r) => r.text)).toEqual(['Řekneš mi tedy, co je člověk?', 'Rozumný a smrtelný živočich.', 'A nic jiného?']);
    s = zvol(blok, s, 2, 1);
    expect(prepisUzlu(blok, s, 2).map((r) => r.druh)).toEqual(['mluvci', 'ty', 'mluvci', 'ty', 'mluvci', 'mluvci']);
  });

  it('připomenutí: s uloženou odpovědí ji cituje, bez ní řekne jen otázku', () => {
    const s = prazdnyStav(zaver);
    expect(prepisUzlu(zaver, s, 0, 'Nevím.')[0].text).toBe('Na začátku jsem se tě ptala, co je člověk. Odpověděl jsi: „Nevím.“');
    expect(prepisUzlu(zaver, s, 0, null)[0].text).toBe('Na začátku jsem se tě ptala, co je člověk.');
  });
});

describe('Dialog: deník', () => {
  it('ukládá jen označený uzel, a až po odpovědi na něj', () => {
    expect(ukladanyUzel(blok)).toBe(2);
    let s = zvol(blok, zvol(blok, prazdnyStav(blok), 0, 0), 1, 0);
    expect(zapisDialogu(blok, s)).toBeNull();
    s = zvol(blok, s, 2, 2);
    expect(zapisDialogu(blok, s)).toEqual({ otazka: 'Filozofie: Řekneš mi tedy, co je člověk?', odpoved: 'Někdo, koho mají druzí rádi.' });
  });

  it('blok bez označeného uzlu neukládá nic', () => {
    const s = zvol(zaver, prazdnyStav(zaver), 0, 0);
    expect(ukladanyUzel(zaver)).toBe(-1);
    expect(zapisDialogu(zaver, s)).toBeNull();
  });
});

describe('Dialog: schéma a ukázky', () => {
  const zaklad = nacti('dilna-dialog');
  it('výchozí ukladat je false', () => {
    const b = BlokDialog.parse({ ...zaklad, uzly: zaklad.uzly.map((u: object) => ({ ...u, ukladat: undefined })) });
    expect(b.uzly.every((u) => u.ukladat === false)).toBe(true);
  });
  it('odmítne dva ukládané uzly, opakované id, čtyři uzly a jednu volbu', () => {
    expect(BlokDialog.safeParse({ ...zaklad, uzly: zaklad.uzly.map((u: object) => ({ ...u, ukladat: true })) }).success).toBe(false);
    expect(BlokDialog.safeParse({ ...zaklad, uzly: zaklad.uzly.map((u: object) => ({ ...u, id: 'stejne', ukladat: false })) }).success).toBe(false);
    expect(BlokDialog.safeParse({ ...zaklad, uzly: [...zaklad.uzly, { ...zaklad.uzly[1], id: 'ctvrty' }] }).success).toBe(false);
    expect(BlokDialog.safeParse({ ...zaklad, uzly: [{ ...zaklad.uzly[1], volby: [zaklad.uzly[1].volby[0]] }] }).success).toBe(false);
  });
  it('odmítne volbu bez odpovědi i pole na psaní', () => {
    expect(BlokDialog.safeParse({ ...zaklad, uzly: [{ ...zaklad.uzly[1], volby: [{ text: 'A' }, { text: 'B', odpoved: 'x' }] }] }).success).toBe(false);
    expect(BlokDialog.safeParse({ ...zaklad, uzly: [{ ...zaklad.uzly[1], pole: true }] }).success).toBe(false);
  });
  it('připomenutí míří na blok, který má ukládaný uzel', () => {
    for (const u of zaver.uzly) {
      if (!u.pripomen) continue;
      expect(ukladanyUzel(BlokDialog.parse(nacti(u.pripomen.blok)))).toBeGreaterThanOrEqual(0);
    }
  });
  it('citát s místem jen z Útěchy a věty do 25 slov', () => {
    const repliky = [blok, zaver].flatMap((b) => b.uzly.flatMap((u) => [u.replika, u.navrat, ...u.volby.flatMap((v) => [v.odpoved, v.doplnek?.replika, ...(v.doplnek?.volby.map((d) => d.odpoved) ?? [])])]));
    for (const r of repliky) {
      if (r && typeof r !== 'string') expect(r.misto).toMatch(/^Útěcha filozofií [IV]+, \d+$/);
      const text = typeof r === 'string' ? r : r?.text;
      for (const veta of (text ?? '').split(/(?<=[.?!…])\s+/)) expect(veta.split(/\s+/).length).toBeLessThanOrEqual(25);
    }
  });
});
