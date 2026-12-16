// stage2d.js — the artists kit (CALIDAD paso 3): a concert stage and its props, in the sticker style, with one light from the top-left.
// No faces, no real people, no logos: silhouettes from behind, generic headlines, a generic certificate.
//   stage(ctx, t, { hue, crowd, beams, screen, haze })   night stage: truss with lamps, LED screen, sweeping beams, haze, crowd with phones up
//   marquee(ctx, t, txt, x, y, k, { size })              a name in lights with chasing bulbs
//   mic(c, s)                                            microphone on a stand (sticker art: draw at origin in a box of size s)
//   goldRecord(ctx, x, y, r, { t, k, label })            spinning gold record with a label
//   headline(ctx, x, y, w, { k, title, sub, t })         a generic newspaper front page that drops in
//   phone(ctx, x, y, h, { t, k, count, unit, comments, likes })   phone with a play counter and comments that scroll up
//   certificate(ctx, x, y, w, { k, title, lines, t })    a generic world-record certificate with a gold seal and ribbons
//   counter(ctx, x, y, value, { size, k, suffix, col })  big rolling number (pass the value you want shown at time t)
//   confetti(ctx, t, t0, k, { n })                       falling confetti
import { W, H, E, clamp, font, rrect, hash01, TAU } from './motion.js';
import { lit, radialLit, shadeHex } from './style2d.js';

const GOLD = '#FFC94A', PINK = '#FF4FA3', CYAN = '#3FE0FF', INK = '#14121C', VIOLET = '#9B6BFF';
const E3 = (k) => 1 - (1 - k) ** 3;

export function stage(ctx, t, { hue = 0, crowd = 1, beams = 1, screen = null, haze = 1 } = {}) {
  const top = ['#1B0B3A', '#0B1F3A', '#2A0B24', '#06202A'][hue], mid = ['#3C1670', '#123E6A', '#5A1240', '#0E4A52'][hue];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(0.62, mid); g.addColorStop(1, '#0A0614');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // LED screen at the back (a soft pulsing grid; callers may draw on it via screen(ctx, x, y, w, h))
  const sx = 140, sy = 560, sw = W - 280, sh = 640;
  ctx.fillStyle = lit(ctx, '#151028', sx, sy, sx + sw, sy + sh, { k: 0.5 }); rrect(ctx, sx - 14, sy - 14, sw + 28, sh + 28, 18); ctx.fill();
  const sg = ctx.createRadialGradient(W / 2, sy + sh * 0.5, 40, W / 2, sy + sh * 0.5, sw * 0.7);
  sg.addColorStop(0, ['#7A3CFF', '#2F8CFF', '#FF3C8E', '#18D6C8'][hue]); sg.addColorStop(1, '#120A26');
  ctx.save(); ctx.globalAlpha = 0.55 + 0.15 * Math.sin(t * 2.2); ctx.fillStyle = sg; ctx.fillRect(sx, sy, sw, sh); ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let x = sx; x < sx + sw; x += 16) ctx.fillRect(x, sy, 3, sh); for (let y = sy; y < sy + sh; y += 16) ctx.fillRect(sx, y, sw, 3);
  if (screen) { ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); screen(ctx, sx, sy, sw, sh); ctx.restore(); }
  // truss across the top with par lamps
  ctx.fillStyle = lit(ctx, '#5B6178', 0, 470, 0, 520); ctx.fillRect(0, 470, W, 14); ctx.fillRect(0, 512, W, 14);
  ctx.strokeStyle = '#5B6178'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x < W; x += 42) { ctx.moveTo(x, 484); ctx.lineTo(x + 21, 512); ctx.lineTo(x + 42, 484); } ctx.stroke();
  const LC = [PINK, CYAN, GOLD, VIOLET, PINK, CYAN, GOLD];
  for (let i = 0; i < 7; i++) { const x = 90 + i * 150, on = 0.6 + 0.4 * Math.sin(t * 5 + i * 1.7);
    ctx.fillStyle = lit(ctx, '#2A2E3C', x - 26, 526, x + 26, 580); rrect(ctx, x - 26, 526, 52, 54, 10); ctx.fill();
    ctx.fillStyle = LC[i]; ctx.globalAlpha = on; ctx.beginPath(); ctx.arc(x, 580, 18, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  // sweeping beams from the truss and from the floor
  if (beams > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const beam = (x, y, col, ph, dir, len) => { const a = Math.sin(t * 0.9 + ph) * 0.45; ctx.save(); ctx.translate(x, y); ctx.rotate(dir + a);
      const bg = ctx.createLinearGradient(0, 0, 0, len); bg.addColorStop(0, col); bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.2 * beams; ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-150, len); ctx.lineTo(150, len); ctx.lineTo(14, 0); ctx.fill(); ctx.restore(); };
    for (let i = 0; i < 7; i += 2) beam(90 + i * 150, 590, LC[i], i, 0, 1300);
    [[120, PINK, 0], [540, CYAN, 1.7], [960, GOLD, 3.1]].forEach(([x, col, ph]) => beam(x, 1480, col, ph, Math.PI, 1500));
    ctx.restore(); }
  // haze: soft horizontal bands that drift
  if (haze > 0) { for (let i = 0; i < 4; i++) { const y = 900 + i * 170 + Math.sin(t * 0.4 + i) * 30, hg = ctx.createLinearGradient(0, y - 90, 0, y + 90);
    hg.addColorStop(0, 'rgba(255,255,255,0)'); hg.addColorStop(0.5, `rgba(220,200,255,${0.06 * haze})`); hg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = hg; ctx.fillRect(0, y - 90, W, 180); } }
  // stage floor with footlights
  ctx.fillStyle = lit(ctx, '#2B2140', 0, 1450, 0, 1600); ctx.beginPath(); ctx.moveTo(-40, 1480); ctx.lineTo(W + 40, 1480); ctx.lineTo(W, 1610); ctx.lineTo(0, 1610); ctx.fill();
  ctx.fillStyle = PINK; ctx.fillRect(0, 1478, W, 6);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(t * 6 + i)})`; ctx.beginPath(); ctx.arc(60 + i * 120, 1540, 9, 0, TAU); ctx.fill(); }
  // crowd from behind: heads, shoulders, raised arms and phones with glowing screens
  if (crowd > 0) { const bl = ctx.createLinearGradient(0, 1590, 0, 1900); bl.addColorStop(0, `rgba(255,120,200,${0.45 * crowd})`); bl.addColorStop(1, 'rgba(60,20,90,0)');
    ctx.fillStyle = bl; ctx.fillRect(0, 1590, W, 310); }                                                       // stage light spilling over the crowd
  if (crowd > 0) for (let row = 0; row < 3; row++) {
    const shade = ['#1A1030', '#100A20', '#07040F'][row];
    for (let i = 0; i < 14; i++) {
      const x = i * 84 + (row % 2 ? 42 : 0) - 20 + hash01(i, 20 + row) * 24, bob = Math.abs(Math.sin(t * 4 + i * 1.3 + row)) * 16 * crowd, y = 1620 + row * 100 - bob, r = 30 + row * 4;
      ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); rrect(ctx, x - r * 1.6, y + r * 0.8, r * 3.2, 300, r * 1.2); ctx.fill();
      ctx.strokeStyle = `rgba(255,170,230,${0.55 - row * 0.12})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r - 2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();      // rim light
      ctx.beginPath(); ctx.moveTo(x - r * 1.5, y + r * 1.3); ctx.quadraticCurveTo(x - r * 1.5, y + r * 0.85, x - r * 0.8, y + r * 0.85); ctx.moveTo(x + r * 0.8, y + r * 0.85); ctx.quadraticCurveTo(x + r * 1.5, y + r * 0.85, x + r * 1.5, y + r * 1.3); ctx.stroke();
      const h1 = hash01(i, 30 + row);
      if (h1 > 0.5) { const side = h1 > 0.75 ? 1 : -1; ctx.save(); ctx.translate(x + side * r * 0.9, y + r); ctx.rotate(side * (0.25 + Math.sin(t * 5 + i) * 0.15)); ctx.fillStyle = shade; rrect(ctx, -11, -150, 22, 160, 11); ctx.fill();
        if (h1 > 0.62) { ctx.fillStyle = '#0B0B12'; rrect(ctx, -18, -196, 36, 58, 7); ctx.fill(); ctx.fillStyle = `rgba(190,230,255,${0.75 + 0.25 * Math.sin(t * 3 + i)})`; rrect(ctx, -14, -192, 28, 50, 5); ctx.fill(); }
        ctx.restore(); }
    } }
}

export function marquee(ctx, t, txt, x, y, k, { size = 220, glow = PINK } = {}) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4);
  ctx.font = font(size, 400, 'Anton'); const w = ctx.measureText(txt).width + 120, h = size * 1.25;
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -w / 2 + 12, -h / 2 + 16, w, h, 34); ctx.fill();
  ctx.fillStyle = lit(ctx, '#2A1150', -w / 2, -h / 2, w / 2, h / 2); rrect(ctx, -w / 2, -h / 2, w, h, 34); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 10; ctx.stroke();
  const n = Math.floor((w + h) * 2 / 46); for (let i = 0; i < n; i++) {
    const p = (i / n) * 2 * (w + h); let bx, by; if (p < w) { bx = -w / 2 + p; by = -h / 2; } else if (p < w + h) { bx = w / 2; by = -h / 2 + p - w; } else if (p < 2 * w + h) { bx = w / 2 - (p - w - h); by = h / 2; } else { bx = -w / 2; by = h / 2 - (p - 2 * w - h); }
    const on = (i + Math.floor(t * 10)) % 3 === 0; ctx.fillStyle = on ? '#FFF6C8' : '#8A6A20'; ctx.beginPath(); ctx.arc(bx, by, on ? 10 : 7, 0, TAU); ctx.fill(); }
  ctx.textAlign = 'center'; ctx.shadowColor = glow; ctx.shadowBlur = 30 + 10 * Math.sin(t * 8); ctx.fillStyle = '#FFFFFF'; ctx.fillText(txt, 0, size * 0.36); ctx.shadowBlur = 0;
  ctx.restore();
}

export function mic(c, s) {   // stand + mic, drawn at the origin inside a box of size s
  const r = s * 0.12;
  c.fillStyle = lit(c, '#3A3F55', -s * 0.3, s * 0.4, s * 0.3, s * 0.48); c.beginPath(); c.ellipse(0, s * 0.45, s * 0.26, s * 0.05, 0, 0, TAU); c.fill();     // base
  c.fillStyle = lit(c, '#7A8098', -s * 0.02, -s * 0.2, s * 0.02, s * 0.45); c.fillRect(-s * 0.018, -s * 0.12, s * 0.036, s * 0.57);                  // pole
  c.save(); c.translate(0, -s * 0.14); c.rotate(-0.35);
  c.fillStyle = lit(c, '#20232F', -r * 0.5, 0, r * 0.5, s * 0.26); rrect(c, -r * 0.45, -r * 0.2, r * 0.9, s * 0.24, r * 0.3); c.fill();                // handle
  c.fillStyle = radialLit(c, '#C9CFDF', -r * 0.3, -r * 1.3, r * 1.1); c.beginPath(); c.arc(0, -r * 0.9, r, 0, TAU); c.fill();                    // grille
  c.strokeStyle = 'rgba(40,44,60,0.4)'; c.lineWidth = 2; c.save(); c.beginPath(); c.arc(0, -r * 0.9, r, 0, TAU); c.clip();
  for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * r * 0.24, -r * 2); c.lineTo(i * r * 0.24, 0); c.stroke(); c.beginPath(); c.moveTo(-r, -r * 0.9 + i * r * 0.24); c.lineTo(r, -r * 0.9 + i * r * 0.24); c.stroke(); }
  c.restore(); c.fillStyle = PINK; c.fillRect(-r * 1.02, -r * 0.25, r * 2.04, r * 0.24); c.restore();
}

export function goldRecord(ctx, x, y, r, { t = 0, k = 1, label = '' } = {}) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(14, 18, r, 0, TAU); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, TAU); ctx.fill();
  ctx.fillStyle = radialLit(ctx, '#E9B33A', -r * 0.3, -r * 0.3, r * 1.2); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,10,0.35)'; ctx.lineWidth = 2; for (let rr = r * 0.4; rr < r; rr += 9) { ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.stroke(); }
  ctx.save(); ctx.rotate(t * 2); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -0.3, 0.2); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, Math.PI - 0.3, Math.PI + 0.2); ctx.fill(); ctx.restore();
  ctx.fillStyle = lit(ctx, PINK, -r * 0.35, -r * 0.35, r * 0.35, r * 0.35); ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, r * 0.05, 0, TAU); ctx.fill();
  if (label) { ctx.fillStyle = '#fff'; ctx.font = font(r * 0.11, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(label, 0, -r * 0.12); }
  ctx.restore();
}

export function headline(ctx, x, y, w, { k = 1, title = '', sub = '', t = 0 } = {}) {
  if (k <= 0.001) return; const h = w * 1.25, kk = E3(clamp(k));
  ctx.save(); ctx.translate(x, y - (1 - kk) * 300); ctx.rotate(-0.06 + (1 - kk) * 0.5); ctx.globalAlpha *= clamp(k * 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + 14, -h / 2 + 18, w, h);
  ctx.fillStyle = lit(ctx, '#F4EFE4', -w / 2, -h / 2, w / 2, h / 2, { k: 0.5 }); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = INK; ctx.fillRect(-w / 2 + w * 0.06, -h / 2 + w * 0.05, w * 0.88, w * 0.11);
  ctx.fillStyle = '#F4EFE4'; ctx.font = font(w * 0.07, 400, 'Anton'); ctx.textAlign = 'center'; ctx.fillText('EL DIARIO', 0, -h / 2 + w * 0.135);
  ctx.fillStyle = INK; let size = w * 0.15; ctx.font = font(size, 400, 'Anton');
  const words = title.split(' '), lines = []; let cur = '';
  words.forEach((wd) => { const tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > w * 0.86 && cur) { lines.push(cur); cur = wd; } else cur = tr; }); if (cur) lines.push(cur);
  lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, 0, -h / 2 + w * 0.36 + i * size * 1.05));
  const ty = -h / 2 + w * 0.36 + Math.min(3, lines.length) * size * 1.05;
  if (sub) { ctx.font = font(w * 0.06, 800, 'UI'); ctx.fillStyle = '#5A5260'; ctx.fillText(sub, 0, ty); }
  ctx.fillStyle = lit(ctx, '#9AA3B5', -w * 0.44, ty + 30, 0, ty + 30 + w * 0.4); ctx.fillRect(-w * 0.44, ty + 30, w * 0.42, w * 0.38);           // a picture block (no photo)
  ctx.fillStyle = '#C8C0B4'; for (let i = 0; i < 7; i++) ctx.fillRect(w * 0.03, ty + 34 + i * w * 0.055, w * 0.41 * (i === 6 ? 0.6 : 1), w * 0.022);
  ctx.restore();
}

export function phone(ctx, x, y, h, { t = 0, k = 1, count = '', unit = '', comments = [], likes = '' } = {}) {
  if (k <= 0.001) return; const w = h * 0.5; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.04 * Math.sin(t * 1.5));
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(ctx, -w / 2 + 14, -h / 2 + 18, w, h, w * 0.14); ctx.fill();
  ctx.fillStyle = INK; rrect(ctx, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, w * 0.15); ctx.fill();
  ctx.fillStyle = lit(ctx, '#23263A', -w / 2, -h / 2, w / 2, h / 2); rrect(ctx, -w / 2, -h / 2, w, h, w * 0.13); ctx.fill();
  const sw = w * 0.9, sx = -sw / 2, sy = -h / 2 + w * 0.08, sh = h - w * 0.16;
  ctx.fillStyle = '#0F1020'; rrect(ctx, sx, sy, sw, sh, w * 0.08); ctx.fill();
  ctx.save(); rrect(ctx, sx, sy, sw, sh, w * 0.08); ctx.clip();
  // video area with a play triangle and a progress bar
  const vh = sw * 0.62; const vg = ctx.createLinearGradient(sx, sy, sx + sw, sy + vh); vg.addColorStop(0, '#7A3CFF'); vg.addColorStop(1, '#FF4FA3'); ctx.fillStyle = vg; ctx.fillRect(sx, sy, sw, vh);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.moveTo(-sw * 0.08, sy + vh * 0.32); ctx.lineTo(sw * 0.12, sy + vh * 0.5); ctx.lineTo(-sw * 0.08, sy + vh * 0.68); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(sx, sy + vh - 8, sw, 8); ctx.fillStyle = '#FF3B3B'; ctx.fillRect(sx, sy + vh - 8, sw * ((t * 0.15) % 1), 8);
  // counter
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = font(sw * 0.13, 900, 'Heavy'); ctx.fillText(count, sx + sw * 0.06, sy + vh + sw * 0.17);
  ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.font = font(sw * 0.065, 800, 'UI'); ctx.fillText(unit, sx + sw * 0.06, sy + vh + sw * 0.27);
  if (likes) { ctx.fillStyle = PINK; ctx.font = font(sw * 0.075, 900, 'Heavy'); ctx.textAlign = 'right'; ctx.fillText('♥ ' + likes, sx + sw * 0.94, sy + vh + sw * 0.27); }
  // comments scroll up
  const cy0 = sy + vh + sw * 0.36, lh = sw * 0.2, scroll = (t * 40) % (lh * Math.max(1, comments.length));
  comments.concat(comments).forEach((cm, i) => { const yy = cy0 + i * lh - scroll; if (yy < cy0 - lh || yy > sy + sh) return;
    ctx.fillStyle = ['#FFC94A', '#3FE0FF', '#FF4FA3', '#3BE37A'][i % 4]; ctx.beginPath(); ctx.arc(sx + sw * 0.11, yy + lh * 0.35, sw * 0.055, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; rrect(ctx, sx + sw * 0.2, yy, sw * 0.74, lh * 0.75, 12); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.font = font(sw * 0.06, 800, 'UI'); ctx.fillText(cm, sx + sw * 0.24, yy + lh * 0.47); });
  ctx.restore();
  ctx.fillStyle = INK; rrect(ctx, -w * 0.16, -h / 2 + w * 0.03, w * 0.32, w * 0.06, w * 0.03); ctx.fill();
  ctx.restore();
}

export function certificate(ctx, x, y, w, { k = 1, title = 'RÉCORD MUNDIAL', lines = [], t = 0 } = {}) {
  if (k <= 0.001) return; const h = w * 0.72; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.03);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + 14, -h / 2 + 18, w, h);
  ctx.fillStyle = lit(ctx, '#FBF4DF', -w / 2, -h / 2, w / 2, h / 2, { k: 0.5 }); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.strokeRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36); ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 + 34, -h / 2 + 34, w - 68, h - 68);
  ctx.textAlign = 'center'; ctx.fillStyle = '#7A5A14'; ctx.font = font(w * 0.08, 400, 'Anton'); ctx.fillText(title, 0, -h / 2 + w * 0.15);
  ctx.fillStyle = INK; ctx.font = font(w * 0.05, 900, 'Heavy'); lines.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + w * 0.27 + i * w * 0.075));
  // seal with ribbons
  const sx = w * 0.3, sy = h * 0.22;
  ctx.fillStyle = '#C8102E'; [[-1, 0.3], [1, -0.3]].forEach(([d, a]) => { ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(d * 8, 0); ctx.lineTo(d * 30, w * 0.16); ctx.lineTo(d * 18, w * 0.14); ctx.lineTo(d * 8, w * 0.17); ctx.lineTo(-d * 10, 0); ctx.fill(); ctx.restore(); });
  ctx.fillStyle = radialLit(ctx, '#F2C14E', sx - 10, sy - 10, w * 0.09); ctx.beginPath();
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24, rr = i % 2 ? w * 0.075 : w * 0.085; ctx.lineTo(sx + Math.cos(a + t * 0.5) * rr, sy + Math.sin(a + t * 0.5) * rr); } ctx.fill();
  ctx.fillStyle = '#B8862A'; ctx.font = font(w * 0.06, 900, 'Heavy'); ctx.fillText('★', sx, sy + w * 0.022);
  ctx.strokeStyle = '#8A8070'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w * 0.38, h * 0.3); ctx.lineTo(-w * 0.05, h * 0.3); ctx.stroke();
  ctx.restore();
}

export function counter(ctx, x, y, value, { size = 200, k = 1, suffix = '', col = GOLD, rot = -0.04 } = {}) {
  if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot);
  const txt = value + suffix; ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillText(txt, 12, size * 0.36 + 16);
  ctx.strokeStyle = INK; ctx.lineWidth = size * 0.14; ctx.strokeText(txt, 0, size * 0.36); ctx.fillStyle = lit(ctx, col, 0, -size * 0.5, 0, size * 0.4); ctx.fillText(txt, 0, size * 0.36);
  ctx.restore();
}

export function confetti(ctx, t, t0, k, { n = 70 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; const C = [GOLD, CYAN, PINK, '#3BE37A', '#FFFFFF', VIOLET];
  for (let i = 0; i < n; i++) { const x = hash01(i, 4) * W, sp = 380 + hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i))); ctx.fillStyle = C[i % C.length]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); }
  ctx.restore();
}
