// Panel chat AI: di kiri (komputer) atau bawah (HP), pratinjau tetap terlihat
(() => {
const URL_WORKER = 'https://fourier-series.mryanz.workers.dev/';
const TEKS = {
  en: {hi: 'Ask me for a shape, e.g. "a 6-petal flower", then ask me to change it.', ph: 'Type a message…', send: 'Send', clear: 'Clear chat', close: 'Close', wait: 'Thinking…', drawn: '✓ Applied, you can edit it manually', bad: 'The AI settings could not be used: ', rate: 'Too many requests. Wait a minute.', pic: 'Image loaded with auto detection. Ask me to adjust the threshold or holes.', fail: 'AI is unavailable right now. Try again later.'},
  id: {hi: 'Minta bentuk apa saja, mis. "bunga 6 kelopak", lalu minta aku mengubahnya.', ph: 'Tulis pesan…', send: 'Kirim', clear: 'Hapus chat', close: 'Tutup', wait: 'Berpikir…', drawn: '✓ Diterapkan, bisa kamu edit manual', bad: 'Pengaturan dari AI tidak bisa dipakai: ', rate: 'Terlalu sering. Tunggu semenit.', pic: 'Gambar dimuat dengan deteksi otomatis. Minta aku atur ambang atau lubangnya.', fail: 'AI sedang tidak bisa dipakai. Coba lagi nanti.'},
};
const T = k => TEKS[document.documentElement.lang === 'id' ? 'id' : 'en'][k];
const el = id => document.getElementById(id);

const css = document.createElement('style');
css.textContent = `#aipanel{display:none}
body.ai aside{display:none!important}
body.ai #aipanel{display:block;min-height:0;grid-column:1;grid-row:1}
body.ai section{grid-row:1;grid-column:2}
body.ai main{grid-template-columns:380px minmax(0,1fr)!important}
@media(max-width:860px){
html:has(body.ai){overflow:hidden;overscroll-behavior:none}
body.ai{position:fixed;top:var(--vvt,0px);left:0;right:0;height:var(--vvh,100dvh);display:flex;flex-direction:column;overflow:hidden}
body.ai header{position:static;flex:none;padding:6px 12px}
body.ai header span,body.ai header h1{display:none}
body.ai main{flex:1;min-height:0;display:flex;flex-direction:column;padding:0}
body.ai section{order:1;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
body.ai #aipanel{order:2;flex:0 0 55%;min-height:0;box-shadow:0 -6px 18px #0004}
body.ai #c,body.ai #c3{max-width:min(100%,32dvh)}}`;
document.head.append(css);

const panel = document.createElement('div'); panel.id = 'aipanel';
document.querySelector('main').prepend(panel);
const root = panel.attachShadow({mode: 'open'}); // shadow DOM: lang.js tidak menerjemahkan isi chat
root.innerHTML = `<style>
.top,.bot{flex:none;touch-action:none}
.box{display:flex;flex-direction:column;height:100%;background:var(--pn);border-right:1px solid var(--ln);box-sizing:border-box}
.top,.bot{display:flex;gap:8px;padding:10px;align-items:center}
.top b{flex:1}
.log{flex:1;min-height:0;overscroll-behavior:contain;overflow-y:auto;padding:0 10px;display:flex;flex-direction:column;gap:8px}
.m{padding:8px 11px;border-radius:12px;background:var(--code);white-space:pre-wrap;overflow-wrap:anywhere;max-width:88%;align-self:flex-start}
.u{align-self:flex-end;background:var(--ac);color:var(--acx)}
textarea{flex:1;resize:none;font:16px system-ui;color:var(--ink);background:var(--code);border:1px solid var(--ln);border-radius:8px;padding:8px}
button{font:inherit;color:var(--ink);background:var(--btn);border:1px solid var(--ln);border-radius:8px;padding:7px 12px;cursor:pointer}
.dots{display:inline-flex;gap:4px;padding:5px 2px}
.dots i{width:7px;height:7px;border-radius:50%;background:var(--mut);animation:wave 1s infinite ease-in-out}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes wave{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}
@media(prefers-reduced-motion:reduce){.dots i{animation:none}}
</style><div class="box"><div class="top"><b>✨ AI</b><button id="clear"></button><button id="close"></button></div>
<div class="log"></div><div class="bot"><button id="clip">📎</button><input id="img" type="file" accept="image/*" hidden><textarea rows="2" maxlength="600"></textarea><button id="send"></button></div></div>`;
// tinggi layar yang benar-benar terlihat (mengecil saat keyboard muncul)
const vv = window.visualViewport;
if (vv) {
  const ukur = () => {
    document.documentElement.style.setProperty('--vvh', vv.height + 'px');
    document.documentElement.style.setProperty('--vvt', vv.offsetTop + 'px');
  };
  vv.addEventListener('resize', ukur); vv.addEventListener('scroll', ukur); ukur();
}
const log = root.querySelector('.log'), input = root.querySelector('textarea'), btn = root.getElementById('send');

let chat = [];
try {chat = JSON.parse(localStorage.getItem('cct-chat')) || []} catch (e) {}
const save = () => {try {localStorage.setItem('cct-chat', JSON.stringify(chat.slice(-30)))} catch (e) {}};
function bubble(text, me) {
  const d = document.createElement('div'); d.className = me ? 'm u' : 'm'; d.textContent = text;
  log.append(d); log.scrollTop = log.scrollHeight; return d;
}
// efek ketikan: huruf muncul bertahap, selesai paling lama sekitar 2 detik
function type(d, text) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {d.textContent = text; return}
  const huruf = Array.from(text), step = Math.max(1, Math.ceil(huruf.length / 90));
  let i = 0;
  d.textContent = '';
  const timer = setInterval(() => {
    const bawah = log.scrollHeight - log.scrollTop - log.clientHeight < 40; // jangan tarik kalau sedang baca ke atas
    i += step; d.textContent = huruf.slice(0, i).join('');
    if (bawah) log.scrollTop = log.scrollHeight;
    if (i >= huruf.length || !d.isConnected) clearInterval(timer);
  }, 22);
}
function render() {
  log.textContent = '';
  bubble(T('hi'));
  chat.forEach(m => bubble(m.content, m.role === 'user'));
  input.placeholder = T('ph'); btn.textContent = T('send');
  root.getElementById('clear').textContent = T('clear');
  root.getElementById('close').textContent = T('close');
}

// pengaturan yang boleh dibaca dan diubah AI (sama seperti isi kode simpanan)
const KEYS = ['src', 'md', 'fx', 'fy', 'fz', 'n', 'N', 'sz', 'pl', 'rx', 'ry', 'rz', 'X', 'Y', 'Z', 'ox', 'oy', 'oz', 'cm', 'en', 'K', 'jp', 'sa', 'ss', 'sv', 'sp', 'sps', 'cp', 'm', 'pt', 'lim', 'vw', 'im', 'th', 'minp', 'inv', 'holes'];
const current = () => Object.fromEntries(KEYS.map(k => [k, el(k).type === 'checkbox' ? el(k).checked : el(k).value]));
// periksa satu nilai; lempar error kalau tidak boleh dipakai
function check(k, v) {
  const e = el(k);
  if (e.type === 'checkbox') return v === true || v === 'true';
  v = String(v);
  if (e.tagName === 'SELECT') {
    if (k === 'm' && /^setblock ~~~ [a-z0-9_:]+$/.test(v)) return el('m').options[1].value = v;
    if (![...e.options].some(o => o.value === v)) throw new Error(k + ' = ' + v);
  } else if (e.type === 'number' || e.type === 'range') {
    if (!Number.isFinite(+v) || v === '') throw new Error(k + ' = ' + v);
    return String(Math.min(e.max === '' ? Infinity : +e.max, Math.max(e.min === '' ? -Infinity : +e.min, +v)));
  }
  if (k === 'en' && !/^[\w .-]{1,32}$/.test(v)) throw new Error('entity name');
  if (k === 'sa' && !/^[-\d., ]{1,600}$/.test(v)) throw new Error('angles');
  if ((k === 'fx' || k === 'fz' || (k === 'fy' && v.trim()))) {
    const fn = parse(v); // parser simulator, tanpa eval
    for (let i = 0; i < 360; i++) if (!Number.isFinite(fn(i / 360 * 2 * Math.PI))) throw new Error(k + ': infinite value');
  }
  return v;
}
function apply(set) {
  // semua diperiksa dulu, supaya tidak ada perubahan setengah jalan
  const changes = KEYS.filter(k => set[k] !== undefined).map(k => [k, check(k, set[k])]);
  if (!changes.length) throw new Error('no usable settings');
  for (const [k, v] of changes) {
    if (el(k).type === 'checkbox') el(k).checked = v; else el(k).value = v;
    el(k).dispatchEvent(new Event('input', {bubbles: true})); el(k).dispatchEvent(new Event('change', {bubbles: true}));
  }
  const three = el('vw').value === '3d';
  draw();
  // di HP: geser supaya pratinjau berada tepat di bawah judul
  if (innerWidth <= 860) setTimeout(() => {const c = el(three ? 'c3' : 'c'), sec = document.querySelector('section'); sec.scrollTop += c.getBoundingClientRect().top - sec.getBoundingClientRect().top - 8}, 300);
  else window.scrollTo(0, 0);
}

// AI menggambar: tiap goresan jadi satu bagian di kanvas (dimuat seperti kode simpanan)
function drawCanvas(strokes) {
  const ok = Array.isArray(strokes) && strokes.length && strokes.every(s => Array.isArray(s) && s.length > 1 && s.every(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1])));
  if (!ok) throw new Error('draw');
  const clamp = v => Math.max(-10, Math.min(10, v));
  const parts = strokes.slice(0, 12).map(s => [s.slice(0, 200).map(([x, y]) => [300 + clamp(x) * 18, 200 - clamp(y) * 18])]);
  const d = snapshot();
  Object.assign(d.set, {src: 'gambar', im: 'manual', md: 'satu', n: '1', N: '30', vw: '2d'});
  Object.assign(d, {W: 600, H: 400, parts, strokes: parts[0], autos: [], auto: null, cur: 0, pcol: []});
  restore(d);
}
// AI membuat model 3D dari teks .obj sederhana
function makeModel(obj) {
  const lines = String(obj).split('\n').map(l => l.trim()).filter(l => /^(v( -?\d+(\.\d+)?){3}|[lf]( \d+){2,})$/.test(l));
  const n = lines.filter(l => l[0] === 'v').length;
  const edges = lines.filter(l => l[0] !== 'v');
  if (n < 2 || n > 300 || !edges.length || edges.some(l => l.split(' ').slice(1).some(i => +i < 1 || +i > n))) throw new Error('obj');
  window.MODEL.set(lines.join('\n'));
  el('src').value = 'model';
  el('src').dispatchEvent(new Event('input')); el('src').dispatchEvent(new Event('change'));
  draw();
}
// terapkan semua isi balasan; true kalau ada yang berubah
function act(a) {
  const set = {...a.set};
  if (a.draw || a.obj) delete set.src;
  if (a.draw) drawCanvas(a.draw);
  if (a.obj) makeModel(a.obj);
  if (Object.keys(set).length) apply(set);
  return !!(a.draw || a.obj || Object.keys(set).length);
}

async function ask(messages) {
  const r = await fetch(URL_WORKER, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({messages, current: current()})});
  if (!r.ok) throw new Error(r.status === 429 ? T('rate') : T('fail'));
  return r.json();
}
async function send() {
  const text = input.value.trim();
  if (!text || btn.disabled) return;
  input.value = ''; btn.disabled = true;
  chat.push({role: 'user', content: text}); bubble(text, true);
  const wait = bubble('');
  wait.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
  wait.setAttribute('aria-label', T('wait'));
  try {
    let a = await ask(chat.slice(-12)), note = '';
    if (a.set || a.draw || a.obj) {
      try {act(a); note = '\n' + T('drawn')}
      catch (first) { // satu kali minta perbaikan
        a = await ask([...chat.slice(-12), {role: 'user', content: `Your settings failed (${first.message}): ${JSON.stringify({set: a.set, draw: a.draw, obj: a.obj}).slice(0, 1200)}. Fix it.`}]);
        try {if (act(a)) note = '\n' + T('drawn')}
        catch (e) {note = '\n' + T('bad') + e.message}
      }
    }
    wait.removeAttribute('aria-label'); type(wait, a.reply + note);
    chat.push({role: 'assistant', content: a.reply}); save();
  } catch (e) {
    chat.pop(); input.value = text;
    wait.textContent = e instanceof TypeError ? T('fail') : e.message;
  }
  btn.disabled = false; log.scrollTop = log.scrollHeight;
}

const open = document.createElement('button');
open.type = 'button'; open.id = 'aibtn'; open.textContent = '✨ AI';
document.querySelector('header').append(open);
const toggle = on => {if (on) window.scrollTo(0, 0); document.body.classList.toggle('ai', on); if (on) render()};
open.onclick = () => toggle(!document.body.classList.contains('ai'));
el('side').addEventListener('click', () => toggle(false));
root.getElementById('close').onclick = () => toggle(false);
root.getElementById('clear').onclick = () => {chat = []; save(); render()};
btn.onclick = send;
// lampirkan gambar: masuk ke kanvas dengan deteksi otomatis
const img = root.getElementById('img');
root.getElementById('clip').onclick = () => img.click();
img.onchange = () => {
  const file = img.files[0]; if (!file) return;
  for (const [id, v] of [['src', 'gambar'], ['im', 'auto']]) {el(id).value = v; el(id).dispatchEvent(new Event('input')); el(id).dispatchEvent(new Event('change'))}
  // pakai kolom unggah milik simulator
  const dt = new DataTransfer(); dt.items.add(file); el('file').files = dt.files;
  el('file').dispatchEvent(new Event('input')); img.value = '';
  bubble('📎 ' + file.name, true); bubble(T('pic'));
};
input.onkeydown = e => {if (e.key === 'Enter' && !e.shiftKey) {e.preventDefault(); send()}};
new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
render();
})();
