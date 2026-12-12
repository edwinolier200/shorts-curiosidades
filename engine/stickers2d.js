// stickers2d.js — the common sticker drawings of the channel (STICKER style, chosen by the user on 2026-12-09), so each
// film.js stops copying them. Every art is a function (c, s, opts?) that draws centred at (0, 0) inside a box of size s,
// ready for ST.sticker(ctx, x, y, size, art, {...}), which adds the white die-cut border, ink outline and shadow.
//   import * as SK from './lib/stickers2d.js';
//   ST.sticker(ctx, 540, 900, 300, SK.save);                       // bookmark "guárdalo"
//   ST.sticker(ctx, 540, 900, 300, (c, s) => SK.glass(c, s, { c: '#F6E27A', a: 0.9 }, { t, level: 0.7 }));
//   ST.sticker(ctx, 540, 900, 300, (c, s) => SK.stopwatch(c, s, { p: 0.4, label: '20' }));
// Arts: glass, warn, cross, save, share, stairs, stopwatch, vest, bar, shoe, medal, flag, check, xmark; food kit (12-dic):
// milk, nuts, fish, tea, kiwi, moon.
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

// ---- food kit (2026-12-12, 028 "5 alimentos para dormir"): milk, nuts, fish, tea, kiwi, moon. Creamy whites (never #FFF:
// QA counts pure white as blown out).
// glass of warm milk with a wisp of steam (t moves the steam)
export function milk(c, s, { t = 0 } = {}) {
  glass(c, s, { c: '#F4EEDC', a: 1 }, { level: 0.78, t: 0 });
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = s * 0.03; c.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { c.beginPath(); const x0 = i * s * 0.1, y0 = -s * 0.44;
    for (let j = 0; j <= 10; j++) { const yy = y0 - j * s * 0.025, xx = x0 + Math.sin(j * 0.8 + t * 3 + i) * s * 0.03; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
}
// a small pile: two almonds + a walnut
export function nuts(c, s) {
  const almond = (x, y, r) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = lit(c, '#B9773E', 0, -s * 0.18, 0, s * 0.18);
    c.beginPath(); c.moveTo(0, -s * 0.2); c.quadraticCurveTo(s * 0.14, -s * 0.02, 0, s * 0.18); c.quadraticCurveTo(-s * 0.14, -s * 0.02, 0, -s * 0.2); c.fill();
    c.strokeStyle = 'rgba(80,40,10,0.35)'; c.lineWidth = s * 0.012; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * s * 0.03, -s * 0.12); c.lineTo(i * s * 0.035, s * 0.1); c.stroke(); } c.restore(); };
  almond(-s * 0.2, s * 0.06, -0.5); almond(s * 0.22, s * 0.1, 0.6);
  c.fillStyle = radialLit(c, '#A8743F', 0, -s * 0.06, s * 0.22); c.beginPath(); c.ellipse(0, -s * 0.06, s * 0.22, s * 0.2, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(70,35,10,0.5)'; c.lineWidth = s * 0.018; c.beginPath(); c.moveTo(0, -s * 0.26); c.lineTo(0, s * 0.14); c.stroke();
  for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * s * 0.04, -s * 0.18); c.quadraticCurveTo(d * s * 0.2, -s * 0.12, d * s * 0.06, -s * 0.04); c.quadraticCurveTo(d * s * 0.2, s * 0.02, d * s * 0.05, s * 0.08); c.stroke(); }
}
// a sardine-like oily fish (generic), facing right
export function fish(c, s, { col = '#5B86B8' } = {}) {
  c.fillStyle = lit(c, col, 0, -s * 0.16, 0, s * 0.16, { k: 0.9 });
  c.beginPath(); c.moveTo(s * 0.42, 0); c.quadraticCurveTo(s * 0.2, -s * 0.2, -s * 0.22, -s * 0.06); c.lineTo(-s * 0.42, -s * 0.18); c.lineTo(-s * 0.36, 0); c.lineTo(-s * 0.42, s * 0.18); c.lineTo(-s * 0.22, s * 0.06); c.quadraticCurveTo(s * 0.2, s * 0.2, s * 0.42, 0); c.fill();
  c.fillStyle = 'rgba(235,242,250,0.85)'; c.beginPath(); c.moveTo(s * 0.36, s * 0.04); c.quadraticCurveTo(s * 0.1, s * 0.16, -s * 0.2, s * 0.05); c.quadraticCurveTo(s * 0.1, s * 0.08, s * 0.36, s * 0.04); c.fill();
  c.fillStyle = '#F4EEDC'; c.beginPath(); c.arc(s * 0.27, -s * 0.03, s * 0.045, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(s * 0.28, -s * 0.03, s * 0.022, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(20,30,60,0.35)'; c.lineWidth = s * 0.015; c.beginPath(); c.arc(s * 0.16, 0, s * 0.1, -1, 1); c.stroke();
}
// a mug of chamomile with a small flower and steam
export function tea(c, s, { t = 0, col = '#3BA7F5' } = {}) {
  c.fillStyle = lit(c, col, -s * 0.3, -s * 0.2, s * 0.3, s * 0.3); rrect(c, -s * 0.28, -s * 0.18, s * 0.5, s * 0.5, s * 0.1); c.fill();
  c.strokeStyle = col; c.lineWidth = s * 0.06; c.beginPath(); c.arc(s * 0.24, s * 0.06, s * 0.1, -1.4, 1.4); c.stroke();
  c.fillStyle = '#D9A43A'; c.beginPath(); c.ellipse(-s * 0.03, -s * 0.16, s * 0.23, s * 0.05, 0, 0, TAU); c.fill();
  c.save(); c.translate(-s * 0.03, s * 0.08); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); c.fillStyle = '#F4EEDC'; c.beginPath(); c.ellipse(0, -s * 0.07, s * 0.03, s * 0.055, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#FFC94A'; c.beginPath(); c.arc(0, 0, s * 0.04, 0, TAU); c.fill(); c.restore();
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = s * 0.025; c.lineCap = 'round';
  for (let i = 0; i < 2; i++) { c.beginPath(); for (let j = 0; j <= 8; j++) { const yy = -s * 0.24 - j * s * 0.025, xx = -s * 0.1 + i * s * 0.14 + Math.sin(j * 0.9 + t * 3 + i * 2) * s * 0.025; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
}
// kiwi cut in half (green flesh, cream core, black seeds, fuzzy brown skin)
export function kiwi(c, s) {
  c.fillStyle = radialLit(c, '#8A6236', 0, 0, s * 0.44); c.beginPath(); c.ellipse(0, 0, s * 0.44, s * 0.4, 0, 0, TAU); c.fill();
  c.fillStyle = radialLit(c, '#7CC243', 0, 0, s * 0.39, { k: 0.6 }); c.beginPath(); c.ellipse(0, 0, s * 0.39, s * 0.355, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(220,245,180,0.35)'; c.lineWidth = s * 0.012; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; c.beginPath(); c.moveTo(Math.cos(a) * s * 0.12, Math.sin(a) * s * 0.11); c.lineTo(Math.cos(a) * s * 0.35, Math.sin(a) * s * 0.32); c.stroke(); }
  c.fillStyle = INK; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, r = s * (0.15 + 0.03 * (i % 2)); c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r * 0.92); c.rotate(a); c.beginPath(); c.ellipse(0, 0, s * 0.022, s * 0.011, 0, 0, TAU); c.fill(); c.restore(); }
  c.fillStyle = radialLit(c, '#F1EBC8', 0, 0, s * 0.11); c.beginPath(); c.ellipse(0, 0, s * 0.11, s * 0.09, 0, 0, TAU); c.fill();
}
// crescent moon with two stars
export function moon(c, s) {
  c.save(); c.fillStyle = radialLit(c, '#FFD36B', -s * 0.05, 0, s * 0.36); c.beginPath(); c.arc(0, 0, s * 0.36, 0, TAU); c.fill();
  c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(s * 0.18, -s * 0.12, s * 0.3, 0, TAU); c.fill(); c.restore();
  const star = (x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); };
  c.fillStyle = '#FFE9A8'; star(s * 0.3, -s * 0.3, s * 0.08); star(s * 0.36, s * 0.08, s * 0.05);
}
