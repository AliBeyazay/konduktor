// Bot simülasyonu: index.html'in oyun betiğini Node'da (HEADLESS) çalıştırır, botları birbirine karşı oynatır.
// Kullanım: node tools/sim.mjs <oyun sayısı> <harita> <seviyeler> [dosya]
//   node tools/sim.mjs 200 eu expert,hard,hard,hard
// Koltuk avantajı olmasın diye seviyeler her oyunda bir koltuk kaydırılır.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const [, , N = '100', map = 'eu', lv = 'hard,hard,hard,hard', file = 'index.html'] = process.argv;
const html = readFileSync(file, 'utf8');
const main = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)]
  .filter(m => !/\ssrc=/.test(m[1] || '')).map(m => m[2]).sort((a, b) => b.length - a.length)[0];

// gerçek zamanlayıcı yerine sıra: oyunlar saniyeler değil milisaniyeler sürer
const Q = new Map(); let qn = 0;
const mod = { exports: {} };
const ctx = { module: mod, console, setTimeout: fn => { Q.set(++qn, fn); return qn; }, clearTimeout: id => Q.delete(id) };
vm.createContext(ctx);
vm.runInContext(main, ctx, { filename: 'index.html' });
const G = mod.exports, levels = lv.split(',');
const st = {}; let stuck = 0, turns = 0;

for (let g = 0; g < +N; g++) {
  const L = levels.map((_, i) => levels[(i + g) % levels.length]);
  Q.clear();
  G.newGame(L.map((d, i) => ({ name: 'B' + i, isBot: true, diff: d })), null, 'hard', map);
  let steps = 0;
  while (!G.S.over && Q.size && steps++ < 20000) { const [id, fn] = Q.entries().next().value; Q.delete(id); fn(); }
  if (!G.S.over) { stuck++; continue; }
  turns += G.S.turnNo;
  const top = G.S.result[0].total, share = G.S.result.filter(r => r.total === top).length;
  // kart ve vagon korunumu: kural hatası varsa hemen görünür
  const cards = G.S.deck.length + G.S.discard.length + G.S.market.filter(Boolean).length
    + G.S.players.reduce((a, p) => a + Object.values(p.hand).reduce((x, y) => x + y, 0), 0);
  if (cards !== 110) throw new Error('kart sayısı bozuldu: ' + cards);
  if (G.S.hist && G.S.hist.length !== G.S.owners.filter(o => o !== null).length) throw new Error('hamle geçmişi eksik');
  G.S.result.forEach(r => {
    const s = st[L[r.i]] || (st[L[r.i]] = { n: 0, win: 0, pts: 0, done: 0, fail: 0 });
    s.n++; s.pts += r.total; s.done += r.done; s.fail += r.fail; if (r.total === top) s.win += 1 / share;
  });
}
console.log(`${map}: ${N} oyun, takılan ${stuck}, ortalama ${(turns / Math.max(1, N - stuck)).toFixed(1)} tur`);
for (const [k, s] of Object.entries(st)) console.log(`  ${k.padEnd(7)} ortalama ${(s.pts / s.n).toFixed(1)} puan, kazanma %${(100 * s.win / s.n).toFixed(1)}, bilet %${(100 * s.done / (s.done + s.fail)).toFixed(1)} (${(s.done / s.n).toFixed(1)} adet)`);
process.exit(stuck ? 1 : 0);
