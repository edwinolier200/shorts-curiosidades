import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as CT from './lib/cities2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M; const P = H > W;
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', PINK = '#FF4FA3', CYAN = '#36D6FF';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const grow = (t, a, d = 0.6) => E.outCubic(clamp((t - a) / d));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };

function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
function qmark(ctx, x, y, t, k, size = 120) { pop(ctx, k, x, y + Math.sin(t * 4) * 10, () => { ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); }); }
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = ['#FFD84D', CYAN, PINK, '#3BE37A', '#FFFFFF'];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }

// ---------------------------------------------------------------- drawings (all drawn at the origin inside a box of size s, for ST.sticker)
const micArt = (c, s) => { const r = s * 0.2;
  c.fillStyle = ST.lit(c, '#3A3F55', -s * 0.06, 0, s * 0.06, s * 0.5); rrect(c, -s * 0.07, r * 0.6, s * 0.14, s * 0.5, s * 0.05); c.fill();
  c.fillStyle = ST.lit(c, '#20232F', -s * 0.1, s * 0.1, s * 0.1, s * 0.2); rrect(c, -s * 0.11, r * 0.5, s * 0.22, s * 0.08, 8); c.fill();
  c.fillStyle = ST.radialLit(c, '#B9C0D4', 0, -r * 0.6, r); c.beginPath(); c.arc(0, -r * 0.6, r, 0, M.TAU); c.fill();
  c.save(); c.beginPath(); c.arc(0, -r * 0.6, r, 0, M.TAU); c.clip(); c.strokeStyle = 'rgba(40,44,60,0.45)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * r * 0.27, -r * 1.55); c.lineTo(i * r * 0.27, r * 0.35); c.stroke(); c.beginPath(); c.moveTo(-r, -r * 0.6 + i * r * 0.27); c.lineTo(r, -r * 0.6 + i * r * 0.27); c.stroke(); } c.restore();
  c.fillStyle = PINK; c.fillRect(-r * 1.02, -r * 0.1, r * 2.04, r * 0.28); };
const bubbleArt = (c, s) => { c.fillStyle = ST.lit(c, '#FFFFFF', -s * 0.4, -s * 0.3, s * 0.4, s * 0.3, { k: 0.4 }); rrect(c, -s * 0.42, -s * 0.3, s * 0.84, s * 0.5, s * 0.14); c.fill();
  c.beginPath(); c.moveTo(-s * 0.2, s * 0.18); c.lineTo(-s * 0.3, s * 0.38); c.lineTo(-s * 0.02, s * 0.18); c.fill();
  c.fillStyle = INK; c.font = font(s * 0.2, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('"…"', 0, s * 0.03); };
const houseArt = (c, s) => { CT.house(c, 0, s * 0.36, s * 0.7, s * 0.52, { wall: '#F4E3C3', roof: '#D2553F', door: '#6B3F2A', floors: 1 });
  c.fillStyle = PINK; c.beginPath(); const hx = 0, hy = -s * 0.42, r = s * 0.09; c.moveTo(hx, hy + r * 1.4); c.bezierCurveTo(hx - r * 2, hy, hx - r, hy - r * 1.3, hx, hy - r * 0.4); c.bezierCurveTo(hx + r, hy - r * 1.3, hx + r * 2, hy, hx, hy + r * 1.4); c.fill(); };
const ballArt = (c, s, t = 0) => { const r = s * 0.42; c.save(); c.rotate(t * 3);
  c.fillStyle = ST.radialLit(c, '#FFFFFF', 0, 0, r, { k: 0.6 }); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.fill(); c.save(); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.clip();
  const pent = (x, y, rr) => { c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * M.TAU / 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); };
  c.fillStyle = INK; pent(0, 0, r * 0.3); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * M.TAU / 5; pent(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.3); }
  c.restore(); c.restore(); };
const bookArt = (c, s) => { c.fillStyle = ST.lit(c, GOLD, -s * 0.3, -s * 0.4, s * 0.3, s * 0.4); c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.3, -s * 0.42); c.lineTo(s * 0.3, s * 0.42); c.lineTo(0, s * 0.2); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.fill(); };
const shareArt = (c, s) => { c.fillStyle = ST.lit(c, '#2F6FE0', -s * 0.4, -s * 0.4, s * 0.4, s * 0.4); rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.2); c.fill();
  c.scale(s / 300, s / 300); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-90, 75); c.quadraticCurveTo(-75, -45, 45, -45); c.lineTo(45, -105); c.lineTo(135, 0); c.lineTo(45, 105); c.lineTo(45, 36); c.quadraticCurveTo(-36, 24, -90, 75); c.fill(); };
const noteArt = (c, s, col = PINK) => { c.fillStyle = col; c.beginPath(); c.ellipse(-s * 0.15, s * 0.25, s * 0.16, s * 0.12, -0.4, 0, M.TAU); c.fill(); c.fillRect(-s * 0.02, -s * 0.38, s * 0.07, s * 0.64);
  c.beginPath(); c.moveTo(s * 0.05, -s * 0.38); c.quadraticCurveTo(s * 0.35, -s * 0.25, s * 0.28, s * 0.02); c.quadraticCurveTo(s * 0.25, -s * 0.18, s * 0.05, -s * 0.16); c.fill(); };

// ---------------------------------------------------------------- the stage: purple night, sweeping spotlights, a crowd of silhouettes (no faces)
function stage(ctx, t, { hue = 0, crowd = 1, beams = 1 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, ['#1B0B3A', '#0B1F3A', '#2A0B24'][hue]); g.addColorStop(0.6, ['#3C1670', '#123E6A', '#5A1240'][hue]); g.addColorStop(1, '#0A0614');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = M.hash01(i, 11) * W, y = M.hash01(i, 12) * 900, a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; ctx.fillRect(x, y, 3, 3); }
  if (beams > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [[120, PINK, 0], [540, CYAN, 1.7], [960, GOLD, 3.1], [330, '#9B6BFF', 4.4], [750, PINK, 5.6]].forEach(([x, col, ph]) => {
      const a = Math.sin(t * 0.9 + ph) * 0.45, len = 1700;
      ctx.save(); ctx.translate(x, 1480); ctx.rotate(Math.PI + a); const bg = ctx.createLinearGradient(0, 0, 0, len); bg.addColorStop(0, col); bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.22 * beams; ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-150, len); ctx.lineTo(150, len); ctx.lineTo(18, 0); ctx.fill(); ctx.restore(); });
    ctx.restore(); }
  // stage floor
  ctx.fillStyle = ST.lit(ctx, '#2B2140', 0, 1450, 0, 1600); ctx.beginPath(); ctx.moveTo(0, 1480); ctx.lineTo(W, 1480); ctx.lineTo(W, 1600); ctx.lineTo(0, 1600); ctx.fill();
  ctx.fillStyle = PINK; ctx.fillRect(0, 1478, W, 6);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(t * 6 + i)})`; ctx.beginPath(); ctx.arc(60 + i * 120, 1530, 9, 0, M.TAU); ctx.fill(); }
  if (crowd > 0) { ctx.fillStyle = '#07040F';
    for (let row = 0; row < 2; row++) for (let i = 0; i < 13; i++) {
      const x = i * 90 + (row ? 45 : 0) - 20 + M.hash01(i, 20 + row) * 20, bob = Math.abs(Math.sin(t * 4 + i * 1.3 + row)) * 18 * crowd, y = 1700 + row * 110 - bob;
      ctx.beginPath(); ctx.arc(x, y, 36, 0, M.TAU); ctx.fill(); rrect(ctx, x - 58, y + 30, 116, 260, 50); ctx.fill();
      if (M.hash01(i, 30 + row) > 0.55) { ctx.save(); ctx.translate(x + 30, y + 40); ctx.rotate(-0.4 + Math.sin(t * 5 + i) * 0.25); rrect(ctx, -12, -150, 24, 160, 12); ctx.fill(); ctx.restore(); }
    } }
}
// the name in lights, like a marquee (only letters, no logo)
function marquee(ctx, t, txt, x, y, k, { size = 220 } = {}) {
  pop(ctx, k, x, y, () => {
    ctx.font = font(size, 400, 'Anton'); const w = ctx.measureText(txt).width + 120, h = size * 1.25;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -w / 2 + 12, -h / 2 + 16, w, h, 34); ctx.fill();
    ctx.fillStyle = ST.lit(ctx, '#2A1150', -w / 2, -h / 2, w / 2, h / 2); rrect(ctx, -w / 2, -h / 2, w, h, 34); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 10; ctx.stroke();
    const n = Math.floor((w + h) * 2 / 46); for (let i = 0; i < n; i++) {                                     // chasing bulbs around the frame
      const p = (i / n) * 2 * (w + h); let bx, by; if (p < w) { bx = -w / 2 + p; by = -h / 2; } else if (p < w + h) { bx = w / 2; by = -h / 2 + p - w; } else if (p < 2 * w + h) { bx = w / 2 - (p - w - h); by = h / 2; } else { bx = -w / 2; by = h / 2 - (p - 2 * w - h); }
      const on = (i + Math.floor(t * 10)) % 3 === 0; ctx.fillStyle = on ? '#FFF6C8' : '#8A6A20'; ctx.beginPath(); ctx.arc(bx, by, on ? 10 : 7, 0, M.TAU); ctx.fill(); }
    ctx.textAlign = 'center'; ctx.shadowColor = PINK; ctx.shadowBlur = 30 + 10 * Math.sin(t * 8); ctx.fillStyle = '#FFFFFF'; ctx.fillText(txt, 0, size * 0.36); ctx.shadowBlur = 0;
  });
}
// a generic ID card: grey silhouette (no face) + name lines that type in
function idCard(ctx, t, k, { l1 = '', l2 = '', p1 = 0, p2 = 0 } = {}) {
  pop(ctx, k, 540, 1040, () => { ctx.rotate(-0.03);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -430 + 14, -270 + 18, 860, 540, 40); ctx.fill();
    ctx.fillStyle = ST.lit(ctx, '#F3EEDF', -430, -270, 430, 270, { k: 0.5 }); rrect(ctx, -430, -270, 860, 540, 40); ctx.fill();
    ctx.fillStyle = '#2F6FE0'; ctx.beginPath(); ctx.roundRect(-430, -270, 860, 90, [40, 40, 0, 0]); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(44, 900, 'Heavy'); ctx.textAlign = 'left'; ctx.fillText('DOCUMENTO', -390, -210);
    ctx.fillStyle = '#C9CED9'; rrect(ctx, -390, -150, 250, 320, 20); ctx.fill();                               // photo box: silhouette only
    ctx.fillStyle = '#8E95A6'; ctx.beginPath(); ctx.arc(-265, -50, 62, 0, M.TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-265, 120, 110, 90, 0, Math.PI, 0); ctx.fill();
    qmark(ctx, -265, -20, t, 1, 110);
    ctx.fillStyle = '#7A7F8C'; ctx.font = font(30, 800, 'UI'); ctx.fillText('NOMBRE', -100, -110);
    const type = (s, p) => s.slice(0, Math.round(s.length * clamp(p)));
    ctx.fillStyle = INK; ctx.font = font(52, 900, 'Heavy'); ctx.fillText(type(l1, p1), -100, -40); ctx.fillText(type(l2, p2), -100, 40);
    ctx.fillStyle = '#D9D3C2'; for (let i = 0; i < 3; i++) rrect(ctx, -100, 90 + i * 40, 380 - i * 90, 18, 9), ctx.fill();
  });
}
// a name tag that hands its first syllable to the row of tiles
function tag(ctx, t, name, who, x, y, k, hl, col) {
  pop(ctx, k, x, y, () => { ctx.rotate(Math.sin(t * 2 + x) * 0.03);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -150 + 8, -95 + 12, 300, 190, 26); ctx.fill();
    ctx.fillStyle = col; rrect(ctx, -150, -95, 300, 190, 26); ctx.fill(); ctx.fillStyle = '#fff'; rrect(ctx, -136, -40, 272, 120, 16); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(34, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(who, 0, -55);
    let sz = 62; ctx.font = font(sz, 900, 'Heavy'); while (ctx.measureText(name).width > 250) { sz -= 2; ctx.font = font(sz, 900, 'Heavy'); }
    const a = name.slice(0, 2), rest = name.slice(2), wa = ctx.measureText(a).width, wr = ctx.measureText(rest).width, x0 = -(wa + wr) / 2;
    ctx.textAlign = 'left'; if (hl > 0) { ctx.fillStyle = `rgba(255,201,74,${hl})`; rrect(ctx, x0 - 8, 0, wa + 16, sz * 0.95, 10); ctx.fill(); }
    ctx.fillStyle = INK; ctx.fillText(a, x0, sz * 0.75 + 4); ctx.fillStyle = '#6A6F7C'; ctx.fillText(rest, x0 + wa, sz * 0.75 + 4);
  });
}
function tile(ctx, t, txt, x, y, k, col) {
  ST.sticker(ctx, x, y, 210, (c, s) => { c.fillStyle = ST.lit(c, col, -s / 2, -s / 2, s / 2, s / 2); rrect(c, -s * 0.45, -s * 0.45, s * 0.9, s * 0.9, 30); c.fill();
    c.fillStyle = '#fff'; c.font = font(s * 0.55, 400, 'Anton'); c.textAlign = 'center'; c.fillText(txt, 0, s * 0.2); }, { k, rot: Math.sin(t * 3 + x) * 0.05, outline: 8, border: 12 });
}
function globe(ctx, t, x, y, r, k) {
  pop(ctx, k, x, y, () => {
    for (let i = 0; i < 3; i++) { const p = ((t * 0.7 + i / 3) % 1); ctx.strokeStyle = `rgba(54,214,255,${0.6 * (1 - p)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r * (1.05 + p * 0.6), 0, M.TAU); ctx.stroke(); }
    ctx.fillStyle = ST.radialLit(ctx, '#2F7FE0', 0, 0, r); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.clip(); ctx.fillStyle = '#4FBF63';
    const off = (t * 60) % (r * 4);
    for (let j = -1; j < 2; j++) { const ox = -r * 2 + off + j * r * 4;
      [[0.2, -0.45, 0.35, 0.25], [0.45, 0.25, 0.22, 0.45], [1.3, -0.4, 0.55, 0.3], [1.45, 0.25, 0.3, 0.3], [2.4, -0.2, 0.45, 0.35], [3.2, 0.5, 0.25, 0.2]]
        .forEach(([cx, cy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(ox + cx * r, cy * r, rx * r, ry * r, 0.3, 0, M.TAU); ctx.fill(); }); }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r, 0, M.TAU); ctx.stroke();
  });
}
function pitch(ctx, t) {   // football pitch seen from the stands, at sunset
  CT.sky(ctx, W, H, { hour: 0.72, t, seed: 4 });
  ctx.fillStyle = '#2E2340'; for (let i = 0; i < 4; i++) { ctx.fillRect(80 + i * 290, 600, 14, 420); ctx.fillStyle = '#FFF6C8'; rrect(ctx, 50 + i * 290, 580, 74, 40, 8); ctx.fill(); ctx.fillStyle = '#2E2340'; }
  ctx.fillStyle = '#3B2E55'; ctx.fillRect(0, 900, W, 160);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#3FA34D' : '#4BB55A'; ctx.beginPath(); const y0 = 1040 + i * 98, y1 = y0 + 98; ctx.moveTo(-200 - i * 40, y1); ctx.lineTo(W + 200 + i * 40, y1); ctx.lineTo(W + 160 + i * 40, y0); ctx.lineTo(-160 - i * 40, y0); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 1380); ctx.lineTo(W, 1380); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(540, 1380, 260, 90, 0, 0, M.TAU); ctx.stroke();
  // goal on the left
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, 1300); ctx.lineTo(60, 1080); ctx.lineTo(360, 1080); ctx.lineTo(360, 1300); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 30, 1080); ctx.lineTo(80 + i * 30, 1300); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, 1100 + i * 20); ctx.lineTo(360, 1100 + i * 20); ctx.stroke(); }
}


function txt(ctx, s, x, y, size, color = '#fff') { ctx.save(); ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#100A20'; ctx.lineWidth = size * 0.2; ctx.strokeText(s, x, y); ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore(); }
function marker(ctx, s, x, y, size, bg = PINK, fg = '#fff', rot = -0.03) { ctx.save(); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(s).width, p = size * 0.3; ctx.translate(x, y - size * 0.35); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-w / 2 - p + 10, -size * 0.62 + 12, w + 2 * p, size * 1.2); ctx.fillStyle = bg; ctx.fillRect(-w / 2 - p, -size * 0.62, w + 2 * p, size * 1.2); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(s, 0, size * 0.36); ctx.restore(); }

function pegatina(ctx, w, h, tt) {   // sticker cover: flat pink with stripes, punch word, family tiles, house + mic stickers
  ctx.fillStyle = PINK; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 70; for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240, 0); ctx.lineTo(i * 240 - 900, h); ctx.stroke(); }
}
function bigWord(ctx, s, x, y, size, fill = '#fff', stroke = INK, rot = -0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillText(s, 14, 18); ctx.strokeStyle = stroke; ctx.lineWidth = size * 0.16; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); }
M.film({ fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')], samples: 1, draw(ctx, u, t) {
  const v = Math.min(3, Math.floor(t)), tt = 2.2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (v === 3) {
    if (P) { pegatina(ctx, W, H, tt);
      bigWord(ctx, '¿POR QUÉ SE LLAMA', 540, 300, 100, GOLD);
      bigWord(ctx, 'MALUMA?', 540, 600, 250);
      [['MA', '#FF4FA3'], ['LU', '#2F6FE0'], ['MA', '#9B4BE0']].forEach(([x, c], i) => tile(ctx, 0, x, 250 + i * 290, 930 + (i === 1 ? -30 : 0), 1.3, c));
      ST.sticker(ctx, 300, 1420, 460, houseArt, { rot: -0.08 });
      ST.sticker(ctx, 800, 1440, 420, micArt, { rot: 0.14 });
      marker(ctx, 'NO ES SU NOMBRE REAL', 540, 1800, 64, GOLD, INK, -0.03);
    } else { ctx.save(); ctx.scale(W / 1280, H / 720); pegatina(ctx, 1280, 720, tt);
      bigWord(ctx, '¿POR QUÉ SE LLAMA', 450, 130, 64, GOLD); bigWord(ctx, 'MALUMA?', 450, 330, 190);
      [['MA', '#FF4FA3'], ['LU', '#2F6FE0'], ['MA', '#9B4BE0']].forEach(([x, c], i) => tile(ctx, 0, x, 200 + i * 230, 520, 1.0, c));
      ST.sticker(ctx, 1070, 400, 380, micArt, { rot: 0.14 }); ctx.restore(); }
  } else if (P) {
    stage(ctx, tt, { hue: v, beams: 1, crowd: 1 });
    if (v === 0) { txt(ctx, '¿POR QUÉ SE LLAMA', 540, 330, 88); marquee(ctx, tt, 'MALUMA', 540, 640, 1, { size: 200 }); ST.sticker(ctx, 540, 1180, 420, micArt, { rot: -0.1 }); marker(ctx, 'NO ES SU NOMBRE REAL', 540, 1560, 62, GOLD, INK); }
    if (v === 1) { txt(ctx, '¿DE DÓNDE SALE', 540, 330, 92); marker(ctx, 'MALUMA?', 540, 510, 130);
      UI.quiz(ctx, 10, { a: 'UN APODO', b: 'SU FAMILIA', t0: 0, y: 1020, iconA: (c, s) => bubbleArt(c, s), iconB: (c, s) => houseArt(c, s) }); txt(ctx, 'ESCRIBE A O B', 540, 1520, 80, GOLD); }
    if (v === 2) { txt(ctx, 'SU FAMILIA', 540, 330, 100); marker(ctx, 'EN UNA PALABRA', 540, 510, 100); [['MA', PINK], ['LU', '#2F6FE0'], ['MA', '#9B4BE0']].forEach(([s, c], i) => tile(ctx, tt, s, 270 + i * 270, 900, 1.25, c)); ST.sticker(ctx, 540, 1350, 380, houseArt, {}); }
  } else {
    ctx.save(); ctx.scale(W / 1280, H / 720);
    ctx.save(); ctx.translate(0, 620 - 1480 * 1280 / 1080); ctx.scale(1280 / 1080, 1280 / 1080); stage(ctx, tt, { hue: v, beams: 1, crowd: 1 }); ctx.restore();
    ctx.fillStyle = 'rgba(10,6,30,0.25)'; ctx.fillRect(0, 0, 1280, 720);
    if (v === 0) { marquee(ctx, tt, 'MALUMA', 470, 300, 0.95, { size: 170 }); txt(ctx, 'NO ES SU NOMBRE REAL', 470, 560, 54, GOLD); ST.sticker(ctx, 1060, 380, 380, micArt, { rot: 0.12 }); }
    if (v === 1) { ctx.save(); ctx.translate(-265, -54); ctx.scale(0.62, 0.62); UI.quiz(ctx, 10, { a: 'UN APODO', b: 'SU FAMILIA', t0: 0, y: 700, iconA: (c, s) => bubbleArt(c, s), iconB: (c, s) => houseArt(c, s) }); ctx.restore(); txt(ctx, '¿DE DÓNDE SALE', 960, 230, 66); marker(ctx, 'MALUMA?', 960, 370, 80); txt(ctx, 'A O B', 960, 520, 80, GOLD); }
    if (v === 2) { txt(ctx, 'SU FAMILIA EN UNA PALABRA', 640, 140, 62); [['MA', PINK], ['LU', '#2F6FE0'], ['MA', '#9B4BE0']].forEach(([s, c], i) => tile(ctx, tt, s, 400 + i * 240, 400, 1.1, c)); }
    ctx.restore();
  }
  ST.grade(ctx, W, H, 0, { grain: 0.03 });
} });
