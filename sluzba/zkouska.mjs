// Zkouška běžící služby: třicet telefonů hlasuje naráz, plátno dostane správné počty.
// node sluzba/zkouska.mjs http://localhost:8791 http://localhost:4391   (služba, web povolený ve WEBY)
import assert from 'node:assert/strict';
const [sluzba, web, telefonu = '30'] = process.argv.slice(2);
const N = Number(telefonu);
const znacka = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');

assert.equal((await fetch(`${sluzba}/mistnost`, { method: 'POST', headers: { Origin: 'https://example.com' } })).status, 403, 'cizí web');
const { kod, klic } = await (await fetch(`${sluzba}/mistnost`, { method: 'POST', headers: { Origin: web } })).json();

/** Spojení, které si pamatuje poslední zprávu a umí počkat na takovou, jaká má přijít. */
function spoj(k, uvod) {
  const ws = new WebSocket(`${sluzba.replace(/^http/, 'ws')}/mistnost/${k}`, { headers: { Origin: web } });
  const x = { ws, posledni: null, kod: null, posli: (z) => ws.send(JSON.stringify(z)), az: async (co, popis) => {
    for (let i = 0; i < 200; i++) { if (x.posledni && co(x.posledni)) return x.posledni; await new Promise((r) => setTimeout(r, 50)); }
    throw new Error(`nedočkal jsem se: ${popis}, poslední ${JSON.stringify(x.posledni)}`);
  } };
  ws.onopen = () => x.posli(uvod);
  ws.onmessage = (e) => { x.posledni = JSON.parse(e.data); };
  ws.onclose = (e) => { x.kod = e.code; };
  return x;
}
const platno = spoj(kod, { t: 'ucitel', klic });
await platno.az((z) => z.t === 'trida', 'plátno');
const cizi = spoj(kod, { t: 'ucitel', klic: znacka() });
const nikde = spoj('ZZZZZZ', { t: 'telefon', z: znacka() });
platno.posli({ t: 'otevri', prvek: 'zkouska', moznosti: ['a', 'b'] });
const t = Array.from({ length: N }, () => spoj(kod, { t: 'telefon', z: znacka() }));
await Promise.all(t.map((x) => x.az((z) => z.prvek === 'zkouska' && z.otevreno, 'otázka')));
const start = performance.now();
t.forEach((x, i) => x.posli({ t: 'hlas', prvek: 'zkouska', volba: i % 3 ? 'a' : 'b' }));
const pred = await platno.az((z) => z.hlasovalo === N, 'všechny hlasy');
console.log(`${N} hlasů za ${Math.round(performance.now() - start)} ms`);
assert.equal(pred.pocty, null);
t[0].posli({ t: 'zavri' });
t[0].posli({ t: 'hlas', prvek: 'zkouska', volba: 'a' });
await t[0].az((z) => z.muj === 'a', 'změna hlasu');
platno.posli({ t: 'zavri' });
const b = Math.ceil(N / 3) - 1;
assert.deepEqual((await platno.az((z) => z.pocty, 'výsledek')).pocty, { a: N - b, b });
assert.equal(cizi.kod, 4004, 'cizí klíč');
assert.equal(nikde.kod, 4004, 'místnost, která není');
platno.posli({ t: 'konec' });
await new Promise((r) => setTimeout(r, 1000));
assert.ok(t.every((x) => x.kod === 4001), 'konec zavře telefony');
console.log('v pořádku');
process.exit(0);
