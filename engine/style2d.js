// style2d.js — the channel's "light pass" for drawn (2D) films (2026-12-07, user: "que los dibujos animados sean cada vez mejores").
// One consistent light from the TOP-LEFT for every drawing: gradient fills (lit side lighter, far side darker), a soft rim,
// soft contact shadows under objects, and a final grade over the frame (vignette + fine grain). Pure functions of their arguments.
//   import * as ST from './lib/style2d.js';
//   ST.lit(ctx, base, x0, y0, x1, y1, { k })     → a CanvasGradient for fillStyle: base lightened at (x0,y0), darkened at (x1,y1)
//   ST.contact(ctx, x, y, w, { a })               → soft oval shadow on the floor under an object of width w
//   ST.grade(ctx, W, H, t, { vignette, grain })   → call LAST in draw(), before captions/watermark
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export function shadeHex(hex, f) {                               // f > 0 lightens towards white, f < 0 darkens towards black
  const n = parseInt(hex.replace('#', ''), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (c) => Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}
export function lit(ctx, base, x0, y0, x1, y1, { k = 1 } = {}) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, shadeHex(base, 0.22 * k)); g.addColorStop(0.45, base); g.addColorStop(1, shadeHex(base, -0.22 * k));
  return g;
}
export function radialLit(ctx, base, cx, cy, r, { k = 1 } = {}) {   // round shapes (heads, knees, balls): hot spot up-left
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.05, cx, cy, r * 1.05);
  g.addColorStop(0, shadeHex(base, 0.25 * k)); g.addColorStop(0.55, base); g.addColorStop(1, shadeHex(base, -0.2 * k));
  return g;
}
export function contact(ctx, x, y, w, { a = 0.35 } = {}) {
  ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, w / 2); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.translate(x, y); ctx.scale(1, 0.22); ctx.translate(-x, -y); ctx.beginPath(); ctx.arc(x, y, w / 2, 0, 6.283); ctx.fill(); ctx.restore();
}
let GRAIN = null;
function grainTile() {
  if (GRAIN) return GRAIN; const c = (typeof OffscreenCanvas !== 'undefined') ? new OffscreenCanvas(256, 256) : Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
  const x = c.getContext('2d'), d = x.createImageData(256, 256); let s = 1234567;
  for (let i = 0; i < d.data.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = (s >> 16) & 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0); GRAIN = c; return c;
}
export function grade(ctx, W, H, t = 0, { vignette = 0.38, grain = 0.045 } = {}) {
  ctx.save();
  const v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.35, W / 2, H * 0.45, Math.hypot(W, H) * 0.62);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${vignette})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (grain > 0) { ctx.globalAlpha = grain; ctx.globalCompositeOperation = 'overlay'; const tile = grainTile(), ox = Math.floor((t * 97) % 256), oy = Math.floor((t * 61) % 256);
    ctx.translate(-ox, -oy); ctx.fillStyle = ctx.createPattern(tile, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); }
  ctx.restore();
}

// ---------------------------------------------------------------- sticker look (2026-12-09, user's reference Reel)
// ST.sticker(ctx, x, y, size, (c, s) => { ...draw centred at 0,0 in a box of size s... }, { outline, border, rot, k, shadow })
//   draws ANY drawing as a die-cut sticker: thick dark outline hugging its silhouette + white paper border + drop shadow.
//   Works by drawing once to an offscreen canvas, then stamping tinted copies of the silhouette in a ring (dilation).
const _cv = (w, h) => (typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h }));
let ART = null, TINT = null;
function _tinted(src, color) {
  if (!TINT || TINT.width !== src.width || TINT.height !== src.height) TINT = _cv(src.width, src.height);
  const x = TINT.getContext('2d'); x.globalCompositeOperation = 'copy'; x.drawImage(src, 0, 0);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, TINT.width, TINT.height); x.globalCompositeOperation = 'source-over';
  return TINT;
}
// Secondary animation (2026-12-12, MEJORAS paso 4): pop = seconds since the sticker appeared → squash & stretch on landing
// (wide-short, then tall-thin, settling in ~0.6 s); breathe = the clock t → a slow idle breath. Both scale from the bottom
// edge of the art box, so the sticker stays "standing" on its base.
export function squash(pop = null, breathe = null) {
  let sx = 1, sy = 1;
  if (pop != null && pop >= 0 && pop < 1.2) { const d = 0.22 * Math.exp(-6 * pop) * Math.cos(16 * pop); sx += d; sy -= d; }
  if (breathe != null) { const b = Math.sin(breathe * 2.4); sy += 0.022 * b; sx -= 0.011 * b; }
  return [sx, sy];
}
export function sticker(ctx, x, y, size, draw, { outline = 9, border = 16, ink = '#14121C', paper = '#FFFFFF', shadow = 0.35, rot = 0, k = 1, pop = null, breathe = null } = {}) {
  if (k <= 0.001) return;
  const pad = outline + border + 12, S = Math.ceil(size * 1.3 + pad * 2);
  if (!ART || ART.width < S) ART = _cv(S, S);
  const a = ART.getContext('2d'); a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, ART.width, ART.height);
  a.save(); a.translate(ART.width / 2, ART.width / 2); draw(a, size); a.restore();
  const o = -ART.width / 2;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4);
  if (pop != null || breathe != null) { const [sx, sy] = squash(pop, breathe), b = size * 0.5; ctx.translate(0, b); ctx.scale(sx, sy); ctx.translate(0, -b); }
  const ring = (img, r, n = 20) => { for (let i = 0; i < n; i++) { const an = (i / n) * 6.283; ctx.drawImage(img, o + Math.cos(an) * r, o + Math.sin(an) * r); } };
  if (shadow > 0) { ctx.save(); ctx.globalAlpha *= shadow; ring(_tinted(ART, '#000'), outline + border, 12); ctx.restore(); ctx.save(); ctx.translate(10, 16); ctx.globalAlpha *= shadow; ring(_tinted(ART, '#000'), outline + border, 12); ctx.restore(); }
  ring(_tinted(ART, paper), outline + border);
  ring(_tinted(ART, ink), outline, 16);
  ctx.drawImage(ART, o, o);
  ctx.restore();
}
