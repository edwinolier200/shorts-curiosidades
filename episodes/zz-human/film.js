import * as M from './lib/motion.js';
import * as HU from './lib/human2d.js';
import * as ST from './lib/style2d.js';
const { W, H, font } = M;
M.film({ fonts: [font(100, 900, 'Heavy')], samples: 1, draw(ctx, u, t) {
  ctx.fillStyle = '#3A3F8F'; ctx.fillRect(0, 0, W, H);
  ['ok', 'tired', 'yawn', 'happy', 'sleep', 'strain'].forEach((face, i) => { const cx = 270 + (i % 2) * 540, cy = 320 + Math.floor(i / 2) * 420;
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 260, cy - 200, 520, 400); ctx.clip(); HU.human(ctx, cx - 60, cy + 1540, 1800, { face, shadow: false, t: 1 }); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.font = font(40, 900, 'Heavy'); ctx.fillText(face, cx - 240, cy + 180); });
  ST.sticker(ctx, 540, 1650, 640, (c, s) => HU.human(c, -s * 0.05, s * 0.1, s * 0.82, { pose: 'lie', p: 1, face: 'tired', phone: true, shadow: false, t: 1, shirt: '#7B6BE0', shorts: '#4B3FA8', barefoot: true }), { outline: 7, border: 12, shadow: 0.3 });
} });
