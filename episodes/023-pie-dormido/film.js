// 023 · ¿Te ha pasado que te levantas y no sientes el pie? — "🫀 Lunes del cuerpo (con Don Tito)".
// What "falls asleep" is the NERVE (KidsHealth; MSD Manual): crossing the legs squeezes the nerve on the outside of the knee
// (MedlinePlus, common peroneal nerve), it gets less blood and stops sending signals; when it wakes, fibres fire in chaos = pins and needles.
// New today: UI.quiz (A/B challenge with 3-2-1 and delayed answer) + organs2d.legNerve + organs2d.brain.
import * as M from './lib/motion.js';
import * as K from './lib/props2d.js';
import * as O from './lib/organs2d.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] }, MOUTH = { fps: 60, v: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'leg', 'pop', { pitch: 'C5' }], [B(T.pie - 0.05), 'numb', 'thud', { gain: 0.6 }],
  [B(S[1]), 'whose', 'whoosh', { len: 0.35 }], [B(T.persona), '?', 'blip', { pitch: 'E6' }],
  [B(S[2]), 'quiz', 'whoosh', { len: 0.4 }], [B(T.sangre), 'A', 'pop', { pitch: 'E5' }], [B(T.nervio), 'B', 'pop', { pitch: 'G5' }],
  [B(T.tres), '3', 'tok'], [B(T.dos), '2', 'tok'], [B(T.uno), '1', 'tok'],
  [B(T.nervio2 - 0.05), 'answer', 'impact', { gain: 0.7 }],
  [B(S[5]), 'cross', 'whoosh', { len: 0.4 }], [B(T.aprietas), 'press', 'thud', { gain: 0.7 }],
  [B(T.rodilla), 'knee', 'blip', { pitch: 'C6' }],
  [B(T.aplastado), 'squash', 'sub', { gain: 0.5 }], [B(T.avisar), 'stop', 'tok'],
  [B(S[8]), 'brain', 'whoosh', { len: 0.4 }], [B(T.noticias), 'x', 'thud', { gain: 0.5 }],
  [B(T.pisas), 'step', 'tok'], [B(T.piso), 'step', 'tok'],
  [B(T.moverte), 'release', 'whoosh', { len: 0.35 }], [B(T.golpe - 0.05), 'wake', 'impact', { gain: 0.8 }],
  [B(T.callan), 'quiet', 'tok'], [B(T.gritan), 'scream', 'blip', { pitch: 'A6' }],
  [B(T.hormigas), 'ants', 'pop', { pitch: 'E6' }],
  [B(S[13]), 'tito', 'whoosh', { len: 0.4 }], [B(T.dedos), 'rule', 'pop', { pitch: 'G5' }],
  [B(T.medico - 0.2), 'careful', 'sub', { gain: 0.5 }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }],
  [B(S[16]), 'share', 'whoosh', { len: 0.4 }], [B(T.pie4), 'foot', 'pop', { pitch: 'E5' }],
  [B(S[17]), 'next', 'whoosh', { len: 0.4 }], [B(T.energia), 'bolt', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', GREEN = '#3BE37A';
const mouthAt = (t) => MOUTH.v[Math.floor(t * MOUTH.fps)] || 0;
const blinkAt = (t) => ((t % 3.3) > 3.18 ? 1 : 0);
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };

function karaoke(ctx, t, y = 330) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end); if (!c) return;
  const words = c.words.map((w) => w.o || w.w); let sz = 66;
  const wd = (w, k) => { ctx.font = font(sz, k ? 900 : 800, k ? 'Heavy' : 'UI'); return ctx.measureText(w).width; };
  const total = () => words.reduce((a, w, i) => a + wd(w, c.words[i].k) + (i ? sz * 0.3 : 0), 0);
  while (total() > W - 140 && sz > 40) sz -= 2;
  let x = W / 2 - total() / 2;
  const k = Math.min(1, spring(t - c.t + 0.03, { stiffness: 600, damping: 28 }));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12); ctx.textAlign = 'left'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  c.words.forEach((w, i) => {
    if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = '#2F6FE0'; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; ctx.fillText(words[i], x, y); x += ww;
  });
  ctx.restore();
}
function card(ctx, text, x, y, size, k, bg = GOLD, fg = '#14121C', rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
function zzz(ctx, x, y, t, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#C9D6FF'; ctx.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const p = ((t * 0.5) + i / 3) % 1; ctx.globalAlpha = k * (1 - p); ctx.font = font(50 + 30 * p, 900, 'Heavy'); ctx.fillText('Z', x + 40 * p + i * 10, y - 150 * p); } ctx.restore(); }
function qmark(ctx, x, y, t, k, size = 120) { pop(ctx, k, x, y + Math.sin(t * 4) * 10, () => { ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.strokeStyle = '#14121C'; ctx.lineWidth = 10; ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); }); }
function drop(ctx, s) { ctx.save(); ctx.scale(s / 220, s / 220); ctx.fillStyle = '#E63B4E'; ctx.beginPath(); ctx.moveTo(0, -90); ctx.bezierCurveTo(30, -40, 70, 0, 70, 30); ctx.arc(0, 30, 70, 0, Math.PI); ctx.bezierCurveTo(-70, 0, -30, -40, 0, -90); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-28, 30, 14, 26, 0.3, 0, 6.283); ctx.fill(); ctx.restore(); }
function cable(ctx, s, t) { ctx.save(); ctx.scale(s / 220, s / 220); ctx.lineCap = 'round'; ctx.shadowColor = '#FFD84D'; ctx.shadowBlur = 20; ctx.strokeStyle = '#FFD84D'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(-90, 50); ctx.bezierCurveTo(-40, -70, 20, 80, 90, -50); ctx.stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = '#FFF3B8'; ctx.lineWidth = 7; ctx.stroke();
  const u = (t * 0.8) % 1, bx = (q) => { const a = 1 - q; return [a * a * a * -90 + 3 * a * a * q * -40 + 3 * a * q * q * 20 + q * q * q * 90, a * a * a * 50 + 3 * a * a * q * -70 + 3 * a * q * q * 80 + q * q * q * -50]; };
  const p = bx(u); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0], p[1], 14, 0, 6.283); ctx.fill(); ctx.restore(); }
function ant(ctx, x, y, s, rot, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#2A1A14'; ctx.strokeStyle = '#2A1A14'; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) { const w = Math.sin(t * 20 + i) * 4; ctx.beginPath(); ctx.moveTo(i * 9, 0); ctx.lineTo(i * 9 + w, -16); ctx.moveTo(i * 9, 0); ctx.lineTo(i * 9 - w, 16); ctx.stroke(); }
  [[-16, 7], [0, 6], [17, 9]].forEach(([cx, r]) => { ctx.beginPath(); ctx.arc(cx, 0, r, 0, 6.283); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(-20, -3); ctx.lineTo(-30, -12); ctx.moveTo(-20, 3); ctx.lineTo(-30, 12); ctx.stroke(); ctx.restore(); }
function sparks(ctx, x, y, r, t, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; for (let i = 0; i < 12; i++) { const a = i * 2.4 + t * 3, d = r * (0.3 + ((t * 1.7 + i * 0.37) % 1) * 0.7), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.6;
  ctx.fillStyle = i % 2 ? '#FFE680' : '#FF8A93'; ctx.beginPath(); ctx.moveTo(px, py - 14); ctx.lineTo(px + 5, py); ctx.lineTo(px, py + 14); ctx.lineTo(px - 5, py); ctx.fill(); } ctx.restore(); }
function bookmark(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.7); ctx.lineTo(s / 2, -s * 0.7); ctx.lineTo(s / 2, s * 0.7); ctx.lineTo(0, s * 0.35); ctx.lineTo(-s / 2, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore(); }
function footprint(ctx, x, y, s, k, grey = 1) { pop(ctx, k, x, y, () => { ctx.scale(s, s); ctx.fillStyle = grey ? '#8A93A8' : '#F2C29B'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 80, 0, 0, 6.283); ctx.fill();
  [[-28, -95, 13], [-8, -104, 12], [12, -102, 11], [29, -94, 10], [42, -80, 9]].forEach(([cx, cy, r]) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fill(); }); }); }

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    MOUTH = await fetch('mouth.json').then((r) => r.json()).catch(() => MOUTH);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.035 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2 + Math.sin(t * 0.2) * 20, -H / 2);
    K.texturedBg(ctx, W, H, si === 4 ? ['#1F5A40', '#0A2418'] : si >= 10 && si <= 12 ? ['#4A2440', '#170A18'] : si === 14 ? ['#3E2A30', '#140B10'] : ['#22406E', '#0C1A33']);
    ctx.restore();
    const mo = mouthAt(t), bl = blinkAt(t);

    // 1 · gancho: the leg, the foot asleep (grey + Zzz) · 2 · "como si fuera de otra persona"
    const k1 = show(t, 0.0, S[2]);
    if (k1 > 0) {
      ctx.save(); ctx.globalAlpha = k1; const J = O.legNerve(ctx, 560, 1120, 900, { t, numb: 1, block: 1 }); ctx.restore();
      zzz(ctx, J.foot[0] + 40, J.foot[1] - 120, t, k1);
      card(ctx, '¿NO SIENTES EL PIE?', 540, 620, 84, show(t, 0.0, S[1], SPRING.bouncy), GOLD);
      card(ctx, '¿DE QUIÉN ES ESTE PIE?', 540, 620, 72, show(t, S[1], S[2], SPRING.bouncy), '#FFFFFF');
      qmark(ctx, J.foot[0] - 160, J.foot[1] - 220, t, show(t, T.otra - 0.1, S[2]));
      UI.pill(ctx, 'LUNES DEL CUERPO', 540, 800, t, 0.2, { tEnd: S[1], size: 40, bg: '#2F6FE0', fg: '#fff' });
      pop(ctx, show(t, 0.15, S[2]), 200, 1760, () => K.tito(ctx, 0, 0, 420, { mouth: mo, blink: bl, mood: 'wow', look: [0.6, -0.3] }));
    }

    // 3-5 · RETO A/B with 3-2-1 → "el nervio"
    if (t > S[2] - 0.1 && t < S[5] + 0.4) {
      card(ctx, 'RETO', 540, 620, 90, show(t, T.reto - 0.1, S[5], SPRING.bouncy), RED, '#fff', -0.04);
      UI.quiz(ctx, t, { a: 'LA SANGRE', b: 'EL NERVIO', t0: S[2], tA: T.sangre, tB: T.nervio, count: [T.tres, T.dos, T.uno], tReveal: T.nervio2 - 0.05, correct: 'b', tEnd: S[5], y: 1020,
        iconA: (c, s) => drop(c, s * 0.9), iconB: (c, s) => cable(c, s, t) });
    }

    // 6 · cruzas las piernas → aprietas el nervio · 7 · pasa por fuera de tu rodilla · 8 · aplastado: menos sangre, deja de avisar
    const k6 = show(t, S[5], S[8]);
    if (k6 > 0) {
      const press = clamp((t - T.cruzas + 0.2) / 0.9), block = clamp((t - T.aplastado) / 1.2);
      ctx.save(); ctx.globalAlpha = k6; const J = O.legNerve(ctx, 580, 1180, 920, { t, press: E.outCubic(press), block, glowKnee: show(t, T.fuera - 0.2, S[8]), numb: block * 0.8 }); ctx.restore();
      card(ctx, 'CRUZAS LAS PIERNAS', 540, 620, 72, show(t, T.cruzas - 0.1, S[6]), '#FFFFFF');
      card(ctx, 'APRIETAS UN NERVIO', 540, 790, 66, show(t, T.aprietas - 0.1, S[6]), GOLD, '#14121C', 0.02);
      card(ctx, 'POR FUERA DE TU RODILLA', 540, 620, 62, show(t, T.fuera - 0.1, S[7]), GOLD);
      if (t > T.fuera - 0.2 && t < S[7] + 0.3) pop(ctx, show(t, T.rodilla - 0.15, S[7]), J.knee[0] + 230, J.knee[1] + 40, () => { ctx.font = font(48, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#FFD84D'; ctx.fillText('← NERVIO', 0, 0); });
      card(ctx, 'LE LLEGA MENOS SANGRE', 540, 620, 60, show(t, T.sangre2 - 0.15, S[8]), RED, '#fff');
      card(ctx, 'DEJA DE AVISAR', 540, 790, 66, show(t, T.avisar - 0.1, S[8]), '#FFFFFF', '#14121C', 0.03);
      zzz(ctx, J.foot[0] + 40, J.foot[1] - 120, t, block);
    }

    // 9 · tu cerebro ya no recibe noticias del pie
    const k9 = show(t, S[8], S[9]);
    if (k9 > 0) {
      pop(ctx, k9, 540, 760, () => O.brain(ctx, 0, 0, 440, { dim: clamp((t - T.noticias + 0.2) * 2) }));
      ctx.save(); ctx.globalAlpha = k9; const J = O.legNerve(ctx, 600, 1420, 620, { t, press: 1, block: 1, numb: 0.8 });
      ctx.strokeStyle = 'rgba(255,216,77,0.8)'; ctx.lineWidth = 8; ctx.setLineDash([20, 18]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(J.hip[0], J.hip[1]); ctx.quadraticCurveTo(J.hip[0] - 120, 1000, 470, 900); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      pop(ctx, show(t, T.noticias - 0.15, S[9], SPRING.bouncy), 300, 1080, () => { ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-45, -45); ctx.lineTo(45, 45); ctx.moveTo(45, -45); ctx.lineTo(-45, 45); ctx.stroke(); });
      card(ctx, 'SIN NOTICIAS DEL PIE', 540, 1050, 56, show(t, T.noticias - 0.1, S[9]), '#FFFFFF', '#14121C', 0.03);
      qmark(ctx, 790, 620, t, show(t, T.noticias, S[9]), 110);
    }

    // 10 · pisas y no sientes el piso
    const k10 = show(t, S[9], S[10]);
    if (k10 > 0) {
      ctx.save(); ctx.globalAlpha = k10; ctx.fillStyle = '#3A4F7A'; ctx.fillRect(60, 1500, W - 120, 10); ctx.restore();
      footprint(ctx, 380, 1330, 1.5, show(t, T.pisas - 0.1, S[10], SPRING.bouncy));
      footprint(ctx, 700, 1180, 1.5, show(t, T.piso - 0.3, S[10], SPRING.bouncy));
      qmark(ctx, 380, 1060, t, show(t, T.pisas + 0.1, S[10]), 100); qmark(ctx, 700, 910, t, show(t, T.piso - 0.1, S[10]), 100);
      card(ctx, 'NO SIENTES EL PISO', 540, 640, 76, show(t, T.pisas - 0.1, S[10]), GOLD);
    }

    // 11 · al moverte, el nervio despierta de golpe · 13 · hormigas en el pie
    const k11 = show(t, S[10], S[11]);
    if (k11 > 0) {
      const rel = clamp((t - T.moverte) / 0.7), wake = clamp((t - T.golpe + 0.1) / 0.3);
      ctx.save(); ctx.globalAlpha = k11; const J = O.legNerve(ctx, 580, 1180, 920, { t, press: 1 - E.outCubic(rel), block: 1 - wake, wake, numb: 0.8 * (1 - wake) }); ctx.restore();
      card(ctx, 'EL NERVIO DESPIERTA', 540, 620, 70, show(t, T.despierta - 0.1, S[11], SPRING.bouncy), GREEN, '#0B2414');
      sparks(ctx, J.foot[0], J.foot[1] - 30, 170, t, wake);
      if (t > T.golpe - 0.05 && t < T.golpe + 0.25) { ctx.save(); ctx.globalAlpha = 0.35 * (1 - (t - T.golpe + 0.05) / 0.3); ctx.fillStyle = '#FFF3B8'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    }

    // 12 · unas fibras se callan y otras gritan (inside the nerve: a bundle of fibres)
    const k12 = show(t, S[11], S[12]);
    if (k12 > 0) {
      const y0 = 860, n = 7;
      ctx.save(); ctx.globalAlpha = k12; ctx.fillStyle = 'rgba(255,216,77,0.12)'; rrect(ctx, 80, y0 - 40, W - 160, n * 80 + 20, 60); ctx.fill(); ctx.strokeStyle = 'rgba(255,216,77,0.6)'; ctx.lineWidth = 6; ctx.stroke();
      for (let i = 0; i < n; i++) { const yy = y0 + i * 80, quiet = i % 3 === 1, loud = !quiet && t > T.gritan - 0.2;
        ctx.strokeStyle = quiet && t > T.callan - 0.1 ? '#4A4F66' : loud ? '#FF5A66' : '#FFD84D'; ctx.lineWidth = 12; ctx.beginPath();
        for (let x = 120; x <= W - 120; x += 12) { const sp = loud ? Math.sin(x * 0.09 + t * 40 + i) * 22 * (0.5 + 0.5 * Math.sin(t * 13 + i)) : 0; x === 120 ? ctx.moveTo(x, yy + sp) : ctx.lineTo(x, yy + sp); } ctx.stroke(); }
      ctx.restore();
      card(ctx, 'SE CALLAN', 300, 640, 66, show(t, T.callan - 0.1, S[12]), '#4A4F66', '#fff', -0.04);
      card(ctx, '¡GRITAN!', 780, 660, 80, show(t, T.gritan - 0.1, S[12], SPRING.bouncy), RED, '#fff', 0.04);
    }

    // 13 · como hormigas en el pie
    const k13 = show(t, S[12], S[13]);
    if (k13 > 0) {
      ctx.save(); ctx.globalAlpha = k13; const J = O.legNerve(ctx, 300, 760, 1150, { t, wake: 1 }); ctx.restore();
      const n = Math.round(12 * clamp((t - T.hormigas + 0.3) / 0.9));
      for (let i = 0; i < n; i++) { const ph = (t * 0.35 + i / 12) % 1; ant(ctx, J.foot[0] - 190 + ph * 380, J.foot[1] - 10 + Math.sin(i * 2.1) * 45 + Math.sin(t * 3 + i) * 6, 2.4, 0.1 * Math.sin(t * 5 + i), t); }
      sparks(ctx, J.foot[0], J.foot[1] - 40, 200, t, k13);
      card(ctx, 'HORMIGAS EN EL PIE', 540, 1480, 70, show(t, T.hormigas - 0.1, S[13], SPRING.bouncy), GOLD);
    }

    // 14 · regla de Don Tito
    const k14 = show(t, S[13], S[14]);
    if (k14 > 0) {
      pop(ctx, k14, 540, 1580, () => K.tito(ctx, 0, 0, 1000, { mouth: mo, blink: bl, mood: 'smile' }));
      card(ctx, 'MUEVE LOS DEDOS', 540, 640, 80, show(t, T.mueve - 0.1, S[14]), GOLD);
      card(ctx, 'ANTES DE PARARTE', 540, 800, 68, show(t, T.pararte - 0.2, S[14]), '#FFFFFF', '#14121C', 0.03);
      pop(ctx, show(t, T.dedos - 0.1, S[14]), 870, 1000, () => footprint(ctx, 0, 0, 1, 1, 0));
      if (t > T.dedos) sparks(ctx, 870, 880, 70, t, show(t, T.dedos, S[14]) * 0.8);
    }

    // 15 · si te pasa seguido sin apretarlo → médico
    const k15 = show(t, S[14], S[15]);
    if (k15 > 0) {
      pop(ctx, k15, 540, 1580, () => K.tito(ctx, 0, 0, 940, { mouth: mo, blink: bl, mood: 'serious' }));
      card(ctx, '¿TE PASA SEGUIDO?', 540, 640, 70, show(t, T.seguido - 0.2, S[15]), '#FFFFFF');
      card(ctx, 'VE AL MÉDICO', 540, 810, 80, show(t, T.medico - 0.2, S[15]), '#E63B2E', '#fff', 0.02);
    }

    // 16 · guarda este video
    const k16 = show(t, S[15], S[16]);
    if (k16 > 0) {
      ctx.save(); ctx.globalAlpha = k16; O.legNerve(ctx, 560, 1320, 700, { t }); ctx.restore();
      pop(ctx, show(t, T.guarda - 0.1, S[16], SPRING.bouncy), 540, 760, () => { bookmark(ctx, 0, 0, 150); ctx.font = font(60, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('GUÁRDALO', 0, 170); });
    }

    // 17 · mándaselo al amigo que se sienta sobre su pie
    const k17 = show(t, S[16], S[17]);
    if (k17 > 0) {
      pop(ctx, k17, 380, 1600, () => K.tito(ctx, 0, 0, 900, { mouth: mo, blink: bl, mood: 'smile', look: [0.5, -0.3] }));
      card(ctx, 'MÁNDASELO AL AMIGO', 540, 640, 72, show(t, T.amigo - 0.1, S[17]), GOLD);
      card(ctx, 'QUE SE SIENTA SOBRE SU PIE', 540, 800, 52, show(t, T.sienta - 0.1, S[17]), '#FFFFFF', '#14121C', 0.03);
      zzz(ctx, 860, 1150, t, show(t, T.pie4 - 0.1, S[17]));
    }

    // 18 · próximo lunes: ¿cuánta energía gasta tu cerebro? → tarjeta final
    const k18 = show(t, S[17], T.end - 1.3);
    if (k18 > 0) {
      card(ctx, 'PRÓXIMO LUNES', 540, 620, 80, show(t, T.lunes - 0.15, T.end - 1.3), GOLD);
      pop(ctx, show(t, T.energia - 0.3, T.end - 1.3), 540, 1000, () => O.brain(ctx, 0, 0, 480, { glow: 0.6 + 0.4 * Math.sin(t * 6) }));
      pop(ctx, show(t, T.energia - 0.1, T.end - 1.3, SPRING.bouncy), 820, 820, () => { ctx.fillStyle = GOLD; ctx.strokeStyle = '#14121C'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(10, -90); ctx.lineTo(-50, 10); ctx.lineTo(0, 10); ctx.lineTo(-15, 90); ctx.lineTo(50, -15); ctx.lineTo(0, -15); ctx.closePath(); ctx.fill(); ctx.stroke(); });
      card(ctx, '¿CUÁNTA ENERGÍA GASTA?', 540, 1330, 60, show(t, T.energia - 0.1, T.end - 1.3), '#FFFFFF');
      pop(ctx, show(t, S[17], T.end - 1.3), 190, 1720, () => K.tito(ctx, 0, 0, 440, { mouth: mo, blink: bl, mood: 'smile', look: [0.6, -0.3] }));
    }
    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(8,14,32,0.9)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { K.tito(ctx, 0, 120, 560, { mouth: 0, blink: bl, mood: 'smile' }); ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -330);
        ctx.font = font(48, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('LUNES DEL CUERPO CON DON TITO', 0, -250); });
      ctx.save(); ctx.globalAlpha = kEnd * 0.9; ctx.font = font(32, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Esto no reemplaza la consulta con tu médico.', W / 2, 1420); ctx.restore(); }
    ST.grade(ctx, W, H, t);                                  // light pass: vignette + fine grain (2026-12-07)
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
