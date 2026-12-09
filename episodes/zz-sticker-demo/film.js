import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as PR from './lib/props2d.js';
const { W, H, font, rrect, clamp, spring, SPRING } = M;
const lbl = (ctx, s, x, y, bg) => { ctx.font = font(52, 900, 'Heavy'); const w = ctx.measureText(s).width + 50; ctx.fillStyle = bg; rrect(ctx, x - w / 2, y - 50, w, 74, 18); ctx.fill(); ctx.fillStyle = '#14121C'; ctx.textAlign = 'center'; ctx.fillText(s, x, y); };
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  // top: as now (drawn on the scene) · bottom: sticker style over a flat colour, like the reference Reel
  ctx.fillStyle = '#22406E'; ctx.fillRect(0, 0, W, H / 2);
  PR.tito(ctx, 300, 560, 380, { mood: 'smile' }); PR.walker(ctx, 780, 640, 300, 0.3);
  lbl(ctx, 'COMO AHORA', 540, 150, '#FFFFFF');
  ctx.fillStyle = '#FFD60A'; ctx.fillRect(0, H / 2, W, H / 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.lineWidth = 60; for (let i = -4; i < 10; i++) { ctx.beginPath(); ctx.moveTo(i * 220, H / 2); ctx.lineTo(i * 220 - 500, H); ctx.stroke(); }
  const k = Math.min(1, spring(t - 0.2, SPRING.bouncy));
  ST.sticker(ctx, 300, 1500, 420, (c, s) => PR.tito(c, 0, s * 0.05, s * 0.9, { mood: 'smile' }), { k, rot: -0.08 });
  ST.sticker(ctx, 780, 1560, 340, (c, s) => { c.save(); c.beginPath(); c.rect(-s, -s, 2 * s, s * 1.64); c.clip(); PR.walker(c, 0, s * 0.2, s * 0.9, 0.3); c.restore(); }, { k: Math.min(1, spring(t - 0.4, SPRING.bouncy)), rot: 0.06 });
  ctx.save(); ctx.translate(540, 1290); ctx.rotate(-0.05); ctx.font = font(170, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 22; ctx.strokeText('10.000 PASOS', 0, 0); ctx.fillStyle = '#14121C'; ctx.fillText('10.000 PASOS', 0, 0); ctx.restore();
  lbl(ctx, 'ESTILO PEGATINA', 540, 1060, '#FFFFFF');
  ctx.fillStyle = '#14121C'; ctx.fillRect(0, H / 2 - 4, W, 8);
} });
