import * as M from './lib/motion.js';
import * as ST from './lib/style2d.js';
import * as O from './lib/organs2d.js';
import * as OLD from './organs_old.js';
const { W, H, font } = M;
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  ctx.save(); ctx.scale(W / 1280, H / 720);
  ctx.fillStyle = ST.lit(ctx, '#3B2A7A', 0, 0, 0, 720, { k: 0.6 }); ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#FFC94A'; ctx.font = font(54, 400, 'Anton'); ctx.textAlign = 'center';
  ctx.fillText('ANTES (7-dic)', 320, 90); ctx.fillText('AHORA (14-dic)', 960, 90);
  ST.sticker(ctx, 320, 400, 420, (c, s) => OLD.brain(c, 0, 0, s * 0.92), {});
  ST.sticker(ctx, 960, 400, 420, (c, s) => O.brain(c, 0, 0, s * 0.92, { t: 2.2, face: 'happy', energy: 0.7 }), {});
  ctx.fillStyle = '#fff'; ctx.font = font(26, 900, 'Heavy');
  ctx.fillText('círculos rosados + rayas', 320, 660); ctx.fillText('lóbulos, surcos, cerebelo, cara y chispas', 960, 660);
  ctx.restore(); ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
