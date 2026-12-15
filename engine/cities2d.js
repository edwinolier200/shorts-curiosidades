// cities2d.js — drawn city / landscape kit for the "¿Por qué se llama así?" series (CALIDAD paso 2, 2026-12-08, first used in 024 Bogotá).
// Same light as style2d (from the TOP-LEFT): every surface is a gradient, objects sit on a soft contact shadow, distant layers
// fade into the sky colour (aerial haze) and move less when the camera pans (parallax). All functions are pure functions of
// their arguments (t only animates water, clouds, flags and windows), so any frame renders the same on any worker.
//   import * as CT from './lib/cities2d.js';
//   CT.sky(ctx, W, H, { hour, t })                 hour 0 = dawn, 0.5 = noon, 1 = dusk
//   CT.range(ctx, W, y, { t, cam, hour, seed, peaks }) three mountain layers with haze + parallax (cam = pan in px)
//   CT.ground(ctx, W, H, y, { color })
//   CT.house(ctx, x, y, w, h, opts)  CT.street(ctx, x, y, width, { seed, t })   colonial houses (whitewash, tile roofs, balconies)
//   CT.church(ctx, x, y, s, { t })   CT.chapel(ctx, x, y, s)   CT.skyline(ctx, x, y, w, { seed, t, h })
//   CT.river(ctx, pts, { width, t, k })   CT.bohio(ctx, x, y, s, { t })   CT.palisade(ctx, cx, cy, rx, ry, { half, k })
//   CT.fields(ctx, x, y, w, h, { k, seed })   CT.sign(ctx, x, y, text, { k, w, size, color, t })   CT.tree(ctx, x, y, s, { t, seed })
import { lit, radialLit, contact, shadeHex } from './style2d.js';
import { hash01 } from './motion.js';
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixHex = (a, b, k) => { const p = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

// ── sky: three-stop gradient by hour, sun glow, soft clouds drifting with t
const SKY = { dawn: ['#3A3F7A', '#E88A6A', '#FFD3A0'], noon: ['#2F7FD8', '#7DB9F0', '#CFE9FF'], dusk: ['#24204F', '#B34E6E', '#FF9E5E'] };
export function skyColors(hour = 0.5) {
  const [a, b, k] = hour < 0.5 ? [SKY.dawn, SKY.noon, hour * 2] : [SKY.noon, SKY.dusk, (hour - 0.5) * 2];
  return a.map((c, i) => mixHex(c, b[i], k));
}
export function sky(ctx, W, H, { hour = 0.5, t = 0, clouds = 5, sun = true, seed = 3 } = {}) {
  const [top, mid, low] = skyColors(hour);
  const g = ctx.createLinearGradient(0, 0, 0, H * 0.75); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, low);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (sun) {
    const sx = W * (0.2 + 0.6 * hour), sy = H * (0.36 - 0.22 * Math.sin(Math.PI * clamp(hour))), r = W * 0.07;
    const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 6); sg.addColorStop(0, 'rgba(255,246,214,0.95)'); sg.addColorStop(0.15, 'rgba(255,236,180,0.55)'); sg.addColorStop(1, 'rgba(255,236,180,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FFF6DA'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill();
  }
  for (let i = 0; i < clouds; i++) {
    const sp = 6 + hash01(i, seed) * 10, cw = W * (0.22 + hash01(i + 9, seed) * 0.2);
    const x = ((hash01(i + 3, seed) * (W + cw * 2) + t * sp) % (W + cw * 2)) - cw, y = H * (0.06 + hash01(i + 5, seed) * 0.24);
    cloud(ctx, x, y, cw, hour);
  }
}
export function cloud(ctx, x, y, w, hour = 0.5) {
  const base = hour > 0.75 ? '#FFD8C2' : '#FFFFFF';
  ctx.save(); ctx.globalAlpha *= 0.9;
  const puffs = [[-0.32, 0.05, 0.22], [-0.1, -0.12, 0.3], [0.16, -0.05, 0.26], [0.36, 0.08, 0.18], [0.02, 0.1, 0.28]];
  ctx.fillStyle = shadeHex(base.length === 7 ? base : '#FFFFFF', -0.12); puffs.forEach(([px, py, r]) => { ctx.beginPath(); ctx.arc(x + px * w, y + py * w + w * 0.05, r * w, 0, TAU); ctx.fill(); });
  puffs.forEach(([px, py, r]) => { ctx.fillStyle = radialLit(ctx, base, x + px * w, y + py * w, r * w, { k: 0.6 }); ctx.beginPath(); ctx.arc(x + px * w, y + py * w, r * w, 0, TAU); ctx.fill(); });
  ctx.restore();
}

// ── mountains: a ridge line from layered noise; lit gradient top→bottom, snow/forest tint, haze toward the sky colour
function ridgeY(x, seed, amp, peaks = []) {
  let y = 0; for (let o = 0; o < 4; o++) { const f = 0.004 * 2 ** o, ph = hash01(o, seed) * 100; y += Math.sin(x * f + ph) * amp / 2 ** o * (o ? 0.6 : 1); }
  for (const [px, ph, pw] of peaks) y -= ph * Math.exp(-(((x - px) / pw) ** 2));
  return y;
}
export function ridge(ctx, W, baseY, { seed = 1, amp = 60, color = '#2E6B4A', haze = 0, hazeColor = '#CFE9FF', cam = 0, peaks = [], H = 1920, forest = 0 } = {}) {
  const c = mixHex(color, hazeColor, haze);
  ctx.beginPath(); ctx.moveTo(-20, H);
  const pts = [];
  for (let x = -20; x <= W + 20; x += 10) { const y = baseY + ridgeY(x + cam, seed, amp, peaks.map(([px, ph, pw]) => [px + cam, ph, pw])); pts.push([x, y]); ctx.lineTo(x, y); }
  ctx.lineTo(W + 20, H); ctx.closePath();
  const top = Math.min(...pts.map((p) => p[1]));
  const g = ctx.createLinearGradient(0, top, 0, baseY + amp * 2); g.addColorStop(0, shadeHex(c, 0.12)); g.addColorStop(1, shadeHex(c, -0.18 * (1 - haze)));
  ctx.fillStyle = g; ctx.fill();
  // sun-side highlight: a light stroke along the ridge
  ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.18 * (1 - haze)})`; ctx.lineWidth = 4; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 2) : ctx.moveTo(x, y + 2))); ctx.stroke(); ctx.restore();
  if (forest > 0) {                                                // little tree bumps along the near ridge
    ctx.save(); ctx.fillStyle = shadeHex(c, -0.25);
    for (let i = 0; i < pts.length; i += 2) { const [x, y] = pts[i], r = 9 + 7 * hash01(i, seed + 7); ctx.globalAlpha = forest; ctx.beginPath(); ctx.arc(x, y + r * 0.6, r, Math.PI, 0); ctx.fill(); }
    ctx.restore();
  }
  // haze band at the foot of the layer
  const hz = ctx.createLinearGradient(0, baseY - amp * 0.2, 0, baseY + amp * 1.6); hz.addColorStop(0, 'rgba(255,255,255,0)'); hz.addColorStop(1, hazeColor + '88');
  ctx.fillStyle = hz; ctx.fillRect(0, baseY - amp * 0.2, W, amp * 1.8);
  return pts;
}
export function range(ctx, W, y, { t = 0, cam = 0, hour = 0.5, seed = 2, peaks = [], H = 1920, colors = ['#5B7FA8', '#3F7A5C', '#2C5E3F'] } = {}) {
  const hz = skyColors(hour)[2];
  ridge(ctx, W, y - 150, { seed: seed + 10, amp: 70, color: colors[0], haze: 0.55, hazeColor: hz, cam: cam * 0.25, H, peaks: peaks.map(([px, ph, pw]) => [px, ph * 0.6, pw * 1.3]) });
  ridge(ctx, W, y - 60, { seed: seed + 20, amp: 85, color: colors[1], haze: 0.3, hazeColor: hz, cam: cam * 0.5, H, peaks });
  return ridge(ctx, W, y + 30, { seed: seed + 30, amp: 50, color: colors[2], haze: 0.05, hazeColor: hz, cam, H, forest: 0.8 });
}
export function ground(ctx, W, H, y, { color = '#6FA64A', far = '#9CC377' } = {}) {
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, far); g.addColorStop(1, shadeHex(color, -0.25));
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y);
}

// ── colonial house: whitewashed wall, clay-tile roof with rows, wooden balcony, coloured door and windows
const DOORS = ['#2F7A4A', '#2F5FA8', '#8A3A2A', '#1F6B78'];
const WALLS = ['#F6F1E6', '#F3E3C3', '#F0D8D0', '#E9EEF2', '#F6E8B8'];
export function house(ctx, x, y, w, h, { wall = '#F6F1E6', roof = '#C2562F', door = '#2F7A4A', balcony = true, floors = 2, t = 0, k = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = clamp(k * 1.15); ctx.scale(1, s); ctx.translate(0, 0);
  contact(ctx, 0, 0, w * 1.2, { a: 0.3 });
  ctx.fillStyle = lit(ctx, wall, -w / 2, -h, w / 2, 0, { k: 0.7 }); ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = shadeHex(wall, -0.25); ctx.fillRect(-w / 2, -h * 0.08, w, h * 0.08);              // zócalo
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(w / 2 - w * 0.08, -h, w * 0.08, h);            // shaded right edge
  // roof
  const rh = h * 0.22, ov = w * 0.08;
  ctx.beginPath(); ctx.moveTo(-w / 2 - ov, -h); ctx.lineTo(-w / 2 + w * 0.06, -h - rh); ctx.lineTo(w / 2 - w * 0.06, -h - rh); ctx.lineTo(w / 2 + ov, -h); ctx.closePath();
  ctx.fillStyle = lit(ctx, roof, 0, -h - rh, 0, -h, { k: 1 }); ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = shadeHex(roof, -0.3); ctx.lineWidth = Math.max(1.5, w * 0.008);
  for (let i = 1; i < 4; i++) { const yy = -h - rh + (rh * i) / 4; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  for (let xx = -w / 2; xx < w / 2; xx += w * 0.06) { ctx.beginPath(); ctx.moveTo(xx, -h - rh); ctx.lineTo(xx + w * 0.01, -h); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w / 2, -h, w, h * 0.03);                         // eave shadow
  // door
  const dw = w * 0.2, dh = h * (floors > 1 ? 0.42 : 0.6);
  ctx.fillStyle = lit(ctx, door, -dw / 2, -dh, dw / 2, 0); ctx.beginPath(); ctx.roundRect(-dw / 2, -dh, dw, dh, [dw / 2, dw / 2, 0, 0]); ctx.fill();
  ctx.strokeStyle = shadeHex(door, -0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -dh * 0.9); ctx.lineTo(0, 0); ctx.stroke();
  // windows
  const win = (cx, cy, ww, wh) => { ctx.fillStyle = '#2A3346'; ctx.fillRect(cx - ww / 2, cy - wh / 2, ww, wh);
    ctx.fillStyle = 'rgba(160,200,255,0.25)'; ctx.fillRect(cx - ww / 2, cy - wh / 2, ww * 0.45, wh);
    ctx.strokeStyle = door; ctx.lineWidth = Math.max(2, ww * 0.12); ctx.strokeRect(cx - ww / 2, cy - wh / 2, ww, wh);
    ctx.lineWidth = Math.max(1.5, ww * 0.06); ctx.beginPath(); ctx.moveTo(cx, cy - wh / 2); ctx.lineTo(cx, cy + wh / 2); ctx.stroke(); };
  const ww = w * 0.16, wh = h * 0.2;
  win(-w * 0.3, -h * 0.3, ww, wh); win(w * 0.3, -h * 0.3, ww, wh);
  if (floors > 1) {
    win(-w * 0.3, -h * 0.75, ww, wh); win(w * 0.3, -h * 0.75, ww, wh); win(0, -h * 0.75, ww, wh);
    if (balcony) {                                                    // wooden balcony with posts
      const by = -h * 0.6, bw = w * 0.86; ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-bw / 2, by + 6, bw, h * 0.05);
      ctx.fillStyle = lit(ctx, '#7A4A2A', 0, by - h * 0.12, 0, by); ctx.fillRect(-bw / 2, by - h * 0.02, bw, h * 0.03);
      ctx.strokeStyle = '#6A3E22'; ctx.lineWidth = Math.max(2, w * 0.012);
      for (let xx = -bw / 2; xx <= bw / 2 + 1; xx += bw / 12) { ctx.beginPath(); ctx.moveTo(xx, by - h * 0.02); ctx.lineTo(xx, by - h * 0.13); ctx.stroke(); }
      ctx.fillStyle = '#7A4A2A'; ctx.fillRect(-bw / 2, by - h * 0.145, bw, h * 0.025);
      // flower pots
      for (let i = -1; i <= 1; i += 2) { ctx.fillStyle = '#E2506A'; ctx.beginPath(); ctx.arc(i * bw * 0.35, by - h * 0.16, w * 0.025, 0, TAU); ctx.fill(); ctx.fillStyle = '#3E8A3E'; ctx.beginPath(); ctx.arc(i * bw * 0.35 + w * 0.02, by - h * 0.155, w * 0.018, 0, TAU); ctx.fill(); }
    }
  }
  ctx.restore();
}
export function street(ctx, x, y, width, { seed = 4, t = 0, h = 260, k = 1, n = 5 } = {}) {
  const w = width / n;
  for (let i = 0; i < n; i++) {
    const kk = clamp(k * n - i * 0.6), hh = h * (0.85 + 0.3 * hash01(i, seed)), fl = hash01(i + 20, seed) > 0.3 ? 2 : 1;
    house(ctx, x + w * (i + 0.5) - width / 2, y, w * 0.98, fl === 1 ? hh * 0.7 : hh, { wall: WALLS[Math.floor(hash01(i + 3, seed) * WALLS.length)], door: DOORS[Math.floor(hash01(i + 5, seed) * DOORS.length)], floors: fl, t, k: kk });
  }
}

// ── church (generic colonial façade, two bell towers) and a hilltop chapel
export function church(ctx, x, y, s, { t = 0, k = 1, wall = '#F4EEE2' } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s / 400, s / 400 * clamp(k * 1.1)); contact(ctx, 0, 0, 520, { a: 0.35 });
  const tower = (tx) => { ctx.fillStyle = lit(ctx, wall, tx - 50, -420, tx + 50, 0, { k: 0.7 }); ctx.fillRect(tx - 50, -400, 100, 400);
    ctx.fillStyle = '#2A3346'; ctx.beginPath(); ctx.roundRect(tx - 22, -360, 44, 70, [22, 22, 0, 0]); ctx.fill();
    const sw = Math.sin(t * 3 + tx) * 0.25; ctx.save(); ctx.translate(tx, -320); ctx.rotate(sw); ctx.fillStyle = radialLit(ctx, '#C99A3A', 0, 10, 18); ctx.beginPath(); ctx.moveTo(-16, 22); ctx.quadraticCurveTo(-14, -8, 0, -10); ctx.quadraticCurveTo(14, -8, 16, 22); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = lit(ctx, '#C2562F', tx - 60, -470, tx + 60, -400); ctx.beginPath(); ctx.moveTo(tx - 60, -400); ctx.lineTo(tx, -480); ctx.lineTo(tx + 60, -400); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(tx, -480); ctx.lineTo(tx, -530); ctx.moveTo(tx - 16, -512); ctx.lineTo(tx + 16, -512); ctx.stroke(); };
  ctx.fillStyle = lit(ctx, wall, -150, -330, 150, 0, { k: 0.7 }); ctx.fillRect(-150, -300, 300, 300);
  ctx.beginPath(); ctx.moveTo(-150, -300); ctx.quadraticCurveTo(0, -400, 150, -300); ctx.fill();
  tower(-190); tower(190);
  ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(100, -300, 50, 300);
  ctx.fillStyle = lit(ctx, '#6A3E22', -50, -170, 50, 0); ctx.beginPath(); ctx.roundRect(-55, -170, 110, 170, [55, 55, 0, 0]); ctx.fill();
  ctx.strokeStyle = '#4A2A16'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -165); ctx.lineTo(0, 0); ctx.stroke();
  ctx.fillStyle = '#2A3346'; ctx.beginPath(); ctx.arc(0, -250, 34, 0, TAU); ctx.fill(); ctx.strokeStyle = '#C99A3A'; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
}
export function chapel(ctx, x, y, s) {                               // tiny white chapel for a hilltop, seen from far away
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  ctx.fillStyle = lit(ctx, '#FFFFFF', -40, -60, 40, 0, { k: 0.5 }); ctx.fillRect(-40, -45, 80, 45); ctx.fillRect(-14, -80, 28, 40);
  ctx.fillStyle = '#C2562F'; ctx.beginPath(); ctx.moveTo(-46, -45); ctx.lineTo(0, -66); ctx.lineTo(46, -45); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-18, -80); ctx.lineTo(0, -98); ctx.lineTo(18, -80); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ── modern skyline: towers with gradient glass and a few windows lit (animated slowly)
export function skyline(ctx, x, y, w, { seed = 6, t = 0, h = 520, k = 1, n = 9, hour = 0.5 } = {}) {
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const kk = clamp(k * 1.6 - i * 0.07); if (kk <= 0) continue;
    const hh = h * (0.35 + 0.65 * hash01(i, seed)) * E3(kk), bx = x - w / 2 + i * bw + bw * 0.08 * hash01(i + 1, seed), bww = bw * (0.75 + 0.2 * hash01(i + 2, seed));
    const base = ['#5A6F94', '#6C7FA2', '#4E5F80', '#7A8CAE', '#8A7F9E'][Math.floor(hash01(i + 4, seed) * 5)];
    ctx.fillStyle = lit(ctx, base, bx, y - hh, bx + bww, y, { k: 0.9 }); ctx.fillRect(bx, y - hh, bww, hh);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(bx, y - hh, bww * 0.2, hh);
    const cols = 3, rows = Math.floor(hh / 34);
    for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) {
      const on = hash01(i * 97 + r * 7 + c + Math.floor(t * 0.5 + hash01(r + c, i)), seed) > (hour > 0.7 ? 0.45 : 0.8);
      ctx.fillStyle = on ? 'rgba(255,224,150,0.85)' : 'rgba(20,30,50,0.35)'; ctx.fillRect(bx + bww * (0.15 + c * 0.27), y - hh + r * 34, bww * 0.18, 16);
    }
  }
}
const E3 = (k) => 1 - (1 - k) ** 3;

// ── river: a ribbon along points, deep centre, light banks, moving glints
export function river(ctx, pts, { width = 90, t = 0, k = 1, color = '#3E8FCB' } = {}) {
  if (k <= 0) return; const n = Math.max(2, Math.ceil(pts.length * k));
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; ctx.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2); } ctx.lineTo(...pts[n - 1]); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  path(); ctx.strokeStyle = '#C9B98A'; ctx.lineWidth = width * 1.25; ctx.stroke();             // sandy bank
  path(); ctx.strokeStyle = shadeHex(color, 0.2); ctx.lineWidth = width; ctx.stroke();
  path(); ctx.strokeStyle = shadeHex(color, -0.15); ctx.lineWidth = width * 0.55; ctx.stroke();
  path(); ctx.setLineDash([width * 0.25, width * 0.9]); ctx.lineDashOffset = -t * width * 0.8; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = width * 0.08; ctx.stroke();
  ctx.restore();
}

// ── Muisca house (bohío): round bahareque wall, conical thatch roof with straw strokes
export function bohio(ctx, x, y, s, { t = 0, k = 1, smoke = 0 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s / 200, (s / 200) * clamp(k * 1.1));
  contact(ctx, 0, 0, 230, { a: 0.35 });
  ctx.fillStyle = lit(ctx, '#C9A27A', -90, -110, 90, 0, { k: 0.9 }); ctx.beginPath(); ctx.moveTo(-85, -100); ctx.lineTo(-85, -6); ctx.quadraticCurveTo(0, 14, 85, -6); ctx.lineTo(85, -100); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.35)'; ctx.lineWidth = 3; for (let i = -70; i <= 70; i += 20) { ctx.beginPath(); ctx.moveTo(i, -98); ctx.lineTo(i + 2, -4); ctx.stroke(); }
  ctx.fillStyle = '#3A2414'; ctx.beginPath(); ctx.roundRect(-22, -70, 44, 68, [22, 22, 0, 0]); ctx.fill();
  // roof
  ctx.beginPath(); ctx.moveTo(-112, -92); ctx.quadraticCurveTo(0, -70, 112, -92); ctx.lineTo(4, -238); ctx.lineTo(-4, -238); ctx.closePath();
  ctx.fillStyle = lit(ctx, '#D9B45A', -110, -240, 110, -80, { k: 1 }); ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(120,80,20,0.45)'; ctx.lineWidth = 3;
  for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(i * 2, -236); ctx.lineTo(i * 10, -80); ctx.stroke(); }
  for (let r = 0; r < 4; r++) { ctx.strokeStyle = 'rgba(120,80,20,0.35)'; ctx.beginPath(); ctx.moveTo(-112, -92 - r * 36); ctx.quadraticCurveTo(0, -70 - r * 36, 112, -92 - r * 36); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.moveTo(30, -236); ctx.lineTo(112, -92); ctx.quadraticCurveTo(70, -80, 40, -76); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7A5222'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -236); ctx.lineTo(0, -262); ctx.stroke();
  if (smoke > 0) for (let i = 0; i < 4; i++) { const p = (t * 0.35 + i / 4) % 1; ctx.fillStyle = `rgba(235,235,235,${0.45 * smoke * (1 - p)})`; ctx.beginPath(); ctx.arc(Math.sin(p * 5 + i) * 14 + p * 30, -270 - p * 160, 14 + p * 26, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// cercado: a ring of wooden posts (draw half 'back' before the huts and 'front' after them)
export function palisade(ctx, cx, cy, rx, ry, { half = 'both', k = 1, h = 70, n = 46 } = {}) {
  if (k <= 0) return; ctx.save();
  const posts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, front = Math.sin(a) > 0; if ((half === 'back' && front) || (half === 'front' && !front)) continue; posts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, a]); }
  posts.sort((p, q) => p[1] - q[1]);
  posts.forEach(([x, y], i) => { const ph = h * clamp(k * 1.3 - (i / posts.length) * 0.3) * (0.9 + 0.2 * hash01(i, 5)) * (0.75 + 0.25 * (y - cy + ry) / (2 * ry));
    if (ph <= 1) return;
    ctx.fillStyle = lit(ctx, '#8A5A2E', x - 8, y - ph, x + 8, y, { k: 0.8 }); ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 7, y - ph + 8); ctx.lineTo(x, y - ph); ctx.lineTo(x + 7, y - ph + 8); ctx.lineTo(x + 7, y); ctx.closePath(); ctx.fill(); });
  ctx.restore();
}
// labranza: crop rows in perspective (narrow far, wide near)
export function fields(ctx, x, y, w, h, { k = 1, seed = 8, rows = 9 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * k, h); ctx.clip();
  const colors = ['#8CBF4A', '#C9A35A', '#6FA640', '#B88A44', '#9CCB5A'];
  for (let i = 0; i < rows; i++) { const y0 = y + (h * (i / rows) ** 1.4), y1 = y + (h * ((i + 1) / rows) ** 1.4);
    ctx.fillStyle = lit(ctx, colors[Math.floor(hash01(i, seed) * colors.length)], x, y0, x + w, y1, { k: 0.4 }); ctx.fillRect(x, y0, w, y1 - y0 + 1);
    ctx.strokeStyle = 'rgba(60,40,20,0.25)'; ctx.lineWidth = 1 + 2 * (i / rows); for (let j = 0; j < 6; j++) { const yy = y0 + ((y1 - y0) * j) / 6; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); } }
  ctx.restore();
}
export function tree(ctx, x, y, s, { t = 0, seed = 1, color = '#3E8A3E' } = {}) {
  ctx.save(); ctx.translate(x, y); const sw = Math.sin(t * 1.5 + seed) * 0.03; ctx.rotate(sw); contact(ctx, 0, 0, s * 0.9, { a: 0.3 });
  ctx.fillStyle = lit(ctx, '#7A4E2A', -s * 0.05, -s * 0.5, s * 0.05, 0); ctx.fillRect(-s * 0.05, -s * 0.5, s * 0.1, s * 0.5);
  [[0, -0.75, 0.32], [-0.2, -0.6, 0.24], [0.2, -0.6, 0.24]].forEach(([px, py, r]) => { ctx.fillStyle = radialLit(ctx, color, px * s, py * s, r * s); ctx.beginPath(); ctx.arc(px * s, py * s, r * s, 0, TAU); ctx.fill(); });
  ctx.restore();
}

// ── a wooden road sign with a name: letters can be crossed out (cross 0..1) when the name changes
export function sign(ctx, x, y, text, { k = 1, size = 90, color = '#F6E7C1', ink = '#3A2414', cross = 0, rot = -0.03, post = true } = {}) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot);
  ctx.font = `900 ${size}px Heavy`; const w = ctx.measureText(text).width + size * 0.9, h = size * 1.45;
  if (post) { ctx.fillStyle = lit(ctx, '#7A4E2A', -12, 0, 12, size * 3); ctx.fillRect(-w * 0.32, h * 0.3, size * 0.22, size * 2.4); ctx.fillRect(w * 0.32 - size * 0.22, h * 0.3, size * 0.22, size * 2.4); }
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 12, w, h, size * 0.2); ctx.fill();
  ctx.fillStyle = lit(ctx, color, -w / 2, -h / 2, w / 2, h / 2, { k: 0.6 }); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, size * 0.2); ctx.fill();
  ctx.strokeStyle = shadeHex(color.length === 7 ? color : '#F6E7C1', -0.35); ctx.lineWidth = size * 0.07; ctx.stroke();
  ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.04);
  if (cross > 0) { ctx.strokeStyle = '#E63B2E'; ctx.lineWidth = size * 0.16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w * 0.42, size * 0.05); ctx.lineTo(-w * 0.42 + w * 0.84 * clamp(cross), size * 0.05); ctx.stroke(); }
  ctx.restore();
}

// ════ 2026-12-15 (031 Medellín, CALIDAD paso 2b): valley slopes, cable car, a castle on a hill, Roman ruins, a royal parchment.
//   CT.slope(ctx, x0, y0, x1, y1, { seed, k, t, hour })   hillside packed with little brick houses (each pops in with k), lit windows at dusk
//   CT.cableCar(ctx, [x0,y0], [x1,y1], { t, n, col, k })   cable between two towers with gondolas gliding along it (generic, no brand)
//   CT.castle(ctx, x, y, s, { k, flag, t })                medieval castle on a rocky hill (walls, towers, battlements, a flag)
//   CT.ruins(ctx, x, y, s, { k, t })                        Roman theatre: stone tiers (cavea) + broken columns + a half arch
//   CT.scroll(ctx, x, y, w, { lines, k, unroll, seal, title }) parchment that unrolls from the top, with text and a red wax seal
export function slope(ctx, x0, y0, x1, y1, { seed = 11, k = 1, t = 0, hour = 0.5, ground = '#4E7F3E' } = {}) {
  // a hillside covered in brick houses, like the valley slopes of Medellín. (x0,y0) = foot, (x1,y1) = top; the top may be on either side.
  ctx.save();
  if (x1 < x0) { ctx.translate(x0 + x1, 0); ctx.scale(-1, 1); }
  const L = Math.min(x0, x1), R = Math.max(x0, x1), w = R - L;
  const top = (f) => y0 + (y1 - y0) * Math.pow(Math.sin(clamp(f) * Math.PI / 2), 0.7);       // convex mound, flattening at the summit
  ctx.beginPath(); ctx.moveTo(L - 60, y0 + 60);
  for (let i = 0; i <= 24; i++) { const f = i / 24; ctx.lineTo(L + w * f, top(f)); }
  ctx.lineTo(R + 80, y1 + 4); ctx.lineTo(R + 80, y0 + 60); ctx.closePath();
  ctx.fillStyle = lit(ctx, ground, L, y1, R, y0, { k: 0.8 }); ctx.fill();
  ctx.save(); ctx.clip();
  const BR = ['#B8573A', '#C9693F', '#A84B35', '#D07A4E', '#9E4630', '#BF6142'], night = hour > 0.75;
  const cw = 54, rh = 40, cols = Math.ceil(w / cw) + 2, rows = Math.ceil((y0 - y1) / rh) + 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, h1 = hash01(i, seed), h2 = hash01(i + 3, seed);
    const bx = L + (c - 0.5 + (r % 2) * 0.5) * cw + (h1 - 0.5) * 14, f = (bx - L) / w;
    const by = top(f) + 26 + r * rh + h2 * 8; if (by > y0 + 70) continue;
    if (hash01(i + 11, seed) > 0.93) { tree(ctx, bx, by + 6, 62, { t, seed: i }); continue; }                 // a few trees between the houses
    const kk = clamp(k * 1.6 - (1 - f) * 0.6 - r * 0.02); if (kk <= 0) continue;
    const ww = 40 + hash01(i + 2, seed) * 22, hh = (30 + hash01(i + 4, seed) * 30) * E3(kk), col = BR[Math.floor(hash01(i + 5, seed) * BR.length)];
    ctx.fillStyle = 'rgba(40,20,10,0.25)'; ctx.fillRect(bx - ww / 2 + 5, by - hh + 5, ww, hh);
    ctx.fillStyle = lit(ctx, col, bx - ww / 2, by - hh, bx + ww / 2, by, { k: 0.8 }); ctx.fillRect(bx - ww / 2, by - hh, ww, hh);
    ctx.strokeStyle = 'rgba(80,30,20,0.3)'; ctx.lineWidth = 1.3; for (let yy = by - hh + 7; yy < by; yy += 7) { ctx.beginPath(); ctx.moveTo(bx - ww / 2, yy); ctx.lineTo(bx + ww / 2, yy); ctx.stroke(); }
    const roof = hash01(i + 7, seed); ctx.fillStyle = roof > 0.75 ? '#7FA8C9' : roof > 0.4 ? '#8E8A86' : '#C9C3B8'; ctx.fillRect(bx - ww / 2 - 3, by - hh - 5, ww + 6, 5);
    const on = night && hash01(i + Math.floor(t * 0.4), seed + 3) > 0.35;
    ctx.fillStyle = on ? 'rgba(255,214,120,0.95)' : 'rgba(30,40,60,0.7)'; ctx.fillRect(bx - ww * 0.28, by - hh * 0.62, ww * 0.18, hh * 0.28); ctx.fillRect(bx + ww * 0.1, by - hh * 0.62, ww * 0.18, hh * 0.28);
  }
  ctx.restore();
  // rim light along the ridge
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const f = i / 24; i ? ctx.lineTo(L + w * f, top(f)) : ctx.moveTo(L, top(0)); } ctx.stroke();
  ctx.restore();
}
export function cableCar(ctx, a, b, { t = 0, n = 4, col = '#E8C43A', k = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 1.5);
  const tower = (x, y) => { ctx.fillStyle = lit(ctx, '#9AA3B5', x - 10, y - 140, x + 10, y); ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x - 5, y - 150); ctx.lineTo(x + 5, y - 150); ctx.lineTo(x + 14, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5C6478'; ctx.fillRect(x - 30, y - 158, 60, 10); };
  const A = [a[0], a[1] - 150], B = [b[0], b[1] - 150];
  tower(...a); tower(...b);
  const sag = (u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + Math.sin(u * Math.PI) * 40];
  ctx.strokeStyle = '#2A2F3A'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = sag(i / 30); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke();
  for (let i = 0; i < n; i++) {
    const u = (t * 0.05 + i / n) % 1, [px, py] = sag(u), s = 44;
    ctx.strokeStyle = '#2A2F3A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + 30); ctx.stroke();
    ctx.fillStyle = lit(ctx, col, px - s / 2, py + 30, px + s / 2, py + 30 + s * 0.8); ctx.beginPath(); ctx.roundRect(px - s / 2, py + 30, s, s * 0.8, 10); ctx.fill();
    ctx.fillStyle = 'rgba(170,215,255,0.9)'; ctx.fillRect(px - s * 0.38, py + 38, s * 0.76, s * 0.3);
    ctx.strokeStyle = shadeHex(col, -0.4); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(px - s / 2, py + 30, s, s * 0.8, 10); ctx.stroke();
  }
  ctx.restore();
}
export function castle(ctx, x, y, s, { k = 1, flag = '#C8102E', t = 0 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const kk = E3(clamp(k)); ctx.scale(1, kk); ctx.globalAlpha *= clamp(k * 2);
  // rocky hill
  ctx.fillStyle = lit(ctx, '#B69A6A', -s, -s * 0.5, s, 0, { k: 0.8 }); ctx.beginPath(); ctx.moveTo(-s * 1.1, 0); ctx.quadraticCurveTo(-s * 0.5, -s * 0.55, 0, -s * 0.5); ctx.quadraticCurveTo(s * 0.6, -s * 0.5, s * 1.15, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(90,70,40,0.25)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-s * 0.8 + i * s * 0.2, -s * 0.12 - Math.sin(i) * s * 0.06, s * 0.08, s * 0.03, 0, 0, TAU); ctx.fill(); }
  const STONE = '#D8C9A6', base = -s * 0.48;
  const wall = (x0, w, h) => { ctx.fillStyle = lit(ctx, STONE, x0, base - h, x0 + w, base, { k: 0.8 }); ctx.fillRect(x0, base - h, w, h);
    const m = s * 0.045; for (let xx = x0; xx < x0 + w - 1; xx += m * 2) ctx.fillRect(xx, base - h - m, m, m);                  // battlements
    ctx.strokeStyle = 'rgba(110,90,60,0.35)'; ctx.lineWidth = 1.5; for (let yy = base - h + m; yy < base; yy += m) { ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w, yy); ctx.stroke(); } };
  wall(-s * 0.62, s * 1.24, s * 0.2);
  [[-s * 0.66, s * 0.36], [s * 0.5, s * 0.36], [-s * 0.12, s * 0.5]].forEach(([tx, th]) => { wall(tx, s * 0.18, th);
    ctx.fillStyle = '#2A2F3A'; ctx.beginPath(); ctx.roundRect(tx + s * 0.065, base - th * 0.7, s * 0.05, s * 0.09, [s * 0.025, s * 0.025, 0, 0]); ctx.fill(); });
  ctx.fillStyle = '#2A2F3A'; ctx.beginPath(); ctx.roundRect(-s * 0.06, base - s * 0.14, s * 0.12, s * 0.14, [s * 0.06, s * 0.06, 0, 0]); ctx.fill();     // gate
  // flag on the keep
  const fx = -s * 0.03, fy = base - s * 0.55; ctx.strokeStyle = '#3A2F2A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx, fy + s * 0.05); ctx.lineTo(fx, fy - s * 0.16); ctx.stroke();
  ctx.fillStyle = flag; ctx.beginPath(); ctx.moveTo(fx, fy - s * 0.16); for (let i = 0; i <= 8; i++) ctx.lineTo(fx + i * s * 0.02, fy - s * 0.16 + Math.sin(t * 5 + i * 0.8) * s * 0.012); for (let i = 8; i >= 0; i--) ctx.lineTo(fx + i * s * 0.02, fy - s * 0.08 + Math.sin(t * 5 + i * 0.8) * s * 0.012); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function ruins(ctx, x, y, s, { k = 1, t = 0 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(k * 2);
  const ST = '#E2D3B0';
  contact(ctx, 0, 0, s * 2.2, { a: 0.3 });
  // cavea: stone half-rings, outer rows higher; each tier = a lit riser band + a lighter seat on top; the orchestra (a sand half-disc) in front
  const TC = ['#CDBB92', '#D3C29A', '#D9C9A3', '#DFD0AC', '#E5D7B5', '#EBDEBE'];
  for (let i = 0; i < 6; i++) { const r = s * (1 - i * 0.12), ry = r * 0.32, yy = -(5 - i) * s * 0.075, h = s * 0.075;
    ctx.fillStyle = lit(ctx, TC[i], -r, yy - ry, r, yy + h, { k: 0.5 }); ctx.beginPath(); ctx.ellipse(0, yy, r, ry, 0, Math.PI, TAU); ctx.lineTo(r, yy + h); ctx.lineTo(-r, yy + h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(110,85,50,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, yy, r, ry, 0, Math.PI, TAU); ctx.stroke();
    for (let j = 1; j < 6; j++) { const a = Math.PI + (j / 6) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, yy + Math.sin(a) * ry); ctx.lineTo(Math.cos(a) * r * 0.88, yy + Math.sin(a) * ry * 0.88 + h * 0.6); ctx.stroke(); } }  // aisles
  ctx.fillStyle = lit(ctx, '#E9D9A8', -s * 0.4, 0, s * 0.4, s * 0.2, { k: 0.4 }); ctx.beginPath(); ctx.ellipse(0, s * 0.03, s * 0.36, s * 0.11, 0, Math.PI, TAU); ctx.lineTo(s * 0.36, s * 0.06); ctx.lineTo(-s * 0.36, s * 0.06); ctx.fill();
  // broken columns (front) and a half arch
  [[-s * 0.75, 0.9], [-s * 0.45, 0.55], [s * 0.45, 0.75], [s * 0.75, 0.4]].forEach(([cx, hf], i) => { const h = s * 0.7 * hf, w = s * 0.1, kk = E3(clamp(k * 1.6 - i * 0.15));
    ctx.fillStyle = lit(ctx, '#F1E6CC', cx - w / 2, 0, cx + w / 2, 0); ctx.fillRect(cx - w / 2, s * 0.25 - h * kk, w, h * kk);
    ctx.strokeStyle = 'rgba(120,95,60,0.35)'; ctx.lineWidth = 2; for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(cx - w / 2 + j * w / 4, s * 0.25 - h * kk); ctx.lineTo(cx - w / 2 + j * w / 4, s * 0.25); ctx.stroke(); }
    ctx.fillStyle = '#D6C59E'; ctx.fillRect(cx - w * 0.7, s * 0.25 - s * 0.04, w * 1.4, s * 0.04);
    ctx.beginPath(); ctx.moveTo(cx - w / 2, s * 0.25 - h * kk); ctx.lineTo(cx - w * 0.1, s * 0.25 - h * kk - s * 0.04); ctx.lineTo(cx + w / 2, s * 0.25 - h * kk + s * 0.02); ctx.closePath(); ctx.fillStyle = '#F1E6CC'; ctx.fill(); });
  ctx.restore();
}
const shadeHexSafe = (h, f) => shadeHex(h, f);
export function scroll(ctx, x, y, w, { lines = [], k = 1, unroll = 1, seal = 1, title = '' } = {}) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const H = (w * 0.9) * E3(clamp(unroll)), rr = w * 0.06;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 12, 14, w, H);
  ctx.fillStyle = lit(ctx, '#F3E2B8', -w / 2, 0, w / 2, H, { k: 0.7 }); ctx.fillRect(-w / 2, 0, w, H);
  ctx.fillStyle = 'rgba(150,110,50,0.15)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(-w * 0.3 + hash01(i, 4) * w * 0.6, H * hash01(i, 5), w * 0.08, w * 0.04, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, 0, w, H); ctx.clip(); ctx.fillStyle = '#4A3420'; ctx.textAlign = 'center';
  if (title) { ctx.font = `900 ${w * 0.075}px Heavy`; ctx.fillText(title, 0, w * 0.15); }
  ctx.font = `800 ${w * 0.055}px UI`; lines.forEach((l, i) => ctx.fillText(l, 0, w * (title ? 0.27 : 0.15) + i * w * 0.085));
  ctx.restore();
  const roll = (yy) => { ctx.fillStyle = lit(ctx, '#D9BF85', 0, yy - rr, 0, yy + rr); ctx.beginPath(); ctx.roundRect(-w / 2 - rr * 0.5, yy - rr, w + rr, rr * 2, rr); ctx.fill();
    ctx.fillStyle = '#8A6A3A'; ctx.beginPath(); ctx.arc(-w / 2 - rr * 0.5, yy, rr * 0.7, 0, TAU); ctx.arc(w / 2 + rr * 0.5, yy, rr * 0.7, 0, TAU); ctx.fill(); };
  roll(0); roll(H);
  if (seal > 0 && unroll > 0.9) { const sk = E3(clamp(seal)); ctx.save(); ctx.translate(w * 0.3, H - w * 0.12); ctx.scale(sk, sk); ctx.rotate(-0.2);
    ctx.fillStyle = ST_radial(ctx); ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = w * (i % 2 ? 0.085 : 0.1); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(80,0,0,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, w * 0.055, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
const ST_radial = (ctx) => radialLit(ctx, '#B3202A', 0, 0, 60);
