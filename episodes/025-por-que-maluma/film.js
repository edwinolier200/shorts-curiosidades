// 025 · ¿Por qué Maluma se llama Maluma? — "🎤 Miércoles de artistas virales".
// Sources (2): Wikipedia (es/en, "Maluma": Juan Luis Londoño Arias, Medellín 1994; el nombre artístico une las primeras sílabas de
// MArlli (madre), LUis (padre) y MAnuela (hermana); jugó en las inferiores de Atlético Nacional / La Equidad antes de la música) and
// Billboard / El Tiempo entrevistas ("Maluma = Marlli + Luis + Manuela"; soñaba con ser futbolista profesional de niño).
// New today (CALIDAD paso 2b, the user's reference Reel): ST.sticker (die-cut look: thick outline + white paper border on any drawing),
// UI.punch (one huge condensed word slams in over a flat colour, Anton font) and UI.seriesCard (today ✓ + next episodes with a padlock).
// No real faces, no lookalikes: the artist is only a name on a marquee, a mic and a grey silhouette on a generic ID card.
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as CT from './lib/cities2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'lights', 'whoosh', { len: 0.5 }], [B(T.maluma - 0.05), 'marquee', 'pop', { pitch: 'C5' }], [B(T.maluma2 - 0.05), 'mic', 'blip', { pitch: 'G6' }],
  [B(T.real - 0.05), 'stamp', 'thud', { gain: 0.7 }],
  [B(S[2]), 'id', 'whoosh', { len: 0.4 }], [B(T.juan - 0.05), 'n1', 'tok'], [B(T.londono - 0.05), 'n2', 'tok'],
  [B(S[3]), 'quiz', 'whoosh', { len: 0.4 }], [B(T.apodo - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.familia - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.tres), '3', 'tok'], [B(T.dos), '2', 'tok'], [B(T.uno), '1', 'tok'],
  [B(T.b - 0.05), 'answer', 'impact', { gain: 0.7 }],
  [B(S[6]), 'house', 'whoosh', { len: 0.4 }],
  [B(T.ma1 - 0.03), 'MA', 'pop', { pitch: 'C5' }], [B(T.lu - 0.03), 'LU', 'pop', { pitch: 'E5' }], [B(T.ma2 - 0.03), 'MA2', 'pop', { pitch: 'G5' }],
  [B(T.m1 - 0.03), 'm1', 'blip', { pitch: 'C6' }], [B(T.m2 - 0.03), 'm2', 'blip', { pitch: 'E6' }], [B(T.m3 - 0.05), 'm3', 'impact', { gain: 0.75 }],
  [B(S[11]), 'pero', 'whoosh', { len: 0.4 }], [B(T.futbolista - 0.05), 'futbol', 'impact', { gain: 0.6 }],
  [B(T.futbol - 0.05), 'kick', 'thud', { gain: 0.5 }],
  [B(S[13]), 'globe', 'whoosh', { len: 0.5 }], [B(T.mundo - 0.05), 'world', 'pop', { pitch: 'A5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(S[15]), 'share', 'whoosh', { len: 0.4 }],
  [B(S[16]), 'next', 'whoosh', { len: 0.5 }], [B(T.shakira - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', PINK = '#FF4FA3', CYAN = '#36D6FF';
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
  ctx.fillStyle = 'rgba(10,10,24,0.45)'; rrect(ctx, W / 2 - total() / 2 - 30, y - sz * 1.0, total() + 60, sz * 1.45, 24); ctx.fill();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  c.words.forEach((w, i) => {
    if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = PINK; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.6)'; ctx.fillText(words[i], x, y); x += ww;
  });
  ctx.restore();
}
function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
function qmark(ctx, x, y, t, k, size = 120) { pop(ctx, k, x, y + Math.sin(t * 4) * 10, () => { ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); }); }
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = ['#FFD84D', CYAN, PINK, '#3BE37A', '#FFFFFF'];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }

// ---------------------------------------------------------------- drawings (all drawn at the origin inside a box of size s, for ST.sticker)
const micArt = (c, s) => { const r = s * 0.2;
  c.fillStyle = ST.lit(c, '#3A3F55', -s * 0.06, 0, s * 0.06, s * 0.5); rrect(c, -s * 0.07, r * 0.6, s * 0.14, s * 0.5, s * 0.05); c.fill();
  c.fillStyle = ST.lit(c, '#20232F', -s * 0.1, s * 0.1, s * 0.1, s * 0.2); rrect(c, -s * 0.11, r * 0.5, s * 0.22, s * 0.08, 8); c.fill();
  c.fillStyle = ST.radialLit(c, '#B9C0D4', 0, -r * 0.6, r); c.beginPath(); c.arc(0, -r * 0.6, r, 0, M.TAU); c.fill();
  c.strokeStyle = 'rgba(40,44,60,0.45)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * r * 0.27, -r * 1.55); c.lineTo(i * r * 0.27, r * 0.35); c.stroke(); c.beginPath(); c.moveTo(-r, -r * 0.6 + i * r * 0.27); c.lineTo(r, -r * 0.6 + i * r * 0.27); c.stroke(); }
  c.fillStyle = PINK; c.fillRect(-r * 1.02, -r * 0.1, r * 2.04, r * 0.28); };
const bubbleArt = (c, s) => { c.fillStyle = ST.lit(c, '#FFFFFF', -s * 0.4, -s * 0.3, s * 0.4, s * 0.3, { k: 0.4 }); rrect(c, -s * 0.42, -s * 0.3, s * 0.84, s * 0.5, s * 0.14); c.fill();
  c.beginPath(); c.moveTo(-s * 0.2, s * 0.18); c.lineTo(-s * 0.3, s * 0.38); c.lineTo(-s * 0.02, s * 0.18); c.fill();
  c.fillStyle = INK; c.font = font(s * 0.2, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('"…"', 0, s * 0.03); };
const houseArt = (c, s) => { CT.house(c, 0, s * 0.36, s * 0.7, s * 0.52, { wall: '#F4E3C3', roof: '#D2553F', door: '#6B3F2A', floors: 1 });
  c.fillStyle = PINK; c.beginPath(); const hx = 0, hy = -s * 0.42, r = s * 0.09; c.moveTo(hx, hy + r * 1.4); c.bezierCurveTo(hx - r * 2, hy, hx - r, hy - r * 1.3, hx, hy - r * 0.4); c.bezierCurveTo(hx + r, hy - r * 1.3, hx + r * 2, hy, hx, hy + r * 1.4); c.fill(); };
const ballArt = (c, s, t = 0) => { const r = s * 0.42; c.save(); c.rotate(t * 3);
  c.fillStyle = ST.radialLit(c, '#FFFFFF', 0, 0, r, { k: 0.6 }); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.fill(); c.save(); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.clip();
  const pent = (x, y, rr) => { c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * M.TAU / 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); };
  c.fillStyle = INK; pent(0, 0, r * 0.3); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * M.TAU / 5; pent(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.3); }
  c.restore(); c.restore(); };
const bookArt = (c, s) => { c.fillStyle = ST.lit(c, GOLD, -s * 0.3, -s * 0.4, s * 0.3, s * 0.4); c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.3, -s * 0.42); c.lineTo(s * 0.3, s * 0.42); c.lineTo(0, s * 0.2); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.fill(); };
const shareArt = (c, s) => { c.fillStyle = ST.lit(c, '#2F6FE0', -s * 0.4, -s * 0.4, s * 0.4, s * 0.4); rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.2); c.fill();
  c.scale(s / 300, s / 300); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-90, 75); c.quadraticCurveTo(-75, -45, 45, -45); c.lineTo(45, -105); c.lineTo(135, 0); c.lineTo(45, 105); c.lineTo(45, 36); c.quadraticCurveTo(-36, 24, -90, 75); c.fill(); };
const noteArt = (c, s, col = PINK) => { c.fillStyle = col; c.beginPath(); c.ellipse(-s * 0.15, s * 0.25, s * 0.16, s * 0.12, -0.4, 0, M.TAU); c.fill(); c.fillRect(-s * 0.02, -s * 0.38, s * 0.07, s * 0.64);
  c.beginPath(); c.moveTo(s * 0.05, -s * 0.38); c.quadraticCurveTo(s * 0.35, -s * 0.25, s * 0.28, s * 0.02); c.quadraticCurveTo(s * 0.25, -s * 0.18, s * 0.05, -s * 0.16); c.fill(); };

// ---------------------------------------------------------------- the stage: purple night, sweeping spotlights, a crowd of silhouettes (no faces)
function stage(ctx, t, { hue = 0, crowd = 1, beams = 1 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, ['#1B0B3A', '#0B1F3A', '#2A0B24'][hue]); g.addColorStop(0.6, ['#3C1670', '#123E6A', '#5A1240'][hue]); g.addColorStop(1, '#0A0614');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = M.hash01(i, 11) * W, y = M.hash01(i, 12) * 900, a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; ctx.fillRect(x, y, 3, 3); }
  if (beams > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [[120, PINK, 0], [540, CYAN, 1.7], [960, GOLD, 3.1], [330, '#9B6BFF', 4.4], [750, PINK, 5.6]].forEach(([x, col, ph]) => {
      const a = Math.sin(t * 0.9 + ph) * 0.45, len = 1700;
      ctx.save(); ctx.translate(x, 1480); ctx.rotate(Math.PI + a); const bg = ctx.createLinearGradient(0, 0, 0, len); bg.addColorStop(0, col); bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.22 * beams; ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-150, len); ctx.lineTo(150, len); ctx.lineTo(18, 0); ctx.fill(); ctx.restore(); });
    ctx.restore(); }
  // stage floor
  ctx.fillStyle = ST.lit(ctx, '#2B2140', 0, 1450, 0, 1600); ctx.beginPath(); ctx.moveTo(0, 1480); ctx.lineTo(W, 1480); ctx.lineTo(W, 1600); ctx.lineTo(0, 1600); ctx.fill();
  ctx.fillStyle = PINK; ctx.fillRect(0, 1478, W, 6);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(t * 6 + i)})`; ctx.beginPath(); ctx.arc(60 + i * 120, 1530, 9, 0, M.TAU); ctx.fill(); }
  if (crowd > 0) { ctx.fillStyle = '#07040F';
    for (let row = 0; row < 2; row++) for (let i = 0; i < 13; i++) {
      const x = i * 90 + (row ? 45 : 0) - 20 + M.hash01(i, 20 + row) * 20, bob = Math.abs(Math.sin(t * 4 + i * 1.3 + row)) * 18 * crowd, y = 1700 + row * 110 - bob;
      ctx.beginPath(); ctx.arc(x, y, 36, 0, M.TAU); ctx.fill(); rrect(ctx, x - 58, y + 30, 116, 260, 50); ctx.fill();
      if (M.hash01(i, 30 + row) > 0.55) { ctx.save(); ctx.translate(x + 30, y + 40); ctx.rotate(-0.4 + Math.sin(t * 5 + i) * 0.25); rrect(ctx, -12, -150, 24, 160, 12); ctx.fill(); ctx.restore(); }
    } }
}
// the name in lights, like a marquee (only letters, no logo)
function marquee(ctx, t, txt, x, y, k, { size = 220 } = {}) {
  pop(ctx, k, x, y, () => {
    ctx.font = font(size, 400, 'Anton'); const w = ctx.measureText(txt).width + 120, h = size * 1.25;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -w / 2 + 12, -h / 2 + 16, w, h, 34); ctx.fill();
    ctx.fillStyle = ST.lit(ctx, '#2A1150', -w / 2, -h / 2, w / 2, h / 2); rrect(ctx, -w / 2, -h / 2, w, h, 34); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 10; ctx.stroke();
    const n = Math.floor((w + h) * 2 / 46); for (let i = 0; i < n; i++) {                                     // chasing bulbs around the frame
      const p = (i / n) * 2 * (w + h); let bx, by; if (p < w) { bx = -w / 2 + p; by = -h / 2; } else if (p < w + h) { bx = w / 2; by = -h / 2 + p - w; } else if (p < 2 * w + h) { bx = w / 2 - (p - w - h); by = h / 2; } else { bx = -w / 2; by = h / 2 - (p - 2 * w - h); }
      const on = (i + Math.floor(t * 10)) % 3 === 0; ctx.fillStyle = on ? '#FFF6C8' : '#8A6A20'; ctx.beginPath(); ctx.arc(bx, by, on ? 10 : 7, 0, M.TAU); ctx.fill(); }
    ctx.textAlign = 'center'; ctx.shadowColor = PINK; ctx.shadowBlur = 30 + 10 * Math.sin(t * 8); ctx.fillStyle = '#FFFFFF'; ctx.fillText(txt, 0, size * 0.36); ctx.shadowBlur = 0;
  });
}
// a generic ID card: grey silhouette (no face) + name lines that type in
function idCard(ctx, t, k, { l1 = '', l2 = '', p1 = 0, p2 = 0 } = {}) {
  pop(ctx, k, 540, 1040, () => { ctx.rotate(-0.03);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -430 + 14, -270 + 18, 860, 540, 40); ctx.fill();
    ctx.fillStyle = ST.lit(ctx, '#F3EEDF', -430, -270, 430, 270, { k: 0.5 }); rrect(ctx, -430, -270, 860, 540, 40); ctx.fill();
    ctx.fillStyle = '#2F6FE0'; ctx.beginPath(); ctx.roundRect(-430, -270, 860, 90, [40, 40, 0, 0]); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(44, 900, 'Heavy'); ctx.textAlign = 'left'; ctx.fillText('DOCUMENTO', -390, -210);
    ctx.fillStyle = '#C9CED9'; rrect(ctx, -390, -150, 250, 320, 20); ctx.fill();                               // photo box: silhouette only
    ctx.fillStyle = '#8E95A6'; ctx.beginPath(); ctx.arc(-265, -50, 62, 0, M.TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-265, 120, 110, 90, 0, Math.PI, 0); ctx.fill();
    qmark(ctx, -265, -20, t, 1, 110);
    ctx.fillStyle = '#7A7F8C'; ctx.font = font(30, 800, 'UI'); ctx.fillText('NOMBRE', -100, -110);
    const type = (s, p) => s.slice(0, Math.round(s.length * clamp(p)));
    ctx.fillStyle = INK; ctx.font = font(52, 900, 'Heavy'); ctx.fillText(type(l1, p1), -100, -40); ctx.fillText(type(l2, p2), -100, 40);
    ctx.fillStyle = '#D9D3C2'; for (let i = 0; i < 3; i++) rrect(ctx, -100, 90 + i * 40, 380 - i * 90, 18, 9), ctx.fill();
  });
}
// a name tag that hands its first syllable to the row of tiles
function tag(ctx, t, name, who, x, y, k, hl, col) {
  pop(ctx, k, x, y, () => { ctx.rotate(Math.sin(t * 2 + x) * 0.03);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -150 + 8, -95 + 12, 300, 190, 26); ctx.fill();
    ctx.fillStyle = col; rrect(ctx, -150, -95, 300, 190, 26); ctx.fill(); ctx.fillStyle = '#fff'; rrect(ctx, -136, -40, 272, 120, 16); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(34, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(who, 0, -55);
    let sz = 62; ctx.font = font(sz, 900, 'Heavy'); while (ctx.measureText(name).width > 250) { sz -= 2; ctx.font = font(sz, 900, 'Heavy'); }
    const a = name.slice(0, 2), rest = name.slice(2), wa = ctx.measureText(a).width, wr = ctx.measureText(rest).width, x0 = -(wa + wr) / 2;
    ctx.textAlign = 'left'; if (hl > 0) { ctx.fillStyle = `rgba(255,201,74,${hl})`; rrect(ctx, x0 - 8, 0, wa + 16, sz * 0.95, 10); ctx.fill(); }
    ctx.fillStyle = INK; ctx.fillText(a, x0, sz * 0.75 + 4); ctx.fillStyle = '#6A6F7C'; ctx.fillText(rest, x0 + wa, sz * 0.75 + 4);
  });
}
function tile(ctx, t, txt, x, y, k, col) {
  ST.sticker(ctx, x, y, 210, (c, s) => { c.fillStyle = ST.lit(c, col, -s / 2, -s / 2, s / 2, s / 2); rrect(c, -s * 0.45, -s * 0.45, s * 0.9, s * 0.9, 30); c.fill();
    c.fillStyle = '#fff'; c.font = font(s * 0.55, 400, 'Anton'); c.textAlign = 'center'; c.fillText(txt, 0, s * 0.2); }, { k, rot: Math.sin(t * 3 + x) * 0.05, outline: 8, border: 12 });
}
function globe(ctx, t, x, y, r, k) {
  pop(ctx, k, x, y, () => {
    for (let i = 0; i < 3; i++) { const p = ((t * 0.7 + i / 3) % 1); ctx.strokeStyle = `rgba(54,214,255,${0.6 * (1 - p)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r * (1.05 + p * 0.6), 0, M.TAU); ctx.stroke(); }
    ctx.fillStyle = ST.radialLit(ctx, '#2F7FE0', 0, 0, r); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.clip(); ctx.fillStyle = '#4FBF63';
    const off = (t * 60) % (r * 4);
    for (let j = -1; j < 2; j++) { const ox = -r * 2 + off + j * r * 4;
      [[0.2, -0.45, 0.35, 0.25], [0.45, 0.25, 0.22, 0.45], [1.3, -0.4, 0.55, 0.3], [1.45, 0.25, 0.3, 0.3], [2.4, -0.2, 0.45, 0.35], [3.2, 0.5, 0.25, 0.2]]
        .forEach(([cx, cy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(ox + cx * r, cy * r, rx * r, ry * r, 0.3, 0, M.TAU); ctx.fill(); }); }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.stroke();
  });
}
function pitch(ctx, t) {   // football pitch seen from the stands, at sunset
  CT.sky(ctx, W, H, { hour: 0.72, t, seed: 4 });
  ctx.fillStyle = '#2E2340'; for (let i = 0; i < 4; i++) { ctx.fillRect(80 + i * 290, 600, 14, 420); ctx.fillStyle = '#FFF6C8'; rrect(ctx, 50 + i * 290, 580, 74, 40, 8); ctx.fill(); ctx.fillStyle = '#2E2340'; }
  ctx.fillStyle = '#3B2E55'; ctx.fillRect(0, 900, W, 160);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#3FA34D' : '#4BB55A'; ctx.beginPath(); const y0 = 1040 + i * 98, y1 = y0 + 98; ctx.moveTo(-200 - i * 40, y1); ctx.lineTo(W + 200 + i * 40, y1); ctx.lineTo(W + 160 + i * 40, y0); ctx.lineTo(-160 - i * 40, y0); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 1380); ctx.lineTo(W, 1380); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(540, 1380, 260, 90, 0, 0, M.TAU); ctx.stroke();
  // goal on the left
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, 1300); ctx.lineTo(60, 1080); ctx.lineTo(360, 1080); ctx.lineTo(360, 1300); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 30, 1080); ctx.lineTo(80 + i * 30, 1300); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, 1100 + i * 20); ctx.lineTo(360, 1100 + i * 20); ctx.stroke(); }
}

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

    // 1-2 · the stage, the name in lights, a sticker mic → "no es su nombre real" (stamp)
    if (t < S[2] + 0.3) {
      stage(ctx, t, { beams: grow(t, -0.3, 0.6) });
      marquee(ctx, t, 'MALUMA', 540, 800, show(t, T.maluma - 0.2, S[2], SPRING.bouncy) * (1 + 0.06 * M.bump(t, T.maluma2 + 0.1, 0.3)));
      ST.sticker(ctx, 540, 1250, 380, micArt, { k: show(t, -0.3, S[2], SPRING.bouncy), rot: Math.sin(t * 2) * 0.08 });
      qmark(ctx, 900, 1080, t, show(t, T.llama - 0.1, S[1])); qmark(ctx, 170, 1120, t + 0.7, show(t, T.maluma2, S[1]), 100);
      UI.stamp(ctx, 'NO ES SU NOMBRE REAL', 540, 1000, t, T.real - 0.1, { size: 70, tEnd: S[2] });
    }

    // 3 · Se llama Juan Luis Londoño Arias (generic ID card, silhouette only)
    if (t > S[2] - 0.1 && t < S[3] + 0.3) {
      const k = show(t, S[2], S[3]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 1, beams: 0.6, crowd: 0.4 }); ctx.restore();
      idCard(ctx, t, show(t, S[2], S[3], SPRING.bouncy), { l1: 'JUAN LUIS', l2: 'LONDOÑO ARIAS', p1: (t - T.juan + 0.1) / 0.6, p2: (t - T.londono + 0.1) / 0.7 });
      card(ctx, 'SU NOMBRE REAL', 540, 650, 66, show(t, S[2] + 0.1, S[3]), PINK, '#fff');
    }

    // 4-6 · RETO A/B: ¿un apodo o su familia? → la B
    if (t > S[3] - 0.1 && t < S[6] + 0.4) {
      ctx.save(); stage(ctx, t, { hue: 0, beams: 0.5, crowd: 0.6 }); ctx.fillStyle = 'rgba(10,6,30,0.5)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      card(ctx, 'RETO', 540, 620, 90, show(t, T.reto - 0.1, S[6], SPRING.bouncy), RED, '#fff', -0.04);
      UI.quiz(ctx, t, { a: 'UN APODO', b: 'SU FAMILIA', t0: S[3], tA: T.apodo, tB: T.familia, count: [T.tres, T.dos, T.uno], tReveal: T.b - 0.05, correct: 'b', tEnd: S[6], y: 1020,
        iconA: (c, s) => bubbleArt(c, s), iconB: (c, s) => houseArt(c, s) });
      confetti(ctx, t, T.b, show(t, T.b, S[6]));
    }

    // 7-10 · junta tres nombres de su casa: MArlli, LUis, MAnuela → tiles MA · LU · MA
    if (t > S[6] - 0.1 && t < S[10] + 0.3) {
      const k = show(t, S[6], S[10]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 2, beams: 0.5, crowd: 0 }); ctx.restore();
      ST.sticker(ctx, 540, 1180, 420, houseArt, { k: show(t, S[6], T.ma1 - 0.1, SPRING.bouncy) });
      card(ctx, '3 NOMBRES DE SU CASA', 540, 650, 64, show(t, T.junta - 0.1, S[10]), GOLD);
      const tags = [['MARLLI', 'MAMÁ', 200, T.ma1, T.marlli, PINK], ['LUIS', 'PAPÁ', 540, T.lu, T.luis2, '#2F6FE0'], ['MANUELA', 'HERMANA', 880, T.ma2, T.manuela, '#9B4BE0']];
      tags.forEach(([n, who, x, ts, tn, col], i) => {
        const kt = show(t, ts - 0.12, S[10], SPRING.bouncy);
        tag(ctx, t, n, who, x, 1400, kt, clamp((t - tn) / 0.3), col);
        const fly = E.outBack(clamp((t - tn - 0.2) / 0.5));
        if (t > tn + 0.15) tile(ctx, t, n.slice(0, 2), lerp(x, 300 + i * 240, fly), lerp(1350, 950, fly), Math.min(1, 0.4 + fly), col);
      });
    }

    // 11 · ¡MA! ¡LU! ¡MA! → MALUMA: su familia en una palabra (tiles bounce on each syllable, then the punch word)
    if (t > S[10] - 0.1 && t < S[11] + 0.3) {
      const k = show(t, S[10], S[11]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 0, beams: 1, crowd: 1 }); ctx.restore();
      const cols = [PINK, '#2F6FE0', '#9B4BE0'], ts = [T.m1, T.m2, T.m3];
      ['MA', 'LU', 'MA'].forEach((s, i) => tile(ctx, t, s, 300 + i * 240, 950 - 60 * M.bump(t, ts[i] + 0.08, 0.25), 1 + 0.15 * M.bump(t, ts[i] + 0.08, 0.25), cols[i]));
      card(ctx, 'SU FAMILIA EN UNA PALABRA', 540, 1280, 54, show(t, T.palabra - 0.25, S[11]), GOLD);
      UI.punch(ctx, 'MALUMA', t, T.m3 + 0.35, { tEnd: T.palabra - 0.35, bg: PINK, fg: '#fff', sub: 'MA + LU + MA' });
    }

    // 12-13 · pero antes de cantar, quería ser futbolista → FÚTBOL; de niño jugó fútbol durante años
    if (t > S[11] - 0.1 && t < S[13] + 0.3) {
      const k = show(t, S[11], S[13]);
      ctx.save(); ctx.globalAlpha = k;
      if (t < S[12]) stage(ctx, t, { hue: 1, beams: 0.7, crowd: 0.5 }); else pitch(ctx, t);
      ctx.restore();
      if (t < S[12]) {
        ST.sticker(ctx, 330, 1150, 320, micArt, { k: show(t, S[11], S[12]), rot: -0.15 });
        card(ctx, 'ANTES DE CANTAR…', 540, 650, 66, show(t, S[11] + 0.05, S[12]), '#FFFFFF');
        ST.sticker(ctx, 760, 1150, 300, (c, s) => ballArt(c, s, t), { k: show(t, T.futbolista - 0.4, S[12], SPRING.bouncy) });
        UI.punch(ctx, 'FÚTBOL', t, T.futbolista, { tEnd: S[12] - 0.05, bg: '#3BE37A', fg: INK, sub: 'QUERÍA SER FUTBOLISTA', icon: (c, s) => ballArt(c, s * 0.8, t) });
      } else {
        const bx = 760 - 400 * E.inOutCubic(clamp((t - T.futbol) / 0.6)), by = 1250 - Math.abs(Math.sin((t - S[12]) * 5)) * 220;
        ST.contact(ctx, bx, 1320, 140);
        ST.sticker(ctx, bx, by, 170, (c, s) => ballArt(c, s, t), { k: show(t, S[12] - 0.1, S[13], SPRING.bouncy) });
        card(ctx, 'DE NIÑO', 540, 650, 76, show(t, T.nino - 0.15, S[13], SPRING.bouncy), GOLD);
        card(ctx, 'DURANTE AÑOS', 540, 790, 66, show(t, T.anos - 0.2, S[13]), '#FFFFFF', INK, 0.03);
      }
    }

    // 14 · hoy ese nombre suena en todo el mundo (globe + notes)
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      const k = show(t, S[13], S[14]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 1, beams: 1, crowd: 1 }); ctx.restore();
      globe(ctx, t, 540, 1080, 270, show(t, S[13], S[14], SPRING.bouncy));
      for (let i = 0; i < 6; i++) { const a = t * 0.8 + i * M.TAU / 6, kk = show(t, S[13] + 0.1 + i * 0.1, S[14]);
        ST.sticker(ctx, 540 + Math.cos(a) * 400, 1080 + Math.sin(a) * 380, 110, (c, s) => noteArt(c, s, [PINK, CYAN, GOLD][i % 3]), { k: kk, outline: 6, border: 9, shadow: 0.2 }); }
      marquee(ctx, t, 'MALUMA', 540, 680, show(t, T.suena - 0.3, S[14], SPRING.bouncy) * 0.7, { size: 150 });
      card(ctx, 'EN TODO EL MUNDO', 540, 1460, 64, show(t, T.mundo - 0.2, S[14], SPRING.bouncy), GOLD);
    }

    // 15 · guárdalo para retar a tus amigos
    if (t > S[14] - 0.1 && t < S[15] + 0.3) {
      const k = show(t, S[14], S[15]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 2, beams: 0.6, crowd: 1 }); ctx.restore();
      ST.sticker(ctx, 540, 900, 300, bookArt, { k: show(t, T.guarda - 0.1, S[15], SPRING.bouncy), rot: -0.06 });
      card(ctx, 'GUÁRDALO', 540, 1150, 84, show(t, T.guarda, S[15], SPRING.bouncy), '#FFFFFF');
      card(ctx, 'PARA RETAR A TUS AMIGOS', 540, 1290, 56, show(t, T.amigos - 0.4, S[15]), GOLD, INK, 0.03);
    }

    // 16 · mándaselo a quien no se lo sabía
    if (t > S[15] - 0.1 && t < S[16] + 0.3) {
      const k = show(t, S[15], S[16]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 0, beams: 0.6, crowd: 1 }); ctx.restore();
      ST.sticker(ctx, 540, 900, 300, shareArt, { k: show(t, S[15], S[16], SPRING.bouncy), rot: 0.05 });
      card(ctx, 'MÁNDASELO', 540, 1150, 84, show(t, T.manda, S[16], SPRING.bouncy), '#FFFFFF');
      card(ctx, 'A QUIEN NO SE LO SABÍA', 540, 1290, 56, show(t, T.sabia - 0.4, S[16]), GOLD, INK, 0.03);
    }

    // 17 · series card: hoy ✓ · próximo miércoles Shakira (candado) · 23 dic (candado)
    if (t > S[16] - 0.1) {
      const k = show(t, S[16]);
      ctx.save(); ctx.globalAlpha = k; stage(ctx, t, { hue: 0, beams: 0.8, crowd: 1 }); ctx.fillStyle = 'rgba(10,6,30,0.45)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      UI.seriesCard(ctx, t, S[16] + 0.05, { series: 'MIÉRCOLES DE ARTISTAS', tEnd: T.end - 1.3, y: 640, eps: [
        { tag: 'HOY', title: 'EL NOMBRE DE MALUMA', done: true },
        { tag: '16 DIC', title: 'SHAKIRA: RÉCORDS GUINNESS' },
        { tag: '23 DIC', title: 'LA CANCIÓN DE DICIEMBRE' }] });
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(14,6,32,0.9)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 190, 220, micArt, { rot: -0.1 });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('ARTISTAS VIRALES · CADA MIÉRCOLES', 0, -120); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
