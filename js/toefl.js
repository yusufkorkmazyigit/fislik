/* Fişlik TOEFL iBT bölümü (Ocak 2026 biçimi). app.js bu dosyayı ortak yardımcılarla (ctx) başlatır.
   İçerik data/toefl.js'te, sesler audio/toefl/ klasöründe. */
window.FISLIK_TOEFL_UI = ctx => {
"use strict";
const T = window.FISLIK_TOEFL;
if (!T) return null;
const { app, esc, toast, header, footer, navHTML, go, shuffle, fmtTime, wrWords, dayKey, now, DAY, uid, spMime, canRecord } = ctx;

/* ---------- görev türleri ---------- */
const SEC = { R: "Reading", L: "Listening", W: "Writing", S: "Speaking" };
const KINDS = {
  words:      { sec: "R", ic: "Aa", name: "Complete the Words", tr: "Eksik harfleri tamamla", what: "70–100 kelimelik akademik paragraf; ilk cümleden sonra her ikinci kelimenin ikinci yarısı silinmiş, 10 boşluk.",
    tips: ["Önce paragrafı baştan sona oku; konu, boşlukların yarısını kendiliğinden doldurur.", "Çizgi sayısı eksik harf sayısıdır: th_ _ → that / them / they arasından cümleye uyanı seç.", "Küçük kelimeler (of, to, the, with) bedava puandır, önce onları doldur.", "Çoğul -s, geçmiş zaman -ed ve -ing eklerini özneye ve zamana göre kontrol et."] },
  daily:      { sec: "R", ic: "✉", name: "Read in Daily Life", tr: "Günlük metinler", what: "15–150 kelimelik duyuru, mesaj, menü, e-posta; 2–3 soru.",
    tips: ["Önce soruyu, sonra metni oku; bu metinler taranarak okunur.", "Tarih, ücret ve koşul (if, unless, only) içeren satırlar neredeyse her zaman sorulur.", "NOT içeren sorularda üç doğruyu ele, kalan cevaptır."] },
  academic:   { sec: "R", ic: "¶", name: "Read an Academic Passage", tr: "Akademik metin", what: "Yaklaşık 200 kelimelik metin, 5 soru: ana fikir, ayrıntı, kelime, çıkarım, amaç.",
    tips: ["Her paragrafın ilk cümlesi ana fikri verir.", "Kelime sorusunda seçeneği cümlede yerine koy; anlam bozulmuyorsa doğrudur.", "Çıkarım sorusunda metnin desteklediği en ılımlı seçenek doğrudur; always, never, only gibi kesin ifadelere dikkat."] },
  respond:    { sec: "L", ic: "💬", name: "Listen and Choose a Response", tr: "Uygun cevabı seç", what: "Tek cümle duyarsın (yazılı gösterilmez), 4 cevaptan en uygununu seçersin.",
    tips: ["İlk kelimeyi yakala: Where yer, When zaman, How come sebep, Why don't we öneri demektir.", "Duyduğun kelimeyi tekrar eden seçenek çoğu zaman tuzaktır.", "Cevap dolaylı olabilir: \"Is it full?\" gibi bir soru da doğru karşılık olabilir."] },
  convs:      { sec: "L", ic: "👥", name: "Listen to a Conversation", tr: "Kısa konuşma", what: "İki kişi arasında kısa konuşma, 2 soru.",
    tips: ["Kimin sorunu var, kim ne öneriyor: iki şeyi not al.", "Deyimlerde kelimeleri değil tepkiyi izle.", "Son cümle, \"ne yapacak?\" sorusunun cevabıdır."] },
  announce:   { sec: "L", ic: "📣", name: "Listen to an Announcement", tr: "Duyuru", what: "40–85 kelimelik kampüs ya da sınıf duyurusu, birkaç soru.",
    tips: ["İlk iki cümle amacı söyler.", "Değişiklikleri (instead, now, until) ve sebeplerini (because, since) not al.", "Dinleyiciden ne istendiği sık sorulur."] },
  talks:      { sec: "L", ic: "🎓", name: "Listen to an Academic Talk", tr: "Akademik konuşma", what: "100–250 kelimelik ders ya da podcast bölümü, 4 soru.",
    tips: ["Not alabilirsin: terim, tanım, örnek, sonuç yeterli.", "\"But\", \"actually\", \"here's the catch\" sonrasındaki cümle sorulur.", "Konuşmacının verdiği örneğin neyi anlattığını yaz; \"Why does the speaker mention…\" bunu sorar."] },
  build:      { sec: "W", ic: "⇄", name: "Build a Sentence", tr: "Cümle kur", what: "Karışık parçaları sürükleyip uygun cevabı kurarsın. Fazladan bir parça olabilir. Sınavda 10 cümle.",
    tips: ["Önce fiili ve öznesini bul, sonra kalanı yerleştir.", "Dolaylı soruda düz sıra: I'm not sure which building it is in.", "Fazladan parça genellikle yanlış zamandaki fiildir."] },
  emails:     { sec: "W", ic: "@", name: "Write an Email", tr: "E-posta yaz", what: "7 dakikada, verilen üç maddeyi karşılayan bir e-posta.",
    tips: ["Üç maddenin her birine 2–3 cümle ayır; biri eksikse puan düşer.", "Süre planı: 1 dk plan, 5 dk yazma, 1 dk kontrol.", "Tonu alıcıya göre ayarla: hocaya Could you please…, arkadaşa Do you want to…", "Uzunluk için resmî bir alt sınır yok; 90–130 kelime üç maddeyi rahat geliştirir."] },
  discuss:    { sec: "W", ic: "🗣", name: "Write for an Academic Discussion", tr: "Tartışmaya yaz", what: "10 dakikada, hocanın sorusuna ve iki öğrencinin görüşüne karşılık en az 100 kelime.",
    tips: ["İlk cümlede görüşünü söyle.", "Öğrencilerden birine adıyla değin ama onu tekrar etme: yeni bir sebep ya da örnek ekle.", "Tek fikri derinleştirmek üç fikri saymaktan iyidir.", "Son 1 dakikada özne-fiil uyumu ve artikelleri kontrol et."] },
  repeat:     { sec: "S", ic: "🔁", name: "Listen and Repeat", tr: "Dinle ve tekrar et", what: "Giderek uzayan 7 cümle; her birini duyar duymaz aynen tekrar edersin (8–12 saniye).",
    tips: ["Kelime kelime değil, anlam gruplarıyla tut: Bears, wolves / and large cats / are to the right.", "Takılırsan durma; cümlenin sonunu getirmek ortada kesilmekten iyidir.", "Küçük kelimeleri ve -s, -ed eklerini duyur: 5 puan birebir tekrara verilir."] },
  interviews: { sec: "S", ic: "🎙", name: "Take an Interview", tr: "Mülakat", what: "Aynı konuda 4 soru, her cevap 45 saniye. İlk sorular deneyim, sonrakiler görüş sorar.",
    tips: ["Kalıp: cevap (5 sn) → sebep (15 sn) → örnek (20 sn) → kısa kapanış.", "Soruyu tekrar etme; doğrudan cevapla başla.", "\"Um\" demek sorun değil, uzun sessizlik sorundur. 45 saniye yaklaşık 90–110 kelimedir."] },
};
const LIST = k => T[k];
const item = (k, id) => T[k].find(x => x.id === id);
const isListen = k => KINDS[k].sec === "L", isMc = k => ["daily", "academic", "convs", "announce", "talks"].includes(k);
const isWrite = k => k === "emails" || k === "discuss", isSpeak = k => KINDS[k].sec === "S", isRated = k => isWrite(k) || isSpeak(k);
const inSets = k => k === "respond" || k === "build";
const kindOf = id => Object.keys(KINDS).find(k => item(k, id));
const itemName = (k, x) => x.title && k !== "daily" ? x.title : k === "daily" ? `${x.kind} · ${x.text.split("\n")[0].slice(0, 42)}` : k === "emails" ? x.subject : k === "discuss" ? `${x.prof} · ${x.field}` : k === "talks" ? x.about.replace(/^a talk /, "Talk ") : k === "announce" ? "Announcement " + x.where : k === "interviews" ? x.topic : k === "repeat" ? x.scene.split(". ")[0].replace(/^You are /, "") : `Conversation ${+x.id.slice(2)}`;

/* ---------- kayıt ---------- */
const KEY = "fislik.toefl.v1", RUN_KEY = "fislik.toefl.run";
const blank = () => ({ plan: null, best: {}, log: {}, writes: [], mocks: [] });
let tf = blank(), run = null, runTimer = null, planOpen = false;
try { tf = { ...blank(), ...(JSON.parse(localStorage.getItem(KEY) || "null") || {}) }; } catch {}
try { const r = JSON.parse(localStorage.getItem(RUN_KEY) || "null"); if (r && Array.isArray(r.blocks) && r.blocks.every(b => b.units.every(u => KINDS[u.k] && item(u.k, u.id)))) run = r; } catch {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(tf)); } catch { toast("TOEFL ilerlemesi kaydedilemedi: tarayıcı depolaması dolu ya da kapalı."); } }
function saveRun(){ try { if (run && !run.done) localStorage.setItem(RUN_KEY, JSON.stringify({ ...run, phase: run.phase === "intro" ? "intro" : "ready" })); else localStorage.removeItem(RUN_KEY); } catch {} }
const hasPlan = () => !!(tf.plan && tf.plan.date);
function daysLeft(){
  if (!hasPlan()) return null;
  const [y, m, d] = tf.plan.date.split("-").map(Number), t = new Date(); t.setHours(12, 0, 0, 0);
  return Math.round((new Date(y, m - 1, d, 12) - t) / DAY);
}
function logDone(k){ const d = dayKey(), l = tf.log[d] = tf.log[d] || {}; l[k] = (l[k] || 0) + 1; }
function record(k, id, s, t){
  const o = tf.best[id]; tf.best[id] = { s: inSets(k) || isRated(k) ? s : Math.max(s, o ? o.s : 0), t, d: now(), n: (o ? o.n : 0) + 1 };
}
function merge(cur, inc){
  const out = JSON.parse(JSON.stringify({ ...blank(), ...(cur || {}) })); if (!inc) return out;
  if (!out.plan && inc.plan) out.plan = inc.plan;
  Object.entries(inc.best || {}).forEach(([id, v]) => { const o = out.best[id]; if (!o || (v.d || 0) > (o.d || 0)) out.best[id] = { ...v, s: o && o.t > 1 ? Math.max(o.s, v.s) : v.s }; else if (o.t > 1) o.s = Math.max(o.s, v.s); });
  Object.entries(inc.log || {}).forEach(([d, l]) => { const o = out.log[d] = out.log[d] || {}; Object.entries(l).forEach(([k, n]) => { o[k] = Math.max(o[k] || 0, n); }); });
  ["writes", "mocks"].forEach(f => { const ids = new Set(out[f].map(x => x.id)); (inc[f] || []).forEach(x => { if (x && !ids.has(x.id)) out[f].push(x); }); out[f].sort((a, b) => a.date - b.date); });
  return out;
}

/* ---------- puan ---------- */
/* ETS'nin 0–30 ↔ 1–6 eşleme tablosundaki alt sınırlar. Ham puan → 0–30 dönüşümü resmî değildir (sınav uyarlamalı
   ve ölçeklidir); burada doğru oranı kullanıldığı için sonuç kaba bir tahmindir. */
const CUTS = { R: [29, 27, 24, 22, 18, 12, 6, 4, 3, 2], L: [28, 26, 22, 20, 17, 13, 9, 6, 4, 2], W: [29, 27, 24, 21, 17, 15, 13, 11, 7, 3], S: [28, 27, 25, 23, 20, 18, 16, 13, 10, 5] };
const bandOf = (sec, s, t) => { const p = Math.round(s / t * 30), i = CUTS[sec].findIndex(c => p >= c); return i < 0 ? 1 : 6 - i * 0.5; };
const fmtBand = b => b.toFixed(1).replace(".", ",");
const TARGETS = [["3.5", "IELTS 5,5 · B1"], ["4", "IELTS 6,0 · B2"], ["4.5", "IELTS 6,5 · B2"], ["5", "IELTS 7,0 · C1"], ["5.5", "IELTS 7,5 · C1"], ["6", "IELTS 8,0+ · C2"]];

const gapCache = {};
/* resmî kural: ilk cümle bütün kalır, sonra her ikinci kelimenin ikinci yarısı silinir; tek harfliler atlanır */
function twGaps(text){
  if (gapCache[text]) return gapCache[text];
  const end = text.search(/[.!?]\s/) + 1, parts = [{ t: text.slice(0, end) }]; let n = 0, g = 0, last = end;
  const re = /[A-Za-z]+/g; re.lastIndex = end; let m;
  while (g < 10 && (m = re.exec(text))) {
    if (++n % 2) continue;
    if (m[0].length < 2) { n--; continue; }
    const keep = Math.floor(m[0].length / 2);
    parts.push({ t: text.slice(last, m.index) }, { pre: m[0].slice(0, keep), gap: m[0].slice(keep), i: g++ }); last = m.index + m[0].length;
  }
  parts.push({ t: text.slice(last) });
  return gapCache[text] = parts;
}
const gapsOf = x => twGaps(x.text).filter(p => p.gap);
const buildOk = (x, a) => (a || []).length === x.parts.length && a.every((p, i) => (p < x.parts.length ? x.parts[p] : x.extra) === x.parts[i]);
const filled = a => (a || []).filter(v => v !== null && v !== undefined).length;
const rateMax = (k, x) => k === "repeat" ? 7 : k === "interviews" ? 4 : 1;
function score(u, ans){
  const x = item(u.k, u.id), a = ans[u.id];
  if (u.k === "words") return [gapsOf(x).filter((g, i) => String((a || [])[i] || "").trim().toLowerCase() === g.gap.toLowerCase()).length, 10];
  if (isMc(u.k)) return [x.qs.filter((_, i) => (a || [])[i] === 0).length, x.qs.length];
  if (u.k === "respond") return [a === 0 ? 1 : 0, 1];
  if (u.k === "build") return [buildOk(x, a) ? 1 : 0, 1];
  const n = rateMax(u.k, x), r = (a && a.rate) || [];
  return [r.slice(0, n).reduce((s, v) => s + (v || 0), 0), n * 5];
}
const rated = (u, ans) => !isRated(u.k) || ((ans[u.id] || {}).rate || []).filter(v => v !== undefined && v !== null).length === rateMax(u.k);

/* ---------- ses ---------- */
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
const aud = new Audio(); aud.preload = "auto";
const blobs = {}; let playTok = 0;
// iPhone sesi yalnızca dokunmayla açar: ilk dokunuşta aynı oynatıcı sessiz bir sesle açılır, sonrakiler kendiliğinden çalar
let unlocked = false;
function unlock(){ if (unlocked) return; unlocked = true; aud.src = SILENT; const p = aud.play(); if (p) p.catch(() => {}); }
// dosya blob olarak alınır: Safari parça parça (Range) ister, service worker'dan gelen tam cevabı çalamaz
async function audioUrl(name){
  if (location.protocol === "file:") return `audio/toefl/${name}.mp3`;
  if (!blobs[name]) { const r = await fetch(`audio/toefl/${name}.mp3`); if (!r.ok) throw new Error("audio"); blobs[name] = URL.createObjectURL(await r.blob()); }
  return blobs[name];
}
function stopAudio(){ playTok++; aud.onended = aud.onerror = null; try { aud.pause(); } catch {} }
// true: sonuna kadar çaldı; false: başka bir ses/ekran araya girdi. Çalınamazsa hata fırlatır.
async function play(name){
  stopAudio(); const tok = playTok, url = await audioUrl(name);
  if (tok !== playTok) return false;
  return new Promise((res, rej) => {
    aud.onended = () => res(tok === playTok); aud.onerror = () => rej(new Error("audio"));
    aud.src = url; const p = aud.play(); if (p) p.catch(e => tok === playTok ? rej(e) : res(false));
  });
}
const audioFail = e => toast(e && e.name === "NotAllowedError" ? "Tarayıcı sesi engelledi; Dinle düğmesine bas." : "Ses açılamadı. İnternet bağlantını kontrol edip tekrar dene.", 5000);

/* ---------- mikrofon ---------- */
let mic = null;   // { stream, rec, chunks, resolve }
const recs = {};  // id → [{ url, ext }] ; yalnızca bellekte
async function micOpen(){
  if (mic) return true; if (!canRecord()) return false;
  try { mic = { stream: await navigator.mediaDevices.getUserMedia({ audio: true }) }; return true; } catch { return false; }
}
function micClose(){ if (!mic) return; const m = mic; mic = null; try { if (m.rec && m.rec.state !== "inactive") m.rec.stop(); } catch {} m.stream.getTracks().forEach(t => t.stop()); }
function recStart(id, i){
  if (!mic) return;
  const mime = spMime(), chunks = [], r = mic.rec = new MediaRecorder(mic.stream, mime ? { mimeType: mime } : undefined);
  r.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  r.onstop = () => {
    const b = new Blob(chunks, { type: r.mimeType || mime || "audio/webm" }), l = recs[id] = recs[id] || [];
    if (l[i]) URL.revokeObjectURL(l[i].url);
    l[i] = { url: URL.createObjectURL(b), ext: b.type.includes("mp4") ? "m4a" : b.type.includes("ogg") ? "ogg" : "webm" };
    if (run && ctx.viewName() === "tfrun" && (run.checked || run.done)) render();
  };
  r.start();
}
function recStop(){ try { if (mic && mic.rec && mic.rec.state !== "inactive") mic.rec.stop(); } catch {} }

/* ---------- alıştırma / deneme akışı ---------- */
const perm = n => shuffle([...Array(n).keys()]);
function unit(k, id){
  const x = item(k, id), u = { k, id };
  if (isMc(k)) u.order = x.qs.map(() => perm(4));
  if (k === "respond") u.order = [perm(4)];
  if (k === "build") { do { u.order = perm(x.parts.length + 1); } while (u.order.every((v, i) => v === i)); }
  return u;
}
// önce hiç yapılmamışlar, sonra en düşük puanlılar, sonra en eskiler
function pickItems(k, n){
  const w = x => { const b = tf.best[x.id]; return b ? 1e6 + (b.s / b.t) * 1e6 + (b.d / 1e13) : Math.random(); };
  return LIST(k).map(x => [w(x), x.id]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]);
}
const LIMIT = { emails: 7 * 60, discuss: 10 * 60 };
const units = (k, n) => pickItems(k, n).map(id => unit(k, id));
const itemsIn = u => u.k === "words" ? 10 : isMc(u.k) ? item(u.k, u.id).qs.length : 1;
function examBlocks(which, mini){
  const B = [], add = (sec, name, limit, us) => B.push({ sec, name, limit, units: us });
  if (which === "all" || which === "R") {
    // günlük metinler 2 ya da 3 soruluk; akademiklerle birlikte 20 soruya (mini: 10) tamamlanır
    const daily = []; let left = mini ? 5 : 10;
    pickItems("daily", 99).map(id => item("daily", id)).forEach(x => { const r = left - x.qs.length; if (r === 0 || r >= 2) { daily.push(unit("daily", x.id)); left = r; } });
    add("R", "Reading", (mini ? 12 : 30) * 60, [...units("words", mini ? 1 : 3), ...daily, ...units("academic", mini ? 1 : 2)]);
  }
  if (which === "all" || which === "L") add("L", "Listening", (mini ? 10 : 29) * 60, [...units("respond", mini ? 6 : 17), ...units("convs", mini ? 2 : 5), ...units("announce", mini ? 1 : 4), ...units("talks", mini ? 1 : 3)]);
  if (which === "all" || which === "W") {
    add("W", "Writing · Build a Sentence", (mini ? 3 : 6) * 60, units("build", mini ? 5 : 10));
    add("W", "Writing · Email", 7 * 60, units("emails", 1));
    if (!mini) add("W", "Writing · Discussion", 10 * 60, units("discuss", 1));
  }
  if (which === "all" || which === "S") add("S", "Speaking", 0, [...units("repeat", 1), ...units("interviews", 1)]);
  return B;
}
function start(mode, title, blocks){
  if (run && run.mode === "exam" && !run.done && !confirm("Yarım kalan denemen silinecek. Devam edilsin mi?")) return;
  unlock(); stopSpeak(); Object.keys(recs).forEach(id => { recs[id].forEach(r => r && URL.revokeObjectURL(r.url)); delete recs[id]; });
  run = { id: uid(), mode, title, blocks, b: 0, u: 0, ans: {}, secs: 0, phase: mode === "exam" ? "intro" : "ready", checked: false, done: false };
  saveRun(); go({ name: "tfrun" }); if (mode !== "exam") enter();
}
const block = () => run.blocks[run.b], cur = () => block().units[run.u];
function tick(){
  if (!run || run.done || ctx.viewName() !== "tfrun") return stopTimer();
  if (run.checked || run.phase === "intro") return;
  run.secs++;
  const lim = block().limit, left = lim - run.secs, el = app.querySelector("[data-tftime]");
  if (el) { el.textContent = lim ? (left >= 0 ? fmtTime(left) : "+" + fmtTime(-left)) : fmtTime(run.secs); el.parentElement.classList.toggle("over", !!lim && left < 0); }
  if (lim && left === 0) {
    if (run.mode === "exam") { toast(`${block().name}: süre doldu.`, 5000); nextBlock(); return; }
    toast("Süre doldu. Sınavda burada biter; yine de bitirebilirsin.", 5000);
  }
  if (run.secs % 5 === 0) saveRun();
}
function startTimer(){ stopTimer(); runTimer = setInterval(tick, 1000); }
function stopTimer(){ clearInterval(runTimer); runTimer = null; }
function enter(){
  startTimer(); render(); window.scrollTo(0, 0);
  if (isListen(cur().k) && unlocked) playUnit();
}
async function playUnit(){
  const u = cur(), r = run; run.phase = "playing"; render();
  try { if (await play(u.id) && run === r && cur() === u) { run.phase = "answer"; render(); } }
  catch (e) { if (run === r && cur() === u) { run.phase = "ready"; render(); audioFail(e); } }
}
function next(){
  stopAudio(); stopSpeak(); run.checked = false; run.phase = "ready";
  if (run.u < block().units.length - 1) { run.u++; saveRun(); enter(); } else nextBlock();
}
function nextBlock(){
  stopAudio(); stopSpeak(); run.checked = false;
  if (run.b >= run.blocks.length - 1) return finish();
  run.b++; run.u = 0; run.secs = 0; run.phase = "intro"; saveRun(); render(); window.scrollTo(0, 0);
}
const allUnits = () => run.blocks.flatMap(b => b.units.map(u => ({ ...u, sec: b.sec })));
function saveWrite(u){
  const a = run.ans[u.id]; if (!a || a.wid || wrWords(a.text || "") < 20) return;
  a.wid = uid(); tf.writes.push({ id: a.wid, pid: u.id, text: a.text, words: wrWords(a.text), date: now(), rate: null });
}
function settle(u){ if (isWrite(u.k)) saveWrite(u); const [s, t] = score(u, run.ans); if (!isRated(u.k)) record(u.k, u.id, s, t); logDone(u.k); }
function check(){ stopAudio(); const u = cur(); settle(u); run.checked = true; run.phase = "answer"; save(); saveRun(); render(); }
function finish(){
  stopTimer(); stopAudio(); micClose(); run.done = true;
  if (run.mode === "exam") { allUnits().forEach(settle); logDone("mock"); tf.mocks.push({ id: run.id, date: now(), title: run.title, res: results() }); }
  save(); saveRun(); render(); window.scrollTo(0, 0);
}
function results(){
  const r = {}; allUnits().forEach(u => { const o = r[u.sec] = r[u.sec] || [0, 0, 1], [s, t] = score(u, run.ans); o[0] += s; o[1] += t; if (!rated(u, run.ans)) o[2] = 0; }); return r;
}
function setRate(id, i, v){
  const k = kindOf(id), a = run.ans[id] = run.ans[id] || {}; a.rate = a.rate || []; a.rate[i] = v;
  const u = { k, id }; if (rated(u, run.ans)) { const [s, t] = score(u, run.ans); record(k, id, s, t); }
  if (a.wid) { const w = tf.writes.find(x => x.id === a.wid); if (w) w.rate = v; }
  if (run.done && run.mode === "exam") { const m = tf.mocks.find(x => x.id === run.id); if (m) m.res = results(); }
  save();
}

/* konuşma: ses çalar → kayıt açılır → süre ya da düğmeyle biter → sıradaki */
let spk = null;   // { id, i, state: "scene"|"listen"|"talk", left, timer, mic }
function stopSpeak(){ if (spk) clearInterval(spk.timer); spk = null; recStop(); }
const spLines = (k, x) => k === "repeat" ? x.lines : x.qs;
const talkSecs = (k, x, i) => k === "repeat" ? Math.min(12, 8 + Math.floor(i * 0.7)) : 45;
async function speakStart(){
  const u = cur(), r = run; if (run.phase === "mic" || spk) return; run.phase = "mic"; unlock();
  const ok = await micOpen(); if (run !== r || cur() !== u) return;
  if (!ok) toast("Mikrofon kullanılamıyor; alıştırma kayıtsız devam ediyor.", 5000);
  spk = { id: u.id, i: -1, state: "scene", mic: ok }; run.phase = "speak"; render(); speakStep();
}
async function speakStep(){
  const s = spk, u = cur(), x = item(u.k, u.id); if (!s) return;
  try {
    s.state = s.i < 0 ? "scene" : "listen"; render();
    if (!await play(`${u.id}-${s.i + 1}`) || spk !== s) return;
    if (s.i < 0) { s.i = 0; return speakStep(); }
  } catch (e) { if (spk === s) { stopSpeak(); run.phase = "ready"; render(); audioFail(e); } return; }
  s.state = "talk"; s.left = talkSecs(u.k, x, s.i); recStart(u.id, s.i); render();
  s.timer = setInterval(() => { if (spk !== s) return clearInterval(s.timer); s.left--; const el = app.querySelector("[data-tfleft]"); if (el) el.textContent = fmtTime(s.left); if (s.left <= 0) speakNext(); }, 1000);
}
function speakNext(){
  const s = spk; if (!s || s.state !== "talk") return;
  clearInterval(s.timer); recStop(); const u = cur(), x = item(u.k, u.id);
  if (s.i < spLines(u.k, x).length - 1) { s.i++; speakStep(); return; }
  spk = null; micClose(); run.ans[u.id] = { ...(run.ans[u.id] || {}), spoke: true };
  if (run.mode === "practice") check(); else next();
}
function leave(){ stopTimer(); stopAudio(); stopSpeak(); micClose(); if (run) { if (run.phase !== "intro") run.phase = "ready"; saveRun(); if (run.done || run.mode === "practice") { run = null; saveRun(); } } }

/* ---------- ekran parçaları ---------- */
const row = (act, id, ic, nm, ds) => `<button class="tpl-item storyrow" data-act="${act}" data-id="${esc(id)}"><span class="lvl">${ic}</span><span><span class="nm">${nm}</span><span class="ds">${ds}</span></span><span class="go" aria-hidden="true">→</span></button>`;
const paras = t => t.split("\n\n").map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
const playBtn = (name, label = "▶ Dinle") => `<button class="btn small" data-act="tfPlay" data-id="${name}">${label}</button>`;
function mcHTML(u, i, opts, a, review, why){
  return `<div class="rt-mc">${u.order[i].map((o, n) => `<button data-act="tfPick" data-id="${u.id}" data-i="${i}" data-v="${o}" aria-pressed="${a === o}" ${review ? "disabled" : ""} class="${review && o === 0 ? "is-ans" : review && a === o ? "is-wrong" : ""}"><b>${"ABCD"[n]}</b>${esc(opts[o])}</button>`).join("")}</div>
    ${review ? `<div class="qz-f"><b>${a === 0 ? "Doğru." : a === undefined || a === null ? "Boş bıraktın." : "Yanlış."}</b> ${esc(why)}</div>` : ""}`;
}
function qsHTML(u, x, review){
  const a = run.ans[u.id] || [];
  return `<section class="rt-group"><ol class="rt-qs">${x.qs.map(([q, opts, why], i) => `<li class="rt-q ${review ? (a[i] === 0 ? "ok" : "bad") : ""}"><div class="rt-qt">${esc(q)}</div>${mcHTML(u, i, opts, a[i], review, why)}</li>`).join("")}</ol></section>`;
}
const scriptHTML = (k, x) => `<div class="tf-script">${k === "convs" ? x.lines.map(([w, l]) => `<p><b>${w === "W" ? "Woman" : "Man"}:</b> ${esc(l)}</p>`).join("") : k === "respond" ? `<p>“${esc(x.say)}”</p>` : paras(x.text)}</div>`;
const RUBRIC = {
  emails: ["Boş, konu dışı ya da sorudan kopya", "Mesaj büyük ölçüde anlaşılmıyor", "Çok sınırlı; hatalar mesajı zorlaştırıyor", "Görev kısmen yerine geliyor; fark edilir hatalar var", "Üç madde de yeterince açık; az hata, uygun ton", "Üç madde gelişmiş, ton doğal, çeşitli yapılar, neredeyse hatasız"],
  discuss: ["Boş, konu dışı ya da sorudan kopya", "Tutarlı bir fikir yok", "Fikir zayıf ya da kısmen ilgili; hatalar izlemeyi zorlaştırıyor", "Çoğunlukla ilgili; açıklama eksik, fark edilir hatalar var", "Görüş açık ve yeterince desteklenmiş; az hata", "Görüş çok açık, iyi geliştirilmiş, çeşitli yapılar, neredeyse hatasız"],
  repeat: ["Ses yok ya da anlaşılmıyor", "Birkaç kelime", "Cümlenin büyük kısmı eksik", "Cümle tam ama anlam değişmiş ya da içerik kelimesi eksik", "Anlam aynı, bir iki küçük kelime farklı", "Birebir aynı ve net"],
  interviews: ["Cevap yok", "Tek tük kelime", "Soruyla zayıf ilgili, geliştirilmemiş", "Konuya uygun ama kısa ya da çok duraksamalı", "Konuya uygun, açık, küçük takılmalar var", "Tam cevap, akıcı, iyi geliştirilmiş, anlaşılır"],
};
function rateHTML(k, id, i){
  const v = ((run.ans[id] || {}).rate || [])[i];
  return `<div class="tf-rate" data-rate="${id}:${i}"><div class="row">${[0, 1, 2, 3, 4, 5].map(n => `<button data-act="tfRate" data-id="${id}" data-i="${i}" data-v="${n}" aria-pressed="${v === n}" aria-label="${n} puan">${n}</button>`).join("")}</div><div class="hint">${v === undefined || v === null ? "Kendine 0–5 arası puan ver." : `${v}: ${esc(RUBRIC[k][v])}.`}</div></div>`;
}
const recHTML = (id, i) => { const r = (recs[id] || [])[i]; return r ? `<audio controls preload="metadata" src="${r.url}"></audio><a class="ib" href="${r.url}" download="toefl-${id}-${i + 1}.${r.ext}">İndir</a>` : `<span class="hint">Kayıt yok.</span>`; };
function writeChecks(k, x, text){
  const n = wrWords(text), low = text.toLowerCase(), C = [], add = (ok, t, note) => C.push({ ok, title: t, note });
  const paraN = text.split(/\n+/).filter(p => wrWords(p) >= 4).length;
  if (k === "emails") {
    add(n >= 80, `${n} kelime`, n >= 80 ? "Üç maddeyi geliştirmek için yeterli uzunlukta." : "Resmî bir alt sınır yok ama 80'in altında üç maddeyi ayrıntıyla karşılamak zor.");
    add(/^\s*(dear|hi|hello|good (morning|afternoon|evening))\b/i.test(text), "Selamlama", "Dear Professor Lin, / Hi Mia, gibi bir açılış beklenir.");
    add(/(regards|sincerely|best|thanks|thank you|cheers|see you|love|wishes|yours)[^\n]*(\n[^\n]*){0,3}\s*$/i.test(text), "Kapanış", "Best regards, / Sincerely, / See you soon, ve adın.");
    add(paraN >= 3, `${paraN} paragraf`, "Her maddeye bir paragraf ayırmak okumayı ve kontrolü kolaylaştırır.");
    add(/\?|could you|would you|please|i would like to|i'd like to|let me know/i.test(low), "İstek ya da soru dili", "Could you please…, Would it be possible to…, Let me know…");
  } else {
    add(n >= 100, `${n} kelime`, n >= 100 ? "En az 100 kelime koşulu tamam." : "ETS etkili cevap için en az 100 kelime istiyor.");
    add(/\b(i (think|believe|agree|disagree|would|feel|understand)|in my (view|opinion)|i'd|from my perspective)\b/i.test(text.split(/[.!?]/).slice(0, 2).join(".")), "Görüş ilk iki cümlede", "I believe…, I agree with …, but… ile başla.");
    add([x.a[0], x.b[0]].some(nm => new RegExp(`\\b${nm}\\b`, "i").test(text)), "Tartışmaya katılma", `${x.a[0]} ya da ${x.b[0]} adını anıp görüşüne karşılık vermek katkını tartışmaya bağlar. Zorunlu değildir.`);
    add(/\b(because|since|for example|for instance|therefore|as a result|this means|such as|when i|my \w+)\b/i.test(low), "Sebep ve örnek", "because, as a result, for example gibi ifadelerle fikrini destekle.");
  }
  add(!/(^|[^A-Za-z'’])i([^A-Za-z.]|$)/.test(text), "Büyük harf I", "I her zaman büyük yazılır.");
  return C;
}
const checksHTML = C => `<div class="wa">${C.map(c => `<div class="wa-row ${c.ok ? "ok" : "warn"}"><span class="wa-ic" aria-hidden="true">${c.ok ? "✓" : "!"}</span><div><b>${esc(c.title)}</b><div class="ds">${esc(c.note)}</div></div></div>`).join("")}</div>`;
const sampleHTML = x => x.sample ? `<details class="wr-help"><summary>Örnek cevap (${wrWords(x.sample)} kelime)</summary><div class="tf-script">${paras(x.sample)}</div><ul class="wr-frames tf-notes">${x.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></details>` : "";
const promptHTML = (k, x) => k === "emails"
  ? `<div class="wr-box"><p>${esc(x.scene)}</p><p><b>Write an email.</b> In your email, do the following:</p><ul>${x.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul><p class="tf-to"><b>To:</b> ${esc(x.to)}<br><b>Subject:</b> ${esc(x.subject)}</p></div>`
  : `<div class="wr-box"><p class="hint">Your professor is teaching a class on ${esc(x.field)}. Write a post responding to the professor's question. Express and support your opinion, and contribute to the discussion in your own words. Write at least 100 words.</p><p><b>${esc(x.prof)}</b><br>${esc(x.post)}</p></div>
     ${[x.a, x.b].map(([n, t]) => `<div class="tf-post"><b>${esc(n)}</b><p>${esc(t)}</p></div>`).join("")}`;

/* bir görevin gövdesi; review: cevaplar ve açıklamalarla */
function unitHTML(u, review){
  const x = item(u.k, u.id), a = run.ans[u.id], ph = run.phase;
  if (u.k === "words") {
    const v = a || [];
    return `<p class="hint">Fill in the missing letters in the paragraph.</p><div class="tf-words">${twGaps(x.text).map(p => {
      if (!p.gap) return esc(p.t);
      const val = String(v[p.i] || ""), ok = val.trim().toLowerCase() === p.gap.toLowerCase();
      return `<span class="tf-nw">${esc(p.pre)}${review ? `<span class="tf-g ${ok ? "ok" : "bad"}">${ok ? "" : `${val ? `<s>${esc(val)}</s>` : ""}`}${esc(p.gap)}</span>`
        : `<input class="tf-in" data-tfgap="${p.i}" maxlength="${p.gap.length}" style="--n:${p.gap.length}" value="${esc(val)}" placeholder="${"_".repeat(p.gap.length)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" lang="en" aria-label="Boşluk ${p.i + 1}, ${p.gap.length} harf">`}</span>`; }).join("")}</div>`;
  }
  if (u.k === "daily" || u.k === "academic") return `<div class="rt-passage ${u.k === "daily" ? "tf-daily" : ""}">${u.k === "academic" ? `<h3>${esc(x.title)}</h3>${x.paras.map(p => `<p>${esc(p)}</p>`).join("")}` : paras(x.text)}</div>${qsHTML(u, x, review)}`;
  if (isListen(u.k)) {
    const what = u.k === "convs" ? "Listen to a conversation." : u.k === "announce" ? `Listen to an announcement ${x.where}.` : u.k === "talks" ? `Listen to ${x.about}.` : "Choose the best response.";
    const body = u.k === "respond" ? `<div class="rt-group">${mcHTML(u, 0, x.opts, a, review, x.why)}</div>` : qsHTML(u, x, review);
    if (review) return `<p class="hint">${esc(what)}</p><div class="row">${playBtn(u.id, "▶ Tekrar dinle")}</div>${scriptHTML(u.k, x)}${body}`;
    if (ph === "ready") return `<div class="tf-play"><p>${esc(what)}</p><button class="btn hl" data-act="tfListen">▶ Dinle</button><div class="hint">Ses bir kez çalar. Not alabilirsin.</div></div>`;
    if (ph === "playing") return `<div class="tf-play"><p>${esc(what)}</p><div class="tf-wave" role="status" aria-label="Ses çalıyor"><i></i><i></i><i></i><i></i><i></i></div><div class="hint">Dinliyorsun. Sorular ses bitince görünür.</div></div>`;
    return `<p class="hint">${esc(what)}${run.mode === "practice" ? ` <button class="helplink" data-act="tfListen">Tekrar dinle</button> (sınavda yok)` : ""}</p>${body}`;
  }
  if (u.k === "build") {
    const sel = a || [], tile = i => i < x.parts.length ? x.parts[i] : x.extra, ok = buildOk(x, sel);
    const slots = x.parts.map((_, i) => sel[i] !== undefined && sel[i] !== null ? `<button class="tf-tile on" data-act="tfUntile" data-i="${i}" ${review ? "disabled" : ""}>${esc(tile(sel[i]))}</button>` : `<span class="tf-slot"></span>`).join("");
    return `<p class="hint">Make an appropriate sentence. Parçalara sırayla dokun; geri almak için cümledeki parçaya dokun. Bir parça fazladır.</p>
      <div class="tf-ask">${esc(x.ask)}</div><div class="tf-line">${esc(x.pre)} ${slots} ${esc(x.post)}</div>
      ${review ? `<div class="qz-f ${ok ? "ok" : ""}"><b>${ok ? "Doğru." : "Yanlış."}</b> ${esc([x.pre, ...x.parts, x.post].filter(Boolean).join(" "))}</div>`
        : `<div class="tf-tiles">${u.order.map(i => `<button class="tf-tile" data-act="tfTile" data-v="${i}" ${sel.includes(i) || filled(sel) >= x.parts.length ? "disabled" : ""} ${sel.includes(i) ? `style="visibility:hidden"` : ""}>${esc(tile(i))}</button>`).join("")}</div>`}`;
  }
  if (isWrite(u.k)) {
    const text = (a && a.text) || "";
    if (review) return `<details class="wr-help"><summary>Soru</summary>${promptHTML(u.k, x)}</details>
      <div class="tf-script">${text ? paras(text) : `<p class="hint">Boş bırakıldı.</p>`}</div>${text ? checksHTML(writeChecks(u.k, x, text)) : ""}
      <p class="hint">Otomatik kontroller puan değildir. Metnini tekrar okuyup ETS ölçütlerine göre puanla:</p>${rateHTML(u.k, u.id, 0)}${sampleHTML(x)}`;
    return `${promptHTML(u.k, x)}<textarea class="wr-text tf-text" data-tftext spellcheck="false" autocomplete="off" autocorrect="off" lang="en" placeholder="Your response…">${esc(text)}</textarea><div class="wr-bar"><span data-tfcount>${wrWords(text)} kelime</span></div>`;
  }
  const lines = spLines(u.k, x);
  if (review) return `<div class="tf-script"><p>${esc(x.scene)}</p></div>${lines.map((l, i) => `<div class="sp-rec"><div><b>${i + 1}.</b> ${esc(l)}</div><div class="row">${playBtn(`${u.id}-${i + 1}`, "▶ Aslı")}</div>${recHTML(u.id, i)}${rateHTML(u.k, u.id, i)}
      ${x.samples ? `<details class="tf-sample"><summary>Örnek cevap</summary><p>${esc(x.samples[i])}</p></details>` : ""}</div>`).join("")}`;
  if (ph !== "speak" || !spk) return `<div class="tf-play"><p>${esc(KINDS[u.k].name)}</p><div class="hint">${u.k === "repeat" ? "7 cümle duyacaksın. Her cümleden sonra kayıt kendiliğinden açılır; duyduğunu aynen tekrar et." : "4 soru duyacaksın. Her sorudan sonra kayıt kendiliğinden açılır; 45 saniye konuş."} Kulaklık önerilir.</div><button class="btn hl" data-act="tfSpeak">Başla</button></div>`;
  return `<div class="tf-play"><p>${esc(x.scene)}</p>${spk.i < 0 ? "" : `<div class="hint">${spk.i + 1} / ${lines.length}</div>`}
    ${spk.state === "talk" ? `<div class="tf-talk"><span class="sp-mic ${spk.mic ? "on" : "off"}">${spk.mic ? "● Kaydediliyor" : "Kayıt yok"}</span><b data-tfleft>${fmtTime(spk.left)}</b></div><button class="btn" data-act="tfSaid">Bitirdim →</button>` : `<div class="tf-wave" role="status" aria-label="Ses çalıyor"><i></i><i></i><i></i><i></i><i></i></div>`}</div>`;
}
function resultHTML(){
  const res = results(), secs = Object.keys(res), single = secs.length < 4;
  const bands = secs.filter(s => res[s][2]).map(s => bandOf(s, res[s][0], res[s][1]));
  const all = bands.length === 4 ? Math.floor(bands.reduce((a, b) => a + b, 0) / 4 * 2 + 0.5) / 2 : null;
  return `<div class="tf-res">${secs.map(s => `<div><span>${SEC[s]}</span><b>${res[s][2] ? fmtBand(bandOf(s, res[s][0], res[s][1])) : "–"}</b><small>${res[s][2] ? `${res[s][0]} / ${res[s][1]}` : "kendini puanla"}</small></div>`).join("")}${single ? "" : `<div class="tot"><span>Toplam</span><b>${all === null ? "–" : fmtBand(all)}</b><small>1–6 ölçeği</small></div>`}</div>
    <p class="hint">Kaba bir tahmindir. Gerçek sınavda Reading ve Listening uyarlamalıdır, puanlar ölçeklenir; Writing ve Speaking burada kendi verdiğin puana dayanır.</p>`;
}
function renderRun(){
  if (!run) return go({ name: "toefl" });
  if (run.done && run.mode === "practice") {
    const us = allUnits(), got = us.reduce((s, u) => s + score(u, run.ans)[0], 0), tot = us.reduce((s, u) => s + score(u, run.ans)[1], 0), k = us[0].k;
    app.innerHTML = header() + `<button class="back" data-act="tfExit">← TOEFL</button><h2 class="ptitle">Set bitti: ${got} / ${tot}</h2>
      ${us.filter(u => score(u, run.ans)[0] < score(u, run.ans)[1]).map(u => `<details class="wr-bank"><summary>${esc(u.k === "respond" ? item(u.k, u.id).say : item(u.k, u.id).ask)}</summary>${unitHTML(u, true)}</details>`).join("") || `<div class="empty">Hepsi doğru. Yanlış yok.</div>`}
      <div class="row" style="margin-top:14px"><button class="btn hl" data-act="tfSet" data-id="${k}">Yeni set</button><button class="btn ghost" data-act="tfExit">TOEFL'a dön</button></div>` + footer();
    return;
  }
  if (run.done) {
    app.innerHTML = header() + `<button class="back" data-act="tfExit">← TOEFL</button><h2 class="ptitle">${esc(run.title)} · sonuç</h2><div data-tfres>${resultHTML()}</div>
      <h3 class="sec">Cevapların</h3><p class="hint">Writing ve Speaking görevlerini açıp kendini puanla; tahmin o zaman tamamlanır. Ses kayıtları sayfadan çıkınca silinir.</p>
      ${allUnits().map(u => { const [s, t] = score(u, run.ans); return `<details class="wr-bank"><summary>${esc(KINDS[u.k].name)} <span class="hint" data-sum="${u.id}">${rated(u, run.ans) ? `${s}/${t}` : "puanlanmadı"}</span></summary>${unitHTML(u, true)}</details>`; }).join("")}
      <div class="row" style="margin-top:14px"><button class="btn hl" data-act="tfExit">Bitir</button></div>` + footer();
    return;
  }
  const b = block(), u = cur(), n = b.units.length, left = b.limit - run.secs;
  if (run.phase === "intro") {
    app.innerHTML = `<div class="top studytop"><button class="back" data-act="tfExit">← Çık</button></div><div class="tf-play"><p>${esc(b.name)}</p><div class="hint">${b.units.reduce((s, x) => s + (isSpeak(x.k) ? rateMax(x.k) : itemsIn(x)), 0)} soru${b.limit ? ` · ${b.limit / 60} dakika. Süre dolunca sonraki bölüme geçilir.` : " · süreyi görevler belirler."} Bölüm bitmeden cevaplar gösterilmez.</div><button class="btn hl" data-act="tfGo">Başla</button></div>`;
    return;
  }
  const last = run.u === n - 1, talking = isSpeak(u.k), waiting = isListen(u.k) && run.phase !== "answer";
  const btn = run.checked ? `<button class="btn hl" data-act="tfNext">${last ? (n > 1 ? "Sonucu gör" : "Bitir") : "Sonraki →"}</button>`
    : run.mode === "practice" ? `<button class="btn hl" data-act="tfCheck">Kontrol et</button>` : `<button class="btn hl" data-act="tfNext">${last && run.b === run.blocks.length - 1 ? "Denemeyi bitir" : last ? "Bölümü bitir →" : "Sonraki →"}</button>`;
  const [s, t] = run.checked ? score(u, run.ans) : [0, 0];
  app.innerHTML = `<div class="top studytop"><button class="back" data-act="tfExit">← Çık</button><div class="wr-timer${b.limit && left < 0 ? " over" : ""}"><span data-tftime>${b.limit ? (left >= 0 ? fmtTime(left) : "+" + fmtTime(-left)) : fmtTime(run.secs)}</span></div></div>
    <div class="hint">${esc(run.mode === "exam" ? b.name : KINDS[u.k].name)}${n > 1 ? ` · ${run.u + 1} / ${n}` : ""}</div>
    ${run.checked && !isRated(u.k) && t > 1 ? `<h2 class="ptitle">${s} / ${t} doğru</h2>` : ""}
    ${unitHTML(u, run.checked)}
    ${(talking || waiting) && !run.checked ? "" : `<div class="row rt-foot">${btn}</div>`}`;
}

/* ---------- plan ---------- */
const WEEK = {
  learn: [["words", 1], ["respond", 10], ["emails", 1], ["academic", 1], ["talks", 1], ["repeat", 1], ["daily", 2], ["build", 10], ["interviews", 1], ["words", 1], ["convs", 2], ["discuss", 1], ["academic", 1], ["announce", 2], ["repeat", 1], ["daily", 2], ["respond", 10], ["interviews", 1], ["build", 10], ["talks", 1], ["emails", 1]],
  build: [["words", 2], ["respond", 10], ["discuss", 1], ["academic", 2], ["talks", 1], ["interviews", 1], ["daily", 3], ["convs", 2], ["repeat", 1], ["words", 2], ["build", 10], ["emails", 1], ["academic", 1], ["announce", 2], ["interviews", 1], ["build", 10], ["respond", 10], ["repeat", 1], ["mock", 1], ["words", 1], ["discuss", 1]],
  final: [["mock", 1], ["words", 1], ["repeat", 1], ["words", 2], ["respond", 10], ["emails", 1], ["academic", 1], ["talks", 1], ["interviews", 1], ["mock", 1], ["build", 10], ["discuss", 1], ["daily", 2], ["convs", 2], ["repeat", 1], ["words", 1], ["build", 10], ["interviews", 1], ["words", 1], ["respond", 10], ["repeat", 1]],
};
function phase(){ const l = daysLeft(); return l === null || l < 0 || l > 21 ? ["learn", "Biçimi öğren", "Her görev türünü en az iki kez dene; süreye takılma."] : l > 7 ? ["build", "Hız ve doğruluk", "Süreli çalış, yanlışlarının açıklamasını oku. Haftada bir mini deneme."] : l > 1 ? ["final", "Sınav provası", "Denemeler, Speaking ve hafif tekrar. Yeni konu açma."] : ["final", "Son gün", "Hafif bir tekrar yeter; erken uyu."]; }
function todayTasks(){
  const l = daysLeft(), w = WEEK[phase()[0]], day = l !== null && l >= 0 ? (28 - (l % 28)) % 7 : new Date().getDay(), log = tf.log[dayKey()] || {};
  const list = l === 0 ? [] : l === 1 ? [["words", 1], ["respond", 10], ["repeat", 1]] : w.slice(day * 3, day * 3 + 3);
  return list.map(([k, n]) => ({ k, n, done: Math.min(n, log[k] || 0), ok: (log[k] || 0) >= n }));
}
function tasksHTML(){
  return `<ol class="todayplan">${todayTasks().map(t => `<li class="tp-item${t.ok ? " ok" : ""}"><span class="tp-check" aria-hidden="true">${t.ok ? "✓" : ""}</span><div><div class="nm">${t.k === "mock" ? "Mini deneme" : KINDS[t.k].name}</div><div class="ds">${t.k === "mock" ? "Yaklaşık 40 dakika, dört bölüm" : `${KINDS[t.k].tr} · ${t.done} / ${t.n}`}</div></div>${t.ok ? `<span class="added">Tamam</span>` : `<button class="btn small" data-act="${t.k === "mock" ? "tfExam" : "tfSet"}" data-id="${t.k === "mock" ? "mini" : t.k}">Başla</button>`}</li>`).join("")}</ol>`;
}
function planHTML(){
  if (planOpen || !tf.plan) { const p = tf.plan || { date: "", target: "5" };
    return `<form class="plancard planform" data-form="tfplan"><div class="pc-title">🎯 TOEFL sınavın ne zaman?</div><p class="hint">Günlük görevler kalan güne göre değişir: önce biçim, sonra hız, son hafta prova.</p>
      <div class="pf-grid"><label>Sınav tarihi<input type="date" name="date" required min="${dayKey()}" value="${esc(p.date)}"></label>
      <label>Hedef puan (1–6)<select name="target">${TARGETS.map(([v, d]) => `<option value="${v}" ${v === p.target ? "selected" : ""}>${v.replace(".", ",")} (${d})</option>`).join("")}</select></label></div>
      <div class="row"><button class="btn hl" type="submit">Kaydet</button>${tf.plan ? `<button class="btn ghost" type="button" data-act="tfPlanClose">Vazgeç</button>` : ""}</div></form>`; }
  const l = daysLeft(), p = phase();
  return `<section class="plancard"><div class="pc-top"><div><div class="pc-title">🎯 TOEFL iBT · hedef ${esc(tf.plan.target.replace(".", ","))}</div><div class="pc-sub">${l > 1 ? `Sınava <b>${l} gün</b> var` : l === 1 ? "Sınav <b>yarın</b>. Başarılar!" : l === 0 ? "Sınav <b>bugün</b>. Başarılar!" : "Sınav tarihin geçti. Yeni tarih girebilirsin."}</div></div><button class="ib" data-act="tfPlanOpen">Düzenle</button></div>
    ${l >= 0 ? `<div class="pc-rec"><span><b>${p[1]}:</b> ${p[2]}</span></div>` : ""}</section>`;
}
function homeHTML(){
  if (!hasPlan() || daysLeft() < 0) return `<section class="wr-cta tf-home"><div><div class="nm">TOEFL'a mı hazırlanıyorsun?</div><div class="ds">2026 biçimine göre 12 görev türü, dinleme sesleri ve deneme sınavı.</div></div><button class="btn small hl" data-act="toefl">TOEFL'a hazırlan</button></section>`;
  const l = daysLeft();
  return `<section class="tf-home"><h3 class="sec">TOEFL · ${l > 0 ? `sınava ${l} gün` : "sınav bugün"} <button class="helplink" data-act="toefl">Bölüme git</button></h3>${tasksHTML()}</section>`;
}

/* ---------- sayfalar ---------- */
function progress(k){ const l = LIST(k), d = l.filter(x => tf.best[x.id]); const s = d.reduce((a, x) => a + tf.best[x.id].s, 0), t = d.reduce((a, x) => a + tf.best[x.id].t, 0); return { n: d.length, all: l.length, pct: t ? Math.round(s / t * 100) : null }; }
function renderHub(){
  const resume = run && run.mode === "exam" && !run.done;
  app.innerHTML = header() + navHTML("toefl") + `<h2 class="ptitle">TOEFL iBT'ye hazırlan</h2>
    <p class="hint">21 Ocak 2026'dan beri geçerli yeni biçim: dört bölüm, 12 görev türü, 1–6 puan. <button class="helplink" data-act="tfGuide">Biçim, puanlar ve taktikler</button></p>
    ${planHTML()}
    ${todayTasks().length ? `<h3 class="sec">Bugünün TOEFL planı</h3>${tasksHTML()}` : ""}
    <h3 class="sec">Deneme sınavı</h3>
    <section class="wr-cta"><div><div class="nm">${resume ? `Yarım kalan: ${esc(run.title)}` : "Süreli deneme"}</div><div class="ds">${resume ? `${esc(block().name)} bölümünde kaldın.` : "Tam deneme gerçek sınavın soru sayısı ve süresiyle; mini deneme yaklaşık 40 dakika. Soru havuzu küçük olduğu için ikinci tam denemede sorular tekrar eder."}</div></div>
      <div class="row">${resume ? `<button class="btn hl" data-act="tfResume">Devam et</button>` : ""}<button class="btn ${resume ? "ghost" : "hl"}" data-act="tfExam" data-id="mini">Mini</button><button class="btn ${resume ? "ghost" : ""}" data-act="tfExam" data-id="full">Tam (~90 dk)</button></div></section>
    <div class="row tf-secs"><span class="hint">Tek bölüm:</span>${Object.entries(SEC).map(([s, n]) => `<button class="btn small ghost" data-act="tfExam" data-id="${s}">${n}</button>`).join("")}</div>
    ${Object.entries(SEC).map(([s, n]) => `<h3 class="sec">${n}</h3><div class="tpl">${Object.entries(KINDS).filter(([, v]) => v.sec === s).map(([k, v]) => { const p = progress(k); return row("tfKind", k, v.ic, v.name, `${v.tr} · ${p.n} / ${p.all}${p.pct !== null ? ` · ${isRated(k) ? "kendi puanın" : "başarı"} %${p.pct}` : ""}`); }).join("")}</div>`).join("")}
    ${tf.mocks.length ? `<h3 class="sec">Denemelerin</h3><div class="wr-links">${tf.mocks.slice(-8).reverse().map(m => `<div class="wr-link"><b>${esc(m.title)}</b> <span class="hint">${new Date(m.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}</span><div class="hint">${Object.entries(m.res).map(([s, r]) => `${SEC[s]} ${r[2] ? fmtBand(bandOf(s, r[0], r[1])) : "puanlanmadı"}`).join(" · ")}</div></div>`).join("")}</div>` : ""}
    ${tf.writes.length ? `<h3 class="sec">Yazıların</h3><div class="tpl">${tf.writes.slice(-12).reverse().map(w => { const k = kindOf(w.pid); return k ? row("tfWrite", w.id, w.words, esc(itemName(k, item(k, w.pid))), `${KINDS[k].name} · ${new Date(w.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}${w.rate === null ? "" : ` · ${w.rate}/5`}`) : ""; }).join("")}</div>` : ""}
    <p class="hint" style="margin-top:16px">TOEFL ve TOEFL iBT, ETS'nin tescilli markalarıdır. Fişlik'in ETS ile bağlantısı yoktur; buradaki sorular Fişlik için yazılmıştır, gerçek sınav sorusu değildir. Dinleme sesleri yapay zekâ ile üretilmiştir.</p>` + footer();
}
function renderKind(id){
  const v = KINDS[id]; if (!v) return go({ name: "toefl" });
  app.innerHTML = header() + `<button class="back" data-act="toefl">← TOEFL</button><h2 class="ptitle">${v.name}</h2><p>${esc(v.what)}</p>
    <h3 class="sec">Taktikler</h3><ul class="wr-struct">${v.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul><h3 class="sec">Alıştırma</h3>
    ${inSets(id) ? (() => { const p = progress(id); return `<section class="wr-cta"><div><div class="nm">10'luk set</div><div class="ds">Önce yapmadıkların, sonra yanlışların gelir. ${p.n} / ${p.all} soru yapıldı${p.pct !== null ? `, başarı %${p.pct}` : ""}.</div></div><button class="btn hl" data-act="tfSet" data-id="${id}">Başla</button></section>`; })()
      : `<div class="tpl">${LIST(id).map((x, i) => { const b = tf.best[x.id]; return row("tfItem", x.id, i + 1, esc(itemName(id, x)), `${x.d ? ["", "Kolay", "Orta", "Zor"][x.d] : x.sample || x.samples ? "örnek cevaplı" : "örnek cevap yok"}${b ? ` · <span class="qz-best">✓ ${b.s}/${b.t}</span>` : ""}`); }).join("")}</div>`}` + footer();
}
function renderWrite(id){
  const w = tf.writes.find(x => x.id === id), k = w && kindOf(w.pid); if (!k) return go({ name: "toefl" });
  const x = item(k, w.pid);
  app.innerHTML = header() + `<button class="back" data-act="toefl">← TOEFL</button><h2 class="ptitle">${esc(itemName(k, x))}</h2>${promptHTML(k, x)}<h3 class="sec">Yazın · ${w.words} kelime${w.rate === null ? "" : ` · ${w.rate}/5`}</h3><div class="tf-script">${paras(w.text)}</div>${checksHTML(writeChecks(k, x, w.text))}${sampleHTML(x)}
    <div class="row" style="margin-top:14px"><button class="btn hl" data-act="tfItem" data-id="${x.id}">Tekrar yaz</button><button class="btn ghost" data-act="tfDelWrite" data-id="${w.id}">Sil</button></div>` + footer();
}
function renderGuide(){
  const table = (h, rows) => `<div class="tf-tw"><table class="tf-t"><thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  app.innerHTML = header() + `<button class="back" data-act="toefl">← TOEFL</button><h2 class="ptitle">Yeni TOEFL iBT: biçim ve puanlar</h2>
    <h3 class="sec">Bölümler</h3>${table(["Bölüm", "Soru", "Süre", "Görevler"], [["Reading", "50", "30 dk", "Complete the Words 30 · Daily Life 5–15 · Academic Passage 5–15"], ["Listening", "47", "29 dk", "Response 15–19 · Conversation 10 · Announcement 6–10 · Academic Talk 8–16"], ["Writing", "12", "23 dk", "Build a Sentence 10 · Email 1 (7 dk) · Discussion 1 (10 dk)"], ["Speaking", "11", "8 dk", "Listen and Repeat 7 · Interview 4 (45 sn)"]])}
    <ul class="wr-struct"><li>Bölümler bu sırayla gelir. Toplam 83–89 dakika; yönergelerle birlikte yaklaşık 2 saat ayır.</li><li><b>Reading ve Listening iki aşamalı ve uyarlamalıdır:</b> ilk modüldeki başarına göre ikinci modül kolay ya da zor gelir. İlk modülde acele etme.</li><li>Bu iki bölümde puanlanmayan deneme soruları da vardır; hangileri olduğu belli değildir, hepsini ciddiye al.</li><li>Listening kayıtları bir kez çalar, not alabilirsin.</li><li>Sonuçlar 3 günde açıklanır, 2 yıl geçerlidir. MyBest, son 2 yıldaki en iyi bölüm puanlarını birleştirir.</li></ul>
    <h3 class="sec">Puan karşılıkları</h3>${table(["TOEFL 1–6", "Eski 0–120", "CEFR", "IELTS toplam"], [["6", "114+", "C2", "8,0–9,0"], ["5,5", "107+", "C1", "7,5"], ["5", "95+", "C1", "7,0"], ["4,5", "86+", "B2", "6,5"], ["4", "72+", "B2", "6,0"], ["3,5", "58+", "B1", "5,5"], ["3", "44+", "B1", "–"], ["2,5", "34+", "A2", "5,0"]])}
    <p class="hint">Toplam puan dört bölümün ortalamasıdır, en yakın yarım puana yuvarlanır. IELTS sütunu ETS'nin karşılaştırma tablosudur. Üniversitenin istediği puanı ve bölüm alt sınırlarını kendi sitesinden kontrol et.</p>
    <h3 class="sec">IELTS'ten farkı</h3><ul class="wr-struct"><li>Speaking'de karşında kimse yok: bilgisayara konuşursun. ETS'nin tanıtımında hazırlık süresi geçmiyor; soruyu duyar duymaz başlamaya alış.</li><li>Uzun deneme ve grafik betimleme yok; 7 ve 10 dakikalık kısa yazılar var. Klavye hızı önemli.</li><li>Reading metinleri çok daha kısa, ama 30 soruluk harf tamamlama yazım ve kelime bilgisi ister.</li></ul>
    <h3 class="sec">Puanlama ölçütleri (0–5)</h3>${["emails", "discuss", "repeat", "interviews"].map(k => `<details class="wr-help"><summary>${KINDS[k].name}</summary><ul class="wr-struct tf-notes">${[5, 4, 3, 2, 1, 0].map(n => `<li><b>${n}:</b> ${esc(RUBRIC[k][n])}</li>`).join("")}</ul></details>`).join("")}<p class="hint">ETS'nin puanlama rehberinden özetlendi.</p>
    <h3 class="sec">Sınavdan önce</h3><ul class="wr-struct"><li>Kayıttaki adının kimliğindekiyle birebir aynı olduğunu kontrol et.</li><li>Evde gireceksen ekipman ve oda kurallarını ETS sayfasından en az bir hafta önce dene.</li><li>Speaking'i kulaklık ve mikrofonla, yüksek sesle çalış.</li><li>Son hafta ETS'nin kendi ücretsiz deneme sınavını çöz; gerçek ekranı orada görürsün.</li></ul>
    <h3 class="sec">Resmî kaynaklar</h3><div class="wr-links">${[["Sınav içeriği", "https://www.ets.org/toefl/test-takers/ibt/about/content.html", "Bölümler, soru sayıları, süreler"], ["Hazırlık ve ücretsiz denemeler", "https://www.ets.org/toefl/test-takers/ibt/prepare.html", "ETS'nin kendi alıştırmaları"], ["Test Overview (PDF)", "https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-test-overview.pdf", "Örnek sorular ve puanlama rehberi"], ["Puan ölçeği raporu (PDF)", "https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/score-scale-update-2026.pdf", "0–120, CEFR ve IELTS karşılaştırması"]].map(([n, u, d]) => `<a class="wr-link sp-res" href="${u}" target="_blank" rel="noopener"><b>${n} ↗</b><div class="hint">${d}</div></a>`).join("")}</div>` + footer();
}

/* ---------- olaylar ---------- */
const render = () => ctx.render();
function practice(k, ids){ start("practice", KINDS[k].name, [{ sec: KINDS[k].sec, name: KINDS[k].name, limit: LIMIT[k] || 0, units: ids.map(id => unit(k, id)) }]); }
function act(name, b){
  const id = b.dataset.id, i = +b.dataset.i, v = +b.dataset.v;
  if (name === "toefl") { planOpen = false; go({ name: "toefl" }); }
  else if (name === "tfGuide") go({ name: "tfguide" });
  else if (name === "tfKind") go({ name: "tfkind", id });
  else if (name === "tfWrite") go({ name: "tfwrite", id });
  else if (name === "tfPlanOpen") { planOpen = true; render(); }
  else if (name === "tfPlanClose") { planOpen = false; render(); }
  else if (name === "tfSet") practice(id, pickItems(id, inSets(id) ? 10 : 1));
  else if (name === "tfItem") practice(kindOf(id), [id]);
  else if (name === "tfExam") start("exam", id === "mini" ? "Mini deneme" : id === "full" ? "Tam deneme" : `${SEC[id]} denemesi`, examBlocks(id === "mini" || id === "full" ? "all" : id, id === "mini"));
  else if (name === "tfResume") { unlock(); go({ name: "tfrun" }); if (run.phase !== "intro") enter(); }
  else if (name === "tfDelWrite") { if (confirm("Bu yazı silinsin mi? Geri alınamaz.")) { tf.writes = tf.writes.filter(w => w.id !== id); save(); go({ name: "toefl" }); } }
  else if (name === "tfPlay") { unlock(); play(id).catch(audioFail); }
  else if (!run) return;
  else if (name === "tfGo") { unlock(); run.phase = "ready"; enter(); }
  else if (name === "tfListen") { unlock(); playUnit(); }
  else if (name === "tfPick") {
    if (kindOf(id) === "respond") run.ans[id] = v; else { const a = run.ans[id] = run.ans[id] || []; a[i] = v; }
    b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); saveRun();
  }
  else if (name === "tfTile") { const u = cur(); const a = run.ans[u.id] = run.ans[u.id] || [], h = a.findIndex(z => z === null || z === undefined); if (h < 0) a.push(v); else a[h] = v; saveRun(); render(); }
  else if (name === "tfUntile") { run.ans[cur().id][i] = null; saveRun(); render(); }
  else if (name === "tfCheck") {
    const u = cur(), a = run.ans[u.id];
    if (isWrite(u.k) && wrWords((a && a.text) || "") < 20) return toast("Kontrol için en az 20 kelime yaz.");
    if (!isWrite(u.k) && (a === undefined || (u.k === "build" && filled(a) < item(u.k, u.id).parts.length))) return toast(u.k === "build" ? "Önce bütün boşlukları doldur." : "Önce cevap ver.");
    check(); window.scrollTo(0, 0);
  }
  else if (name === "tfNext") {
    if (run.mode === "exam") { const u = cur(), a = run.ans[u.id]; const miss = isMc(u.k) ? item(u.k, u.id).qs.some((_, n) => (a || [])[n] === undefined || a[n] === null) : isWrite(u.k) ? !(a && a.text) : a === undefined || (u.k === "words" && (a || []).filter(Boolean).length < 10) || (u.k === "build" && filled(a) < item(u.k, u.id).parts.length);
      if (miss && !confirm("Boş bıraktığın yer var ve geri dönemezsin. Devam edilsin mi?")) return; next(); }
    else if (run.u === block().units.length - 1 && run.blocks[0].units.length === 1) { const k = cur().k; go({ name: "tfkind", id: k }); }
    else next();
  }
  else if (name === "tfSpeak") speakStart();
  else if (name === "tfSaid") speakNext();
  else if (name === "tfRate") {
    setRate(id, i, v);
    const box = b.closest("[data-rate]"), tmp = document.createElement("div"); tmp.innerHTML = rateHTML(kindOf(id), id, i); box.replaceWith(tmp.firstElementChild);
    app.querySelector(`[data-rate="${id}:${i}"] [data-v="${v}"]`)?.focus();
    const r = app.querySelector("[data-tfres]"); if (r) r.innerHTML = resultHTML();
    const u = { k: kindOf(id), id }, sm = app.querySelector(`[data-sum="${id}"]`); if (sm && rated(u, run.ans)) sm.textContent = score(u, run.ans).join("/");
  }
  else if (name === "tfExit") {
    if (run.mode === "practice" && !run.done && !run.checked && Object.keys(run.ans).length && !confirm("Alıştırmadan çıkarsan cevapların silinir. Çıkılsın mı?")) return;
    go({ name: "toefl" });
  }
}
function input(el){
  if (!run) return false;
  if (el.dataset.tfgap !== undefined) {
    const g = +el.dataset.tfgap, a = run.ans[cur().id] = run.ans[cur().id] || []; a[g] = el.value;
    if (el.value.length >= el.maxLength) app.querySelector(`[data-tfgap="${g + 1}"]`)?.focus();
    return true;
  }
  if (el.dataset.tftext !== undefined) {
    const id = cur().id; run.ans[id] = { ...(run.ans[id] || {}), text: el.value };
    const c = app.querySelector("[data-tfcount]"), n = wrWords(el.value); if (c) { c.textContent = `${n} kelime`; c.className = n >= (cur().k === "discuss" ? 100 : 80) ? "ok" : ""; }
    return true;
  }
  return false;
}
function keydown(e){
  if (e.key === "Backspace" && e.target.dataset && e.target.dataset.tfgap !== undefined && !e.target.value) { const p = app.querySelector(`[data-tfgap="${+e.target.dataset.tfgap - 1}"]`); if (p) { e.preventDefault(); p.focus(); } }
}
function submitPlan(f){
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date.value)) return toast("Sınav tarihini gir.");
  tf.plan = { date: f.date.value, target: TARGETS.some(t => t[0] === f.target.value) ? f.target.value : "5" }; planOpen = false; save(); toast("TOEFL planın hazır."); render();
}
return {
  hasPlan, homeHTML, act, input, keydown, submitPlan, leave, merge,
  views: { toefl: renderHub, tfkind: renderKind, tfguide: renderGuide, tfrun: renderRun, tfwrite: renderWrite },
  get: () => tf, set: v => { tf = { ...blank(), ...v }; save(); },
};
};
