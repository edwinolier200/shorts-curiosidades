import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as HU from './lib/human2d.js';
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
const PJ = { shirt: '#7B6BE0', shorts: '#4B3FA8', barefoot: true };
const inBed = (ctx, x, y, size, face = 'tired', phone = true, t = 2.2) => ST.sticker(ctx, x, y, size, (c, s) => { SK.bed(c, s); HU.human(c, -s * 0.08, -s * 0.03, s * 0.85, { pose: 'lie', p: phone ? 1 : 0, face, phone, shadow: false, t, ...PJ }); SK.bedBlanket(c, s); }, { rot: -0.03 });
const head = (ctx, x, y, s, face, shirt = '#7B6BE0', rot = 0) => ST.sticker(ctx, x, y, s, (c, ss) => { c.save(); c.beginPath(); c.arc(0, -ss * 0.1, ss * 0.48, 0, M.TAU); c.clip(); HU.human(c, -ss * 0.12, ss * 2.92, ss * 3.6, { face, shadow: false, t: 2.2, ...PJ, shirt }); c.restore(); }, { rot });
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  const st = (art, x, y, s, r = 0) => ST.sticker(ctx, x, y, s, (c, ss) => art(c, ss, { t: tt, label: '5 H', ring: 0 }), { rot: r });
  if (P) {
    bg(ctx, tt, ['#23286A', '#7A2A3A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '¿DUERMES', 540, 300, 170, GOLD); big(ctx, 'SOLO 5 HORAS?', 540, 480, 130);
      inBed(ctx, 540, 1030, 980); st(SK.alarm, 840, 760, 300, 0.12); card(ctx, 'MIRA LO QUE TE PASA', 540, 1500, 64, 1, CREAM); }
    if (v === 1) { big(ctx, 'CON 5 HORAS', 540, 300, 150, GOLD); big(ctx, 'AL VOLANTE', 540, 470, 130);
      st(SK.car, 540, 1000, 720); big(ctx, '×4', 540, 1420, 260, GOLD, 0.04); card(ctx, 'MÁS CHOQUES', 540, 1660, 70, 1, RED, '#fff'); }
    if (v === 2) { big(ctx, '¿CUÁNTAS HORAS', 540, 300, 140, GOLD); big(ctx, 'DUERMES TÚ?', 540, 470, 140);
      head(ctx, 300, 950, 440, 'yawn', '#7B6BE0', -0.05); head(ctx, 780, 950, 440, 'happy', '#3BA7F5', 0.05);
      card(ctx, 'A: MENOS DE 7', 300, 1300, 56, 1, RED, '#fff'); card(ctx, 'B: 7 O MÁS', 780, 1300, 56, 1, GREEN); big(ctx, 'A O B', 540, 1600, 150, GOLD, 0.03); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720); bg(ctx, tt, ['#23286A', '#7A2A3A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '¿DUERMES', 380, 200, 120, GOLD); big(ctx, 'SOLO 5 HORAS?', 380, 360, 96); card(ctx, 'MIRA LO QUE TE PASA', 380, 540, 48, 1, CREAM);
      inBed(ctx, 950, 380, 600); st(SK.alarm, 1130, 170, 200, 0.12); }
    if (v === 1) { st(SK.car, 360, 380, 520); big(ctx, '×4', 900, 300, 220, GOLD, 0.04); card(ctx, 'MÁS CHOQUES CON 5 H', 900, 560, 52, 1, RED, '#fff'); }
    if (v === 2) { head(ctx, 230, 380, 360, 'yawn', '#7B6BE0', -0.05); head(ctx, 560, 380, 360, 'happy', '#3BA7F5', 0.05);
      big(ctx, '¿CUÁNTAS', 960, 200, 110, GOLD); big(ctx, 'HORAS DUERMES?', 960, 350, 84); big(ctx, 'A O B', 960, 540, 110, GOLD, 0.03); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
