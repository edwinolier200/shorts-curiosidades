// ui.js — v5 on-screen language (inspired by the top LatAm "¿Qué pasaría si…?" Shorts):
// top captions, the day badge that pops then docks in the corner, stat cards, pills, stamps, watermark.
//   import * as UI from './lib/ui.js';
//   UI.captionsTop(ctx, CAP, t)                                  // white, short, keyword in bold yellow, under the YouTube chips
//   UI.dayBadge(ctx, 'SIN COLOMBIA', 'MARTES', t, T.martes)      // pops big, then docks top-left until the next block
//   UI.statCard(ctx, '5.700 M $', 'lo que gana el canal en un año 🚢', t, T.dinero)
//   UI.pill(ctx, 'PRECIO ↑', x, y, t, t0); UI.stamp(ctx, 'EN PARO', x, y, t, t0); UI.watermark(ctx, '@tu.canal')
import { W, H, spring, SPRING, font, text, rrect, clamp, lerp, E, prog, shake } from './motion.js';

export const C = { navy: '#14213D', navyEdge: '#2E4372', yellow: '#FFD60A', red: '#E63B2E', white: '#FFFFFF', ink: '#111111' };
const sp = (t, t0, cfg = SPRING.snappy) => spring(t - t0, cfg);

// ---------------------------------------------------------------- captions at the top (y ~ 330, clear of the Shorts chips)
export function captionsTop(ctx, CAP, t, { y = 340, size = 66, maxW = W - 160 } = {}) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end);
  if (!c) return;
  let s = size;
  const words = c.words.map((wd, i) => wd.o || sentence(wd.w, i === 0 && c.first !== false));
  const measure = (sz) => { let w = 0; c.words.forEach((wd, i) => { ctx.font = font(sz, wd.k ? 800 : 600, 'UI'); w += ctx.measureText(words[i]).width + (i ? sz * 0.28 : 0); }); return w; };
  while (measure(s) > maxW && s > 36) s -= 2;
  const total = measure(s); let x = W / 2 - total / 2;
  const pop = Math.min(1, sp(t, c.t - 0.03, { stiffness: 500, damping: 26 }));
  ctx.save(); ctx.globalAlpha = pop; ctx.translate(0, (1 - pop) * 10);
  ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3; ctx.textAlign = 'left';
  c.words.forEach((wd, i) => {
    const str = words[i]; ctx.font = font(s, wd.k ? 800 : 600, 'UI');
    const active = t >= wd.t - 0.03;
    ctx.fillStyle = !active ? 'rgba(255,255,255,0.55)' : wd.k ? C.yellow : C.white;
    if (i) x += s * 0.28;
    ctx.fillText(str, x, y); x += ctx.measureText(str).width;
  });
  ctx.restore();
}
// Captions store the original spelling in "o" (captions.py v5). Fallback for old upper-case captions: lower-case,
// capitalising only the first word of a chunk (after ¿ or ¡). Proper nouns need "o" to keep their capital.
function sentence(w, first) {
  if (/[a-záéíóúñ]/.test(w) || /\d/.test(w) || /^[A-Z]{1,3}\.?$/.test(w) && w.includes('.')) return w;
  const l = w.toLowerCase();
  if (!first) return l;
  const i = l.search(/[a-záéíóúñü]/); return i < 0 ? l : l.slice(0, i) + l.charAt(i).toUpperCase() + l.slice(i + 1);
}

// ---------------------------------------------------------------- day badge: big pop for ~0.9 s, then docks in the corner
function badge(ctx, series, label, s) {
  ctx.save(); ctx.scale(s, s);
  ctx.font = font(96, 400, 'Display'); ctx.letterSpacing = '3px'; const lw = ctx.measureText(label).width; ctx.letterSpacing = '0px';
  ctx.font = font(30, 800, 'UI'); const sw = ctx.measureText(series).width;
  const w = Math.max(lw + 80, sw + 60), h = 150;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(ctx, -w / 2 + 6, -h / 2 + 10, w, h, 18); ctx.fill();
  ctx.fillStyle = C.white; rrect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fill();
  ctx.fillStyle = C.red; rrect(ctx, -sw / 2 - 26, -h / 2 - 22, sw + 52, 50, 10); ctx.fill();
  text(ctx, series, 0, -h / 2 + 14, font(30, 800, 'UI'), C.white, 'center', 1);
  text(ctx, label, 0, h / 2 - 34, font(96, 400, 'Display'), C.ink, 'center', 3);
  ctx.restore();
}
export function dayBadge(ctx, series, label, t, t0, { tEnd = Infinity, cx = W / 2, cy = 760, dock = [150, 470], dockScale = 0.42 } = {}) {
  if (t < t0 || t >= tEnd) return;
  const k = sp(t, t0, SPRING.bouncy), d = E.inOutCubic(prog(t, t0 + 0.9, t0 + 1.3));
  const x = lerp(cx, dock[0], d), y = lerp(cy, dock[1], d), s = lerp(Math.min(1.1, k) * 1.25, dockScale, d);
  ctx.save(); ctx.translate(x, y); ctx.rotate(lerp(-0.06, -0.03, d)); badge(ctx, series, label, s); ctx.restore();
}

// ---------------------------------------------------------------- stat card: big yellow number + one small line
export function statCard(ctx, big, small, t, t0, { y = 1180, tEnd = Infinity } = {}) {
  if (t < t0 || t >= tEnd) return;
  const k = Math.min(1, sp(t, t0, SPRING.bouncy));
  ctx.save(); ctx.font = font(96, 400, 'Display'); const bw = ctx.measureText(big).width;
  ctx.font = font(32, 800, 'UI'); const swd = ctx.measureText(small).width;
  const w = Math.max(bw, swd) + 90, h = 190;
  ctx.translate(W / 2, y + (1 - k) * 60); ctx.globalAlpha = k;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -w / 2 + 6, -h / 2 + 10, w, h, 24); ctx.fill();
  ctx.fillStyle = C.navy; rrect(ctx, -w / 2, -h / 2, w, h, 24); ctx.fill();
  ctx.strokeStyle = C.navyEdge; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, big, 0, 12, font(96, 400, 'Display'), C.yellow, 'center', 2);
  text(ctx, small, 0, 66, font(32, 800, 'UI'), C.white, 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- yellow pill label (with optional arrow ↑ ↓)
export function pill(ctx, str, x, y, t, t0, { tEnd = Infinity, bg = C.yellow, fg = C.ink, size = 54, rot = -0.03 } = {}) {
  if (t < t0 || t >= tEnd) return;
  const k = Math.min(1.1, sp(t, t0, SPRING.bouncy));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = font(size, 400, 'Display'); const w = ctx.measureText(str).width + size * 0.9, h = size * 1.3;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(ctx, -w / 2 + 5, -h / 2 + 8, w, h, 14); ctx.fill();
  ctx.fillStyle = bg; rrect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill();
  text(ctx, str, 0, size * 0.36, font(size, 400, 'Display'), fg, 'center', 2);
  ctx.restore();
}
// ---------------------------------------------------------------- red stamp that slams in (EN PARO, CANCELADO, PROHIBIDO)
export function stamp(ctx, str, x, y, t, t0, { size = 90, rot = -0.14, tEnd = Infinity } = {}) {
  if (t < t0 || t >= tEnd) return;
  const s = spring(t - t0, { stiffness: 520, damping: 26 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(2.4, 1, Math.min(1, s)); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, s * 1.6);
  ctx.font = font(size, 400, 'Display'); ctx.letterSpacing = '6px'; const w = ctx.measureText(str).width + size * 0.7; ctx.letterSpacing = '0px';
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; rrect(ctx, -w / 2, -size * 0.62, w, size * 1.15, 14); ctx.fill();
  ctx.strokeStyle = C.red; ctx.lineWidth = size * 0.09; ctx.stroke();
  text(ctx, str, 0, size * 0.36, font(size, 400, 'Display'), C.red, 'center', 6);
  ctx.restore();
}
// ---------------------------------------------------------------- channel watermark (left, mid-height: clear of the Shorts UI)
// The render can swap the handle per platform: node engine/render.mjs ... --handle @saludcondontito (Instagram). Default: YouTube.
export const HANDLE = (typeof location !== 'undefined' && new URLSearchParams(location.search).get('handle')) || '@EdinTops16';
export function watermark(ctx, handle = HANDLE, { y = H * 0.58 } = {}) {
  if (!handle) return;
  ctx.save(); ctx.globalAlpha = 0.55; ctx.font = font(30, 800, 'UI'); ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillText(handle, 62, y + 2); ctx.fillStyle = '#fff'; ctx.fillText(handle, 60, y);
  ctx.restore();
}
// ---------------------------------------------------------------- v5 set: navy "sky" + warm wooden table, the stage every 3D object sits on
export function stage(ctx, { horizon = 0.36 } = {}) {
  const hy = H * horizon;
  const sky = ctx.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, '#0E1730'); sky.addColorStop(1, '#1B2A52');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hy);
  const wood = ctx.createLinearGradient(0, hy, 0, H); wood.addColorStop(0, '#B8713A'); wood.addColorStop(1, '#7A4320');
  ctx.fillStyle = wood; ctx.fillRect(0, hy, W, H - hy);
  ctx.save(); ctx.globalAlpha = 0.12; ctx.strokeStyle = '#3A1E0C';
  for (let i = 0; i < 26; i++) { const y = hy + (i / 26) ** 1.6 * (H - hy); ctx.lineWidth = 1 + i * 0.12; ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + 6, W * 0.7, y - 6, W, y + 2); ctx.stroke(); }
  ctx.restore();
}
// ---------------------------------------------------------------- A/B challenge with delayed answer (2026-12-07, weekly study: comments come from challenges)
// UI.quiz(ctx, t, { a: 'LA SANGRE', b: 'EL NERVIO', t0, tA, tB, count: [t3, t2, t1], tReveal, correct: 'b', tEnd, iconA, iconB })
//   two option cards (A left, B right) pop in on their words, a 3-2-1 ring counts down, "ESCRIBE A O B" invites the comment,
//   then the right card turns green with ✓ and grows, the wrong one dims with ✗. iconA/iconB(ctx, size) draw at the origin.
export function quiz(ctx, t, { a, b, t0, tA = t0, tB = t0, count = [], tReveal = Infinity, correct = 'b', tEnd = Infinity, iconA = null, iconB = null, y = 1020, banner = 'ESCRIBE A O B EN LOS COMENTARIOS' } = {}) {
  if (t < t0 - 0.05 || t > tEnd + 0.3) return;
  const out = 1 - E.inCubic(prog(t, tEnd - 0.05, tEnd + 0.25)), rv = clamp((t - tReveal) / 0.35);
  const opt = (L, label, x, tt, icon) => {
    const k = (t < tt - 0.1 ? 0 : Math.min(1, sp(t, tt - 0.1, SPRING.bouncy))) * out; if (k <= 0.001) return;
    const good = (L === 'A' ? 'a' : 'b') === correct, s = k * (1 + (good ? 0.08 : -0.08) * rv);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 1.4) * (good ? 1 : 1 - 0.55 * rv);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -200 + 10, -230 + 14, 400, 460, 36); ctx.fill();
    ctx.fillStyle = rv > 0 && good ? '#1E9E58' : '#14213D'; rrect(ctx, -200, -230, 400, 460, 36); ctx.fill();
    ctx.strokeStyle = rv > 0 ? (good ? '#3BE37A' : '#FF5A66') : C.yellow; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.arc(0, -230, 62, 0, 6.283); ctx.fill(); ctx.strokeStyle = '#14121C'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#14121C'; ctx.font = font(84, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(L, 0, -200);
    if (icon) { ctx.save(); ctx.translate(0, -10); icon(ctx, 220); ctx.restore(); }
    ctx.fillStyle = '#fff'; ctx.font = font(label.length > 10 ? 48 : 56, 900, 'Heavy'); ctx.fillText(label, 0, 185);
    if (rv > 0) { ctx.save(); ctx.globalAlpha = rv; ctx.translate(150, -170); ctx.fillStyle = good ? '#3BE37A' : '#FF5A66'; ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath();
      if (good) { ctx.moveTo(-22, 2); ctx.lineTo(-6, 20); ctx.lineTo(24, -18); } else { ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.moveTo(18, -18); ctx.lineTo(-18, 18); }
      ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };
  opt('A', a, W / 2 - 235, tA, iconA); opt('B', b, W / 2 + 235, tB, iconB);
  // countdown ring between the cards and the banner
  const ci = count.reduce((acc, c, i) => (t >= c - 0.05 ? i : acc), -1);
  if (ci >= 0 && t < tReveal) {
    const c0 = count[ci], c1 = count[ci + 1] ?? tReveal, k = sp(t, c0 - 0.05, SPRING.bouncy), sweep = clamp((t - c0) / Math.max(0.2, c1 - c0));
    ctx.save(); ctx.translate(W / 2, y + 400); ctx.scale(Math.min(1.15, k), Math.min(1.15, k));
    ctx.fillStyle = 'rgba(8,14,32,0.85)'; ctx.beginPath(); ctx.arc(0, 0, 105, 0, 6.283); ctx.fill();
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 92, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - sweep)); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = font(130, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(String(count.length - ci), 0, 46); ctx.restore();
  }
  const kb = (count.length && t > count[0] - 0.4 ? Math.min(1, sp(t, count[0] - 0.4)) : 0) * (1 - clamp((t - tReveal) / 0.3)) * out;
  if (kb > 0.01 && banner) { ctx.save(); ctx.globalAlpha = Math.min(1, kb); ctx.font = font(44, 900, 'Heavy'); const w = ctx.measureText(banner).width + 60;
    ctx.fillStyle = C.yellow; rrect(ctx, W / 2 - w / 2, y + 560, w, 80, 20); ctx.fill(); ctx.fillStyle = '#14121C'; ctx.textAlign = 'center'; ctx.fillText(banner, W / 2, y + 615); ctx.restore(); }
}

// ---------------------------------------------------------------- punch word (2026-12-09): one huge condensed word slams in over a flat colour
// UI.punch(ctx, 'FÚTBOL', t, t0, { tEnd, bg, fg, sub, icon }) → returns its strength 0..1 (use it to hide what is behind).
//   Needs the Anton font: @font-face { font-family: Anton; src: url(fonts/anton.woff2) } in index.html.
export function punch(ctx, word, t, t0, { tEnd = t0 + 1.0, bg = C.yellow, fg = '#14121C', sub = '', icon = null, rot = -0.05 } = {}) {
  if (t < t0 - 0.02 || t > tEnd + 0.25) return 0;
  const kin = clamp((t - t0 + 0.02) / 0.12), kout = 1 - E.inCubic(prog(t, tEnd, tEnd + 0.22)), k = kin * kout;
  ctx.save(); ctx.globalAlpha = k;
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 60;                                  // speed stripes
  for (let i = -4; i < 10; i++) { const x = i * 220 + ((t - t0) * 900) % 220; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 700, H); ctx.stroke(); }
  const s = 1 + 0.7 * Math.max(0, 1 - spring(t - t0, SPRING.bouncy)) + 0.02 * Math.sin((t - t0) * 6);
  const sh = Math.max(0, 1 - (t - t0) / 0.3) * 18;
  ctx.translate(W / 2 + Math.sin(t * 90) * sh, H * 0.5 + Math.cos(t * 77) * sh); ctx.rotate(rot); ctx.scale(s, s);
  let sz = 330; ctx.font = font(sz, 400, 'Anton'); while (ctx.measureText(word).width > W - 110 && sz > 120) { sz -= 10; ctx.font = font(sz, 400, 'Anton'); }
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillText(word, 14, sz * 0.36 + 18);
  ctx.strokeStyle = /^#f{3,6}$/i.test(fg) ? '#14121C' : '#fff'; ctx.lineWidth = 26; ctx.strokeText(word, 0, sz * 0.36);
  ctx.fillStyle = fg; ctx.fillText(word, 0, sz * 0.36);
  if (icon) { ctx.save(); ctx.translate(0, -sz * 0.75); icon(ctx, 260); ctx.restore(); }
  if (sub) { ctx.font = font(56, 900, 'Heavy'); const w = ctx.measureText(sub).width + 60; ctx.fillStyle = '#14121C'; rrect(ctx, -w / 2, sz * 0.55, w, 92, 20); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(sub, 0, sz * 0.55 + 66); }
  ctx.restore();
  return k;
}

// ---------------------------------------------------------------- series card (2026-12-09): today's episode ✓ + the next ones with a padlock
// UI.seriesCard(ctx, t, t0, { series: 'MIÉRCOLES DE ARTISTAS', eps: [{ tag: 'HOY', title: '...', done: true }, { tag: '16 DIC', title: '...' }], tEnd })
export function seriesCard(ctx, t, t0, { series = '', eps = [], tEnd = Infinity, y = 700 } = {}) {
  if (t < t0 - 0.05 || t > tEnd + 0.3) return;
  const out = 1 - E.inCubic(prog(t, tEnd - 0.05, tEnd + 0.25));
  const kh = Math.min(1, sp(t, t0, SPRING.bouncy)) * out;
  ctx.save(); ctx.globalAlpha = Math.min(1, kh * 1.4); ctx.translate(W / 2, y); ctx.scale(kh, kh);
  ctx.font = font(58, 900, 'Heavy'); const w = ctx.measureText(series).width + 70;
  ctx.fillStyle = C.red; rrect(ctx, -w / 2, -60, w, 100, 24); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(series, 0, 10); ctx.restore();
  eps.forEach((ep, i) => {
    const k = Math.min(1, sp(t, t0 + 0.25 + i * 0.22, SPRING.bouncy)) * out; if (k <= 0.001) return;
    const yy = y + 150 + i * 210, nxt = !ep.done && i === eps.findIndex((e) => !e.done);
    ctx.save(); ctx.translate(W / 2 + (1 - k) * 300, yy); ctx.globalAlpha = Math.min(1, k * 1.4) * (ep.done || nxt ? 1 : 0.7);
    const bw = 900, bh = 170;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -bw / 2 + 8, -bh / 2 + 12, bw, bh, 30); ctx.fill();
    ctx.fillStyle = ep.done ? '#1E9E58' : nxt ? C.navy : '#2A2F45'; rrect(ctx, -bw / 2, -bh / 2, bw, bh, 30); ctx.fill();
    if (nxt) { ctx.strokeStyle = C.yellow; ctx.lineWidth = 8 + 3 * Math.sin(t * 7); ctx.stroke(); }
    ctx.fillStyle = ep.done ? '#3BE37A' : C.yellow; rrect(ctx, -bw / 2 + 24, -42, 190, 84, 18); ctx.fill();
    ctx.fillStyle = '#14121C'; ctx.font = font(44, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(ep.tag, -bw / 2 + 119, 16);
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; let fs = 50; ctx.font = font(fs, 900, 'Heavy');
    while (ctx.measureText(ep.title).width > bw - 380 && fs > 30) { fs -= 2; ctx.font = font(fs, 900, 'Heavy'); }
    ctx.fillText(ep.title, -bw / 2 + 240, fs * 0.35);
    ctx.translate(bw / 2 - 70, 0);
    if (ep.done) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-8, 22); ctx.lineTo(28, -20); ctx.stroke(); }
    else { const wob = nxt ? Math.sin(t * 9) * 0.12 : 0; ctx.rotate(wob);                        // padlock
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(0, -14, 22, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = C.yellow; rrect(ctx, -34, -14, 68, 54, 10); ctx.fill(); ctx.fillStyle = '#14121C'; ctx.beginPath(); ctx.arc(0, 8, 8, 0, 6.283); ctx.fill(); ctx.fillRect(-3, 8, 6, 18); }
    ctx.restore();
  });
}
