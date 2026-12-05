// top5.js — kit for the Saturday series "🌱 Top 5 de autocuidado" (2026-12-05): the countdown (5 → 1) as one reusable piece,
// plus drawn self-care objects in the channel's flat infographic style (no brands, no real people).
//   import * as T5 from './lib/top5.js';
//   T5.badge(ctx, x, y, r, n, k, { hue })        big round "Nº n" badge that pops in (k = 0..1)
//   T5.rail(ctx, cx, y, items, cur, t)            progress rail: 5 slots, done items show their icon, the current one glows
//   T5.recap(ctx, x, y, w, items, k, t)           the final list 5 → 1 (all items, ticked) for the "¿cuántos haces tú?" moment
//   items = [{ n: 5, label: 'PROTECTOR SOLAR', icon: (ctx, s) => …, col: '#FFB703' }, …]
//   T5.sunscreen(ctx,x,y,size,{sun})  T5.bed(ctx,x,y,size,{z})  T5.sneaker(ctx,x,y,size)  T5.dumbbell(ctx,x,y,size,{lift})
//   T5.friends(ctx,x,y,size,{hug, t})  T5.sun(ctx,x,y,r,t)
const HEAVY = (s) => `900 ${s}px Heavy`;
export const COLORS = { 5: '#FFB703', 4: '#7B8CFF', 3: '#3BE37A', 2: '#FF7A45', 1: '#FF4D8D' };

export function badge(ctx, x, y, r, n, k = 1, { hue } = {}) {
  if (k <= 0.001) return; const col = hue || COLORS[n] || '#FFC94A';
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((1 - k) * -0.6);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(8, 12, r, 0, 6.283); ctx.fill();
  for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.9); ctx.lineTo(0, -r * 1.12); ctx.lineTo(r * 0.2, -r * 0.9); ctx.fill(); }   // sunburst edge
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, 6.283); ctx.stroke();
  ctx.fillStyle = '#14121C'; ctx.textAlign = 'center'; ctx.font = HEAVY(r * 0.32); ctx.fillText('Nº', 0, -r * 0.36);
  ctx.font = HEAVY(r * 1.05); ctx.fillText(String(n), 0, r * 0.5); ctx.restore();
}

export function rail(ctx, cx, y, items, cur, t = 0) {        // items ordered 5..1; cur = number being shown (or 0 = none)
  const gap = 150, x0 = cx - gap * 2;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + gap * 4, y); ctx.stroke();
  items.forEach((it, i) => { const x = x0 + gap * i, done = cur && it.n > cur, on = it.n === cur;
    const r = on ? 52 + 4 * Math.sin(t * 6) : 44;
    if (on) { ctx.save(); ctx.shadowColor = COLORS[it.n]; ctx.shadowBlur = 30; }
    ctx.fillStyle = done || on ? COLORS[it.n] : 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    if (on) ctx.restore();
    if (done && it.icon) { ctx.save(); ctx.translate(x, y); it.icon(ctx, 0.62); ctx.restore(); }
    else { ctx.fillStyle = on ? '#14121C' : 'rgba(255,255,255,0.55)'; ctx.font = HEAVY(on ? 52 : 44); ctx.textAlign = 'center'; ctx.fillText(String(it.n), x, y + (on ? 18 : 15)); }
  });
  ctx.restore();
}

export function recap(ctx, x, y, w, items, k = 1, t = 0) {
  items.forEach((it, i) => { const kk = Math.max(0, Math.min(1, k * 5 - i)); if (kk <= 0) return; const yy = y + i * 132;
    ctx.save(); ctx.globalAlpha = kk; ctx.translate((1 - kk) * 80, 0);
    ctx.fillStyle = 'rgba(8,16,36,0.8)'; ctx.beginPath(); ctx.roundRect(x, yy, w, 112, 26); ctx.fill();
    ctx.fillStyle = COLORS[it.n]; ctx.beginPath(); ctx.roundRect(x, yy, 112, 112, 26); ctx.fill();
    ctx.fillStyle = '#14121C'; ctx.font = HEAVY(64); ctx.textAlign = 'center'; ctx.fillText(String(it.n), x + 56, yy + 80);
    ctx.fillStyle = '#fff'; ctx.font = HEAVY(48); ctx.textAlign = 'left'; ctx.fillText(it.label, x + 140, yy + 74);
    if (it.icon) { ctx.save(); ctx.translate(x + w - 70, yy + 56); it.icon(ctx, 0.75, '#FFFFFF'); ctx.restore(); }
    ctx.restore(); });
}

// ---------------------------------------------------------------- self-care objects (size ≈ height in px)
export function sun(ctx, x, y, r, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.4); ctx.fillStyle = '#FFD166';
  for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(-r * 0.16, -r * 1.15); ctx.lineTo(0, -r * 1.55); ctx.lineTo(r * 0.16, -r * 1.15); ctx.fill(); }
  ctx.shadowColor = '#FFD166'; ctx.shadowBlur = r * 0.6; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.fill(); ctx.restore();
}
export function sunscreen(ctx, x, y, size, { squeeze = 0 } = {}) {          // generic tube, no brand
  const s = size / 400; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.12);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(10, 205, 120, 20, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#F4F7FB'; ctx.strokeStyle = '#B9C4D6'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-95 - squeeze * 10, -150); ctx.lineTo(95 + squeeze * 10, -150); ctx.lineTo(70, 170); ctx.lineTo(-70, 170); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FF9F1C'; ctx.beginPath(); ctx.roundRect(-60, 170, 120, 40, 10); ctx.fill();                            // cap
  ctx.fillStyle = '#FFB703'; ctx.beginPath(); ctx.roundRect(-78, -110, 156, 150, 18); ctx.fill();                          // label
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -55, 30, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#14121C'; ctx.font = HEAVY(46); ctx.textAlign = 'center'; ctx.fillText('SPF', 0, 22);
  ctx.fillStyle = '#FF9F1C'; ctx.font = HEAVY(40); ctx.fillText('50', 0, 110);
  ctx.restore();
}
export function bed(ctx, x, y, size, { z = 0 } = {}) {
  const s = size / 400; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6B4426'; ctx.beginPath(); ctx.roundRect(-260, -170, 40, 230, 12); ctx.fill(); ctx.beginPath(); ctx.roundRect(220, -90, 40, 150, 12); ctx.fill();   // head/foot board
  ctx.fillStyle = '#8A5A3B'; ctx.beginPath(); ctx.roundRect(-230, -30, 460, 60, 14); ctx.fill();
  ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.roundRect(-220, -60, 440, 40, 16); ctx.fill();
  ctx.fillStyle = '#5C78C8'; ctx.beginPath(); ctx.roundRect(-110, -95, 330, 70, 30); ctx.fill();                                 // blanket over a body
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(-170, -78, 55, 30, 0, 0, 6.283); ctx.fill();                          // pillow
  ctx.fillStyle = '#E9A77E'; ctx.beginPath(); ctx.arc(-150, -110, 42, 0, 6.283); ctx.fill();                                     // head
  ctx.fillStyle = '#2B1D16'; ctx.beginPath(); ctx.arc(-160, -118, 42, Math.PI * 0.9, Math.PI * 1.8); ctx.fill();
  ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-128, -108, 9, 0.2, 2.9); ctx.stroke();               // closed eye
  ctx.fillStyle = '#9CCBFF'; ctx.font = HEAVY(64); ctx.textAlign = 'center';
  [[0, 0, 1], [50, -60, 0.75], [92, -112, 0.55]].forEach(([dx, dy, k], i) => { const a = Math.max(0, Math.min(1, z * 3 - i)); ctx.globalAlpha = a; ctx.font = HEAVY(64 * k); ctx.fillText('Z', -80 + dx, -180 + dy - z * 20); });
  ctx.restore();
}
export function dumbbell(ctx, x, y, size, { lift = 0 } = {}) {
  const s = size / 400; ctx.save(); ctx.translate(x, y - lift * 60 * s); ctx.scale(s, s); ctx.rotate(-0.15 + lift * 0.1);
  ctx.fillStyle = '#9AA6B8'; ctx.beginPath(); ctx.roundRect(-150, -18, 300, 36, 18); ctx.fill();
  [-1, 1].forEach((d) => { ctx.fillStyle = '#3A4256'; ctx.beginPath(); ctx.roundRect(d * 150 - 40, -95, 80, 190, 22); ctx.fill(); ctx.fillStyle = '#525C74'; ctx.beginPath(); ctx.roundRect(d * 205 - 25, -65, 50, 130, 16); ctx.fill(); });
  ctx.restore();
}
export function sneaker(ctx, x, y, size) {
  const s = size / 300; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3BE37A'; ctx.beginPath(); ctx.moveTo(-150, 40); ctx.lineTo(-140, -60); ctx.quadraticCurveTo(-60, -70, -20, -10); ctx.lineTo(120, 10); ctx.quadraticCurveTo(160, 20, 150, 50); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F4F4F4'; ctx.beginPath(); ctx.roundRect(-155, 36, 310, 34, 14); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; [-90, -60, -30].forEach((xx) => { ctx.beginPath(); ctx.moveTo(xx, -40); ctx.lineTo(xx + 25, -25); ctx.stroke(); });
  ctx.restore();
}
function buddy(ctx, x, shirt, skin, hair, armUp) {
  ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(x - 70, -230, 140, 230, 60); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(x, -290, 60, 0, 6.283); ctx.fill();
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x, -305, 60, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, -282, 26, 0.3, 2.84); ctx.stroke();         // smile
  ctx.fillStyle = '#1A1210'; [-20, 20].forEach((d) => { ctx.beginPath(); ctx.arc(x + d, -300, 7, 0, 6.283); ctx.fill(); });
  return armUp;
}
export function friends(ctx, x, y, size, { hug = 1, t = 0 } = {}) {        // three generic friends, arms over shoulders
  const s = size / 500; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0, 10, 300, 26, 0, 0, 6.283); ctx.fill();
  const sp = 170 - 40 * hug, bob = (i) => Math.sin(t * 5 + i) * 6;
  ctx.save(); ctx.translate(0, bob(0)); buddy(ctx, -sp, '#FF7A45', '#C98660', '#2B1D16'); ctx.restore();
  ctx.save(); ctx.translate(0, bob(2)); buddy(ctx, sp, '#7B8CFF', '#F2C29B', '#6B4426'); ctx.restore();
  ctx.save(); ctx.translate(0, bob(1) - 10); buddy(ctx, 0, '#3BE37A', '#E9A77E', '#1A1210'); ctx.restore();
  ctx.strokeStyle = '#3BE37A'; ctx.lineWidth = 34; ctx.lineCap = 'round';                                                         // middle friend's arms over the others
  ctx.globalAlpha = hug; ctx.beginPath(); ctx.moveTo(-40, -200); ctx.quadraticCurveTo(-sp * 0.7, -250, -sp - 30, -190); ctx.moveTo(40, -200); ctx.quadraticCurveTo(sp * 0.7, -250, sp + 30, -190); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#FF4D8D'; [[-sp * 0.55, -420], [sp * 0.6, -440], [0, -470]].forEach(([hx, hy], i) => { const k = Math.max(0, Math.sin(t * 2 + i)); ctx.save(); ctx.translate(hx, hy - k * 20); ctx.scale(0.8 + k * 0.3, 0.8 + k * 0.3); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -10, -20, -40, 0, -20); ctx.bezierCurveTo(20, -40, 40, -10, 0, 18); ctx.fill(); ctx.restore(); });
  ctx.restore();
}
