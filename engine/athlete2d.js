// athlete2d.js — the "TÚ" character of the series "¿Aguantas la rutina de…?": a generic cartoon athlete (never a lookalike of
// any real person) drawn side-on with thick rounded limbs, so every exercise reads at a glance on a phone.
//   import * as A from './lib/athlete2d.js';
//   A.athlete(ctx, x, y, size, { pose: 'pushup'|'situp'|'dip'|'shrug'|'stand'|'squat'|'pullup', p: 0..1 (rep phase), effort: 0..1, face: 'ok'|'strain'|'dead' })
//   A.skyline(ctx, W, H, t)   sunset city backdrop      A.card(...)  A.scoreboard(...)  A.repPill(...)  A.mark(ctx,x,y,r,'ok'|'x',k)
const SK = '#E9A77E', SKD = '#C98660', SHIRT = '#3B7BEA', SHIRTD = '#2A5FC0', SHORTS = '#262A3A', SHOE = '#F4F4F4', HAIR = '#2B1D16';
const rad = (d) => (d * Math.PI) / 180;
function limb(ctx, x, y, a1, l1, a2, l2, w, col, colD) {   // two-segment limb from (x,y): angles in degrees (0 = right, 90 = down)
  const x1 = x + Math.cos(rad(a1)) * l1, y1 = y + Math.sin(rad(a1)) * l1, x2 = x1 + Math.cos(rad(a2)) * l2, y2 = y1 + Math.sin(rad(a2)) * l2;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = colD; ctx.lineWidth = w + 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  return [x2, y2, x1, y1];
}
function head(ctx, x, y, r, ang, face, effort) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rad(ang));
  ctx.fillStyle = SK; ctx.strokeStyle = SKD; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();                 // short hair
  ctx.fillStyle = SKD; ctx.beginPath(); ctx.ellipse(r * 0.85, r * 0.1, r * 0.18, r * 0.24, 0, 0, 6.283); ctx.fill();                       // nose (facing right)
  ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  if (face === 'strain' || effort > 0.6) { ctx.beginPath(); ctx.moveTo(r * 0.25, -r * 0.2); ctx.lineTo(r * 0.55, -r * 0.08); ctx.lineTo(r * 0.25, 0.02 * r); ctx.stroke(); }   // > squeezed eye
  else if (face === 'dead') { ctx.beginPath(); ctx.moveTo(r * 0.25, -r * 0.25); ctx.lineTo(r * 0.55, r * 0.05); ctx.moveTo(r * 0.55, -r * 0.25); ctx.lineTo(r * 0.25, r * 0.05); ctx.stroke(); }
  else { ctx.fillStyle = '#1A1210'; ctx.beginPath(); ctx.arc(r * 0.42, -r * 0.1, r * 0.11, 0, 6.283); ctx.fill(); }
  ctx.beginPath(); if (effort > 0.6 || face === 'strain') { ctx.moveTo(r * 0.3, r * 0.48); ctx.lineTo(r * 0.7, r * 0.42); } else { ctx.arc(r * 0.5, r * 0.32, r * 0.2, 0.2, 1.4); } ctx.stroke();
  if (effort > 0.3) { ctx.fillStyle = 'rgba(120,200,255,0.9)'; [[-0.2, -1.15, 0.16], [0.4, -1.2, 0.12]].forEach(([dx, dy, s]) => { ctx.beginPath(); ctx.ellipse(r * dx, r * dy, r * s * 0.7, r * s, 0, 0, 6.283); ctx.fill(); }); }   // sweat
  ctx.restore();
}
function torso(ctx, hx, hy, sx, sy, w) {                    // hip -> shoulder capsule (shirt) with shorts at the hip
  ctx.lineCap = 'round'; ctx.strokeStyle = SHIRTD; ctx.lineWidth = w + 6; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(sx, sy); ctx.stroke();
  ctx.strokeStyle = SHIRT; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(sx, sy); ctx.stroke();
  ctx.fillStyle = SHORTS; ctx.beginPath(); ctx.arc(hx, hy, w * 0.55, 0, 6.283); ctx.fill();
}
const shoe = (ctx, x, y, ang = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rad(ang)); ctx.fillStyle = SHOE; ctx.strokeStyle = '#B9C0CC'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(14, 0, 30, 15, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore(); };
const ease = (p) => 0.5 - 0.5 * Math.cos(p * Math.PI * 2);                // 0 → 1 → 0 over one rep

export function athlete(ctx, x, y, size, { pose = 'stand', p = 0, effort = 0, face = 'ok' } = {}) {
  const s = size / 600; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const e = ease(p), L = 120, W = 44;                                     // limb segment length / width (units ≈ px at size 600)
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0, 8, 260, 22, 0, 0, 6.283); ctx.fill();   // floor shadow (y = 0 is the floor)
  if (pose === 'pushup') {                                                 // side plank on toes; e: 0 up → 1 down
    const fx = -230, ang = -(14 - 10 * e), hipX = fx + Math.cos(rad(ang)) * 250, hipY = -30 + Math.sin(rad(ang)) * 250;
    const shX = hipX + Math.cos(rad(ang)) * 200, shY = hipY + Math.sin(rad(ang)) * 200;
    limb(ctx, hipX, hipY, 180 + ang, 125, 180 + ang + 4, 125, W, SK, SKD); shoe(ctx, fx - 10, -18, -10);
    const hand = [shX + 6, 0], dy = hand[1] - shY, el = Math.min(1, Math.max(0, dy / 240));
    limb(ctx, shX, shY, 90 + 40 * (1 - el) - 10, L * 0.9, 90 - 30 * (1 - el), L * 0.9 * el + 30, W * 0.8, SK, SKD);
    torso(ctx, hipX, hipY, shX, shY, 86);
    head(ctx, shX + 60, shY - 20, 52, ang * 0.6, face, effort);
  } else if (pose === 'situp') {                                           // lying, knees bent; e: 0 down → 1 up (≈ 70°)
    const hipX = -40, hipY = -40, tAng = -180 + 70 * e;                    // torso angle from the hip
    limb(ctx, hipX, hipY, -40, 130, 40, 130, W, SK, SKD); shoe(ctx, hipX + 200, -16);
    const shX = hipX + Math.cos(rad(tAng)) * 200, shY = hipY + Math.sin(rad(tAng)) * 200;
    torso(ctx, hipX, hipY, shX, shY, 86);
    limb(ctx, shX, shY, tAng + 150, 90, tAng + 200, 80, W * 0.8, SK, SKD);    // hands near the chest
    head(ctx, shX + Math.cos(rad(tAng)) * 55, shY + Math.sin(rad(tAng)) * 55, 52, tAng + 180, face, effort);
  } else if (pose === 'dip' || pose === 'pullup') {                        // parallel bars (dip) or high bar (pull-up); e lowers/raises the body
    const up = pose === 'pullup' ? e : 1 - e, baseY = pose === 'pullup' ? -560 : -330;
    ctx.strokeStyle = '#9AA6B8'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath();
    if (pose === 'dip') { ctx.moveTo(-150, -330); ctx.lineTo(150, -330); ctx.moveTo(-120, -330); ctx.lineTo(-120, 0); ctx.moveTo(120, -330); ctx.lineTo(120, 0); }
    else { ctx.moveTo(-200, -720); ctx.lineTo(200, -720); }
    ctx.stroke();
    const shY = pose === 'pullup' ? -560 - 120 * up : -330 + 20 - 90 * (1 - up), shX = 0, hipY = shY + 200;
    limb(ctx, shX, hipY, 100, 120, pose === 'dip' ? 160 : 95, 110, W, SK, SKD); shoe(ctx, pose === 'dip' ? -100 : 20, hipY + 230 - (pose === 'dip' ? 110 : 0));
    torso(ctx, shX, hipY, shX, shY, 86);
    if (pose === 'dip') limb(ctx, shX, shY + 10, 120 - 50 * up, 110, 60 + 25 * up, 120 - 20 * up, W * 0.8, SK, SKD);
    else limb(ctx, shX, shY + 10, -60 - 25 * up, 120, -100 + 20 * up, 120, W * 0.8, SK, SKD);
    head(ctx, shX + 10, shY - 62, 52, 0, face, effort);
  } else if (pose === 'shrug' || pose === 'stand' || pose === 'squat') {
    const sq = pose === 'squat' ? e : 0, lift = pose === 'shrug' ? 26 * e : 0;
    const hipY = -250 + 110 * sq, kneeA = 90 - 60 * sq;
    limb(ctx, -10, hipY, kneeA + 30 * sq, 125, 90 + 20 * sq, 125, W, SK, SKD); shoe(ctx, -10 + Math.cos(rad(kneeA)) * 0, -16);
    const shY = hipY - 200 - lift;
    torso(ctx, -10, hipY, -10 + 20 * sq, shY, 86);
    limb(ctx, -10 + 20 * sq, shY + 10, pose === 'squat' ? 0 : 92, 115, pose === 'squat' ? 0 : 88, 110, W * 0.8, SK, SKD);
    if (pose === 'shrug') { const by = shY + 235; ctx.strokeStyle = '#8A94A6'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-170, by); ctx.lineTo(170, by); ctx.stroke(); [-150, 150].forEach((px) => { ctx.fillStyle = '#3A4256'; ctx.beginPath(); ctx.roundRect(px - 16, by - 60, 32, 120, 10); ctx.fill(); }); }
    head(ctx, 0 + 20 * sq, shY - 66 + lift * 0.4, 52, 0, face, effort);
  }
  ctx.restore();
}

// ---- sunset city backdrop (purple → orange sky, layered skyline, lit windows)
export function skyline(ctx, W, H, t = 0, { hue = 0 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2B2350'); g.addColorStop(0.45, '#5A3A6E'); g.addColorStop(0.7, '#B05A6E'); g.addColorStop(1, '#2A2238');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const hs = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  [[0.62, '#3A2E55', 0.35], [0.7, '#2C2444', 0.5], [0.78, '#211B35', 0.7]].forEach(([base, col, par], li) => {
    let x = -((t * 6 * par) % 140);
    while (x < W + 140) { const i = Math.floor((x + 1000) / 7) + li * 97, w = 70 + hs(i, 1) * 90, h = H * (0.1 + hs(i, 2) * 0.22 + li * 0.04);
      ctx.fillStyle = col; ctx.fillRect(x, H * base - h + H * 0.08, w, h + H);
      ctx.fillStyle = 'rgba(255,205,120,0.35)'; for (let wy = H * base - h + H * 0.1; wy < H * base + H * 0.06; wy += 34) for (let wx = x + 10; wx < x + w - 14; wx += 26) if (hs(wx + wy, li) > 0.72) ctx.fillRect(wx, wy, 10, 14);
      x += w + 8; }
  });
  ctx.fillStyle = '#3A3550'; ctx.fillRect(0, H * 0.86, W, H * 0.14);     // ground / rooftop
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(0, H * 0.86, W, 6);
}
// ---- UI of the series
export function card(ctx, x, y, w, h, big, label, k = 1, icon = null) {     // exercise card: icon square + big number + label
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, k); ctx.translate(x + (1 - Math.min(1, k)) * -60, y);
  ctx.fillStyle = 'rgba(20,24,58,0.92)'; ctx.strokeStyle = 'rgba(120,140,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2E3470'; ctx.beginPath(); ctx.roundRect(12, 12, h - 24, h - 24, 14); ctx.fill();
  if (icon) { ctx.save(); ctx.beginPath(); ctx.roundRect(12, 12, h - 24, h - 24, 14); ctx.clip(); icon(12 + (h - 24) / 2, 12 + (h - 24) * 0.82, (h - 24) * 1.1); ctx.restore(); }
  ctx.fillStyle = '#FFC94A'; ctx.font = `900 ${Math.round(h * 0.46)}px Heavy`; ctx.textAlign = 'left'; ctx.fillText(big, h + 6, h * 0.55);
  ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(h * 0.18)}px Heavy`; ctx.fillText(label, h + 8, h * 0.84); ctx.restore();
}
export function scoreboard(ctx, cx, y, name, left, mid, right, k = 1, { midLabel = 'RONDA' } = {}) {   // FAMOSO n | middle | TÚ n
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, k); ctx.translate(cx, y);
  const w = 720, h = 130; ctx.fillStyle = 'rgba(14,16,40,0.94)'; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.stroke();
  const col = (x, label, val, c) => { ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '900 24px Heavy'; ctx.fillText(label, x, -22); ctx.fillStyle = c; ctx.font = '900 62px Heavy'; ctx.fillText(val, x, 40); };
  col(-w / 3, name, left, '#FFC94A'); col(0, midLabel, mid, '#FFFFFF'); col(w / 3, 'TÚ', right, '#FF6B6B');
  ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.moveTo(-w / 6, -h / 2 + 16); ctx.lineTo(-w / 6, h / 2 - 16); ctx.moveTo(w / 6, -h / 2 + 16); ctx.lineTo(w / 6, h / 2 - 16); ctx.stroke(); ctx.restore();
}
export function repPill(ctx, cx, y, n, k = 1, { done = false, size = 64 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(cx, y); const s = Math.min(1.15, k); ctx.scale(s, s);
  const w = size * 1.9, h = size * 1.2; ctx.fillStyle = done ? '#1E9E55' : 'rgba(18,22,52,0.95)'; ctx.strokeStyle = done ? '#7CF2A8' : 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `900 ${size}px Heavy`; ctx.fillText(String(n), 0, size * 0.36); ctx.restore();
}
export function mark(ctx, x, y, r, kind = 'ok', k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.1, k), Math.min(1.1, k));
  ctx.fillStyle = kind === 'ok' ? 'rgba(46,200,102,0.25)' : 'rgba(230,59,46,0.25)'; ctx.strokeStyle = kind === 'ok' ? '#2EC866' : '#E63B2E'; ctx.lineWidth = r * 0.14;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.lineCap = 'round'; ctx.beginPath();
  if (kind === 'ok') { ctx.moveTo(-r * 0.45, 0); ctx.lineTo(-r * 0.1, r * 0.35); ctx.lineTo(r * 0.5, -r * 0.35); } else { ctx.moveTo(-r * 0.4, -r * 0.4); ctx.lineTo(r * 0.4, r * 0.4); ctx.moveTo(r * 0.4, -r * 0.4); ctx.lineTo(-r * 0.4, r * 0.4); }
  ctx.stroke(); ctx.restore();
}
