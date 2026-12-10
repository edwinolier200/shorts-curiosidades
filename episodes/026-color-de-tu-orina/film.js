// 026 · ¿Orinas transparente? No es lo mejor — "🧪 Jueves: Prueba en casa" con Don Tito (único día de Don Tito).
// Sources: Cleveland Clinic ("What your urine color means" + infographic: healthy = pale yellow to light straw; clear can mean more
// fluid than you need, or if you are not drinking much, see a doctor; dark yellow/amber = drink water; neon yellow = B vitamins;
// red/pink = beets or blood → doctor; brown → doctor) and Mayo Clinic ("The rainbow of urine colors": normal is clear to pale yellow,
// depending on how much you drink; unexplained red or brown → doctor). Viral angle: the top Spanish Short on the topic says
// "orinar transparente no es normal" (5,1 M views).
// New today (first video in the STICKER style chosen by the user on 9-dic): Don Tito as a talking sticker (ST.sticker around
// PR.tito with the mouth track), glasses of colour as stickers, a colour scale with a pointer, UI.punch and UI.seriesCard.
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as PR from './lib/props2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] }, MOUTH = { fps: 60, v: [] };
const mouthAt = (t) => MOUTH.v[Math.floor(t * MOUTH.fps)] || 0;
const blinkAt = (t) => { const p = (t % 3.7) / 3.7; return p > 0.95 ? 1 : 0; };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'glass', 'pop', { pitch: 'C5' }], [B(T.ojo - 0.05), 'ojo', 'impact', { gain: 0.6 }],
  [B(T.ideal - 0.05), 'no', 'thud', { gain: 0.6 }],
  [B(S[2]), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.tres), '3', 'tok'], [B(T.dos), '2', 'tok'], [B(T.uno), '1', 'tok'],
  [B(T.b6 - 0.05), 'answer', 'impact', { gain: 0.7 }],
  [B(S[6]), 'scale', 'whoosh', { len: 0.4 }], [B(T.limonada - 0.05), 'g1', 'pop', { pitch: 'C6' }],
  [B(S[7]), 'g0', 'pop', { pitch: 'E5' }], [B(T.miel - 0.05), 'g2', 'pop', { pitch: 'G5' }], [B(T.falta - 0.05), 'falta', 'impact', { gain: 0.6 }],
  [B(T.vaso - 0.05), 'pour', 'whoosh', { len: 0.6 }], [B(T.neon - 0.05), 'g3', 'blip', { pitch: 'A6' }],
  [B(T.rojo - 0.05), 'g4', 'pop', { pitch: 'C5' }], [B(T.remolacha - 0.05), 'beet', 'pop', { pitch: 'E6' }],
  [B(T.medico - 0.05), 'cross', 'thud', { gain: 0.5 }],
  [B(S[13]), 'warn', 'whoosh', { len: 0.4 }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(S[15]), 'share', 'whoosh', { len: 0.4 }],
  [B(S[16]), 'next', 'whoosh', { len: 0.5 }], [B(T.pisos - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A';
// the five colours of the scale (Cleveland Clinic / Mayo Clinic)
const LIQ = [
  { c: '#EAF6FF', a: 0.55, label: 'AGUA DE MÁS', name: 'TRANSPARENTE' },
  { c: '#F6E27A', a: 0.9, label: 'VAS BIEN', name: 'LIMONADA' },
  { c: '#D99A16', a: 0.95, label: 'TE FALTA AGUA', name: 'MIEL' },
  { c: '#D8FF2E', a: 0.95, label: 'VITAMINAS', name: 'NEÓN' },
  { c: '#9B3A22', a: 0.95, label: 'AL MÉDICO', name: 'ROJO / CAFÉ' },
];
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
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = [GOLD, BLUE, RED, GREEN, '#FFFFFF'];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }

// ---------------------------------------------------------------- background: flat colour + sliding stripes + rising bubbles (sticker look)
function bg(ctx, t, col = '#2E7BE8') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 70; const off = (t * 40) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  for (let i = 0; i < 14; i++) { const x = M.hash01(i, 7) * W, r = 10 + M.hash01(i, 8) * 26, y = H + 60 - ((t * (60 + M.hash01(i, 9) * 90) + M.hash01(i, 10) * H) % (H + 120));
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 14, y, r, 0, M.TAU); ctx.stroke(); }
}
// ---------------------------------------------------------------- drawings for ST.sticker (centred at 0,0 in a box of size s)
const glassArt = (c, s, liq, { level = 0.7, t = 0 } = {}) => {
  const w0 = s * 0.5, w1 = s * 0.38, h = s * 0.8, top = -h / 2, bot = h / 2;
  const path = () => { c.beginPath(); c.moveTo(-w0 / 2, top); c.lineTo(w0 / 2, top); c.lineTo(w1 / 2, bot); c.lineTo(-w1 / 2, bot); c.closePath(); };
  c.fillStyle = 'rgba(235,245,255,0.55)'; path(); c.fill();                                             // glass body
  c.save(); path(); c.clip(); const ly = bot - h * level, wob = Math.sin(t * 4) * 6;
  c.globalAlpha = liq.a; c.fillStyle = ST.lit(c, liq.c, -w0 / 2, ly, w0 / 2, bot, { k: 0.5 });
  c.beginPath(); c.moveTo(-w0, ly + wob); c.quadraticCurveTo(0, ly - wob, w0, ly + wob); c.lineTo(w0, bot + 10); c.lineTo(-w0, bot + 10); c.fill(); c.globalAlpha = 1;
  c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const by = bot - ((t * 40 + i * 37) % (h * level)); c.beginPath(); c.arc(-w1 * 0.2 + i * 12, by, 5, 0, M.TAU); c.fill(); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.moveTo(-w0 / 2 + 14, top + 16); c.lineTo(-w0 / 2 + 30, top + 16); c.lineTo(-w1 / 2 + 26, bot - 20); c.lineTo(-w1 / 2 + 12, bot - 20); c.fill();
  c.strokeStyle = '#9FB4CC'; c.lineWidth = 6; path(); c.stroke();
};
const warnArt = (c, s) => { c.fillStyle = ST.lit(c, '#FFD23F', 0, -s * 0.4, 0, s * 0.4); c.beginPath(); c.moveTo(0, -s * 0.42); c.lineTo(s * 0.45, s * 0.36); c.lineTo(-s * 0.45, s * 0.36); c.closePath(); c.fill();
  c.fillStyle = INK; c.font = font(s * 0.5, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('!', 0, s * 0.28); };
const titoArt = (mo, bl, mood, look) => (c, s) => PR.tito(c, 0, s * 0.05, s * 0.9, { mouth: mo, blink: bl, mood, look });
const beetArt = (c, s) => { c.fillStyle = '#3FA34D'; for (let i = -1; i <= 1; i++) { c.save(); c.rotate(i * 0.45); c.beginPath(); c.ellipse(0, -s * 0.3, s * 0.08, s * 0.18, 0, 0, M.TAU); c.fill(); c.restore(); }
  c.fillStyle = ST.radialLit(c, '#8E1F4A', 0, s * 0.05, s * 0.28); c.beginPath(); c.moveTo(0, -s * 0.18); c.bezierCurveTo(s * 0.36, -s * 0.18, s * 0.34, s * 0.25, 0, s * 0.42); c.bezierCurveTo(-s * 0.34, s * 0.25, -s * 0.36, -s * 0.18, 0, -s * 0.18); c.fill(); };
const crossArt = (c, s) => { c.fillStyle = '#fff'; rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.16); c.fill(); c.fillStyle = '#E63B2E'; rrect(c, -s * 0.1, -s * 0.3, s * 0.2, s * 0.6, 8); c.fill(); rrect(c, -s * 0.3, -s * 0.1, s * 0.6, s * 0.2, 8); c.fill(); };
const bookArt = (c, s) => { c.fillStyle = ST.lit(c, GOLD, -s * 0.3, -s * 0.4, s * 0.3, s * 0.4); c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.3, -s * 0.42); c.lineTo(s * 0.3, s * 0.42); c.lineTo(0, s * 0.2); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.fill(); };
const shareArt = (c, s) => { c.fillStyle = ST.lit(c, BLUE, -s * 0.4, -s * 0.4, s * 0.4, s * 0.4); rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.2); c.fill();
  c.scale(s / 300, s / 300); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-90, 75); c.quadraticCurveTo(-75, -45, 45, -45); c.lineTo(45, -105); c.lineTo(135, 0); c.lineTo(45, 105); c.lineTo(45, 36); c.quadraticCurveTo(-36, 24, -90, 75); c.fill(); };
const stairsArt = (c, s) => { c.fillStyle = ST.lit(c, '#C9CED9', -s / 2, -s / 2, s / 2, s / 2); c.beginPath(); c.moveTo(-s * 0.42, s * 0.4);
  for (let i = 0; i < 4; i++) { c.lineTo(-s * 0.42 + i * s * 0.21, s * 0.4 - (i + 1) * s * 0.2); c.lineTo(-s * 0.42 + (i + 1) * s * 0.21, s * 0.4 - (i + 1) * s * 0.2); } c.lineTo(s * 0.42, s * 0.4); c.closePath(); c.fill(); };

// Don Tito as a talking sticker
function tito(ctx, t, x, y, size, k, { mood = 'smile', look = [0, 0], rot = -0.06 } = {}) {
  ST.sticker(ctx, x, y + Math.sin(t * 2.2) * 6, size, titoArt(mouthAt(t), blinkAt(t), mood, look), { k, rot: rot + Math.sin(t * 1.7) * 0.03, outline: 9, border: 15 });
}
// the colour scale: 5 glasses, the active one grows, a pointer bobs above it, its verdict below
function scale(ctx, t, act, k, tAct) {
  const y = 1080, gap = 196, x0 = W / 2 - gap * 2;
  pop(ctx, k, 540, y + 200, () => { ctx.fillStyle = 'rgba(0,0,0,0.25)'; rrect(ctx, -500, -60, 1000, 40, 20); ctx.fill();
    const g = ctx.createLinearGradient(-480, 0, 480, 0); LIQ.forEach((l, i) => g.addColorStop(i / 4, l.c)); ctx.fillStyle = g; rrect(ctx, -490, -70, 980, 40, 20); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); });
  LIQ.forEach((l, i) => {
    const on = i === act, ka = k * (on ? 1 + 0.25 * Math.min(1, spring(t - tAct, SPRING.bouncy)) : 0.82);
    ST.sticker(ctx, x0 + i * gap, y, 190, (c, s) => glassArt(c, s, l, { t: t + i, level: 0.72 }), { k: ka, outline: 6, border: 10, shadow: 0.25, rot: on ? Math.sin(t * 5) * 0.05 : 0 });
    if (on) {
      pop(ctx, k, x0 + i * gap, y - 190 + Math.sin(t * 8) * 10, () => { ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.lineTo(0, 22); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); });
      const good = i === 1;
      card(ctx, l.label, 540, 1420, 74, k * Math.min(1, spring(t - tAct, SPRING.bouncy)), good ? GREEN : i === 4 ? RED : GOLD, good || i !== 4 ? INK : '#fff', -0.03);
    }
  });
}

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    MOUTH = await fetch('mouth.json').then((r) => r.json()).catch(() => MOUTH);
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.03 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1-2 · ¿Tu orina sale transparente? ¡Ojo! · mucha gente cree que es lo ideal → NO
    if (t < S[2] + 0.3) {
      bg(ctx, t, '#2E7BE8');
      ST.sticker(ctx, 600, 980, 430, (c, s) => glassArt(c, s, LIQ[0], { t, level: 0.8 }), { k: show(t, -0.3, S[2], SPRING.bouncy), rot: Math.sin(t * 2) * 0.05 });
      ST.sticker(ctx, 860, 720, 170, warnArt, { k: show(t, T.ojo - 0.15, S[2], SPRING.bouncy), rot: 0.15 + Math.sin(t * 9) * 0.06 });
      card(ctx, 'TRANSPARENTE', 600, 1300, 66, show(t, T.transparente - 0.1, S[1]), '#FFFFFF');
      card(ctx, '¿ES LO IDEAL?', 600, 1300, 66, show(t, T.cree - 0.1, S[2]), GOLD);
      UI.stamp(ctx, 'NO', 600, 980, t, T.ideal - 0.05, { size: 190, tEnd: S[2] });
      tito(ctx, t, 230, 1560, 420, show(t, 0.1, S[2], SPRING.bouncy), { mood: t > S[1] ? 'serious' : 'wow', look: [0.6, -0.3] });
      UI.punch(ctx, '¡OJO!', t, T.ojo, { tEnd: T.ojo + 0.55, bg: GOLD, fg: INK, icon: warnArt });
    }

    // 3-6 · RETO A/B: transparente o amarillo clarito → la B
    if (t > S[2] - 0.1 && t < S[6] + 0.4) {
      bg(ctx, t, '#4B3CC9');
      UI.quiz(ctx, t, { a: 'COMO AGUA', b: 'AMARILLITO', t0: S[2], tA: T.qa, tB: T.qb, count: [T.tres, T.dos, T.uno], tReveal: T.b6 - 0.05, correct: 'b', tEnd: S[6], y: 960,
        iconA: (c, s) => glassArt(c, s * 0.9, LIQ[0], { t }), iconB: (c, s) => glassArt(c, s * 0.9, LIQ[1], { t }) });
      card(ctx, 'RETO', 540, 560, 90, show(t, T.reto - 0.1, S[6], SPRING.bouncy), RED, '#fff', -0.04);
      confetti(ctx, t, T.b6, show(t, T.b6, S[6]));
      tito(ctx, t, 170, 1640, 300, show(t, S[2], S[6]), { mood: t > T.b6 ? 'smile' : 'wow', look: [0.7, -0.5] });
    }

    // 7-13 · the colour scale, one stop per line; "te falta agua" punch; tómate un vaso; remolacha; al médico
    if (t > S[6] - 0.1 && t < S[13] + 0.3) {
      const k = show(t, S[6], S[13]);
      const act = t < S[7] ? 1 : t < S[8] ? 0 : t < S[10] ? 2 : t < S[11] ? 3 : 4;
      const tAct = [S[7], S[6], S[8], S[10], S[11]][act];
      const cols = ['#2E7BE8', '#2BA35A', '#D98A12', '#7BB51C', '#B8323A'];
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, cols[act]); ctx.restore();
      card(ctx, 'LA ESCALA DEL COLOR', 540, 560, 60, show(t, S[6], S[13]), '#FFFFFF');
      if (t < S[9] || t > S[10]) scale(ctx, t, act, k, tAct);
      if (t >= S[9] && t < S[10] + 0.3) {                                                  // tómate un vaso y vuelve a mirar: the glass refills and clears
        const kv = show(t, S[9], S[10], SPRING.bouncy), p = clamp((t - T.vaso) / 1.2);
        const mix = { c: p < 0.5 ? LIQ[2].c : LIQ[1].c, a: 0.95 };
        ST.sticker(ctx, 380, 1060, 420, (c, s) => glassArt(c, s, mix, { t, level: 0.4 + 0.45 * p }), { k: kv, rot: -0.05 });
        ST.sticker(ctx, 760, 900 + Math.sin(t * 6) * 10, 260, (c, s) => glassArt(c, s, { c: '#BFE6FF', a: 0.6 }, { t, level: 0.8 - 0.6 * p }), { k: kv, rot: 0.5 });
        card(ctx, 'TÓMATE UN VASO', 540, 1420, 70, show(t, T.vaso - 0.2, S[10]), GREEN);
        card(ctx, 'Y VUELVE A MIRAR', 540, 1550, 56, show(t, T.mirar - 0.25, S[10]), '#FFFFFF', INK, 0.03);
      }
      ST.sticker(ctx, 830, 760, 200, beetArt, { k: show(t, T.remolacha - 0.15, S[12], SPRING.bouncy), rot: 0.2 });
      card(ctx, 'TRANQUILO', 820, 900, 50, show(t, T.tranquilo - 0.15, S[12]), GREEN, INK, 0.05);
      ST.sticker(ctx, 830, 780, 200, crossArt, { k: show(t, S[12], S[13], SPRING.bouncy), rot: -0.1 });
      tito(ctx, t, 170, 1640, 300, k, { mood: act === 1 ? 'smile' : act === 4 ? 'serious' : 'wow', look: [0.7, -0.5] });
      UI.punch(ctx, 'TE FALTA AGUA', t, T.falta, { tEnd: S[9] - 0.05, bg: '#D98A12', fg: '#fff', icon: (c, s) => glassArt(c, s * 0.8, LIQ[2], { t }) });
    }

    // 14 · Esto no reemplaza la consulta con tu médico (Don Tito big, white card)
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      const k = show(t, S[13], S[14]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2E7BE8'); ctx.restore();
      pop(ctx, show(t, S[13], S[14], SPRING.bouncy), 540, 780, () => { ctx.fillStyle = '#FFE9A8'; rrect(ctx, -440, -150, 880, 300, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('ESTO NO REEMPLAZA', 0, -30); ctx.fillText('LA CONSULTA MÉDICA', 0, 50);
        ST.sticker(ctx, 400, -140, 120, crossArt, { rot: 0.2, outline: 6, border: 9 }); });
      tito(ctx, t, 540, 1350, 520, show(t, S[13] + 0.1, S[14], SPRING.bouncy), { mood: 'smile' });
    }

    // 15 · guárdalo y revisa tu color hoy
    if (t > S[14] - 0.1 && t < S[15] + 0.3) {
      const k = show(t, S[14], S[15]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2BA35A'); ctx.restore();
      ST.sticker(ctx, 540, 860, 300, bookArt, { k: show(t, T.guarda - 0.1, S[15], SPRING.bouncy), rot: -0.06 });
      card(ctx, 'GUÁRDALO', 540, 1120, 84, show(t, T.guarda, S[15], SPRING.bouncy), '#FFFFFF');
      card(ctx, 'Y REVISA TU COLOR HOY', 540, 1260, 56, show(t, T.hoy - 0.4, S[15]), GOLD, INK, 0.03);
      tito(ctx, t, 170, 1640, 300, k, { mood: 'smile', look: [0.7, -0.5] });
    }

    // 16 · mándaselo a quien nunca toma agua
    if (t > S[15] - 0.1 && t < S[16] + 0.3) {
      const k = show(t, S[15], S[16]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#4B3CC9'); ctx.restore();
      ST.sticker(ctx, 540, 860, 300, shareArt, { k: show(t, S[15], S[16], SPRING.bouncy), rot: 0.05 });
      card(ctx, 'MÁNDASELO', 540, 1120, 84, show(t, T.manda, S[16], SPRING.bouncy), '#FFFFFF');
      card(ctx, 'A QUIEN NUNCA TOMA AGUA', 540, 1260, 54, show(t, T.agua3 - 0.4, S[16]), GOLD, INK, 0.03);
      tito(ctx, t, 170, 1640, 300, k, { mood: 'wow', look: [0.7, -0.5] });
    }

    // 17 · series card: Jueves, prueba en casa
    if (t > S[16] - 0.1) {
      const k = show(t, S[16]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#1E3A8A'); ctx.restore();
      UI.seriesCard(ctx, t, S[16] + 0.05, { series: 'JUEVES: PRUEBA EN CASA', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: 'HOY', title: 'EL COLOR DE TU ORINA', done: true },
        { tag: '17 DIC', title: '¿4 PISOS SIN PARAR?' },
        { tag: '24 DIC', title: '¿CUÁNTA SAL TE COMES?' }] });
      ST.sticker(ctx, 840, 1440, 230, stairsArt, { k: show(t, T.pisos - 0.2, T.end - 1.3, SPRING.bouncy), rot: 0.08 });
      tito(ctx, t, 260, 1500, 420, show(t, S[16] + 0.2, T.end - 1.3, SPRING.bouncy), { mood: 'smile', look: [0.6, -0.3] });
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 200, 420, titoArt(0, blinkAt(t), 'smile', [0, 0]), { rot: -0.05 });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('PRUEBA EN CASA · CADA JUEVES', 0, -120); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
