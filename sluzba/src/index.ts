// Služba pro hlasování telefonem (větev hlasovani-qr). Cloudflare Worker a Durable Object: jedna místnost = jeden objekt.
// Nic než běžící hlasování neukládá a po čtyřech hodinách místnost smaže. Pravidla místnosti: ../../src/lib/hlasovani.ts.
//   POST /mistnost         založí místnost, vrátí { kod, klic }
//   WS   /mistnost/<kod>   plátno (první zpráva `ucitel` s klíčem) a telefony (první zpráva `telefon` se značkou)
import { DurableObject } from 'cloudflare:workers';
import {
  ctiKod, ctiZpravu, hlasuj, KONEC, NEJVIC_SPOJENI, NENI, novaMistnost, novaZnacka, novyKod, otevri, proPlatno, proTelefon, zavri, ZIVOT_MISTNOSTI, type Mistnost,
} from '../../src/lib/hlasovani';

interface Env {
  MISTNOSTI: DurableObjectNamespace<MistnostTridy>;
  /** adresy webu, odkud se smí volat, oddělené čárkou */
  WEBY: string;
  /** místní zkouška: workerd na počítači neumí omezení na EU */
  MISTNE?: string;
}
type Kdo = { ucitel: true } | { z: string } | null;

const objekt = (env: Env, kod: string) => {
  const ns = env.MISTNE ? env.MISTNOSTI : env.MISTNOSTI.jurisdiction('eu');
  return ns.get(ns.idFromName(kod));
};

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const web = req.headers.get('Origin') ?? '';
    if (!env.WEBY.split(',').includes(web)) return new Response(null, { status: 403 });
    const hlavicky = { 'Access-Control-Allow-Origin': web, Vary: 'Origin' };
    const { pathname } = new URL(req.url);
    if (pathname === '/mistnost' && req.method === 'POST') {
      for (let i = 0; i < 5; i++) {
        const kod = novyKod();
        const klic = novaZnacka();
        if (await objekt(env, kod).zaloz(klic)) return Response.json({ kod, klic }, { headers: { ...hlavicky, 'Cache-Control': 'no-store' } });
      }
      return new Response(null, { status: 503, headers: hlavicky });
    }
    const kod = pathname.startsWith('/mistnost/') ? ctiKod(pathname.slice('/mistnost/'.length)) : null;
    if (kod && req.headers.get('Upgrade') === 'websocket') return objekt(env, kod).fetch(req);
    return new Response(null, { status: 404, headers: hlavicky });
  },
} satisfies ExportedHandler<Env>;

export class MistnostTridy extends DurableObject<Env> {
  private m: Mistnost | null = null;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p', 'o'));
    void ctx.blockConcurrencyWhile(async () => { this.m = (await ctx.storage.get<Mistnost>('m')) ?? null; });
  }

  async zaloz(klic: string): Promise<boolean> {
    if (this.m) return false;
    this.m = novaMistnost(klic);
    await this.ctx.storage.put('m', this.m);
    await this.ctx.storage.setAlarm(Date.now() + ZIVOT_MISTNOSTI);
    return true;
  }

  async fetch(): Promise<Response> {
    const { 0: klient, 1: server } = new WebSocketPair();
    if (!this.m || this.ctx.getWebSockets().length >= NEJVIC_SPOJENI) {
      // Prohlížeč stav odmítnutého spojení nevidí, proto se přijme a hned zavře s důvodem.
      server.accept();
      server.close(this.m ? 1013 : NENI);
    } else this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: klient });
  }

  async webSocketMessage(ws: WebSocket, data: string | ArrayBuffer) {
    const z = ctiZpravu(data);
    if (!z || !this.m) return;
    const kdo = ws.deserializeAttachment() as Kdo;
    if (!kdo) {
      if (z.t === 'ucitel') {
        if (z.klic !== this.m.klic) { ws.close(NENI); return; }
        ws.serializeAttachment({ ucitel: true });
        this.platnu();
      } else if (z.t === 'telefon') {
        ws.serializeAttachment({ z: z.z });
        ws.send(JSON.stringify(proTelefon(this.m, z.z)));
        this.platnu();
      }
      return;
    }
    if ('ucitel' in kdo) {
      if (z.t === 'otevri') await this.zmen(otevri(this.m, z.prvek, z.moznosti));
      else if (z.t === 'zavri') await this.zmen(zavri(this.m));
      else if (z.t === 'konec') { await this.smaz(); return; }
      else return;
      this.telefonum();
      this.platnu();
    } else if (z.t === 'hlas') {
      await this.zmen(hlasuj(this.m, kdo.z, z.prvek, z.volba));
      ws.send(JSON.stringify(proTelefon(this.m, kdo.z)));
      this.platnu();
    }
  }
  webSocketClose(ws: WebSocket) { this.platnu(ws); }
  webSocketError(ws: WebSocket) { this.platnu(ws); }
  async alarm() { await this.smaz(); }

  private async zmen(m: Mistnost) {
    if (m === this.m) return;
    this.m = m;
    await this.ctx.storage.put('m', m);
  }
  private spojeni(krome?: WebSocket) {
    return this.ctx.getWebSockets().filter((w) => w !== krome && w.readyState === WebSocket.OPEN).map((ws) => ({ ws, kdo: ws.deserializeAttachment() as Kdo }));
  }
  private platnu(krome?: WebSocket) {
    if (!this.m) return;
    const vse = this.spojeni(krome);
    const telefonu = new Set(vse.flatMap((s) => (s.kdo && 'z' in s.kdo ? [s.kdo.z] : []))).size;
    const text = JSON.stringify(proPlatno(this.m, telefonu));
    for (const s of vse) if (s.kdo && 'ucitel' in s.kdo) s.ws.send(text);
  }
  private telefonum() {
    for (const s of this.spojeni()) if (s.kdo && 'z' in s.kdo) s.ws.send(JSON.stringify(proTelefon(this.m!, s.kdo.z)));
  }
  private async smaz() {
    this.m = null;
    for (const ws of this.ctx.getWebSockets()) ws.close(KONEC);
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
  }
}
