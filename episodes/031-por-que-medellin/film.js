// 031 · ¿Por qué Medellín se llama Medellín? — "🏙️ Martes: ¿Por qué se llama así?" (promised by 024 and 030; no Don Tito).
// The end announces tomorrow (Wednesday, artists): la canción de Shakira que rompió récords. Voice: Chatterbox expressive (vidIQ: 4).
// Sources (2 each): 1616 San Lorenzo de Aburrá by Francisco de Herrera Campuzano, to protect the Indigenous people (Alcaldía de
// Medellín "Historia y símbolos" + El Colombiano / El Espectador) · 1675: Villa de Nuestra Señora de la Candelaria de Medellín, named
// for the count of Medellín (Spain) who interceded before the Consejo de Indias (Alcaldía de Medellín + El Tiempo; sources disagree on
// the count's first name, so it is not said) · Medellín (Badajoz, Extremadura) comes from the Roman colony Metellinum, named after
// the consul Quintus Caecilius Metellus Pius, ≈ 79-80 BC (Junta de Extremadura / Universidad de Extremadura + Medellín town pages).
// New today (CALIDAD paso 2b, cities2d): slope (hillside of brick houses), cableCar (generic), castle, ruins (Roman theatre), scroll.
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as CT from './lib/cities2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'city', 'whoosh', { len: 0.5 }], [B(T.medellin1 - 0.05), 'sign', 'pop', { pitch: 'C5' }], [B(T.colombiano - 0.05), 'stamp', 'thud', { gain: 0.6 }],
  [B(S[2] - 0.05), 'y1616', 'impact', { gain: 0.6 }], [B(T.aburra - 0.05), 'sign2', 'pop', { pitch: 'E5' }], [B(T.indigenas - 0.05), 'huts', 'pop', { pitch: 'G5' }],
  [B(S[4] - 0.05), 'y1675', 'impact', { gain: 0.7 }], [B(T.larguisimo - 0.05), 'unroll', 'whoosh', { len: 0.5 }], [B(T.medellin7 - 0.05), 'name', 'blip', { pitch: 'C6' }],
  [B(T.conde - 0.05), 'crown', 'pop', { pitch: 'A5' }], [B(T.aprobaran - 0.05), 'fly', 'whoosh', { len: 0.4 }], [B(T.espana - 0.05), 'ok', 'thud', { gain: 0.6 }],
  [B(T.extremadura - 0.1), 'castle', 'impact', { gain: 0.6 }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }],
  [B(T.respuesta + 0.4), 'reveal', 'coins', { gain: 0.6 }], [B(T.metellinum - 0.05), 'rome', 'impact', { gain: 0.7 }], [B(T.romano - 0.1), 'helmet', 'pop', { pitch: 'C6' }],
  [B(S[17]), 'next', 'whoosh', { len: 0.5 }], [B(T.shakira - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const grow = (t, a, d = 0.6) => E.outCubic(clamp((t - a) / d));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };

function karaoke(ctx, t, y = 330) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end); if (!c) return;
  const words = c.words.map((w) => w.o || w.w); let sz = 66;
  const wd = (w, k) => { ctx.font = font(sz, k ? 900 : 800, k ? 'Heavy' : 'UI'); return ctx.measureText(w).width; };
  const total = () => words.reduce((a, w, i) => a + wd(w, c.words[i].k) + (i ? sz * 0.3 : 0), 0);
  while (total() > W - 140 && sz > 40) sz -= 2;
  let x = W / 2 - total() / 2;
  const k = Math.min(1, spring(t - c.t + 0.03, { stiffness: 600, damping: 28 }));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12); ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(10,14,30,0.55)'; rrect(ctx, W / 2 - total() / 2 - 30, y - sz * 1.0, total() + 60, sz * 1.45, 24); ctx.fill();
  c.words.forEach((w, i) => {
    if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.fillStyle = BLUE; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.6)'; ctx.fillText(words[i], x, y); x += ww;
  });
  ctx.restore();
}
function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
const source = (ctx, text, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * 0.9; ctx.font = font(30, 800, 'UI'); ctx.textAlign = 'center';
  const w = ctx.measureText(text).width + 40; ctx.fillStyle = 'rgba(10,14,30,0.55)'; rrect(ctx, W / 2 - w / 2, 1812, w, 52, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(text, W / 2, 1850); ctx.restore(); };
function bigYear(ctx, txt, t, t0, tEnd, y = 760) {
  const k = show(t, t0, tEnd, SPRING.bouncy); if (k <= 0) return;
  pop(ctx, k, 540, y, () => { ctx.rotate(-0.04); ctx.font = font(250, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.strokeText(txt, 0, 80); ctx.fillStyle = ST.lit(ctx, '#FFD84D', 0, -120, 0, 90); ctx.fillText(txt, 0, 80); });
}
// flat colour background with slow stripes (for the quiz / save / end cards)
function flat(ctx, t, col) { ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 70; const off = (t * 30) % 240; for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); } }
const layer = (ctx, t, a, b, fn) => { const k = show(t, a, b); if (k <= 0) return 0; ctx.save(); ctx.globalAlpha = k; fn(); ctx.restore(); return k; };
const hero = (ctx, t, t0, tEnd, x, y, size, art, rot = 0) => ST.sticker(ctx, x, y, size, art, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.6) * 0.03 });

// Medellín today: the valley, brick hillsides on both sides, towers in the middle, a cable car up the slope
function valley(ctx, t, { hour = 0.62, k = 1, cable = 1, cam = 0 } = {}) {
  CT.sky(ctx, W, H, { hour, t, seed: 4 });
  CT.range(ctx, W, 1080, { t, cam, hour, seed: 7, peaks: [[200, 170, 220], [880, 200, 220]] });
  CT.ground(ctx, W, H, 1180, { color: '#5E8F46', far: '#8DB46E' });
  CT.skyline(ctx, 540 - cam * 0.6, 1400, 640, { seed: 9, t, h: 500, k, hour, n: 8 });
  CT.slope(ctx, 640, 1600, 1120, 1020, { seed: 4, k, t, hour });                     // right hillside
  CT.slope(ctx, 440, 1600, -40, 1060, { seed: 12, k, t, hour });                     // left hillside (mirrored)
  CT.cableCar(ctx, [420, 1600], [80, 1150], { t, n: 3, k: cable });
  CT.river(ctx, [[-20, 1700], [300, 1650], [620, 1690], [900, 1640], [1100, 1670]], { width: 60, t });
  ctx.fillStyle = ST.lit(ctx, '#4E7F3E', 0, 1700, 0, H); ctx.fillRect(0, 1730, W, H - 1730);
  CT.tree(ctx, 90, 1880, 230, { t, seed: 3 }); CT.tree(ctx, 1000, 1890, 250, { t, seed: 5 });
}
// the valley in 1616: no city, a few huts and a small chapel
function oldValley(ctx, t, { huts = 1, fence = 1, glow = 0 } = {}) {
  CT.sky(ctx, W, H, { hour: 0.3, t, seed: 9 });
  CT.range(ctx, W, 1060, { t, hour: 0.3, seed: 7, peaks: [[200, 170, 220], [880, 200, 220]], colors: ['#6A7FA8', '#4B7A58', '#356245'] });
  CT.ground(ctx, W, H, 1120, { color: '#6FA64A', far: '#A6C77A' });
  CT.fields(ctx, 0, 1130, W, 170, { k: 1, seed: 8 });
  CT.river(ctx, [[-20, 1360], [300, 1330], [620, 1380], [900, 1340], [1100, 1360]], { width: 70, t });
  const cx = 560, cy = 1560, rx = 380, ry = 140;
  ctx.fillStyle = ST.lit(ctx, '#B89A62', cx - rx, cy - ry, cx + rx, cy + ry, { k: 0.5 }); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, M.TAU); ctx.fill();
  CT.palisade(ctx, cx, cy, rx, ry, { half: 'back', k: fence });
  [[400, 1500, 160], [720, 1490, 170], [560, 1540, 210], [330, 1600, 140], [790, 1610, 150]].sort((a, b) => a[1] - b[1])
    .forEach(([x, y, s], i) => CT.bohio(ctx, x, y, s, { t, k: clamp(huts * 1.6 - i * 0.12), smoke: i === 2 ? 1 : 0 }));
  CT.chapel(ctx, 900, 1250, 70);
  CT.palisade(ctx, cx, cy, rx, ry, { half: 'front', k: fence });
  if (glow > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,216,77,${0.9 * glow})`; ctx.lineWidth = 10; ctx.setLineDash([24, 16]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.ellipse(cx, cy - 30, rx + 20, ry + 30, 0, 0, M.TAU); ctx.stroke(); ctx.restore(); }
  CT.tree(ctx, 100, 1760, 220, { t, seed: 1 }); CT.tree(ctx, 990, 1780, 240, { t, seed: 2 });
}
// Spain: dry golden plain, the castle on its hill, the river below
function spain(ctx, t, { castle = 1, ruins = 0, hour = 0.55 } = {}) {
  CT.sky(ctx, W, H, { hour, t, seed: 12 });
  CT.range(ctx, W, 1120, { t, hour, seed: 3, peaks: [[700, 60, 300]], colors: ['#A8A08A', '#9C8F62', '#8A7A4A'] });
  CT.ground(ctx, W, H, 1180, { color: '#C9A75A', far: '#DCC27E' });
  CT.castle(ctx, 540, 1400, 560, { k: castle, t });
  CT.river(ctx, [[-20, 1470], [300, 1440], [620, 1480], [900, 1450], [1100, 1470]], { width: 70, t, color: '#4A8FB8' });
  ctx.fillStyle = ST.lit(ctx, '#B9944A', 0, 1500, 0, H); ctx.fillRect(0, 1520, W, H - 1520);
  if (ruins > 0) CT.ruins(ctx, 540, 1720, 380, { k: ruins, t });
  CT.tree(ctx, 110, 1830, 200, { t, seed: 7, color: '#6F8A3A' }); CT.tree(ctx, 980, 1850, 220, { t, seed: 8, color: '#6F8A3A' });
}
// a generic crown (the count), a Roman helmet, an hourglass — drawn stickers
function crown(c, s) { c.fillStyle = ST.lit(c, '#FFC94A', -s / 2, -s / 3, s / 2, s / 3); c.beginPath(); c.moveTo(-s * 0.42, s * 0.22); c.lineTo(-s * 0.46, -s * 0.2); c.lineTo(-s * 0.22, 0); c.lineTo(0, -s * 0.3); c.lineTo(s * 0.22, 0); c.lineTo(s * 0.46, -s * 0.2); c.lineTo(s * 0.42, s * 0.22); c.closePath(); c.fill();
  c.fillStyle = '#E0A82E'; c.fillRect(-s * 0.42, s * 0.12, s * 0.84, s * 0.12); [[-s * 0.46, -s * 0.2], [0, -s * 0.3], [s * 0.46, -s * 0.2]].forEach(([x, y]) => { c.fillStyle = '#FFE680'; c.beginPath(); c.arc(x, y, s * 0.06, 0, M.TAU); c.fill(); });
  [['#E63B2E', -s * 0.22], ['#2F6FE0', 0], ['#3BE37A', s * 0.22]].forEach(([col, x]) => { c.fillStyle = col; c.beginPath(); c.arc(x, s * 0.18, s * 0.04, 0, M.TAU); c.fill(); }); }
function helmet(c, s) {                       // a Roman legionary helmet (galea): bronze dome, brow band, cheek guards, red crest
  c.fillStyle = '#C8102E'; c.beginPath(); c.moveTo(-s * 0.32, -s * 0.2); c.quadraticCurveTo(0, -s * 0.62, s * 0.32, -s * 0.2); c.quadraticCurveTo(0, -s * 0.42, -s * 0.32, -s * 0.2); c.fill();
  for (let i = 0; i < 13; i++) { const a = Math.PI * (1.1 + i * 0.062); c.strokeStyle = i % 2 ? '#E2283E' : '#A80D24'; c.lineWidth = s * 0.03;
    c.beginPath(); c.moveTo(Math.cos(a) * s * 0.24, -s * 0.18 + Math.sin(a) * s * 0.18); c.lineTo(Math.cos(a) * s * 0.36, -s * 0.18 + Math.sin(a) * s * 0.34); c.stroke(); }
  c.fillStyle = ST.radialLit(c, '#D9A441', -s * 0.1, -s * 0.15, s * 0.45); c.beginPath(); c.arc(0, s * 0.02, s * 0.3, Math.PI, 0); c.lineTo(s * 0.3, s * 0.08); c.lineTo(-s * 0.3, s * 0.08); c.closePath(); c.fill();
  c.fillStyle = '#A8742A'; c.fillRect(-s * 0.33, s * 0.02, s * 0.66, s * 0.07);                                  // brow band
  c.fillStyle = '#C08A36'; c.beginPath(); c.moveTo(-s * 0.4, s * 0.06); c.lineTo(s * 0.4, s * 0.06); c.lineTo(s * 0.44, s * 0.14); c.lineTo(-s * 0.44, s * 0.14); c.fill(); // neck guard edge
  [-1, 1].forEach((d) => { c.fillStyle = ST.lit(c, '#D9A441', d * s * 0.3, s * 0.1, d * s * 0.2, s * 0.42);       // cheek guards
    c.beginPath(); c.moveTo(d * s * 0.3, s * 0.09); c.lineTo(d * s * 0.16, s * 0.09); c.quadraticCurveTo(d * s * 0.12, s * 0.3, d * s * 0.17, s * 0.42); c.quadraticCurveTo(d * s * 0.3, s * 0.38, d * s * 0.3, s * 0.09); c.fill();
    c.fillStyle = '#8A5A1E'; c.beginPath(); c.arc(d * s * 0.22, s * 0.2, s * 0.022, 0, M.TAU); c.arc(d * s * 0.22, s * 0.3, s * 0.022, 0, M.TAU); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-s * 0.12, -s * 0.12, s * 0.07, s * 0.12, -0.5, 0, M.TAU); c.fill();
}
function hourglass(c, s, t) { const p = (t * 0.25) % 1; c.fillStyle = '#8A5A2A'; c.fillRect(-s * 0.3, -s * 0.42, s * 0.6, s * 0.07); c.fillRect(-s * 0.3, s * 0.35, s * 0.6, s * 0.07);
  c.fillStyle = 'rgba(200,230,255,0.9)'; c.beginPath(); c.moveTo(-s * 0.24, -s * 0.35); c.lineTo(s * 0.24, -s * 0.35); c.lineTo(s * 0.03, 0); c.lineTo(s * 0.24, s * 0.35); c.lineTo(-s * 0.24, s * 0.35); c.lineTo(-s * 0.03, 0); c.closePath(); c.fill();
  c.fillStyle = '#F2C14E'; c.beginPath(); c.moveTo(-s * 0.18 * (1 - p), -s * 0.3 + s * 0.25 * p); c.lineTo(s * 0.18 * (1 - p), -s * 0.3 + s * 0.25 * p); c.lineTo(0, -s * 0.02); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-s * 0.22, s * 0.35); c.lineTo(s * 0.22, s * 0.35); c.lineTo(0, s * 0.35 - s * 0.3 * p); c.closePath(); c.fill(); }
const miniScroll = (c, s) => CT.scroll(c, 0, -s * 0.38, s * 0.62, { lines: ['1675'], k: 1, unroll: 1, seal: 1 });

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.035 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1-2 · ¿Sabes por qué Medellín se llama así? — el nombre no es colombiano
    if (t < S[2] + 0.3) {
      valley(ctx, t, { k: grow(t, -0.2, 1.4), cam: t * 6 });
      CT.sign(ctx, 540, 820, 'MEDELLÍN', { k: show(t, T.medellin1 - 0.2, S[2], SPRING.bouncy), size: 110, post: false });
      card(ctx, '¿POR QUÉ SE LLAMA ASÍ?', 540, 1010, 64, show(t, 0.3, S[1]), CREAM);
      if (t > S[1] - 0.1) { UI.stamp(ctx, 'NO ES COLOMBIANO', 540, 1040, t, T.colombiano - 0.1, { size: 74, tEnd: S[2] }); }
    }
    // 3-4 · 1616: San Lorenzo de Aburrá, un poblado para proteger a los indígenas
    if (t > S[2] - 0.1 && t < S[4] + 0.3) {
      layer(ctx, t, S[2], S[4], () => oldValley(ctx, t, { huts: grow(t, S[2] + 0.2, 1.2), fence: grow(t, T.poblado - 0.2, 1.0), glow: show(t, T.indigenas - 0.2, S[4]) }));
      bigYear(ctx, '1616', t, S[2] - 0.05, T.lorenzo + 0.6, 700);
      CT.sign(ctx, 540, 900, 'SAN LORENZO DE ABURRÁ', { k: show(t, T.lorenzo - 0.1, S[4], SPRING.bouncy), size: 62, post: false });
      card(ctx, 'PARA PROTEGER A LOS INDÍGENAS', 540, 1060, 50, show(t, T.poblado - 0.1, S[4]), CREAM, INK, 0.02);
      source(ctx, 'Alcaldía de Medellín · El Colombiano', show(t, T.lorenzo, S[4]));
    }
    // 5-7 · 1675: la volvieron villa, con un nombre larguísimo (scroll unrolls; MEDELLÍN lights up)
    if (t > S[4] - 0.1 && t < S[7] + 0.3) {
      layer(ctx, t, S[4], S[7], () => { flat(ctx, t, '#5A3A2A'); });
      bigYear(ctx, '1675', t, S[4] - 0.05, S[5] + 0.3, 720);
      const ks = show(t, S[5] - 0.1, S[7], SPRING.bouncy), un = grow(t, T.larguisimo - 0.4, 1.2);
      CT.scroll(ctx, 540, 640, 860, { k: ks, unroll: un, seal: grow(t, S[6] + 0.3, 0.5), title: 'REAL CÉDULA',
        lines: ['VILLA DE', 'NUESTRA SEÑORA', 'DE LA CANDELARIA', 'DE ...'] });
      card(ctx, 'UN NOMBRE LARGUÍSIMO', 540, 560, 60, show(t, T.larguisimo - 0.2, S[6] + 0.2), GOLD);
      const km = show(t, T.medellin7 - 0.15, S[7], SPRING.bouncy);
      pop(ctx, km, 540, 1560, () => { ctx.rotate(-0.04); ctx.shadowColor = 'rgba(255,230,120,0.9)'; ctx.shadowBlur = 40 + 20 * Math.sin(t * 6); ctx.font = font(170, 400, 'Anton'); ctx.textAlign = 'center';
        ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 20; ctx.strokeText('MEDELLÍN', 0, 60); ctx.shadowBlur = 0; ctx.fillStyle = GOLD; ctx.fillText('MEDELLÍN', 0, 60); });
      source(ctx, 'Alcaldía de Medellín · El Tiempo', show(t, S[5], S[7]));
    }
    // 8-9 · ¿Y por qué Medellín? Por un conde español — ayudó a que aprobaran la villa en España
    if (t > S[7] - 0.1 && t < S[9] + 0.3) {
      layer(ctx, t, S[7], S[9], () => flat(ctx, t, '#6A2A4A'));
      hero(ctx, t, T.conde - 0.15, S[9], 540, 900, 380, crown, -0.05);
      card(ctx, 'EL CONDE DE MEDELLÍN', 540, 1180, 66, show(t, T.conde, S[9]), CREAM);
      card(ctx, '(ESPAÑA)', 540, 1300, 50, show(t, T.espanol - 0.1, S[9]), GOLD, INK, 0.03);
      // the scroll flies to Spain and gets approved
      const fl = grow(t, T.aprobaran - 0.2, 0.9);
      if (t > S[8] - 0.1) { CT.scroll(ctx, 220 + fl * 640, 1500 - Math.sin(fl * Math.PI) * 90, 200, { k: show(t, S[8], S[9]), unroll: 1, seal: 1, lines: ['VILLA'] });
        card(ctx, 'COLOMBIA', 200, 1720, 44, show(t, S[8], S[9]), '#FFD84D', INK, -0.02); card(ctx, 'ESPAÑA', 860, 1720, 44, show(t, S[8] + 0.2, S[9]), RED, '#fff', 0.02);
        UI.stamp(ctx, 'APROBADA', 640, 1580, t, T.espana - 0.05, { size: 54, tEnd: S[9] }); }
    }
    // 10 · Su título venía de un pueblo de Extremadura (castle on the hill)
    if (t > S[9] - 0.1 && t < S[10] + 0.3) {
      layer(ctx, t, S[9], S[10], () => spain(ctx, t, { castle: grow(t, S[9] + 0.1, 1.0) }));
      CT.sign(ctx, 540, 760, 'MEDELLÍN (ESPAÑA)', { k: show(t, T.pueblo - 0.2, S[10], SPRING.bouncy), size: 70, post: false });
      card(ctx, 'EXTREMADURA', 540, 1700, 72, show(t, T.extremadura - 0.15, S[10]), GOLD, INK, 0.02);
    }
    // 11-13 · RETO A/B: ¿cuántos años tiene la palabra Medellín? + escribe tu respuesta antes de ver el final
    if (t > S[10] - 0.1 && t < S[13] + 0.3) {
      layer(ctx, t, S[10], S[13], () => flat(ctx, t, '#4B3CC9'));
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[13], SPRING.bouncy), RED, '#fff', -0.04);
      card(ctx, '¿CUÁNTOS AÑOS TIENE LA PALABRA?', 540, 680, 50, show(t, T.reto + 0.2, S[13]), CREAM);
      UI.quiz(ctx, t, { a: 'UNOS 350', b: 'MÁS DE 2.000', t0: S[11], tA: T.qa, tB: T.qb, count: [T.escribe, T.escribe + 0.8, T.escribe + 1.6], tEnd: S[13], y: 1100, correct: 'b',
        banner: 'ESCRIBE A O B ANTES DEL FINAL', iconA: (c, s) => miniScroll(c, s), iconB: (c, s) => hourglass(c, s, t) });
    }
    // 14 · Guárdalo y mándaselo a alguien paisa
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      layer(ctx, t, S[13], S[14], () => valley(ctx, t, { hour: 0.82 }));
      hero(ctx, t, T.guarda - 0.1, S[14], 300, 820, 260, SK.save, -0.08);
      hero(ctx, t, T.manda - 0.1, S[14], 780, 820, 260, SK.share, 0.08);
      card(ctx, 'GUÁRDALO', 540, 1080, 70, show(t, T.guarda, S[14], SPRING.bouncy), CREAM);
      card(ctx, 'MÁNDASELO A UN PAISA', 540, 1220, 56, show(t, T.manda - 0.1, S[14]), GOLD, INK, -0.02);
    }
    // 15 · Respuesta: B — viene de una ciudad romana
    if (t > S[14] - 0.1 && t < S[15] + 0.3) {
      layer(ctx, t, S[14], S[15], () => flat(ctx, t, '#4B3CC9'));
      card(ctx, 'RESPUESTA', 540, 560, 80, show(t, T.respuesta - 0.15, S[15], SPRING.bouncy), GREEN, INK, -0.03);
      UI.quiz(ctx, t, { a: 'UNOS 350', b: 'MÁS DE 2.000', t0: S[14], tA: S[14], tB: S[14], tReveal: T.respuesta + 0.4, tEnd: S[15], y: 1050, correct: 'b', banner: '',
        iconA: (c, s) => miniScroll(c, s), iconB: (c, s) => hourglass(c, s, t) });
      card(ctx, 'VIENE DE UNA CIUDAD ROMANA', 540, 1560, 54, show(t, T.romana - 0.2, S[15]), CREAM, INK, 0.02);
    }
    // 16 · Metellinum, fundada por el cónsul Quinto Cecilio Metelo (ruins appear in front of the castle)
    if (t > S[15] - 0.1 && t < S[16] + 0.3) {
      layer(ctx, t, S[15], S[16], () => spain(ctx, t, { castle: 1, ruins: grow(t, S[15] + 0.1, 1.2), hour: 0.7 }));
      CT.sign(ctx, 540, 720, 'METELLINUM', { k: show(t, T.metellinum - 0.15, S[16], SPRING.bouncy), size: 100, post: false, color: '#EDE3C8' });
      card(ctx, 'CÓNSUL QUINTO CECILIO METELO', 540, 900, 46, show(t, T.metelo - 0.6, S[16]), CREAM);
      card(ctx, 'HACE MÁS DE 2.000 AÑOS (≈ 79 A. C.)', 540, 1010, 42, show(t, T.metelo, S[16]), GOLD, INK, 0.02);
      source(ctx, 'Junta de Extremadura · Universidad de Extremadura', show(t, S[15] + 0.3, S[16]));
    }
    // 17 · Medellín lleva el nombre de un romano (METELLINUM → MEDELLÍN + Roman helmet)
    if (t > S[16] - 0.1 && t < S[17] + 0.3) {
      layer(ctx, t, S[16], S[17], () => valley(ctx, t, { hour: 0.9 }));
      CT.sign(ctx, 540, 720, 'METELLINUM', { k: show(t, S[16], S[17], SPRING.bouncy), size: 80, post: false, color: '#EDE3C8', cross: 0 });
      pop(ctx, show(t, S[16] + 0.2, S[17]), 540, 860, () => { ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(40, -30); ctx.lineTo(40, -60); ctx.lineTo(90, 0); ctx.lineTo(40, 60); ctx.lineTo(40, 30); ctx.lineTo(-40, 30); ctx.closePath(); ctx.rotate(0); ctx.fill(); ctx.stroke(); });
      ctx.save(); ctx.translate(540, 1000); ctx.rotate(Math.PI / 2); ctx.restore();
      CT.sign(ctx, 540, 1030, 'MEDELLÍN', { k: show(t, S[16] + 0.4, S[17], SPRING.bouncy), size: 110, post: false });
      hero(ctx, t, T.romano - 0.3, S[17], 830, 1260, 280, helmet, 0.1);
    }
    // 18 · Mañana: la canción de Shakira que rompió récords
    if (t > S[17] - 0.1) {
      layer(ctx, t, S[17], 1e9, () => { valley(ctx, t, { hour: 0.92 }); ctx.fillStyle = 'rgba(10,18,44,0.45)'; ctx.fillRect(0, 0, W, H); });
      UI.seriesCard(ctx, t, S[17] + 0.05, { series: 'ESTA SEMANA', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: 'HOY', title: 'EL NOMBRE DE MEDELLÍN', done: true },
        { tag: '16 DIC', title: 'SHAKIRA Y SUS RÉCORDS' }] });
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { CT.sign(ctx, 0, 260, 'MEDELLÍN', { size: 100, post: false });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('CADA MARTES, UN NOMBRE', 0, -120); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
