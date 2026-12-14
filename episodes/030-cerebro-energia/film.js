// 030 · Mientras ves esto, tu cerebro gasta cerca del 20 % de tu energía — "🫀 Lunes del cuerpo" (promised by 023; no Don Tito).
// The end announces tomorrow (Tuesday): ¿por qué Medellín se llama así? Voice: Piper davefx (vidIQ credits: 4, renew 24-dic).
// Sources (2 each): 2 % of body weight / 20 % of resting energy: Raichle & Gusnard 2002 PNAS + BioNumbers (Harvard) / BrainFacts.org ·
// ≈ 20 W: EMBO Reports commentary ("a 20 W light bulb") + Hypertextbook (Physics Factbook) · glucose ≈ 90-130 g/day: EUFIC (≈ 130 g)
// + nutrition review PMC3900881 (≈ 91-100 g) → "unos cien gramos" · thinking hard adds little: Raichle "The restless brain" (often
// < 5 % of baseline) + Jamadar lab meta-analysis (Quanta 2025: ≈ 5 % more) · childhood: Kuzawa et al. 2014 PNAS (peak ≈ 66 % of resting
// metabolism at ≈ 4-5 y; body growth slowest then — a hypothesis) + Northwestern / ScienceDaily · adult brain ≈ 1.2-1.4 kg: autopsy
// study PubMed 8072950 + Live Science.
// New today (MEJORAS paso 1 → organs2d): brain v2 — real side silhouette, embossed folds, cerebellum, stem, face, energy sparks.
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as HU from './lib/human2d.js';
import * as O from './lib/organs2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'hook', 'pop', { pitch: 'C5' }], [B(T.comiendo - 0.05), 'chomp', 'pop', { pitch: 'E5' }],
  [B(T.dos - 0.05), 'two', 'impact', { gain: 0.6 }], [B(T.quinto - 0.05), 'fifth', 'impact', { gain: 0.6 }],
  [B(T.bombillo - 0.05), 'bulb', 'blip', { pitch: 'C6' }], [B(T.veinte - 0.05), 'w20', 'pop', { pitch: 'G5' }],
  [B(T.azucar - 0.05), 'sugar', 'whoosh', { len: 0.4 }], [B(T.cien - 0.05), 'cubes', 'coins', { gain: 0.5 }],
  [B(T.duro - 0.05), 'think', 'thud', { gain: 0.5 }], [B(T.no - 0.05), 'twist', 'impact', { gain: 0.8 }], [B(T.poquito), 'tiny', 'blip', { pitch: 'E6' }],
  [B(T.listo - 0.1), 'ready', 'pop', { pitch: 'G5' }], [B(T.nino - 0.05), 'kid', 'whoosh', { len: 0.4 }], [B(T.tercios - 0.05), 'pie', 'impact', { gain: 0.6 }],
  [B(T.cuerpo - 0.05), 'grow', 'pop', { pitch: 'A5' }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }],
  [B(T.kilo - 0.15), 'reveal', 'coins', { gain: 0.6 }], [B(S[18]), 'next', 'whoosh', { len: 0.5 }], [B(T.medellin - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8', PINK = '#F59AB4';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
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
const source = (ctx, text, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * 0.85; ctx.font = font(30, 800, 'UI'); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(text, W / 2, 1850); ctx.restore(); };
const big = (ctx, text, x, y, size, k, col = GOLD) => pop(ctx, k, x, y, () => { ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = size * 0.12; ctx.strokeText(text, 0, size * 0.35); ctx.fillStyle = col; ctx.fillText(text, 0, size * 0.35); });
// background: flat colour + slow stripes + drifting "neuron" dots joined by faint lines
function bg(ctx, t, col = '#3B2A7A') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 70; const off = (t * 30) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  const pts = []; for (let i = 0; i < 16; i++) pts.push([(M.hash01(i, 3) * W + Math.sin(t * 0.4 + i) * 30), (M.hash01(i, 4) * H + Math.cos(t * 0.35 + i * 2) * 30)]);
  ctx.strokeStyle = 'rgba(255,220,240,0.09)'; ctx.lineWidth = 3;
  pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 330) { ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); } }));
  pts.forEach((p, i) => { const tw = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i)); ctx.fillStyle = `rgba(255,225,240,${tw.toFixed(3)})`; ctx.beginPath(); ctx.arc(p[0], p[1], 6 + M.hash01(i, 5) * 6, 0, M.TAU); ctx.fill(); });
}
const layer = (ctx, t, a, b, col) => { const k = show(t, a, b); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, col); ctx.restore(); return k; };
const hero = (ctx, t, t0, tEnd, x, y, size, art, rot = 0) => ST.sticker(ctx, x, y, size, art, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.6) * 0.03 });
// the brain as a sticker (organs2d brain v2)
const brainS = (ctx, t, t0, tEnd, x, y, size, o = {}, rot = 0) => ST.sticker(ctx, x, y, size, (c, s) => O.brain(c, 0, -s * 0.02, s * 0.92, { t, ...o }),
  { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.3) * 0.025, outline: 8, border: 14, shadow: 0.3 });
const person = (ctx, t, t0, tEnd, x, y, size, o = {}, rot = 0) => ST.sticker(ctx, x, y, size, (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { shadow: false, t, ...o }),
  { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot, outline: 8, border: 14, shadow: 0.3 });
// pie: frac of a circle in pink (the brain's share), the rest grey-blue
function pie(ctx, x, y, r, frac, k, label) {
  pop(ctx, k, x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(10, 14, r, 0, M.TAU); ctx.fill();
    ctx.fillStyle = ST.radialLit(ctx, '#5C6B9E', 0, 0, r); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.fill();
    ctx.fillStyle = ST.radialLit(ctx, '#FF6F9C', 0, 0, r); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 1.04, -Math.PI / 2, -Math.PI / 2 + M.TAU * frac); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, 0); ctx.lineTo(Math.cos(-Math.PI / 2 + M.TAU * frac) * r * 1.04, Math.sin(-Math.PI / 2 + M.TAU * frac) * r * 1.04); ctx.stroke();
    if (label) { const a = -Math.PI / 2 + M.TAU * frac / 2; ctx.font = font(r * 0.36, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 12;
      const lx = Math.cos(a) * r * 0.58, ly = Math.sin(a) * r * 0.58 + r * 0.12; ctx.strokeText(label, lx, ly); ctx.fillStyle = '#fff'; ctx.fillText(label, lx, ly); } });
}
// a generic light bulb (no brand); on = 0..1 lights it
function bulb(c, s, { on = 1, t = 0 } = {}) {
  const r = s * 0.3;
  if (on > 0) { c.save(); c.globalAlpha = on * (0.75 + 0.15 * Math.sin(t * 12)); const g = c.createRadialGradient(0, -s * 0.12, r * 0.2, 0, -s * 0.12, r * 2.2); g.addColorStop(0, 'rgba(255,240,150,0.9)'); g.addColorStop(1, 'rgba(255,220,90,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, -s * 0.12, r * 2.2, 0, M.TAU); c.fill(); c.restore(); }
  c.fillStyle = ST.radialLit(c, on > 0.5 ? '#FFE680' : '#E8E4D8', 0, -s * 0.12, r); c.beginPath(); c.arc(0, -s * 0.12, r, Math.PI * 0.8, Math.PI * 2.2); c.lineTo(r * 0.45, s * 0.2); c.lineTo(-r * 0.45, s * 0.2); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = s * 0.025; c.stroke();
  c.strokeStyle = on > 0.5 ? '#FF8A1F' : '#8A8578'; c.lineWidth = s * 0.02; c.beginPath(); c.moveTo(-r * 0.3, s * 0.18); c.lineTo(-r * 0.25, -s * 0.05); c.lineTo(-r * 0.05, s * 0.0); c.lineTo(r * 0.1, -s * 0.06); c.lineTo(r * 0.3, s * 0.18); c.stroke();
  c.fillStyle = ST.lit(c, '#9AA3B5', -r * 0.5, 0, r * 0.5, 0); for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-r * 0.5, s * 0.2 + i * s * 0.055, r, s * 0.05, s * 0.02); c.fill(); c.strokeStyle = INK; c.lineWidth = s * 0.015; c.stroke(); }
  c.fillStyle = INK; c.beginPath(); c.arc(0, s * 0.39, r * 0.22, 0, Math.PI); c.fill();
}
// a sugar cube (glucose)
function cube(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineJoin = 'round';
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.55); ctx.lineTo(s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.05); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E3E6F0'; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.05); ctx.lineTo(0, s * 0.5); ctx.lineTo(-s / 2, s * 0.25); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C5CADB'; ctx.beginPath(); ctx.moveTo(s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.05); ctx.lineTo(0, s * 0.5); ctx.lineTo(s / 2, s * 0.25); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, s * 0.06); ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.55); ctx.lineTo(s / 2, -s * 0.3); ctx.lineTo(s / 2, s * 0.25); ctx.lineTo(0, s * 0.5); ctx.lineTo(-s / 2, s * 0.25); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.3); ctx.lineTo(0, -s * 0.05); ctx.lineTo(s / 2, -s * 0.3); ctx.moveTo(0, -s * 0.05); ctx.lineTo(0, s * 0.5); ctx.stroke(); ctx.restore();
}
// a small brain icon for the quiz boxes (size s): light = a regular brain, heavy = a huge brain on a scale-like base
const brainIcon = (c, s, t, scale) => O.brain(c, 0, 0, s * 0.95 * scale, { t, face: scale > 1 ? 'strain' : 'happy' });

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.03 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1 · Mientras ves esto, tu cerebro está comiendo (person on the phone; the brain above them is eating)
    if (t < S[1] + 0.3) {
      bg(ctx, t, '#3B2A7A');
      person(ctx, t, -0.2, S[1], 300, 1300, 640, { pose: 'sit', phone: true, face: 'ok' });
      const kb = show(t, 0.15, S[1], SPRING.bouncy);
      if (kb > 0) { ctx.save(); ctx.globalAlpha = kb * 0.55; const g = ctx.createRadialGradient(700, 930, 20, 700, 930, 380); g.addColorStop(0, 'rgba(255,230,140,0.8)'); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(300, 550, 800, 800); ctx.restore(); }
      brainS(ctx, t, 0.15, S[1], 700, 930, 470, { face: t > T.comiendo - 0.2 ? 'hungry' : 'happy', energy: 0.6, look: [-0.6, 0.3] }, 0.05);
      // sugar cubes flying into the brain's mouth
      for (let i = 0; i < 4; i++) { const ph = ((t - T.comiendo + 0.4) * 0.9 + i / 4) % 1; if (t < T.comiendo - 0.4) break;
        ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); cube(ctx, 940 - ph * 290, 1250 - ph * 280 + Math.sin(ph * 3) * 40, 60, ph * 3); ctx.restore(); }
      card(ctx, 'MIENTRAS VES ESTO…', 540, 590, 74, show(t, 0.05, S[1]), CREAM);
      card(ctx, 'TU CEREBRO ESTÁ COMIENDO', 540, 1690, 58, show(t, T.comiendo - 0.15, S[1]), RED, '#fff', 0.03);
    }
    // 2 · pesa apenas el 2 % de ti (a person, the brain is tiny on a scale bar)
    if (t > S[1] - 0.1 && t < S[2] + 0.3) {
      layer(ctx, t, S[1], S[2], '#2E3F8F');
      person(ctx, t, S[1], S[2], 330, 1330, 820, { pose: 'stand', face: 'happy' });
      brainS(ctx, t, S[1] + 0.25, S[2], 330, 700, 170, { face: 'happy' });
      ctx.save(); ctx.globalAlpha = show(t, S[1] + 0.3, S[2]); ctx.strokeStyle = CREAM; ctx.lineWidth = 6; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(420, 700); ctx.lineTo(600, 760); ctx.stroke(); ctx.restore();
      big(ctx, '2 %', 790, 860, 260, show(t, T.dos - 0.1, S[2], SPRING.bouncy));
      card(ctx, 'DE TU PESO', 790, 1100, 64, show(t, T.dos + 0.1, S[2]), CREAM, INK, 0.03);
    }
    // 3 · pero se lleva un quinto de tu energía (pie 20 %)
    if (t > S[2] - 0.1 && t < S[3] + 0.3) {
      layer(ctx, t, S[2], S[3], '#7A2A5A');
      const fr = 0.2 * E.outCubic(prog(t, T.quinto - 0.1, T.quinto + 0.7));
      pie(ctx, 540, 1060, 330, fr, show(t, S[2], S[3], SPRING.bouncy), fr > 0.05 ? `${Math.round(fr * 100)} %` : '');
      brainS(ctx, t, T.quinto + 0.2, S[3], 800, 760, 260, { face: 'happy', energy: 0.5 }, 0.08);
      card(ctx, '1 DE CADA 5 CALORÍAS', 540, 600, 60, show(t, T.quinto - 0.1, S[3]), CREAM);
      card(ctx, 'DE TU ENERGÍA EN REPOSO', 540, 1520, 52, show(t, T.energia - 0.2, S[3]), GOLD, INK, 0.02);
      source(ctx, 'Raichle y Gusnard, PNAS 2002 · BioNumbers (Harvard)', show(t, T.quinto, S[3]));
    }
    // 4 · como un bombillo de 20 W, siempre encendido
    if (t > S[3] - 0.1 && t < S[4] + 0.3) {
      layer(ctx, t, S[3], S[4], '#24305E');
      const on = clamp((t - T.veinte + 0.2) * 3);
      hero(ctx, t, T.bombillo - 0.2, S[4], 330, 1050, 520, (c, s) => bulb(c, s, { on, t }));
      brainS(ctx, t, T.bombillo, S[4], 780, 1040, 330, { face: 'happy', energy: on, glow: on * 0.8 });
      big(ctx, '20 W', 540, 640, 220, show(t, T.veinte - 0.1, S[4], SPRING.bouncy));
      card(ctx, 'SIEMPRE ENCENDIDO', 540, 1480, 66, show(t, T.encendido - 0.2, S[4]), GREEN, INK, 0.02);
      source(ctx, 'EMBO Reports · The Physics Factbook (≈ 20 W)', show(t, T.veinte, S[4]));
    }
    // 5-6 · su comida favorita: el azúcar de tu sangre — unos 100 g de glucosa al día
    if (t > S[4] - 0.1 && t < S[6] + 0.3) {
      layer(ctx, t, S[4], S[6], '#6A2A3A');
      // blood vessel carrying sugar up into the brain
      const kv = show(t, S[4], S[6]);
      if (kv > 0) { ctx.save(); ctx.globalAlpha = kv; ctx.lineCap = 'round';
        ctx.strokeStyle = INK; ctx.lineWidth = 150; ctx.beginPath(); ctx.moveTo(-50, 1500); ctx.quadraticCurveTo(500, 1550, 560, 1000); ctx.stroke();
        ctx.strokeStyle = '#C42A3A'; ctx.lineWidth = 130; ctx.stroke(); ctx.strokeStyle = 'rgba(255,140,150,0.45)'; ctx.lineWidth = 40; ctx.translate(-12, -12); ctx.stroke(); ctx.restore();
        for (let i = 0; i < 6; i++) { const ph = (t * 0.5 + i / 6) % 1, x = (1 - ph) * (1 - ph) * -50 + 2 * (1 - ph) * ph * 500 + ph * ph * 560, y = (1 - ph) * (1 - ph) * 1500 + 2 * (1 - ph) * ph * 1550 + ph * ph * 1000;
          ctx.save(); ctx.globalAlpha = kv * Math.min(1, (1 - ph) * 5); cube(ctx, x, y, 54, ph * 4 + i); ctx.restore(); } }
      brainS(ctx, t, S[4], S[6], 560, 860, 460, { face: 'hungry', energy: 0.7, look: [0, 0.8] });
      card(ctx, 'GLUCOSA = AZÚCAR DE LA SANGRE', 540, 560, 50, show(t, T.azucar - 0.2, S[6]), CREAM);
      if (t > S[5] - 0.1) { const kk = show(t, S[5], S[6], SPRING.bouncy), n = Math.floor(clamp((t - T.cien + 0.3) / 1.0) * 12);
        pop(ctx, kk, 780, 1420, () => { for (let i = 0; i < n; i++) { const row = Math.floor(i / 4), col = i % 4; cube(ctx, -150 + col * 100 + (row % 2) * 50, 80 - row * 85, 90); } });
        big(ctx, '≈ 100 G', 780, 1180, 150, show(t, T.cien - 0.1, S[6], SPRING.bouncy));
        card(ctx, 'AL DÍA', 780, 1620, 60, show(t, T.glucosa, S[6]), GOLD, INK, 0.03); }
      source(ctx, 'Estimaciones: 90-130 g al día · EUFIC · revisión PMC3900881', show(t, S[5], S[6]));
    }
    // 7 · ¿Y si piensas muy duro, consume mucho más? (strained brain, equations)
    if (t > S[6] - 0.1 && t < S[7] + 0.3) {
      layer(ctx, t, S[6], S[7], '#3A2A6A');
      ['2+2×7', 'x²=?', '∑', '√144', 'π'].forEach((q, i) => { const ph = (t * 0.35 + i / 5) % 1; ctx.save(); ctx.globalAlpha = show(t, S[6] + i * 0.1, S[7]) * Math.sin(ph * Math.PI);
        ctx.font = font(70 + i * 6, 400, 'Anton'); ctx.textAlign = 'center'; ctx.fillStyle = CREAM; ctx.strokeStyle = INK; ctx.lineWidth = 10; const x = 160 + i * 190, y = 1500 - ph * 900;
        ctx.strokeText(q, x, y); ctx.fillText(q, x, y); ctx.restore(); });
      brainS(ctx, t, S[6], S[7], 540, 1050, 600, { face: 'strain', energy: 0.9 }, Math.sin(t * 20) * 0.02);
      card(ctx, '¿PENSAR DURO GASTA MÁS?', 540, 620, 64, show(t, T.duro - 0.2, S[7]), CREAM);
    }
    // 8 · NO. Apenas un poquito más (twist: punch + gauge "≈ 5 %")
    if (t > S[7] - 0.1 && t < S[8] + 0.3) {
      layer(ctx, t, S[7], S[8], '#1F5A4A');
      brainS(ctx, t, S[7] + 0.4, S[8], 540, 1000, 480, { face: 'calm', energy: 0.4 });
      pop(ctx, show(t, T.poquito - 0.2, S[8], SPRING.bouncy), 540, 1440, () => { ctx.fillStyle = '#EFE8D6'; rrect(ctx, -380, -60, 760, 120, 60); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
        ctx.fillStyle = '#9AA3B5'; rrect(ctx, -362, -42, 640, 84, 42); ctx.fill(); ctx.fillStyle = RED; const w = 34 * E.outCubic(prog(t, T.poquito, T.poquito + 0.6)); rrect(ctx, 278 - 4, -42, w, 84, 20); ctx.fill();
        ctx.fillStyle = INK; ctx.font = font(36, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('EN REPOSO', -40, 13); });
      card(ctx, 'SOLO ≈ 5 % MÁS', 540, 620, 84, show(t, T.poquito - 0.1, S[8]), GOLD, INK, -0.03);
      UI.punch(ctx, 'NO.', t, T.no - 0.05, { tEnd: T.no + 0.5, bg: RED, fg: '#fff' });
      source(ctx, 'Raichle, "The restless brain" · metaanálisis de Jamadar (2025)', show(t, T.poquito, S[8]));
    }
    // 9 · casi todo lo gasta en mantenerse listo (always-on: sparks everywhere, a power badge)
    if (t > S[8] - 0.1 && t < S[9] + 0.3) {
      layer(ctx, t, S[8], S[9], '#2A2F7A');
      brainS(ctx, t, S[8], S[9], 540, 1020, 640, { face: 'happy', energy: 1, glow: 0.6, look: [Math.sin(t * 2), 0] });
      pop(ctx, show(t, T.listo - 0.3, S[9], SPRING.bouncy), 860, 700, () => { ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(0, 0, 90, 0, M.TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 6, 44, -1.1, 4.25); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, 0); ctx.stroke(); });
      card(ctx, 'SIEMPRE LISTO', 540, 1480, 84, show(t, T.listo - 0.25, S[9]), CREAM, INK, 0.02);
    }
    // 10-11 · de niño gastaba todavía más: a los ~5 años, casi 2/3 (pie 66 %)
    if (t > S[9] - 0.1 && t < S[11] + 0.3) {
      layer(ctx, t, S[9], S[11], '#6A3A9A');
      person(ctx, t, S[9], S[11], 260, 1440, 600, { pose: 'stand', face: 'happy', shirt: '#FF9F43', shorts: '#2F6FE0' });
      brainS(ctx, t, S[9] + 0.2, S[11], 270, 960, 300, { face: 'hungry', energy: 0.9 }, -0.06);
      card(ctx, '5 AÑOS', 260, 1730, 56, show(t, T.cinco - 0.2, S[11]), CREAM);
      const fr = 0.66 * E.outCubic(prog(t, T.tercios - 0.4, T.tercios + 0.5));
      pie(ctx, 720, 1180, 250, fr, show(t, T.cinco - 0.2, S[11], SPRING.bouncy), fr > 0.1 ? `${Math.round(fr * 100)} %` : '');
      card(ctx, 'DE NIÑO, AÚN MÁS', 540, 600, 70, show(t, T.nino - 0.2, S[11]), CREAM);
      card(ctx, 'DE SU ENERGÍA EN REPOSO', 720, 1520, 44, show(t, T.tercios - 0.2, S[11]), GOLD, INK, 0.02);
      source(ctx, 'Kuzawa y otros, PNAS 2014 · pico hacia los 4-5 años', show(t, T.cinco, S[11]));
    }
    // 12 · quizá por eso el cuerpo crece más despacio (two curves: brain energy peaks when body growth is slowest — a scheme)
    if (t > S[11] - 0.1 && t < S[12] + 0.3) {
      layer(ctx, t, S[11], S[12], '#2A4F7A');
      const kc = show(t, S[11], S[12], SPRING.bouncy), d = E.inOutCubic(prog(t, S[11] + 0.2, S[11] + 1.6));
      pop(ctx, kc, 540, 1100, () => { ctx.fillStyle = '#EFE8D6'; rrect(ctx, -440, -330, 880, 620, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-380, -270); ctx.lineTo(-380, 200); ctx.lineTo(390, 200); ctx.stroke();
        ctx.fillStyle = INK; ctx.font = font(34, 900, 'Heavy'); ctx.textAlign = 'center'; ['0', '5', '10', '15 AÑOS'].forEach((l, i) => ctx.fillText(l, -380 + i * 253 - (i === 3 ? 40 : 0), 248));
        const curve = (fn, col) => { ctx.save(); ctx.beginPath(); ctx.rect(-380, -300, 770 * d, 520); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const a = i / 60 * 15, xx = -380 + a / 15 * 760, yy = fn(a); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); };
        curve((a) => 150 - 330 * Math.exp(-((a - 4.8) ** 2) / 8) - 60, '#E83F7A');                                  // brain's share (peak ≈ 5)
        curve((a) => -230 + 380 * (1 - Math.exp(-a / 1.3)) - 180 * Math.exp(-((a - 13) ** 2) / 3) - 20, '#2F6FE0');    // body growth speed (low ≈ 5, spurt ≈ 13)
        ctx.font = font(36, 900, 'Heavy'); ctx.textAlign = 'left'; ctx.globalAlpha *= clamp(d * 2 - 1);
        ctx.fillStyle = '#C42A62'; ctx.fillText('— CEREBRO', 110, -262); ctx.fillStyle = '#1F55B8'; ctx.fillText('— CRECIMIENTO', 110, -215); });
      card(ctx, 'EL CUERPO CRECE MÁS DESPACIO', 540, 620, 50, show(t, T.cuerpo - 0.2, S[12]), CREAM);
      card(ctx, 'ES UNA HIPÓTESIS', 540, 1520, 48, show(t, T.despacio - 0.3, S[12]), GOLD, INK, 0.02);
      source(ctx, 'Esquema, no a escala · Kuzawa y otros, PNAS 2014', show(t, S[11] + 0.3, S[12]));
    }
    // 13 · Esto no reemplaza la consulta con tu médico
    if (t > S[12] - 0.1 && t < S[13] + 0.3) {
      layer(ctx, t, S[12], S[13], '#2A2F7A');
      pop(ctx, show(t, S[12], S[13], SPRING.bouncy), 540, 900, () => { ctx.fillStyle = CREAM; rrect(ctx, -440, -150, 880, 300, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('ESTO NO REEMPLAZA', 0, -30); ctx.fillText('LA CONSULTA MÉDICA', 0, 50);
        ST.sticker(ctx, 400, -140, 120, SK.cross, { rot: 0.2, outline: 6, border: 9 }); });
      brainS(ctx, t, S[12] + 0.2, S[13], 540, 1330, 330, { face: 'calm' }, 0.05);
    }
    // 14-16 · RETO A/B: ¿cuánto pesa un cerebro adulto? + escribe tu respuesta antes de ver el final
    if (t > S[13] - 0.1 && t < S[16] + 0.3) {
      layer(ctx, t, S[13], S[16], '#4B3CC9');
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[16], SPRING.bouncy), RED, '#fff', -0.04);
      card(ctx, '¿CUÁNTO PESA UN CEREBRO ADULTO?', 540, 680, 48, show(t, T.reto + 0.1, S[16]), CREAM);
      UI.quiz(ctx, t, { a: '1 KILO Y ALGO', b: '3 KILOS', t0: S[14], tA: T.qa, tB: T.qb, count: [T.escribe, T.escribe + 0.8, T.escribe + 1.6], tEnd: S[16], y: 1100, correct: 'a',
        banner: 'ESCRIBE A O B ANTES DEL FINAL', iconA: (c, s) => brainIcon(c, s, t, 0.8), iconB: (c, s) => brainIcon(c, s, t, 1.15) });
    }
    // 17 · guárdalo y mándaselo a quien piensa demasiado
    if (t > S[16] - 0.1 && t < S[17] + 0.3) {
      layer(ctx, t, S[16], S[17], '#2A2F7A');
      hero(ctx, t, T.guarda - 0.1, S[17], 300, 820, 260, SK.save, -0.08);
      hero(ctx, t, T.manda - 0.1, S[17], 780, 820, 260, SK.share, 0.08);
      card(ctx, 'GUÁRDALO', 540, 1080, 70, show(t, T.guarda, S[17], SPRING.bouncy), CREAM);
      card(ctx, 'MÁNDASELO A QUIEN PIENSA DEMASIADO', 540, 1220, 42, show(t, T.manda - 0.1, S[17]), GOLD, INK, -0.02);
      brainS(ctx, t, S[16] + 0.2, S[17], 540, 1560, 380, { face: 'strain', energy: 0.8 });
    }
    // 18 · Respuesta: A — poco más de un kilo
    if (t > S[17] - 0.1 && t < S[18] + 0.3) {
      layer(ctx, t, S[17], S[18], '#4B3CC9');
      card(ctx, 'RESPUESTA', 540, 560, 80, show(t, T.respuesta - 0.15, S[18], SPRING.bouncy), GREEN, INK, -0.03);
      UI.quiz(ctx, t, { a: '1 KILO Y ALGO', b: '3 KILOS', t0: S[17], tA: S[17], tB: S[17], tReveal: T.respuesta + 0.5, tEnd: S[18], y: 1050, correct: 'a', banner: '',
        iconA: (c, s) => brainIcon(c, s, t, 0.8), iconB: (c, s) => brainIcon(c, s, t, 1.15) });
      card(ctx, '≈ 1,2 A 1,4 KG', 540, 1560, 70, show(t, T.kilo - 0.1, S[18]), CREAM, INK, 0.02);
      source(ctx, 'Más de 8.000 autopsias (PubMed 8072950) · Live Science', show(t, T.kilo, S[18]));
    }
    // 19 · mañana martes: ¿por qué Medellín se llama así?
    if (t > S[18] - 0.1) {
      layer(ctx, t, S[18], 1e9, '#1E3A8A');
      UI.seriesCard(ctx, t, S[18] + 0.05, { series: 'ESTA SEMANA', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: 'HOY', title: 'TU CEREBRO Y TU ENERGÍA', done: true },
        { tag: '15 DIC', title: 'EL NOMBRE DE MEDELLÍN' }] });
      brainS(ctx, t, S[18] + 0.3, T.end - 1.3, 540, 1420, 340, { face: 'happy', energy: 0.5 }, -0.05);
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 260, 380, (c, s) => O.brain(c, 0, 0, s * 0.92, { t, face: 'happy', energy: 0.6 }), { rot: -0.05, breathe: t });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('CADA DÍA, ALGO NUEVO', 0, -120);
        ctx.font = font(30, 800, 'UI'); ctx.globalAlpha *= 0.9; ctx.fillText('Esto no reemplaza la consulta con tu médico.', 0, 540); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
