import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as SG from './lib/stage2d.js';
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
function heartArt(c, s, t = 0) { const r = s * 0.2, sp = s * 0.04 * (0.5 + 0.5 * Math.sin(t * 3));
  [-1, 1].forEach((d) => { c.save(); c.translate(d * sp, 0); c.rotate(d * 0.08); c.fillStyle = ST.radialLit(c, '#FF4F6D', -r, -r, s * 0.5);
    c.beginPath(); c.moveTo(0, s * 0.34); c.bezierCurveTo(d * -s * 0.02, s * 0.3, d * -s * 0.02, s * 0.3, 0, s * 0.34);
    c.lineTo(d * s * 0.04, s * 0.12); c.lineTo(-d * s * 0.04, -s * 0.02); c.lineTo(d * s * 0.03, -s * 0.14); c.lineTo(0, -s * 0.2);
    c.bezierCurveTo(d * s * 0.1, -s * 0.38, d * s * 0.46, -s * 0.36, d * s * 0.44, -s * 0.08); c.bezierCurveTo(d * s * 0.42, s * 0.1, d * s * 0.2, s * 0.22, 0, s * 0.34); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(d * s * 0.24, -s * 0.18, s * 0.06, s * 0.035, d * -0.6, 0, M.TAU); c.fill(); c.restore(); }); }
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  if (P) {
    if (v === 0) { SG.stage(ctx, tt, { hue: 0 }); SG.marquee(ctx, tt, 'SHAKIRA', 540, 330, 1, { size: 190 }); big(ctx, '63 MILLONES', 540, 1000, 170, GOLD); big(ctx, 'EN 1 DÍA', 540, 1200, 150, '#fff', 0.03); }
    if (v === 1) { SG.stage(ctx, tt, { hue: 2 }); big(ctx, 'SHAKIRA', 540, 300, 170, GOLD); big(ctx, '4 RÉCORDS', 540, 470, 140); big(ctx, 'MUNDIALES', 540, 620, 120, GOLD, -0.03);
      SG.certificate(ctx, 540, 1100, 820, { t: tt, title: 'RÉCORD MUNDIAL', lines: ['CANCIÓN LATINA', 'MÁS VISTA EN 24 HORAS'] }); SG.confetti(ctx, 3.1, 0, 1); }
    if (v === 2) { SG.stage(ctx, tt, { hue: 2, crowd: 1 }); big(ctx, 'UN DESPECHO', 540, 300, 150, GOLD); big(ctx, 'QUE ROMPIÓ', 540, 460, 140); big(ctx, 'RÉCORDS', 540, 620, 160, GOLD, -0.03);
      ST.sticker(ctx, 540, 1060, 560, (c, s) => heartArt(c, s, 1.2), { rot: 0.05 }); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720);
    ctx.fillStyle = ST.lit(ctx, ['#3C1670', '#5A1240', '#5A1240'][v], 0, 0, 0, 720, { k: 0.6 }); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(640, 0); ctx.lineTo(560, 720); ctx.lineTo(0, 720); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(560, 720); ctx.stroke();
    if (v === 0) { big(ctx, 'SHAKIRA', 300, 190, 120, GOLD); big(ctx, '¿CUÁNTOS', 300, 360, 100); big(ctx, 'RÉCORDS?', 300, 520, 110, GOLD, -0.03); }
    if (v === 1) { big(ctx, 'SHAKIRA', 300, 190, 120, GOLD); big(ctx, '4 RÉCORDS', 300, 360, 96); big(ctx, 'MUNDIALES', 300, 520, 90, GOLD); }
    if (v === 2) { big(ctx, 'DESPECHO', 300, 200, 110, GOLD); big(ctx, 'QUE ROMPIÓ', 300, 360, 90); big(ctx, 'RÉCORDS', 300, 520, 110, GOLD); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
