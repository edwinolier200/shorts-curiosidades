import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M; const P = H > W;
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };
const salmon = (c, s) => SK.fish(c, s, { col: '#E8826A' });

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
const qmark = (c, s) => { c.fillStyle = ST.radialLit(c, '#FF4D8D', 0, 0, s * 0.42); c.beginPath(); c.arc(0, 0, s * 0.42, 0, M.TAU); c.fill(); c.fillStyle = '#fff'; c.font = font(s * 0.55, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('?', 0, s * 0.19); };
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(2, Math.floor(t)), tt = 2.2;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const st = (art, x, y, s, r = 0) => ST.sticker(ctx, x, y, s, (c, ss) => art(c, ss, { t: tt }), { rot: r });
  if (P) {
    bg(ctx, tt, ['#2A2F7A', '#8A2F6A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '5 ALIMENTOS', 540, 300, 160, GOLD); big(ctx, 'PARA DORMIR', 540, 480, 140);
      st(SK.milk, 260, 820, 300, -0.08); st(SK.nuts, 820, 800, 300, 0.1); st(SK.fish, 250, 1180, 300, -0.05); st(SK.tea, 830, 1180, 300, 0.08);
      ST.sticker(ctx, 540, 1000, 330, qmark, { rot: -0.06 });
      card(ctx, 'EL Nº 1 TE SORPRENDE', 540, 1560, 70, 1, CREAM); }
    if (v === 1) { big(ctx, 'ESTA FRUTA', 540, 300, 150, GOLD); big(ctx, 'TE AYUDA A DORMIR', 540, 470, 110);
      st(SK.kiwi, 400, 900, 480, -0.08); st(SK.kiwi, 760, 1000, 380, 0.12); ST.sticker(ctx, 830, 720, 200, SK.moon, { rot: 0.1 });
      card(ctx, '35 % MÁS RÁPIDO', 540, 1420, 90, 1, GREEN, INK, 0.03); card(ctx, '(ESTUDIO PEQUEÑO)', 540, 1560, 50, 1, CREAM, INK, -0.02); }
    if (v === 2) { big(ctx, '¿CUÁNTOS', 540, 300, 160, GOLD); big(ctx, 'DE ESTOS COMES?', 540, 480, 120);
      [[SK.milk, 200, 800], [SK.nuts, 540, 760], [SK.fish, 880, 800], [SK.tea, 330, 1150], [SK.kiwi, 750, 1150]].forEach(([a, x, y], i) => st(a, x, y, 290, (i - 2) * 0.05));
      big(ctx, 'A O B', 540, 1600, 150, GOLD, 0.03); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720); bg(ctx, tt, ['#2A2F7A', '#8A2F6A', '#4B3CC9'][v]);
    if (v === 0) { big(ctx, '5 ALIMENTOS', 400, 190, 120, GOLD); big(ctx, 'PARA DORMIR', 400, 340, 110); card(ctx, 'EL Nº 1 TE SORPRENDE', 400, 520, 52, 1, CREAM);
      st(SK.milk, 840, 230, 220, -0.08); st(SK.nuts, 1100, 230, 220, 0.1); st(SK.fish, 840, 500, 220, -0.05); st(SK.tea, 1100, 500, 220, 0.08); ST.sticker(ctx, 970, 370, 200, qmark, {}); }
    if (v === 1) { st(SK.kiwi, 300, 330, 380, -0.08); st(SK.kiwi, 560, 430, 280, 0.12);
      big(ctx, 'ESTA FRUTA', 960, 220, 100, GOLD); big(ctx, 'TE DUERME', 960, 360, 100); card(ctx, '35 % MÁS RÁPIDO', 960, 520, 60, 1, GREEN, INK, 0.03); }
    if (v === 2) { [[SK.milk, 160, 250], [SK.nuts, 400, 230], [SK.fish, 640, 250], [SK.tea, 280, 500], [SK.kiwi, 520, 500]].forEach(([a, x, y], i) => st(a, x, y, 220, (i - 2) * 0.05));
      big(ctx, '¿CUÁNTOS', 990, 220, 100, GOLD); big(ctx, 'COMES?', 990, 370, 110); big(ctx, 'A O B', 990, 530, 100, GOLD, 0.03); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
