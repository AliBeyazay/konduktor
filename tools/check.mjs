// Hızlı kontrol: index.html içindeki satır içi betiklerin sözdizimi, sw.js ve manifest.json.
// Kullanım: node tools/check.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let ok = true;
const fail = (m) => { ok = false; console.error('HATA  ' + m); };

const html = readFileSync('index.html', 'utf8');
const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/g;
let m, n = 0;
while ((m = re.exec(html))) {
  if (/\ssrc=/.test(m[1] || '')) continue;
  n++;
  const line = html.slice(0, m.index).split('\n').length;
  try { new vm.Script(m[2], { filename: `index.html:satır ${line}` }); }
  catch (e) { fail(`index.html betik #${n} (satır ${line}): ${e.message}`); }
}
console.log(`index.html: ${n} satır içi betik denetlendi`);

try { new vm.Script(readFileSync('sw.js', 'utf8'), { filename: 'sw.js' }); console.log('sw.js: sözdizimi tamam'); }
catch (e) { fail('sw.js: ' + e.message); }

try { JSON.parse(readFileSync('manifest.json', 'utf8')); console.log('manifest.json: geçerli JSON'); }
catch (e) { fail('manifest.json: ' + e.message); }

const swV = (readFileSync('sw.js', 'utf8').match(/const V='([^']+)'/) || [])[1];
const appV = (html.match(/APPV='([^']+)'/) || [])[1];
console.log(`sürümler: sw önbellek ${swV}, APPV ${appV}`);

for (const k of ['US', 'AS', 'AF', 'SA', 'WD']) {
  if (!html.includes(`/*@@${k}_BEGIN@@*/`) || !html.includes(`/*@@${k}_END@@*/`)) fail(`${k} blok işaretleri eksik`);
}

process.exit(ok ? 0 : 1);
