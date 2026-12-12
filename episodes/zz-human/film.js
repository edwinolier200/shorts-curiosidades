import * as M from './lib/motion.js';
import * as HU from './lib/human2d.js';
import * as A from './lib/athlete2d.js';
import * as ST from './lib/style2d.js';
const { W, H, font } = M;
M.film({ fonts: [font(100, 900, 'Heavy')], samples: 1, draw(ctx, u, t) {
  ctx.fillStyle = '#2E7BE8'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#E8492E'; ctx.fillRect(0, 0, W / 2, H);
  ctx.font = font(84, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('ANTES', 270, 150); ctx.fillText('AHORA', 810, 150);
  [['stand', 0, 560], ['pullup', 0.5, 1080], ['pushup', 0.22, 1640]].forEach(([pose, p, y]) => {
    const o = { pose, p, shadow: false, effort: pose === 'stand' ? 0 : 0.8, face: pose === 'stand' ? 'ok' : 'strain' };
    const sz = pose === 'pullup' ? 420 : 400, oy = pose === 'pullup' ? 0.6 : 0.42;
    ST.sticker(ctx, 270, y - 160, sz, (c, s) => A.athlete(c, 0, s * oy, s * (pose === 'pullup' ? 0.6 : 0.82), o), { outline: 7, border: 12, shadow: 0.3 });
    ST.sticker(ctx, 810, y - 160, sz, (c, s) => HU.human(c, 0, s * oy, s * (pose === 'pullup' ? 0.6 : 0.82), o), { outline: 7, border: 12, shadow: 0.3 });
  });
} });
