// stickers2d.js — the common sticker drawings of the channel (STICKER style, chosen by the user on 2026-12-09), so each
// film.js stops copying them. Every art is a function (c, s, opts?) that draws centred at (0, 0) inside a box of size s,
// ready for ST.sticker(ctx, x, y, size, art, {...}), which adds the white die-cut border, ink outline and shadow.
//   import * as SK from './lib/stickers2d.js';
//   ST.sticker(ctx, 540, 900, 300, SK.save);                       // bookmark "guárdalo"
//   ST.sticker(ctx, 540, 900, 300, (c, s) => SK.glass(c, s, { c: '#F6E27A', a: 0.9 }, { t, level: 0.7 }));
//   ST.sticker(ctx, 540, 900, 300, (c, s) => SK.stopwatch(c, s, { p: 0.4, label: '20' }));
// Arts: glass, warn, cross, save, share, stairs, stopwatch, vest, bar, shoe, medal, flag, check, xmark.
// Added 2026-12-11 (MEJORAS paso 2c). Gradients through ST.lit / ST.radialLit so nothing is flat.
import { lit, radialLit } from './style2d.js';
import { font, rrect, TAU } from './motion.js';
const INK = '#14121C';

// glass with a liquid of colour liq = { c, a }; level 0..1; t wobbles the surface and moves the bubbles
export function glass(c, s, liq = { c: '#BFE6FF', a: 0.6 }, { level = 0.7, t = 0 } = {}) {
  const w0 = s * 0.5, w1 = s * 0.38, h = s * 0.8, top = -h / 2, bot = h / 2;
  const path = () => { c.beginPath(); c.moveTo(-w0 / 2, top); c.lineTo(w0 / 2, top); c.lineTo(w1 / 2, bot); c.lineTo(-w1 / 2, bot); c.closePath(); };
  c.fillStyle = 'rgba(235,245,255,0.55)'; path(); c.fill();
  c.save(); path(); c.clip(); const ly = bot - h * level, wob = Math.sin(t * 4) * 6;
  c.globalAlpha = liq.a; c.fillStyle = lit(c, liq.c, -w0 / 2, ly, w0 / 2, bot, { k: 0.5 });
  c.beginPath(); c.moveTo(-w0, ly + wob); c.quadraticCurveTo(0, ly - wob, w0, ly + wob); c.lineTo(w0, bot + 10); c.lineTo(-w0, bot + 10); c.fill(); c.globalAlpha = 1;
  c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const by = bot - ((t * 40 + i * 37) % Math.max(1, h * level)); c.beginPath(); c.arc(-w1 * 0.2 + i * 12, by, 5, 0, TAU); c.fill(); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.moveTo(-w0 / 2 + 14, top + 16); c.lineTo(-w0 / 2 + 30, top + 16); c.lineTo(-w1 / 2 + 26, bot - 20); c.lineTo(-w1 / 2 + 12, bot - 20); c.fill();
  c.strokeStyle = '#9FB4CC'; c.lineWidth = 6; path(); c.stroke();
}
// warning triangle "!"
export function warn(c, s) {
  c.fillStyle = lit(c, '#FFD23F', 0, -s * 0.4, 0, s * 0.4); c.beginPath(); c.moveTo(0, -s * 0.42); c.lineTo(s * 0.45, s * 0.36); c.lineTo(-s * 0.45, s * 0.36); c.closePath(); c.fill();
  c.fillStyle = INK; c.font = font(s * 0.5, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('!', 0, s * 0.28);
}
// medical cross (white tile, red cross)
export function cross(c, s) {
  c.fillStyle = lit(c, '#FFFFFF', 0, -s * 0.4, 0, s * 0.4, { k: 0.4 }); rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.16); c.fill();
  c.fillStyle = lit(c, '#E63B2E', 0, -s * 0.3, 0, s * 0.3); rrect(c, -s * 0.1, -s * 0.3, s * 0.2, s * 0.6, 8); c.fill(); rrect(c, -s * 0.3, -s * 0.1, s * 0.6, s * 0.2, 8); c.fill();
}
// bookmark ("guárdalo")
export function save(c, s, { col = '#FFC94A' } = {}) {
  c.fillStyle = lit(c, col, -s * 0.3, -s * 0.4, s * 0.3, s * 0.4); c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.3, -s * 0.42); c.lineTo(s * 0.3, s * 0.42); c.lineTo(0, s * 0.2); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.fill();
}
// share arrow on a blue tile ("mándaselo")
export function share(c, s, { col = '#2F6FE0' } = {}) {
  c.save(); c.fillStyle = lit(c, col, -s * 0.4, -s * 0.4, s * 0.4, s * 0.4); rrect(c, -s * 0.4, -s * 0.4, s * 0.8, s * 0.8, s * 0.2); c.fill();
  c.scale(s / 300, s / 300); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-90, 75); c.quadraticCurveTo(-75, -45, 45, -45); c.lineTo(45, -105); c.lineTo(135, 0); c.lineTo(45, 105); c.lineTo(45, 36); c.quadraticCurveTo(-36, 24, -90, 75); c.fill(); c.restore();
}
// four steps
export function stairs(c, s) {
  c.fillStyle = lit(c, '#C9CED9', -s / 2, -s / 2, s / 2, s / 2); c.beginPath(); c.moveTo(-s * 0.42, s * 0.4);
  for (let i = 0; i < 4; i++) { c.lineTo(-s * 0.42 + i * s * 0.21, s * 0.4 - (i + 1) * s * 0.2); c.lineTo(-s * 0.42 + (i + 1) * s * 0.21, s * 0.4 - (i + 1) * s * 0.2); } c.lineTo(s * 0.42, s * 0.4); c.closePath(); c.fill();
}
// stopwatch: p 0..1 fills the dial, label in the middle
export function stopwatch(c, s, { p = 0, label = '', col = '#FF5A66' } = {}) {
  const r = s * 0.36, cy = s * 0.06;
  c.fillStyle = lit(c, '#8A94A6', 0, -s * 0.48, 0, -s * 0.36); rrect(c, -s * 0.08, -s * 0.48, s * 0.16, s * 0.1, 6); c.fill();
  c.save(); c.translate(s * 0.27, cy - r * 0.86); c.rotate(0.7); rrect(c, -s * 0.05, -s * 0.04, s * 0.1, s * 0.08, 4); c.fill(); c.restore();
  c.fillStyle = radialLit(c, '#F4F6FA', 0, cy, r); c.beginPath(); c.arc(0, cy, r, 0, TAU); c.fill();
  c.strokeStyle = '#3A4256'; c.lineWidth = s * 0.05; c.stroke();
  if (p > 0) { c.fillStyle = col; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(0, cy); c.arc(0, cy, r * 0.86, -Math.PI / 2, -Math.PI / 2 + p * TAU); c.closePath(); c.fill(); c.globalAlpha = 1; }
  c.strokeStyle = INK; c.lineWidth = s * 0.035; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, cy); const a = -Math.PI / 2 + p * TAU; c.lineTo(Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75); c.stroke();
  if (label) { c.font = font(s * 0.2, 900, 'Heavy'); c.textAlign = 'center'; c.lineWidth = s * 0.03; c.strokeStyle = '#fff'; c.strokeText(label, 0, cy + s * 0.2); c.fillStyle = INK; c.fillText(label, 0, cy + s * 0.2); }
}
// weighted vest with pockets and a kg tag
export function vest(c, s, { label = '9 KG', col = '#3D4A2E' } = {}) {
  const w = s * 0.62, h = s * 0.8;
  c.fillStyle = lit(c, col, -w / 2, -h / 2, w / 2, h / 2, { k: 0.8 }); c.beginPath();
  c.moveTo(-w / 2, -h / 2 + s * 0.06); c.lineTo(-w * 0.18, -h / 2); c.quadraticCurveTo(0, -h / 2 + s * 0.16, w * 0.18, -h / 2); c.lineTo(w / 2, -h / 2 + s * 0.06);
  c.lineTo(w / 2, h / 2 - s * 0.04); c.quadraticCurveTo(0, h / 2 + s * 0.04, -w / 2, h / 2 - s * 0.04); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.22)'; [-1, 1].forEach((d) => { rrect(c, d * w * 0.25 - w * 0.16, -s * 0.04, w * 0.32, s * 0.2, 8); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 3; i++) c.fillRect(-w / 2 + s * 0.04, -h * 0.2 + i * s * 0.06, w - s * 0.08, s * 0.018);
  c.font = font(s * 0.1, 900, 'Heavy'); const tw = Math.max(s * 0.34, c.measureText(label).width + s * 0.08);
  c.fillStyle = lit(c, '#FFC94A', 0, h * 0.2, 0, h * 0.42); rrect(c, -tw / 2, h * 0.2, tw, s * 0.14, 10); c.fill();
  c.fillStyle = INK; c.textAlign = 'center'; c.fillText(label, 0, h * 0.2 + s * 0.105);
}
// pull-up bar on two posts
export function bar(c, s) {
  c.lineCap = 'round'; c.strokeStyle = '#5E687A'; c.lineWidth = s * 0.08; c.beginPath(); c.moveTo(-s * 0.36, s * 0.42); c.lineTo(-s * 0.36, -s * 0.3); c.moveTo(s * 0.36, s * 0.42); c.lineTo(s * 0.36, -s * 0.3); c.stroke();
  c.strokeStyle = lit(c, '#C9D2E0', 0, -s * 0.36, 0, -s * 0.24); c.lineWidth = s * 0.07; c.beginPath(); c.moveTo(-s * 0.44, -s * 0.3); c.lineTo(s * 0.44, -s * 0.3); c.stroke();
}
// running shoe, facing right
export function shoe(c, s, { col = '#FF5A66' } = {}) {
  c.fillStyle = lit(c, col, 0, -s * 0.2, 0, s * 0.1); c.beginPath(); c.moveTo(-s * 0.42, s * 0.12); c.lineTo(-s * 0.4, -s * 0.16); c.quadraticCurveTo(-s * 0.2, -s * 0.22, -s * 0.06, -s * 0.12);
  c.quadraticCurveTo(s * 0.2, -s * 0.02, s * 0.4, s * 0.02); c.quadraticCurveTo(s * 0.48, s * 0.1, s * 0.42, s * 0.14); c.closePath(); c.fill();
  c.fillStyle = '#F4F4F4'; rrect(c, -s * 0.44, s * 0.1, s * 0.9, s * 0.1, s * 0.05); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = s * 0.025; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-s * 0.16 + i * s * 0.08, -s * 0.13 + i * s * 0.03); c.lineTo(-s * 0.08 + i * s * 0.08, -s * 0.06 + i * s * 0.03); c.stroke(); }
}
// medal with ribbon and a short label
export function medal(c, s, { label = '1' } = {}) {
  c.fillStyle = '#2F6FE0'; c.beginPath(); c.moveTo(-s * 0.22, -s * 0.46); c.lineTo(-s * 0.04, -s * 0.46); c.lineTo(s * 0.06, -s * 0.06); c.lineTo(-s * 0.1, -s * 0.06); c.closePath(); c.fill();
  c.fillStyle = '#E63B2E'; c.beginPath(); c.moveTo(s * 0.22, -s * 0.46); c.lineTo(s * 0.04, -s * 0.46); c.lineTo(-s * 0.06, -s * 0.06); c.lineTo(s * 0.1, -s * 0.06); c.closePath(); c.fill();
  c.fillStyle = radialLit(c, '#FFC94A', 0, s * 0.14, s * 0.26); c.beginPath(); c.arc(0, s * 0.14, s * 0.26, 0, TAU); c.fill();
  c.strokeStyle = '#B8862A'; c.lineWidth = s * 0.03; c.beginPath(); c.arc(0, s * 0.14, s * 0.2, 0, TAU); c.stroke();
  c.fillStyle = '#7A5410'; c.font = font(s * 0.2, 900, 'Heavy'); c.textAlign = 'center'; c.fillText(label, 0, s * 0.21);
}
// a small flag on a pole (finish line / goal)
export function flag(c, s, { col = '#FFFFFF' } = {}) {
  c.strokeStyle = '#5E687A'; c.lineWidth = s * 0.05; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s * 0.28, s * 0.44); c.lineTo(-s * 0.28, -s * 0.42); c.stroke();
  const q = s * 0.11; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? INK : col; c.fillRect(-s * 0.26 + i * q, -s * 0.4 + j * q, q, q); }
}
// big ✓ / ✗ discs
export function check(c, s) { c.fillStyle = radialLit(c, '#3BE37A', 0, 0, s * 0.42); c.beginPath(); c.arc(0, 0, s * 0.42, 0, TAU); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = s * 0.1; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-s * 0.2, 0); c.lineTo(-s * 0.05, s * 0.15); c.lineTo(s * 0.22, -s * 0.15); c.stroke(); }
export function xmark(c, s) { c.fillStyle = radialLit(c, '#FF5A66', 0, 0, s * 0.42); c.beginPath(); c.arc(0, 0, s * 0.42, 0, TAU); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = s * 0.1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s * 0.17, -s * 0.17); c.lineTo(s * 0.17, s * 0.17); c.moveTo(s * 0.17, -s * 0.17); c.lineTo(-s * 0.17, s * 0.17); c.stroke(); }
