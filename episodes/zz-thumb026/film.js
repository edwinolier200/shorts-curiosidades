import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as PR from './lib/props2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M; const P = H > W;
const mouthAt = () => 0, blinkAt = () => 0;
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


function big(ctx, s, x, y, size, fill = '#fff', rot = -0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillText(s, 12, 16); ctx.strokeStyle = INK; ctx.lineWidth = size * 0.16; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); }
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (P) {
    bg(ctx, tt, ['#2E7BE8', '#4B3CC9', '#D98A12'][v]);
    if (v === 0) { big(ctx, '¿ORINAS', 540, 340, 170, GOLD); big(ctx, 'TRANSPARENTE?', 540, 560, 150);
      ST.sticker(ctx, 600, 1060, 460, (c, s) => glassArt(c, s, LIQ[0], { t: tt, level: 0.8 }), { rot: 0.05 });
      UI.stamp(ctx, 'NO ES LO MEJOR', 600, 1080, 10, 0, { size: 90 }); tito(ctx, 1, 230, 1560, 420, 1, { mood: 'wow', look: [0.6, -0.3] }); }
    if (v === 1) { big(ctx, '¿CUÁL ES', 540, 330, 150, GOLD); big(ctx, 'EL MEJOR COLOR?', 540, 520, 130);
      UI.quiz(ctx, 10, { a: 'COMO AGUA', b: 'AMARILLITO', t0: 0, y: 1000, iconA: (c, s) => glassArt(c, s * 0.9, LIQ[0], { t: tt }), iconB: (c, s) => glassArt(c, s * 0.9, LIQ[1], { t: tt }) });
      big(ctx, 'A O B', 540, 1580, 150, GOLD, 0.03); }
    if (v === 2) { big(ctx, '¿DE QUÉ COLOR', 540, 330, 140, '#fff'); big(ctx, 'ES LA TUYA?', 540, 520, 150, GOLD);
      LIQ.forEach((l, i) => ST.sticker(ctx, 130 + i * 205, 1000 + (i % 2) * 40, 220, (c, s) => glassArt(c, s, l, { t: tt + i, level: 0.75 }), { rot: (i - 2) * 0.06 }));
      tito(ctx, 1, 540, 1560, 480, 1, { mood: 'smile' }); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720); bg(ctx, tt, ['#2E7BE8', '#4B3CC9', '#D98A12'][v]);
    if (v === 0) { big(ctx, '¿ORINAS', 420, 170, 120, GOLD); big(ctx, 'TRANSPARENTE?', 420, 330, 110);
      ST.sticker(ctx, 1060, 380, 420, (c, s) => glassArt(c, s, LIQ[0], { t: tt, level: 0.8 }), { rot: 0.05 }); UI.stamp(ctx, 'NO ES LO MEJOR', 420, 520, 10, 0, { size: 70 }); }
    if (v === 1) { ctx.save(); ctx.translate(-265, -54); ctx.scale(0.62, 0.62); UI.quiz(ctx, 10, { a: 'COMO AGUA', b: 'AMARILLITO', t0: 0, y: 700, iconA: (c, s) => glassArt(c, s * 0.9, LIQ[0], { t: tt }), iconB: (c, s) => glassArt(c, s * 0.9, LIQ[1], { t: tt }) }); ctx.restore();
      big(ctx, '¿EL MEJOR', 960, 220, 90, GOLD); big(ctx, 'COLOR?', 960, 360, 110); big(ctx, 'A O B', 960, 530, 100, GOLD, 0.03); }
    if (v === 2) { big(ctx, '¿DE QUÉ COLOR ES LA TUYA?', 640, 160, 84, '#fff');
      LIQ.forEach((l, i) => ST.sticker(ctx, 200 + i * 220, 430 + (i % 2) * 30, 230, (c, s) => glassArt(c, s, l, { t: tt + i, level: 0.75 }), { rot: (i - 2) * 0.06 })); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
