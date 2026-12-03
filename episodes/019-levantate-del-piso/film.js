// 019 · ¿Puedes sentarte en el piso y levantarte sin manos? — "🧪 Prueba en casa (Don Tito)".
// The sitting-rising test (Brito et al. 2012; Araújo et al. 2025, Eur J Prev Cardiol). Protagonist: the athlete "TÚ" doing the test
// with the new skeleton animation A.floorTest (2026-12-03), Don Tito as host, a 10-point score that drops on every support.
import * as M from './lib/motion.js';
import * as K from './lib/props2d.js';
import * as A from './lib/athlete2d.js';
import * as UI from './lib/ui.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect, hash01 } = M;

const S = [], T = {};
let CAP = { captions: [] }, MOUTH = { fps: 60, v: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'athlete', 'pop', { pitch: 'C5' }], [B(T.manos - 0.05), 'no hands', 'thud', { gain: 0.6 }], [B(T.pruebalo), 'try', 'blip', { pitch: 'E6' }],
  [B(S[1]), 'tito', 'whoosh', { len: 0.4 }], [B(T.prueba), 'title', 'pop', { pitch: 'E5' }], [B(T.fuerza), 'chip', 'tok'], [B(T.equilibrio), 'chip', 'tok'],
  [B(S[2]), 'score', 'whoosh', { len: 0.35 }], [B(T.diez), '10', 'impact', { gain: 0.6 }], [B(T.bajar), '5', 'pop', { pitch: 'G5' }], [B(T.subir), '5', 'pop', { pitch: 'C6' }],
  [B(S[3]), 'test', 'whoosh', { len: 0.4 }], [B(T.cruza), 'feet', 'tok'], [B(T.sentarte), 'floor', 'thud', { gain: 0.5 }],
  [B(T.mano), '-1', 'thud'], [B(T.rodilla), '-1', 'thud'],
  [B(T.medio), '-0.5', 'tok'],
  [B(S[6]), 'scale', 'whoosh', { len: 0.35 }], [B(T.bien), 'ok', 'blip', { pitch: 'C6' }], [B(T.entrenar), 'train', 'tok'],
  [B(S[7]), 'study', 'whoosh', { len: 0.4 }], [B(T.mil), 'people', 'coins', { gain: 0.4 }],
  [B(T.doce - 0.05), 'twist', 'sub', { gain: 0.7 }], [B(T.cuatro), '4x', 'impact'],
  [B(S[9]), 'rule', 'whoosh', { len: 0.4 }], [B(T.lejos), 'rule', 'pop', { pitch: 'G5' }],
  [B(S[10]), 'train', 'whoosh', { len: 0.4 }], [B(T.sentadillas), 'squat', 'pop', { pitch: 'E5' }],
  [B(T.medico - 0.2), 'careful', 'sub', { gain: 0.5 }],
  [B(T.si - 0.1), 'yes/no', 'pop', { pitch: 'C6' }], [B(T.guarda), 'save', 'blip', { pitch: 'G6' }],
  [B(S[13]), 'share', 'whoosh', { len: 0.4 }], [B(T.roble), 'oak', 'pop', { pitch: 'E5' }],
  [B(S[14]), 'next', 'whoosh', { len: 0.4 }], [B(T.orina), 'colors', 'pop', { pitch: 'E5' }],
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
function glass(ctx, x, y, w, h, k) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = 'rgba(8,16,36,0.78)'; rrect(ctx, x, y, w, h, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,201,74,0.6)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function floorLine(ctx, k, y = 1500) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#3A4F7A'; ctx.fillRect(60, y, W - 120, 10); ctx.restore(); }
// score badge: big number that drops when a support is used
function scoreBadge(ctx, x, y, v, k, flash = 0) {
  pop(ctx, k, x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(6, 10, 120, 0, 6.283); ctx.fill();
    ctx.fillStyle = v >= 8 ? '#1E9E58' : v >= 6 ? '#E08A1E' : '#C9303C'; ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.fill();
    ctx.strokeStyle = flash > 0 ? `rgba(255,255,255,${flash})` : GOLD; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = font(v % 1 ? 92 : 120, 900, 'Heavy'); ctx.fillText(String(v).replace('.', ','), 0, 40);
    ctx.font = font(30, 900, 'Heavy'); ctx.fillText('PUNTOS', 0, 92); });
}
function minus(ctx, t, at, x, y, txt) { if (t < at - 0.05 || t > at + 1.6) return; const p = clamp((t - at) / 1.6); ctx.save(); ctx.globalAlpha = 1 - E.inCubic(p);
  ctx.font = font(110, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = RED; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.strokeText(txt, x, y - p * 140); ctx.fillText(txt, x, y - p * 140); ctx.restore(); }
function ring(ctx, x, y, r, col, k) { pop(ctx, k, x, y, () => { ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke(); }); }
function person(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.75, s * 0.28, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - s * 0.3, y - s * 0.42, s * 0.6, s * 0.62, s * 0.2); ctx.fill(); }
function oak(ctx, x, y, s, grow) { ctx.save(); ctx.translate(x, y); ctx.scale(s * grow, s * grow);
  ctx.fillStyle = '#6B4426'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-16, -150); ctx.lineTo(16, -150); ctx.lineTo(26, 0); ctx.fill();
  [[0, -230, 110, '#2E8B47'], [-90, -180, 80, '#3FA55A'], [90, -180, 80, '#3FA55A'], [-50, -280, 80, '#4CBB68'], [55, -285, 78, '#4CBB68']].forEach(([cx, cy, r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fill(); });
  ctx.restore(); }
function bookmark(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.7); ctx.lineTo(s / 2, -s * 0.7); ctx.lineTo(s / 2, s * 0.7); ctx.lineTo(0, s * 0.35); ctx.lineTo(-s / 2, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore(); }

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
    K.texturedBg(ctx, W, H, si === 8 ? ['#4A2430', '#170A10'] : si === 11 ? ['#3E2A30', '#140B10'] : si === 7 ? ['#1C2C5A', '#070D1F'] : ['#22406E', '#0C1A33']);
    ctx.restore();
    const mo = mouthAt(t), bl = blinkAt(t);

    // 1 · gancho: TÚ se sienta y se levanta, "¿SIN MANOS?" (the first frame already shows the athlete low + the question)
    const k1 = show(t, 0.0, S[1]);
    if (k1 > 0) {
      floorLine(ctx, k1, 1420);
      const p = 0.42 + ((t * 0.32) % 1) * 0.58 + (t < 0.6 ? 0 : 0);
      ctx.save(); ctx.globalAlpha = k1; A.floorTest(ctx, 560, 1420, 760, { p: Math.min(0.999, 0.45 + t / (S[1]) * 0.55) }); ctx.restore();
      card(ctx, '¿SIN MANOS?', 540, 620, 110, show(t, 0.0, S[1], SPRING.bouncy), GOLD);
      pop(ctx, show(t, T.manos - 0.1, S[1]), 860, 840, () => A.mark(ctx, 0, 0, 80, 'x'));
      card(ctx, 'PRUÉBALO AHORA', 540, 1580, 62, show(t, T.pruebalo - 0.1, S[1]), '#FFFFFF', '#14121C', 0.02);
    }

    // 2 · Don Tito: la prueba del piso · fuerza · equilibrio
    const k2 = show(t, S[1], S[2]);
    if (k2 > 0) {
      pop(ctx, k2, 540, 1560, () => K.tito(ctx, 0, 0, 980, { mouth: mo, blink: bl, mood: 'smile' }));
      card(ctx, 'LA PRUEBA DEL PISO', 540, 620, 86, show(t, T.prueba - 0.1, S[2]), GOLD);
      card(ctx, 'FUERZA', 300, 800, 64, show(t, T.fuerza - 0.1, S[2]), '#FFFFFF', '#14121C', -0.05);
      card(ctx, 'EQUILIBRIO', 760, 820, 64, show(t, T.equilibrio - 0.1, S[2]), '#FFFFFF', '#14121C', 0.04);
    }

    // 3 · 10 puntos = 5 al bajar + 5 al subir
    const k3 = show(t, S[2], S[3]);
    if (k3 > 0) {
      scoreBadge(ctx, 540, 760, 10, show(t, T.diez - 0.1, S[3], SPRING.bouncy));
      floorLine(ctx, k3, 1560);
      ctx.save(); ctx.globalAlpha = k3; A.floorTest(ctx, 300, 1560, 520, { p: 0.38 }); A.floorTest(ctx, 790, 1560, 520, { p: 0.66 }); ctx.restore();
      card(ctx, '5 AL BAJAR ↓', 300, 1060, 54, show(t, T.bajar - 0.1, S[3]), '#FFFFFF');
      card(ctx, '5 AL SUBIR ↑', 790, 1060, 54, show(t, T.subir - 0.1, S[3]), GOLD, '#14121C', 0.03);
    }

    // 4 · cruza los pies, baja, siéntate y vuelve a ponerte de pie (full test, synced to the words)
    const k4 = show(t, S[3], S[4]);
    if (k4 > 0) {
      floorLine(ctx, k4, 1520);
      const p = t < T.baja ? lerp(0, 0.12, prog(t, S[3], T.baja)) : t < T.vuelve ? lerp(0.12, 0.5, prog(t, T.baja, T.vuelve)) : lerp(0.5, 1, prog(t, T.vuelve, S[4] - 0.1));
      ctx.save(); ctx.globalAlpha = k4; A.floorTest(ctx, 540, 1520, 820, { p, effort: p > 0.55 && p < 0.85 ? 0.4 : 0 }); ctx.restore();
      card(ctx, 'CRUZA LOS PIES', 540, 620, 66, show(t, T.cruza - 0.1, T.baja), '#FFFFFF');
      card(ctx, 'SIÉNTATE', 540, 620, 66, show(t, T.sentarte - 0.1, T.vuelve), GOLD);
      card(ctx, '¡ARRIBA!', 540, 620, 66, show(t, T.vuelve - 0.05, S[4]), GREEN, '#0B2414');
      if (t > T.cruza && t < T.baja + 0.3) ring(ctx, 540, 1480, 110, GOLD, show(t, T.cruza, T.baja));
    }

    // 5 · apoyo con mano o rodilla → −1 · 6 · pierdes el equilibrio → −½
    const k5 = show(t, S[4], S[6]);
    if (k5 > 0) {
      floorLine(ctx, k5, 1520);
      const handPhase = t < T.rodilla ? 'hand' : t < S[5] ? 'knee' : null;
      const p = t < T.rodilla ? lerp(0.3, 0.5, prog(t, S[4], T.mano)) : t < S[5] ? lerp(0.55, 0.72, prog(t, T.rodilla - 0.4, T.rodilla + 0.2)) : 0.98;
      const wob = t >= S[5] ? clamp((t - T.equilibrio2 + 0.3) * 2) * (1 - clamp((t - T.medio - 0.6) * 2)) : 0;
      ctx.save(); ctx.globalAlpha = k5; const J = A.floorTest(ctx, 560, 1520, 800, { p, support: handPhase, wobble: wob * (0.6 + 0.4 * Math.sin(t * 14)), effort: 0.5 }); ctx.restore();
      if (handPhase === 'hand' && t > T.mano - 0.2) ring(ctx, J.hand[0], J.hand[1] - 10, 70, RED, show(t, T.mano - 0.2, T.rodilla - 0.1));
      if (handPhase === 'knee' && t > T.rodilla - 0.2) ring(ctx, J.knee[0], J.knee[1], 70, RED, show(t, T.rodilla - 0.2, S[5]));
      const v = t < T.mano ? 10 : t < T.rodilla ? 9 : t < T.medio ? 8 : 7.5;
      scoreBadge(ctx, 860, 720, v, k5, clamp(1 - Math.min(Math.abs(t - T.mano), Math.abs(t - T.rodilla), Math.abs(t - T.medio)) * 3));
      minus(ctx, t, T.mano, 860, 960, '−1'); minus(ctx, t, T.rodilla, 860, 960, '−1'); minus(ctx, t, T.medio, 860, 960, '−½');
      card(ctx, 'APOYO = −1', 300, 660, 58, show(t, T.mano - 0.1, S[5]), RED, '#fff');
      card(ctx, 'TAMBALEO = −½', 320, 660, 58, show(t, T.medio - 0.1, S[6]), '#E08A1E', '#fff');
    }

    // 7 · escala: 8-10 muy bien · menos de 8 a entrenar
    const k7 = show(t, S[6], S[7]);
    if (k7 > 0) {
      const x0 = 110, w = W - 220, y = 900, grow = E.outCubic(clamp((t - S[6]) * 1.6));
      ctx.save(); ctx.globalAlpha = k7;
      for (let i = 0; i < 10; i++) { const c = i >= 8 ? '#1E9E58' : i >= 6 ? '#E08A1E' : '#C9303C'; ctx.fillStyle = c; ctx.globalAlpha = k7 * clamp(grow * 10 - i); rrect(ctx, x0 + (w / 10) * i + 4, y, w / 10 - 8, 130, 14); ctx.fill(); }
      ctx.globalAlpha = k7; ctx.fillStyle = '#fff'; ctx.font = font(44, 900, 'Heavy'); ctx.textAlign = 'center';
      for (let i = 0; i <= 10; i += 2) ctx.fillText(String(i), x0 + (w / 10) * i, y + 200);
      ctx.restore();
      if (t > T.ocho - 0.1) { const kk = show(t, T.ocho - 0.1, S[7]); ctx.save(); ctx.globalAlpha = kk; ctx.strokeStyle = GOLD; ctx.lineWidth = 9; rrect(ctx, x0 + (w / 10) * 8 - 6, y - 14, (w / 10) * 2 + 12, 158, 18); ctx.stroke(); ctx.restore(); }
      card(ctx, 'MUY BIEN', 780, 720, 64, show(t, T.bien - 0.1, S[7]), GREEN, '#0B2414');
      card(ctx, 'A ENTRENAR', 330, 1300, 64, show(t, T.entrenar - 0.15, S[7]), '#E08A1E', '#fff', 0.03);
      pop(ctx, show(t, T.bien - 0.1, S[7]), 780, 560, () => K.check(ctx, 0, 0, 70));
      pop(ctx, show(t, T.menos - 0.1, S[7]), 790, 1560, () => A.athlete(ctx, 0, 0, 420, { pose: 'squat', p: (t * 0.8) % 1, effort: 0.4 }));
    }

    // 8 · el estudio (Brasil, 4.282 adultos, 46-75 años) → 9 · el giro: casi 4 veces más riesgo
    const k8 = show(t, S[7], S[9]);
    if (k8 > 0) {
      glass(ctx, 70, 470, W - 140, 1080, k8);
      ctx.save(); ctx.globalAlpha = k8; ctx.textAlign = 'center'; ctx.font = font(34, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText('ESTUDIO · Brasil · Eur J Prev Cardiol, 2025', W / 2, 550); ctx.fillText('4.282 adultos de 46 a 75 años', W / 2, 596); ctx.restore();
      const twist = t >= S[8];
      if (!twist) {
        const n = Math.round(80 * E.outCubic(clamp((t - T.mil + 0.3) / 1.6)));
        ctx.save(); ctx.globalAlpha = k8; for (let i = 0; i < n; i++) person(ctx, 170 + (i % 10) * 82, 760 + Math.floor(i / 10) * 92, 70, i % 7 === 3 ? GOLD : '#9CCBFF'); ctx.restore();
        card(ctx, 'HICIERON LA PRUEBA', 540, 1500, 56, show(t, T.anos - 0.1, S[8]), GOLD);
      } else {
        card(ctx, '12 AÑOS DESPUÉS', 540, 700, 66, show(t, T.doce - 0.1, S[9]), '#FFFFFF');
        const kb = E.outCubic(clamp((t - T.cinco + 0.2) * 1.2));
        ctx.save(); ctx.globalAlpha = k8; ctx.font = font(40, 900, 'Heavy'); ctx.textAlign = 'center';
        const base = 1360, maxH = 420, cols = [[330, 'menos de 5 puntos', 1, '#C9303C'], [750, '10 puntos', 0.26, '#1E9E58']];
        cols.forEach(([x, lab, v, c]) => { const h = maxH * v * kb; ctx.fillStyle = c; rrect(ctx, x - 110, base - h, 220, h, 18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(lab, x, base + 60); });
        ctx.font = font(30, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText('riesgo de morir (causas naturales) · comparado con 10 puntos', W / 2, 1490);
        ctx.restore();
        pop(ctx, show(t, T.cuatro - 0.1, S[9], SPRING.bouncy), 330, 900, () => { ctx.font = font(150, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#FF8A93'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillText('≈4×', 0, 0); });
      }
    }

    // 10 · regla de Don Tito
    const k10 = show(t, S[9], S[10]);
    if (k10 > 0) {
      pop(ctx, k10, 540, 1560, () => K.tito(ctx, 0, 0, 1000, { mouth: mo, blink: bl, mood: 'smile' }));
      card(ctx, 'EL QUE SE LEVANTA SOLO,', 540, 620, 62, show(t, T.solo - 0.5, S[10]), '#FFFFFF');
      card(ctx, 'LLEGA LEJOS', 540, 780, 92, show(t, T.lejos - 0.1, S[10], SPRING.bouncy), GOLD, '#14121C', 0.02);
    }

    // 11 · se puede entrenar: sentadillas + equilibrio, unos minutos al día
    const k11 = show(t, S[10], S[11]);
    if (k11 > 0) {
      floorLine(ctx, k11, 1480);
      card(ctx, 'SE PUEDE ENTRENAR', 540, 620, 74, show(t, T.noticia - 0.2, S[11]), GREEN, '#0B2414');
      pop(ctx, show(t, T.sentadillas - 0.2, S[11]), 300, 1480, () => A.athlete(ctx, 0, 0, 560, { pose: 'squat', p: (t * 0.9) % 1, effort: 0.3 }));
      pop(ctx, show(t, T.sentadillas + 0.6, S[11]), 790, 1480, () => K.walker(ctx, 0, 0, 640, 0, { pose: 'onefoot', wobble: Math.sin(t * 3) }));
      card(ctx, 'SENTADILLAS', 300, 920, 50, show(t, T.sentadillas - 0.1, S[11]), '#FFFFFF');
      card(ctx, 'EQUILIBRIO', 790, 920, 50, show(t, T.sentadillas + 0.6, S[11]), '#FFFFFF', '#14121C', 0.03);
      pop(ctx, show(t, T.minutos - 0.3, S[11]), 540, 1640, () => { K.clock(ctx, 0, 0, 80, { sweep: clamp((t - T.minutos) / 1.2) * (5 / 60) }); });
    }

    // 12 · cuidado: rodillas/cadera → con alguien al lado o pregunta al médico
    const k12 = show(t, S[11], S[12]);
    if (k12 > 0) {
      pop(ctx, k12, 540, 1560, () => K.tito(ctx, 0, 0, 900, { mouth: mo, blink: bl, mood: 'serious' }));
      card(ctx, '¿TE DUELEN LAS RODILLAS?', 540, 620, 56, show(t, T.rodillas - 0.2, S[12]), '#FFFFFF');
      card(ctx, 'HAZLA CON ALGUIEN AL LADO', 540, 790, 52, show(t, T.alguien - 0.2, S[12]), GOLD, '#14121C', 0.02);
      card(ctx, 'PREGÚNTALE A TU MÉDICO', 540, 950, 52, show(t, T.medico - 0.2, S[12]), '#E63B2E', '#fff');
    }

    // 13 · ¿sí o no? comentarios + guarda el video
    const k13 = show(t, S[12], S[13]);
    if (k13 > 0) {
      ctx.save(); ctx.globalAlpha = k13; A.floorTest(ctx, 540, 1500, 560, { p: 0.45 + ((t - S[12]) * 0.3) % 0.55 }); ctx.restore();
      floorLine(ctx, k13, 1500);
      card(ctx, 'SÍ ✓', 320, 680, 100, show(t, T.si - 0.15, S[13], SPRING.bouncy), GREEN, '#0B2414', -0.05);
      card(ctx, 'NO ✗', 770, 680, 100, show(t, T.si + 0.1, S[13], SPRING.bouncy), RED, '#fff', 0.05);
      card(ctx, 'ESCRÍBELO EN LOS COMENTARIOS', 540, 870, 44, show(t, T.comentarios - 0.3, S[13]), '#FFFFFF');
      pop(ctx, show(t, T.guarda - 0.1, S[13], SPRING.bouncy), 880, 1050, () => { bookmark(ctx, 0, 0, 110); ctx.font = font(40, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('GUÁRDALO', 0, 130); });
    }

    // 14 · mándaselo a tu papá, "como un roble"
    const k14 = show(t, S[13], S[14]);
    if (k14 > 0) {
      pop(ctx, k14, 400, 1580, () => K.tito(ctx, 0, 0, 900, { mouth: mo, blink: bl, mood: 'smile', look: [0.5, -0.3] }));
      card(ctx, 'MÁNDASELO A TU PAPÁ', 540, 640, 72, show(t, T.papa - 0.1, S[14]), GOLD);
      if (t > T.roble - 0.2) oak(ctx, 840, 1200, 1.1, E.outBack ? E.outBack(clamp((t - T.roble + 0.2) * 2)) : clamp((t - T.roble + 0.2) * 2));
    }

    // 15 · próxima prueba: el color de tu orina (escala de colores) → tarjeta final
    const k15 = show(t, S[14], T.end - 1.3);
    if (k15 > 0) {
      card(ctx, 'PRÓXIMA PRUEBA', 540, 620, 80, show(t, T.proxima - 0.15, T.end - 1.3), GOLD);
      const cols = ['#FFF8D6', '#FCEB99', '#F6D65A', '#E9B92E', '#C98A16'];
      cols.forEach((c, i) => { const kk = show(t, T.orina - 0.2 + i * 0.12, T.end - 1.3); pop(ctx, kk, 220 + i * 160, 960, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(ctx, -64, -114, 136, 236, 26); ctx.fill(); ctx.fillStyle = c; rrect(ctx, -70, -120, 140, 240, 26); ctx.fill(); }); });
      card(ctx, '¿CUÁNTA AGUA TE FALTA?', 540, 1210, 54, show(t, T.agua - 0.2, T.end - 1.3), '#FFFFFF');
      pop(ctx, show(t, S[14], T.end - 1.3), 210, 1600, () => K.tito(ctx, 0, 0, 520, { mouth: mo, blink: bl, mood: 'smile', look: [0.6, -0.3] }));
    }
    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(8,14,32,0.9)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { K.tito(ctx, 0, 120, 560, { mouth: 0, blink: bl, mood: 'smile' }); ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText('@EdinTops16', 0, -330);
        ctx.font = font(48, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('PRUEBA EN CASA CON DON TITO', 0, -250); });
      ctx.save(); ctx.globalAlpha = kEnd * 0.9; ctx.font = font(32, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Esto no reemplaza la consulta con tu médico.', W / 2, 1420); ctx.restore(); }
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
