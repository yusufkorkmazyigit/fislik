/* data/toefl.js denetimi: node tools/check_toefl.js [--audio]
   Kelime sayıları ETS'nin yayımladığı aralıklara, soru sayıları görev türlerine göre denetlenir. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/toefl.js"), "utf8"), ctx);
const T = ctx.window.FISLIK_TOEFL, errs = [], e = (id, m) => errs.push(`${id}: ${m}`);
const wc = s => (s.match(/[A-Za-z0-9$]+(?:[.,'’:-][A-Za-z0-9]+)*/g) || []).length;
const ids = new Set();
Object.entries(T).forEach(([k, list]) => list.forEach(x => { if (ids.has(x.id)) e(x.id, "yinelenen id"); ids.add(x.id); }));
const range = (id, n, a, b, what) => { if (n < a || n > b) e(id, `${what} ${n} kelime (beklenen ${a}–${b})`); };
const qs = (x, min, max) => {
  if (x.qs.length < min || x.qs.length > max) e(x.id, `soru sayısı ${x.qs.length}`);
  x.qs.forEach(([q, o, why], i) => { if (!q || o.length !== 4 || new Set(o).size !== 4 || !why) e(x.id, `soru ${i + 1} eksik/yinelenen seçenek`); });
};
T.words.forEach(x => {
  range(x.id, wc(x.text), 50, 100, "metin");
  const g = gaps(x.text); if (g.length !== 10) e(x.id, `${g.length} boşluk`);
  if (process.argv.includes("--gaps")) console.log(x.id, g.join(" "));
});
/* js/app.js içindeki twGaps ile aynı kural */
function gaps(text){
  const end = text.search(/[.!?]\s/) + 1, out = []; let n = 0;
  text.slice(end).replace(/[A-Za-z]+/g, w => { if (out.length < 10 && ++n % 2 === 0) { if (w.length > 1) { const keep = Math.floor(w.length / 2); out.push(w.slice(0, keep) + "_" + w.slice(keep)); } else n--; } return w; });
  return out;
}
T.daily.forEach(x => { range(x.id, wc(x.text), 15, 150, "metin"); qs(x, 2, 3); });
T.academic.forEach(x => { range(x.id, wc(x.paras.join(" ")), 150, 220, "metin"); qs(x, 5, 5);
  x.qs.forEach(([q]) => { const m = q.match(/(?:word|phrase) "([^"]+)"/); if (m && !x.paras.join(" ").includes(m[1])) e(x.id, `"${m[1]}" metinde yok`); }); });
T.respond.forEach(x => { if (x.opts.length !== 4 || new Set(x.opts).size !== 4 || !x.why) e(x.id, "seçenek/açıklama"); });
T.convs.forEach(x => { range(x.id, wc(x.lines.map(l => l[1]).join(" ")), 35, 110, "konuşma"); qs(x, 2, 2); });
T.announce.forEach(x => { range(x.id, wc(x.text), 40, 85, "duyuru"); qs(x, 2, 2); });
T.talks.forEach(x => { range(x.id, wc(x.text), 100, 250, "konuşma"); qs(x, 4, 4); });
T.build.forEach(x => { if (x.parts.length < 4 || !x.pre || x.parts.includes(x.extra)) e(x.id, "parçalar"); if (!/[.?!]$/.test(x.post || x.parts[x.parts.length - 1])) e(x.id, "sonda noktalama yok"); });
T.emails.forEach(x => { if (x.bullets.length !== 3) e(x.id, "3 madde olmalı"); if (x.sample) range(x.id, wc(x.sample), 90, 170, "örnek"); });
T.discuss.forEach(x => { if (x.sample) range(x.id, wc(x.sample), 100, 170, "örnek"); });
T.repeat.forEach(x => { if (x.lines.length !== 7) e(x.id, "7 cümle olmalı"); const n = x.lines.map(wc); if (n[6] <= n[0]) e(x.id, "uzunluk artmıyor"); });
T.interviews.forEach(x => { if (x.qs.length !== 4) e(x.id, "4 soru olmalı"); if (x.samples) x.samples.forEach((s, i) => range(x.id, wc(s), 60, 110, `örnek ${i + 1}`)); });
if (process.argv.includes("--audio")) {
  const need = [...T.respond, ...T.convs, ...T.announce, ...T.talks].map(x => x.id);
  T.repeat.forEach(x => { need.push(x.id + "-0"); x.lines.forEach((_, i) => need.push(`${x.id}-${i + 1}`)); });
  T.interviews.forEach(x => { need.push(x.id + "-0"); x.qs.forEach((_, i) => need.push(`${x.id}-${i + 1}`)); });
  need.forEach(n => { const f = path.join(root, "audio/toefl", n + ".mp3"); if (!fs.existsSync(f) || fs.statSync(f).size < 3000) e(n, "ses yok/boş"); });
  console.log("ses:", need.length);
}
console.log(Object.entries(T).map(([k, v]) => `${k} ${v.length}`).join(" · "));
console.log(errs.length ? errs.join("\n") : "sorun yok"); process.exit(errs.length ? 1 : 0);
