import * as M from './lib/motion.js';
import * as A from './lib/athlete2d.js';
import * as HU from './lib/human2d.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M; const P = H > W;
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', OLIVE = '#46562F';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };
const rep = (t, rate) => (t * rate) % 1;

function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
// background: flat colour + sliding stripes + floating chevrons (sticker look, workout energy)
function bg(ctx, t, col = '#E8492E') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 70; const off = (t * 60) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 10; i++) { const x = M.hash01(i, 7) * W, y = H + 60 - ((t * (90 + M.hash01(i, 9) * 80) + M.hash01(i, 10) * H) % (H + 120)), r = 18 + M.hash01(i, 8) * 16;
    ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.6); ctx.lineTo(x, y - r * 0.4); ctx.lineTo(x + r, y + r * 0.6); ctx.stroke(); }
}
// the athlete as a sticker (white die-cut border around the whole figure)
function guy(ctx, x, y, size, k, o = {}, rot = 0) {
  ST.sticker(ctx, x, y, size, (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { shadow: false, ...o }), { k, rot, outline: 8, border: 14, shadow: 0.3 });
}
// a routine row: icon sticker + big number + label on a cream card
function row(ctx, t, y, k, big, label, art, active) {
  pop(ctx, k, 540, y, () => {
    const w = 860, h = 150; ctx.rotate(active ? -0.015 : 0);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 + 8, -h / 2 + 10, w, h, 30); ctx.fill();
    ctx.fillStyle = active ? '#FFF4C9' : '#FFFFFF'; rrect(ctx, -w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = active ? 9 : 6; ctx.stroke();
    ST.sticker(ctx, -w / 2 + 90, 0, 140, art, { outline: 5, border: 9, shadow: 0.2, rot: active ? Math.sin(t * 6) * 0.06 : 0 });
    ctx.textAlign = 'left'; ctx.fillStyle = RED; ctx.font = font(92, 400, 'Anton'); ctx.fillText(big, -w / 2 + 185, 34);
    const bw = ctx.measureText(big).width; ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.fillText(label, -w / 2 + 205 + bw, 22);
  });
}
// a mini athlete inside a row icon
const mini = (pose, t, o = {}) => (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { pose, p: rep(t, 1.2), shadow: false, ...o });
// name plate (no portrait: we never draw real people)
const plate = (c, s) => { c.fillStyle = ST.lit(c, '#C9D2E0', 0, -s * 0.3, 0, s * 0.3); rrect(c, -s * 0.46, -s * 0.26, s * 0.92, s * 0.52, s * 0.12); c.fill();
  c.fillStyle = '#5E687A'; c.beginPath(); c.arc(-s * 0.36, -s * 0.15, s * 0.04, 0, M.TAU); c.fill();
  c.textAlign = 'center'; c.fillStyle = INK; c.font = font(s * 0.1, 900, 'Heavy'); c.fillText('TENIENTE', 0, -s * 0.07); c.font = font(s * 0.12, 400, 'Anton'); c.fillText('MICHAEL MURPHY', 0, s * 0.1);
  c.font = font(s * 0.07, 900, 'Heavy'); c.fillStyle = '#3A4256'; c.fillText('NAVY SEAL · 29 AÑOS', 0, s * 0.2); };

function big(ctx, s, x, y, size, fill = '#fff', rot = -0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillText(s, 12, 16); ctx.strokeStyle = INK; ctx.lineWidth = size * 0.16; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); }
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const nums = (x0, y0, sc) => [['1', 'MILLA', SK.shoe], ['100', 'DOMINADAS', SK.bar], ['200', 'FLEXIONES', mini('pushup', 0.3)], ['300', 'SENTADILLAS', mini('squat', 0.3)], ['1', 'MILLA MÁS', SK.flag]]
    .forEach(([b, l, art], i) => { ctx.save(); ctx.translate(x0, y0 + i * 168 * sc); ctx.scale(sc, sc); ctx.translate(-540, 0); row(ctx, tt, 0, 1, b, l, art, false); ctx.restore(); });
  if (P) {
    bg(ctx, tt, ['#E8492E', '#2E7BE8', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '¿AGUANTAS', 540, 300, 170, GOLD); big(ctx, 'EL RETO MURPH?', 540, 490, 140);
      guy(ctx, 560, 600, 1000, 1, { pose: 'pushup', p: 0.22, effort: 1, face: 'strain', vest: true }, -0.03);
      
      card(ctx, '100 DOMINADAS', 540, 1270, 70, 1, '#FFFFFF', INK, -0.03);
      card(ctx, '200 FLEXIONES', 540, 1410, 70, 1, GOLD, INK, 0.02);
      card(ctx, '300 SENTADILLAS', 540, 1550, 70, 1, '#FFFFFF', INK, -0.02);
      card(ctx, 'NAVY SEAL', 540, 1740, 90, 1, RED, '#fff', 0.04); }
    if (v === 1) { big(ctx, 'LA RUTINA', 540, 300, 150, GOLD); big(ctx, 'DE UN NAVY SEAL', 540, 470, 120);
      nums(540, 680, 1.05); big(ctx, '¿LA AGUANTAS?', 540, 1620, 130, GOLD, 0.03); }
    if (v === 2) { big(ctx, '¿CUÁNTAS', 540, 320, 160, GOLD); big(ctx, 'DOMINADAS HACES?', 540, 500, 110);
      UI.quiz(ctx, 10, { a: 'MENOS DE 5', b: '5 O MÁS', t0: 0, y: 1000,
        iconA: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: 0.1, effort: 0.9, face: 'strain', shadow: false }),
        iconB: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: 0.5, effort: 0.2, shadow: false }) });
      big(ctx, 'A O B', 540, 1580, 150, GOLD, 0.03); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720); bg(ctx, tt, ['#E8492E', '#2E7BE8', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '¿AGUANTAS', 440, 190, 130, GOLD); big(ctx, 'EL RETO MURPH?', 440, 360, 110); card(ctx, 'NAVY SEAL', 440, 560, 64, 1, RED, '#fff', 0.04);
      guy(ctx, 960, 180, 640, 1, { pose: 'pushup', p: 0.22, effort: 1, face: 'strain', vest: true }, -0.03);
      card(ctx, '100 · 200 · 300', 1000, 625, 60, 1, GOLD, INK, 0.02); }
    if (v === 1) { nums(380, 140, 0.62); big(ctx, 'RUTINA DE', 960, 220, 90, GOLD); big(ctx, 'NAVY SEAL', 960, 370, 110); big(ctx, '¿LA AGUANTAS?', 960, 540, 80, GOLD, 0.03); }
    if (v === 2) { ctx.save(); ctx.translate(-265, -54); ctx.scale(0.62, 0.62); UI.quiz(ctx, 10, { a: 'MENOS DE 5', b: '5 O MÁS', t0: 0, y: 700,
        iconA: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: 0.1, effort: 0.9, face: 'strain', shadow: false }),
        iconB: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: 0.5, effort: 0.2, shadow: false }) }); ctx.restore();
      big(ctx, '¿CUÁNTAS', 960, 220, 100, GOLD); big(ctx, 'DOMINADAS?', 960, 370, 100); big(ctx, 'A O B', 960, 530, 100, GOLD, 0.03); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
