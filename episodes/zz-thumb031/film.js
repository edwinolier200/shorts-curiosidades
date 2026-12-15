import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as CT from './lib/cities2d.js';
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
const dim = (ctx, a = 0.35) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(10,14,40,${a + 0.25})`); g.addColorStop(0.45, `rgba(10,14,40,${a * 0.2})`); g.addColorStop(1, `rgba(10,14,40,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
const helm = (ctx, x, y, s, rot = 0) => ST.sticker(ctx, x, y, s, helmet, { rot });
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  if (P) {
    if (v === 0) { valley(ctx, tt, { hour: 0.62 }); dim(ctx); big(ctx, 'MEDELLÍN', 540, 330, 190, GOLD); big(ctx, 'NO ES UN NOMBRE', 540, 500, 96); big(ctx, 'COLOMBIANO', 540, 640, 130, '#fff', -0.03);
      UI.stamp(ctx, '¿ENTONCES?', 540, 1650, 9, 0, { size: 96 }); }
    if (v === 1) { valley(ctx, tt, { hour: 0.84 }); dim(ctx, 0.45); big(ctx, 'MEDELLÍN', 540, 320, 180, GOLD); big(ctx, 'TIENE +2.000', 540, 500, 130); big(ctx, 'AÑOS', 540, 650, 130, GOLD, -0.03);
      helm(ctx, 540, 1180, 560, 0.06); }
    if (v === 2) { spain(ctx, tt, { castle: 1, ruins: 0 }); dim(ctx, 0.3); big(ctx, '¿POR QUÉ', 540, 320, 170, GOLD); big(ctx, 'MEDELLÍN SE', 540, 490, 130); big(ctx, 'LLAMA ASÍ?', 540, 650, 140, GOLD, -0.03);
      card(ctx, 'LA PISTA ESTÁ EN ESPAÑA', 540, 1700, 60, 1, CREAM); }
  } else {
    // 16:9: draw the vertical scene on the right half and the text on the left
    const sc = (fn) => { ctx.save(); ctx.translate(W * 0.42, -H * 0.55); ctx.scale(H / 1080 * 1.0, H / 1080 * 1.0); fn(); ctx.restore(); };
    ctx.save(); ctx.scale(W / 1280, H / 720);
    ctx.fillStyle = ST.lit(ctx, ['#2A2F7A', '#3B2A7A', '#7A4A1A'][v], 0, 0, 0, 720, { k: 0.6 }); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(640, 0); ctx.lineTo(560, 720); ctx.lineTo(0, 720); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(560, 720); ctx.stroke();
    if (v === 0) { big(ctx, 'MEDELLÍN', 300, 210, 120, GOLD); big(ctx, 'NO ES', 300, 360, 100); big(ctx, 'COLOMBIANO', 300, 510, 90, '#fff', -0.03); }
    if (v === 1) { big(ctx, 'MEDELLÍN', 300, 200, 120, GOLD); big(ctx, '+2.000', 300, 380, 140); big(ctx, 'AÑOS', 300, 540, 100, GOLD); }
    if (v === 2) { big(ctx, '¿POR QUÉ', 300, 210, 100, GOLD); big(ctx, 'SE LLAMA', 300, 360, 100); big(ctx, 'ASÍ?', 300, 520, 120, GOLD); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
