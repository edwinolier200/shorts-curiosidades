// timeline2d.js — kit for the Sunday series "🤯 ¿Qué le pasa a tu cuerpo si…?" (2026-12-06): the "día 1 → semana → mes" timeline
// as reusable pieces, in the channel's flat infographic style (generic devices, no brands).
//   import * as TL from './lib/timeline2d.js';
//   TL.track(ctx, x, y, w, stops, p, t)       road with milestones; stops = [{ at: 0..1, label: 'DÍA 1', col }]; a runner dot at p; reached stops light up
//   TL.calendar(ctx, x, y, size, day, { flip: 0..1, month: 'MES' })   desk calendar page with a big day number (flip = page turning)
//   TL.phone(ctx, x, y, size, { steps, goal, label })                  generic phone with a step ring and counter
//   TL.retroCounter(ctx, x, y, size, { dial: 0..1 })                    1960s mechanical step counter (no brand)
//   TL.plateau(ctx, x, y, w, h, { draw: 0..1, zones: [{ a, b, col, label }], xmax, ticks })  benefit curve that flattens, with shaded zones
const HEAVY = (s) => `900 ${s}px Heavy`, UI = (s) => `800 ${s}px UI`;
const fmt = (n) => Math.round(n).toLocaleString('es-CO').replace(/,/g, '.');

export function track(ctx, x, y, w, stops, p = 0, t = 0) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#3BE37A'); g.addColorStop(1, '#FFC94A');
  ctx.strokeStyle = g; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * Math.max(0.001, p), y); ctx.stroke();
  ctx.setLineDash([18, 22]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke(); ctx.setLineDash([]);
  stops.forEach((s) => { const sx = x + w * s.at, on = p >= s.at - 0.001, cur = on && stops.filter((q) => p >= q.at - 0.001).slice(-1)[0] === s;
    ctx.fillStyle = on ? s.col || '#FFC94A' : '#2A3A55'; ctx.beginPath(); ctx.arc(sx, y, cur ? 34 + 3 * Math.sin(t * 6) : 26, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = on ? '#fff' : 'rgba(255,255,255,0.45)'; ctx.font = HEAVY(cur ? 40 : 32); ctx.textAlign = 'center'; ctx.fillText(s.label, sx, y + 84); });
  const rx = x + w * p; ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(rx, y, 14, 0, 6.283); ctx.fill();
  ctx.restore();
}

export function calendar(ctx, x, y, size, day, { flip = 0, month = 'DÍA' } = {}) {
  const s = size / 400; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-170, -170, 360, 380, 30); ctx.fill();
  ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.roundRect(-180, -180, 360, 380, 30); ctx.fill();
  ctx.fillStyle = '#E63B2E'; ctx.beginPath(); ctx.roundRect(-180, -180, 360, 100, [30, 30, 0, 0]); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = HEAVY(54); ctx.textAlign = 'center'; ctx.fillText(month, 0, -112);
  [-110, 110].forEach((rx) => { ctx.fillStyle = '#5A6478'; ctx.beginPath(); ctx.roundRect(rx - 12, -210, 24, 60, 12); ctx.fill(); });
  ctx.fillStyle = '#14121C'; ctx.font = HEAVY(200); ctx.fillText(String(day), 0, 140);
  if (flip > 0 && flip < 1) {                                          // the page lifting away
    ctx.save(); ctx.translate(0, -80); ctx.scale(1, Math.cos(flip * Math.PI)); ctx.fillStyle = flip < 0.5 ? '#E9EDF4' : '#C9D0DC';
    ctx.beginPath(); ctx.roundRect(-180, 0, 360, 280, [0, 0, 30, 30]); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

export function phone(ctx, x, y, size, { steps = 0, goal = 10000, label = 'PASOS HOY' } = {}) {
  const s = size / 600; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-150, -290, 320, 600, 50); ctx.fill();
  ctx.fillStyle = '#1A1F2B'; ctx.beginPath(); ctx.roundRect(-160, -300, 320, 600, 50); ctx.fill();
  ctx.fillStyle = '#0D1220'; ctx.beginPath(); ctx.roundRect(-140, -270, 280, 540, 34); ctx.fill();
  ctx.fillStyle = '#1A1F2B'; ctx.beginPath(); ctx.roundRect(-40, -262, 80, 16, 8); ctx.fill();
  const k = Math.min(1, steps / goal);
  ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(0, -40, 105, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = k >= 1 ? '#FFC94A' : '#3BE37A'; ctx.beginPath(); ctx.arc(0, -40, 105, -Math.PI / 2, -Math.PI / 2 + 6.283 * k); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = HEAVY(typeof steps === 'string' ? 80 : 58); ctx.fillText(typeof steps === 'string' ? steps : fmt(steps), 0, -22);
  ctx.font = UI(26); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(label, 0, 18);
  ctx.font = UI(26); ctx.fillText(`meta ${fmt(goal)}`, 0, 140);
  for (let i = 0; i < 7; i++) { const h = 20 + 60 * ((i * 37) % 7) / 7; ctx.fillStyle = i === 6 ? '#3BE37A' : 'rgba(59,227,122,0.45)'; ctx.beginPath(); ctx.roundRect(-105 + i * 32, 240 - h, 20, h, 6); ctx.fill(); }
  ctx.restore();
}

export function retroCounter(ctx, x, y, size, { dial = 0 } = {}) {
  const s = size / 400; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(10, 14, 170, 190, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#C9A46A'; ctx.beginPath(); ctx.ellipse(0, 0, 170, 190, 0, 0, 6.283); ctx.fill();                   // brass body
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 10; ctx.stroke();
  ctx.fillStyle = '#8A6A3A'; ctx.beginPath(); ctx.roundRect(-40, -250, 80, 70, 16); ctx.fill();                        // clip
  ctx.fillStyle = '#FFF8E6'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.fill();                                // dial face
  ctx.strokeStyle = '#3A2E20'; ctx.lineWidth = 4;
  for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283 - Math.PI / 2, r1 = i % 4 ? 112 : 98; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * 124, Math.sin(a) * 124); ctx.stroke(); }
  ctx.fillStyle = '#3A2E20'; ctx.font = HEAVY(30); ctx.textAlign = 'center'; ctx.fillText('10.000', 0, -48);
  ctx.save(); ctx.rotate(dial * 6.283 - Math.PI / 2); ctx.strokeStyle = '#E63B2E'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(104, 0); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#3A2E20'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 6.283); ctx.fill();
  ctx.restore();
}

export function plateau(ctx, x, y, w, h, { draw = 1, zones = [], xmax = 12000, ticks = [0, 4000, 8000, 12000] } = {}) {
  const X = (v) => x + (v / xmax) * w, f = (v) => 1 - Math.exp(-v / 2600);              // illustrative saturating curve (shape only)
  ctx.save();
  zones.forEach((z) => { ctx.fillStyle = z.col; ctx.globalAlpha = 0.28 * Math.min(1, draw * 2); ctx.fillRect(X(z.a), y - h, X(z.b) - X(z.a), h); ctx.globalAlpha = Math.min(1, draw * 2);
    ctx.fillStyle = z.col; ctx.font = HEAVY(30); ctx.textAlign = 'center'; ctx.fillText(z.label, (X(z.a) + X(z.b)) / 2, y - h - 18 - (z.row || 0) * 44); ctx.globalAlpha = 1; });
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = UI(28); ctx.textAlign = 'center'; ticks.forEach((v) => ctx.fillText(fmt(v), X(v), y + 44));
  ctx.strokeStyle = '#3BE37A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const end = xmax * Math.max(0.001, draw);
  for (let v = 0; v <= end; v += xmax / 120) { const px = X(v), py = y - f(v) * h * 0.9; v === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
  ctx.stroke(); ctx.restore();
}
