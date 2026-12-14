import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as HU from './lib/human2d.js';
import * as O from './lib/organs2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M; const P = H > W;
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };
function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = [GOLD, BLUE, RED, GREEN, CREAM];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }
// night background: flat colour + slow stripes + twinkling stars (sticker look)
function bg(ctx, t, col = '#2A2F7A') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 70; const off = (t * 30) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const x = M.hash01(i, 7) * W, y = M.hash01(i, 8) * H, tw = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1.5 + M.hash01(i, 9) * 2) + i)), r = 3 + M.hash01(i, 10) * 5;
    ctx.fillStyle = `rgba(255,236,170,${tw.toFixed(3)})`; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, rr = j % 2 ? r * 0.4 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
}
function big(ctx, s, x, y, size, fill = '#fff', rot = -0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillText(s, 12, 16); ctx.strokeStyle = INK; ctx.lineWidth = size * 0.16; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); }
const br = (ctx, x, y, s, o = {}, rot = 0) => ST.sticker(ctx, x, y, s, (c, ss) => O.brain(c, 0, 0, ss * 0.92, { t: 2.2, ...o }), { rot });
function pie(ctx, x, y, r, frac) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(10, 14, r, 0, M.TAU); ctx.fill();
  ctx.fillStyle = ST.radialLit(ctx, '#5C6B9E', 0, 0, r); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.fill();
  ctx.fillStyle = ST.radialLit(ctx, '#FF6F9C', 0, 0, r); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 1.04, -Math.PI / 2, -Math.PI / 2 + M.TAU * frac); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.stroke(); ctx.restore(); }
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  if (P) {
    bg(ctx, tt, ['#3B2A7A', '#7A2A5A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, 'TU CEREBRO', 540, 300, 150, GOLD); big(ctx, 'ESTÁ COMIENDO', 540, 470, 120);
      br(ctx, 540, 1000, 820, { face: 'hungry', energy: 0.8, glow: 0.6 }, 0.04); big(ctx, '20 %', 540, 1520, 230, GOLD, 0.04); card(ctx, 'DE TU ENERGÍA', 540, 1700, 64, 1, CREAM); }
    if (v === 1) { big(ctx, 'PESA 2 %', 540, 300, 160, GOLD); big(ctx, 'GASTA 20 %', 540, 480, 150);
      pie(ctx, 540, 1080, 380, 0.2); br(ctx, 780, 820, 380, { face: 'happy', energy: 0.7 }, 0.08); card(ctx, 'DE TU ENERGÍA EN REPOSO', 540, 1620, 56, 1, CREAM); }
    if (v === 2) { big(ctx, '¿PENSAR DURO', 540, 300, 140, GOLD); big(ctx, 'GASTA MÁS?', 540, 470, 140);
      br(ctx, 540, 1040, 760, { face: 'strain', energy: 1 }, -0.03); big(ctx, '¿SÍ O NO?', 540, 1560, 150, GOLD, 0.03); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720); bg(ctx, tt, ['#3B2A7A', '#7A2A5A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, 'TU CEREBRO', 400, 200, 110, GOLD); big(ctx, 'ESTÁ COMIENDO', 400, 340, 86); big(ctx, '20 %', 400, 530, 150, GOLD, 0.04);
      br(ctx, 960, 380, 560, { face: 'hungry', energy: 0.8, glow: 0.6 }, 0.04); }
    if (v === 1) { pie(ctx, 330, 380, 240, 0.2); br(ctx, 480, 220, 240, { face: 'happy', energy: 0.7 }, 0.08); big(ctx, 'PESA 2 %', 920, 260, 110, GOLD); big(ctx, 'GASTA 20 %', 920, 440, 110); }
    if (v === 2) { br(ctx, 330, 380, 540, { face: 'strain', energy: 1 }, -0.03); big(ctx, '¿PENSAR DURO', 920, 250, 90, GOLD); big(ctx, 'GASTA MÁS?', 920, 400, 100); big(ctx, '¿SÍ O NO?', 920, 570, 90, GOLD, 0.03); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
