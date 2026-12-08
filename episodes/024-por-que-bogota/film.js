// 024 · ¿Sabes por qué Bogotá se llama Bogotá? — "🏙️ Martes: ¿Por qué se llama así?".
// Sources (2): Alcaldía de Bogotá (bogota.gov.co, "Historia del nombre de Bogotá": Bacatá, muisca, "cercado fuera de labranza",
// asentamiento al costado occidental del río Funza/Bogotá, en Funza; Santa Fe → Bogotá en 1819) and El Tiempo / Portafolio
// (Bacatá; fundación de Santa Fe en 1538 por los españoles; en 1819 el Congreso de Angostura llamó Bogotá a Santa Fe y Funza al
// pueblo vecino, según el historiador citado). Acto Legislativo 01 de 2000: "Bogotá, Distrito Capital" (antes "Santafé de Bogotá", 1991).
// New today: engine/cities2d.js (CALIDAD paso 2): sky by hour, mountains in hazy layers with parallax, colonial houses,
// church, skyline, river, Muisca bohíos, cercado, fields and wooden name signs. No Don Tito (Tuesday).
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as CT from './lib/cities2d.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'city', 'whoosh', { len: 0.5 }], [B(T.bogota2 - 0.05), 'sign', 'pop', { pitch: 'C5' }],
  [B(T.siempre), 'cross', 'thud', { gain: 0.6 }],
  [B(S[2]), 'quiz', 'whoosh', { len: 0.4 }], [B(T.espana), 'A', 'pop', { pitch: 'E5' }], [B(T.indigena), 'B', 'pop', { pitch: 'G5' }],
  [B(T.tres), '3', 'tok'], [B(T.dos), '2', 'tok'], [B(T.uno), '1', 'tok'],
  [B(T.b - 0.05), 'answer', 'impact', { gain: 0.7 }],
  [B(S[5]), 'muisca', 'whoosh', { len: 0.5 }], [B(T.bacata - 0.05), 'bacata', 'pop', { pitch: 'C5' }], [B(T.muisca), 'word', 'blip', { pitch: 'E6' }],
  [B(T.zipa), 'zipa', 'pop', { pitch: 'G5' }],
  [B(T.cercado - 0.05), 'fence', 'tok'], [B(T.labranza - 0.05), 'fields', 'blip', { pitch: 'C6' }],
  [B(S[8]), 'year', 'whoosh', { len: 0.4 }], [B(T.y1538 - 0.05), '1538', 'impact', { gain: 0.6 }],
  [B(T.fundaron), 'build', 'thud', { gain: 0.5 }], [B(T.santafe - 0.05), 'santafe', 'pop', { pitch: 'E5' }],
  [B(T.granada), 'spain', 'blip', { pitch: 'G6' }],
  [B(S[11]), 'map', 'whoosh', { len: 0.5 }], [B(T.ojo), 'ojo', 'sub', { gain: 0.5 }], [B(T.rio), 'river', 'whoosh', { len: 0.3 }], [B(T.funza - 0.05), 'funza', 'pop', { pitch: 'C6' }],
  [B(T.y1819 - 0.05), '1819', 'impact', { gain: 0.7 }], [B(T.cambio), 'change', 'blip', { pitch: 'A6' }],
  [B(T.santafe2), 'cross2', 'thud', { gain: 0.5 }], [B(T.bogota3 - 0.05), 'bogota', 'pop', { pitch: 'G5' }],
  [B(T.vieja), 'cross3', 'thud', { gain: 0.5 }], [B(T.funza2 - 0.05), 'funza2', 'pop', { pitch: 'E6' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(S[17]), 'share', 'whoosh', { len: 0.4 }], [B(T.rolo), 'rolo', 'pop', { pitch: 'E5' }],
  [B(S[18]), 'next', 'whoosh', { len: 0.5 }], [B(T.medellin - 0.05), 'med', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', GREEN = '#3BE37A', INK = '#14121C';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const grow = (t, a, d = 0.6) => E.outCubic(clamp((t - a) / d));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };

function karaoke(ctx, t, y = 330) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end); if (!c) return;
  const words = c.words.map((w) => w.o || w.w); let sz = 66;
  const wd = (w, k) => { ctx.font = font(sz, k ? 900 : 800, k ? 'Heavy' : 'UI'); return ctx.measureText(w).width; };
  const total = () => words.reduce((a, w, i) => a + wd(w, c.words[i].k) + (i ? sz * 0.3 : 0), 0);
  while (total() > W - 140 && sz > 40) sz -= 2;
  let x = W / 2 - total() / 2;
  const k = Math.min(1, spring(t - c.t + 0.03, { stiffness: 600, damping: 28 }));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12); ctx.textAlign = 'left';
  // soft dark band so the words read over a bright sky
  ctx.fillStyle = 'rgba(10,16,34,0.35)'; rrect(ctx, W / 2 - total() / 2 - 30, y - sz * 1.0, total() + 60, sz * 1.45, 24); ctx.fill();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  c.words.forEach((w, i) => {
    if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = '#2F6FE0'; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.6)'; ctx.fillText(words[i], x, y); x += ww;
  });
  ctx.restore();
}
function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
function qmark(ctx, x, y, t, k, size = 120) { pop(ctx, k, x, y + Math.sin(t * 4) * 10, () => { ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); }); }
function bookmark(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.7); ctx.lineTo(s / 2, -s * 0.7); ctx.lineTo(s / 2, s * 0.7); ctx.lineTo(0, s * 0.35); ctx.lineTo(-s / 2, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore(); }
function bigYear(ctx, txt, t, t0, tEnd) {
  const k = show(t, t0, tEnd, SPRING.bouncy); if (k <= 0) return;
  pop(ctx, k, 540, 760, () => { ctx.rotate(-0.04); ctx.font = font(250, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.strokeText(txt, 0, 80); ctx.fillStyle = ST.lit(ctx, '#FFD84D', 0, -120, 0, 90); ctx.fillText(txt, 0, 80); });
}
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = ['#FFD84D', '#2F6FE0', '#E63B2E', '#3BE37A', '#FFFFFF'];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }

// Bogotá today: sky, the eastern hills with a chapel on the peak, skyline behind, a colonial street in front
function panorama(ctx, t, { hour = 0.45, cam = 0, modern = 1, colonial = 1, seed = 2, peakX = 700 } = {}) {
  CT.sky(ctx, W, H, { hour, t, seed });
  const pts = CT.range(ctx, W, 1180, { t, cam, hour, seed, peaks: [[peakX, 230, 130], [peakX - 330, 120, 160]] });
  const top = pts.reduce((a, p) => (p[1] < a[1] ? p : a), pts[0]);
  CT.chapel(ctx, top[0], top[1] + 6, 44);
  CT.ground(ctx, W, H, 1240, { color: '#5E8F46', far: '#8DB46E' });
  if (modern > 0) CT.skyline(ctx, 540 - cam * 0.7, 1300, 1100, { seed: 6, t, h: 420, k: modern, hour });
  ctx.fillStyle = ST.lit(ctx, '#B9B1A2', 0, 1500, 0, H); ctx.fillRect(0, 1500, W, H - 1500);           // plaza
  ctx.strokeStyle = 'rgba(80,70,60,0.25)'; ctx.lineWidth = 3; for (let y = 1540; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  if (colonial > 0) CT.street(ctx, 540 - cam * 1.1, 1520, 1300, { seed: 4, t, h: 280, k: colonial, n: 5 });
  CT.tree(ctx, 110 - cam * 1.4, 1760, 260, { t, seed: 3 }); CT.tree(ctx, 990 - cam * 1.4, 1800, 290, { t, seed: 5 });
}
// the Muisca settlement: dawn light, fields (labranza) around a cercado with bohíos
function bacataScene(ctx, t, { cam = 0, fence = 1, field = 1, glowFence = 0, glowField = 0, k = 1 } = {}) {
  CT.sky(ctx, W, H, { hour: 0.28, t, seed: 9 });
  CT.range(ctx, W, 1050, { t, cam, hour: 0.28, seed: 5, peaks: [[300, 120, 200]], colors: ['#6A7FA8', '#4B7A58', '#356245'] });
  CT.ground(ctx, W, H, 1110, { color: '#6FA64A', far: '#A6C77A' });
  CT.fields(ctx, 0, 1120, W, 200, { k: field, seed: 8 });
  CT.fields(ctx, 0, 1700, W, 220, { k: field, seed: 11, rows: 5 });
  if (glowField > 0) { ctx.save(); ctx.globalAlpha = 0.35 * glowField * (0.6 + 0.4 * Math.sin(t * 8)); ctx.fillStyle = '#FFE680'; ctx.fillRect(0, 1120, W, 200); ctx.fillRect(0, 1700, W, 220); ctx.restore(); }
  const cx = 540, cy = 1490, rx = 400, ry = 150;
  ctx.fillStyle = ST.lit(ctx, '#B89A62', cx - rx, cy - ry, cx + rx, cy + ry, { k: 0.5 }); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, M.TAU); ctx.fill();
  CT.palisade(ctx, cx, cy, rx, ry, { half: 'back', k: fence });
  [[380, 1430, 170], [700, 1420, 180], [540, 1470, 250], [300, 1540, 150], [790, 1550, 160]].sort((a, b) => a[1] - b[1])
    .forEach(([x, y, s], i) => CT.bohio(ctx, x, y, s, { t, k: clamp(k * 1.6 - i * 0.12), smoke: i === 2 ? 1 : 0 }));
  CT.palisade(ctx, cx, cy, rx, ry, { half: 'front', k: fence });
  if (glowFence > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,216,77,${0.9 * glowFence})`; ctx.lineWidth = 10; ctx.setLineDash([24, 16]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.ellipse(cx, cy - 30, rx + 20, ry + 30, 0, 0, M.TAU); ctx.stroke(); ctx.restore(); }
  CT.tree(ctx, 110, 1640, 200, { t, seed: 1 }); CT.tree(ctx, 980, 1660, 230, { t, seed: 2 });
}
// top-down map of the Sabana: hills to the east, the river, Bogotá (east) and Funza (west)
function mapScene(ctx, t, { k = 1, mark = 0, rio = 0 } = {}) {
  const g = ctx.createLinearGradient(0, 560, 0, 1600); g.addColorStop(0, '#A9CF86'); g.addColorStop(1, '#6E9E52');
  ctx.fillStyle = '#0F2A1E'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = g; rrect(ctx, 50, 560, W - 100, 1040, 40); ctx.fill();
  ctx.save(); rrect(ctx, 50, 560, W - 100, 1040, 40); ctx.clip();
  for (let i = 0; i < 14; i++) { const y = 560 + i * 80, x = 900 + Math.sin(i * 1.3) * 30;                  // eastern hills (cerros)
    ctx.fillStyle = ST.lit(ctx, '#4F7A4A', x - 70, y - 90, x + 70, y, { k: 1 }); ctx.beginPath(); ctx.moveTo(x - 90, y + 40); ctx.lineTo(x, y - 60); ctx.lineTo(x + 110, y + 40); ctx.closePath(); ctx.fill(); }
  CT.river(ctx, [[420, 540], [470, 700], [400, 860], [470, 1020], [420, 1180], [480, 1340], [430, 1500], [470, 1640]], { width: 46, t, k: 1 });
  if (rio > 0) { ctx.save(); ctx.globalAlpha = rio * (0.5 + 0.5 * Math.sin(t * 8)); ctx.strokeStyle = '#FFE680'; ctx.lineWidth = 8; ctx.setLineDash([18, 14]); ctx.strokeRect(370, 600, 160, 980); ctx.restore(); }
  // Bogotá today: a grid of little blocks
  for (let i = 0; i < 26; i++) { const x = 640 + (i % 5) * 38 + M.hash01(i, 2) * 8, y = 980 + Math.floor(i / 5) * 38; ctx.fillStyle = M.hash01(i, 3) > 0.5 ? '#E9E1D2' : '#C9BFAF'; ctx.fillRect(x, y, 30, 30); }
  // Funza: a few blocks west of the river
  for (let i = 0; i < 8; i++) { const x = 190 + (i % 3) * 36, y = 1060 + Math.floor(i / 3) * 36; ctx.fillStyle = '#E9E1D2'; ctx.fillRect(x, y, 28, 28); }
  ctx.restore();
  ctx.fillStyle = '#fff'; ctx.font = font(40, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('N ↑', 120, 640);
  ctx.font = font(30, 800, 'UI'); ctx.fillStyle = '#1E3A2A'; ctx.save(); ctx.translate(980, 760); ctx.rotate(Math.PI / 2); ctx.fillText('CERROS', 0, 0); ctx.restore();
  ctx.save(); ctx.translate(505, 1420); ctx.rotate(-1.35); ctx.fillStyle = '#E6F4FF'; ctx.fillText('RÍO BOGOTÁ', 0, 0); ctx.restore();
  ctx.restore();
  // the old Bacatá marker travels from today's Bogotá to Funza
  const mx = lerp(735, 240, E.inOutCubic(clamp(mark))), my = lerp(1080, 1110, mark) - Math.sin(Math.PI * clamp(mark)) * 140;
  return { mx, my, bog: [735, 1080], fun: [240, 1110] };
}
function pin(ctx, x, y, color, k = 1) { pop(ctx, k, x, y, () => { ST.contact(ctx, 0, 6, 70); ctx.fillStyle = ST.radialLit(ctx, color, 0, -70, 40); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-40, -50, -40, -110, 0, -110); ctx.bezierCurveTo(40, -110, 40, -50, 0, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -72, 15, 0, M.TAU); ctx.fill(); }); }
function shareIcon(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = ST.lit(ctx, '#2F6FE0', -60, -60, 60, 60); rrect(ctx, -60, -60, 120, 120, 30); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-30, 25); ctx.quadraticCurveTo(-25, -15, 15, -15); ctx.lineTo(15, -35); ctx.lineTo(45, 0); ctx.lineTo(15, 35); ctx.lineTo(15, 12); ctx.quadraticCurveTo(-12, 8, -30, 25); ctx.fill(); ctx.restore(); }

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.03 * prog(t, S[si], S[si + 1] ?? T.end);
    const cam = t * 22;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1-2 · Bogotá today → "no siempre se llamó Bogotá" (sign crossed out)
    if (t < S[2] + 0.3) {
      panorama(ctx, t, { cam, modern: grow(t, -0.6, 0.9), colonial: grow(t, -0.4, 0.8) });
      CT.sign(ctx, 540, 1060, 'BOGOTÁ', { k: show(t, -0.4, S[2], SPRING.bouncy) * (1 + 0.08 * M.bump(t, T.bogota2 + 0.1, 0.3)), size: 110, cross: clamp((t - T.siempre + 0.05) / 0.4) });
      card(ctx, '¿POR QUÉ SE LLAMA ASÍ?', 540, 660, 66, show(t, -0.4, S[1] - 0.05, SPRING.bouncy), '#2F6FE0', '#fff');
      card(ctx, 'NO SIEMPRE SE LLAMÓ ASÍ', 540, 660, 66, show(t, T.siempre - 0.1, S[2]), GOLD);
      qmark(ctx, 880, 860, t, show(t, T.llamo - 0.1, S[2])); qmark(ctx, 190, 900, t + 0.7, show(t, T.llamo, S[2]), 100);
    }

    // 3-5 · RETO A/B: ¿viene de España o es indígena? → la B
    if (t > S[2] - 0.1 && t < S[5] + 0.4) {
      ctx.save(); ctx.globalAlpha = 1; panorama(ctx, t, { cam, hour: 0.5 }); ctx.fillStyle = 'rgba(10,16,40,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      card(ctx, 'RETO', 540, 620, 90, show(t, T.reto - 0.1, S[5], SPRING.bouncy), RED, '#fff', -0.04);
      UI.quiz(ctx, t, { a: 'DE ESPAÑA', b: 'INDÍGENA', t0: S[2], tA: T.espana, tB: T.indigena, count: [T.tres, T.dos, T.uno], tReveal: T.b - 0.05, correct: 'b', tEnd: S[5], y: 1020,
        iconA: (c, s) => CT.church(c, 0, s * 0.42, s * 0.62, { t }), iconB: (c, s) => CT.bohio(c, 0, s * 0.42, s * 0.62, { t }) });
    }

    // 6-8 · Bacatá, palabra muisca · la ciudad del zipa · "cercado fuera de la labranza"
    if (t > S[5] - 0.1 && t < S[8] + 0.3) {
      const k = show(t, S[5], S[8]);
      ctx.save(); ctx.globalAlpha = k;
      bacataScene(ctx, t, { cam, k: grow(t, S[5], 1.0), fence: t < T.cercado - 0.2 ? 1 : 1, field: 1,
        glowFence: show(t, T.cercado - 0.1, S[8]) * clamp((T.labranza - t + 0.3) * 3), glowField: show(t, T.labranza - 0.1, S[8]) });
      ctx.restore();
      CT.sign(ctx, 540, 900, 'BACATÁ', { k: show(t, T.bacata - 0.15, S[8], SPRING.bouncy), size: 120, color: '#F2D9A6' });
      card(ctx, 'PALABRA MUISCA', 540, 630, 70, show(t, T.muisca - 0.1, S[6]), GOLD);
      card(ctx, 'AQUÍ VIVÍA EL ZIPA', 540, 630, 66, show(t, T.ciudad - 0.1, S[7]), '#FFFFFF');
      pop(ctx, show(t, T.zipa - 0.1, S[7], SPRING.bouncy), 540, 760, () => { ctx.font = font(40, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12; ctx.fillText('ZIPA = GRAN JEFE MUISCA', 0, 0); });
      card(ctx, '"CERCADO FUERA', 540, 610, 62, show(t, T.cercado - 0.15, S[8]), '#FFFFFF', INK, -0.02);
      card(ctx, 'DE LOS CULTIVOS"', 540, 735, 58, show(t, T.labranza - 0.2, S[8]), GOLD, INK, 0.02);
    }

    // 9-11 · 1538: llegaron los españoles · la fundaron como Santa Fe · como un pueblo de Granada, España
    if (t > S[8] - 0.1 && t < S[11] + 0.3) {
      const k = show(t, S[8], S[11]);
      ctx.save(); ctx.globalAlpha = k;
      panorama(ctx, t, { cam, hour: 0.62, modern: 0, colonial: grow(t, T.fundaron - 0.2, 1.2), seed: 3 });
      CT.church(ctx, 540, 1500, 380 * grow(t, T.fundaron, 0.8), { t, k: grow(t, T.fundaron, 0.8) });
      ctx.restore();
      bigYear(ctx, '1538', t, T.y1538 - 0.1, S[9]);
      card(ctx, 'LLEGAN LOS ESPAÑOLES', 540, 1000, 62, show(t, T.espanoles - 0.2, S[9]), '#FFFFFF');
      CT.sign(ctx, 540, 760, 'SANTA FE', { k: show(t, T.santafe - 0.1, S[11], SPRING.bouncy), size: 110 });
      card(ctx, 'COMO UN PUEBLO DE GRANADA', 540, 1000, 52, show(t, T.pueblo - 0.1, S[11]), GOLD);
      card(ctx, 'EN ESPAÑA', 540, 1110, 56, show(t, T.granada, S[11]), RED, '#fff', 0.03);
    }

    // 12-13 · pero ojo: la vieja Bacatá quedaba en otro lugar → al otro lado del río, en Funza (map)
    if (t > S[11] - 0.1 && t < S[13] + 0.3) {
      const k = show(t, S[11], S[13]);
      const P = mapScene(ctx, t, { k, mark: clamp((t - T.lugar + 0.3) / 1.4), rio: show(t, T.rio - 0.1, S[13]) });
      pin(ctx, P.bog[0], P.bog[1], '#2F6FE0', show(t, S[11] + 0.1, S[13]));
      pop(ctx, show(t, S[11] + 0.2, S[13]), P.bog[0] + 10, P.bog[1] + 150, () => { ctx.font = font(44, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = '#000'; ctx.shadowBlur = 10; ctx.fillText('BOGOTÁ HOY', 0, 0); });
      pin(ctx, P.mx, P.my, '#E63B2E', show(t, T.bacata2 - 0.1, S[13], SPRING.bouncy));
      pop(ctx, show(t, T.bacata2, S[13]), P.mx, P.my - 150, () => { ctx.font = font(48, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.shadowColor = '#000'; ctx.shadowBlur = 10; ctx.fillText('BACATÁ', 0, 0); });
      card(ctx, '¡PERO OJO!', 540, 640, 70, show(t, T.ojo - 0.1, S[12], SPRING.bouncy), RED, '#fff');
      card(ctx, 'AL OTRO LADO DEL RÍO', 540, 640, 64, show(t, T.rio - 0.2, S[13]), '#FFFFFF');
      card(ctx, 'EN FUNZA', 300, 1330, 70, show(t, T.funza - 0.1, S[13], SPRING.bouncy), GOLD, INK, 0.03);
    }

    // 14 · 1819, tras la independencia, todo cambió
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      const k = show(t, S[13], S[14]);
      ctx.save(); ctx.globalAlpha = k; panorama(ctx, t, { cam, hour: 0.5, modern: 0, colonial: 1, seed: 3 }); CT.church(ctx, 540, 1500, 380, { t }); ctx.fillStyle = 'rgba(10,16,40,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      bigYear(ctx, '1819', t, T.y1819 - 0.1, S[14]);
      card(ctx, 'INDEPENDENCIA', 540, 1010, 76, show(t, T.independencia - 0.1, S[14]), '#FFFFFF');
      card(ctx, '¡TODO CAMBIÓ!', 540, 1160, 70, show(t, T.cambio - 0.1, S[14], SPRING.bouncy), GOLD, INK, 0.03);
      confetti(ctx, t, T.y1819, show(t, T.y1819, S[14]));
    }

    // 15-16 · Santa Fe → Bogotá · y la vieja Bogotá → Funza
    if (t > S[14] - 0.1 && t < S[16] + 0.3) {
      const k = show(t, S[14], S[16]);
      ctx.save(); ctx.globalAlpha = k; panorama(ctx, t, { cam, hour: 0.55, modern: 0, colonial: 1, seed: 3 }); CT.church(ctx, 760, 1500, 300, { t }); ctx.fillStyle = 'rgba(10,16,40,0.3)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      const kA = show(t, S[14], S[16]), kB = show(t, S[15] - 0.05, S[16]);
      CT.sign(ctx, 540, 760, 'SANTA FE', { k: kA * (1 - kB * 0.35), size: 96, cross: clamp((t - T.santafe2 - 0.1) / 0.4), rot: -0.05 });
      CT.sign(ctx, 540, 1000, 'BOGOTÁ', { k: show(t, T.bogota3 - 0.12, S[16], SPRING.bouncy) * (1 - kB * 0.35), size: 110, color: '#FFE48A', post: false, rot: 0.03 });
      // the old indigenous town: its sign changes too
      pop(ctx, kB, 540, 1280, () => { ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(ctx, -470, -130, 940, 330, 30); ctx.fill(); });
      CT.sign(ctx, 330, 1290, 'BOGOTÁ', { k: kB * 0.8, size: 70, cross: clamp((t - T.vieja - 0.2) / 0.4), color: '#D9C9A6', post: false });
      pop(ctx, kB, 560, 1300, () => { ctx.font = font(80, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('→', 0, 20); });
      CT.sign(ctx, 780, 1290, 'FUNZA', { k: show(t, T.funza2 - 0.12, S[16], SPRING.bouncy) * 0.8, size: 70, color: '#FFE48A', post: false, rot: 0.04 });
      pop(ctx, kB, 540, 1430, () => { ctx.font = font(36, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('EL PUEBLO INDÍGENA DE AL LADO', 0, 0); });
    }

    // 17 · guarda este video para ganar una apuesta
    if (t > S[16] - 0.1 && t < S[17] + 0.3) {
      const k = show(t, S[16], S[17]);
      ctx.save(); ctx.globalAlpha = k; panorama(ctx, t, { cam, hour: 0.5 }); ctx.restore();
      pop(ctx, show(t, T.guarda - 0.1, S[17], SPRING.bouncy), 540, 820, () => { bookmark(ctx, 0, 0, 170); ctx.font = font(70, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('GUÁRDALO', 0, 190); ctx.fillText('GUÁRDALO', 0, 190); });
      card(ctx, 'PARA GANAR UNA APUESTA', 540, 1080, 60, show(t, T.apuesta - 0.2, S[17]), GOLD);
    }

    // 18 · mándaselo a tu amigo rolo
    if (t > S[17] - 0.1 && t < S[18] + 0.3) {
      const k = show(t, S[17], S[18]);
      ctx.save(); ctx.globalAlpha = k; panorama(ctx, t, { cam, hour: 0.5 }); ctx.restore();
      pop(ctx, show(t, S[17], S[18], SPRING.bouncy), 540, 840, () => shareIcon(ctx, 0, 0, 210));
      card(ctx, 'MÁNDASELO A TU AMIGO', 540, 1060, 60, show(t, T.amigo - 0.15, S[18]), '#FFFFFF');
      card(ctx, 'ROLO', 540, 1190, 80, show(t, T.rolo - 0.1, S[18], SPRING.bouncy), GOLD, INK, 0.04);
    }

    // 19 · próximo martes: ¿por qué Medellín se llama Medellín? (valley at dusk) → end card
    if (t > S[18] - 0.1) {
      const k = show(t, S[18]);
      ctx.save(); ctx.globalAlpha = k; panorama(ctx, t, { cam, hour: 0.9, modern: 1, colonial: 0, seed: 7, peakX: 260 }); ctx.restore();
      card(ctx, 'PRÓXIMO MARTES', 540, 640, 76, show(t, T.martes - 0.15, T.end - 1.3), GOLD);
      CT.sign(ctx, 540, 940, 'MEDELLÍN ?', { k: show(t, T.medellin - 0.12, T.end - 1.3, SPRING.bouncy), size: 100 });
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(8,14,32,0.88)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { CT.sign(ctx, 0, 140, 'BOGOTÁ', { size: 90, post: false, color: '#FFE48A' });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('¿POR QUÉ SE LLAMA ASÍ? · CADA MARTES', 0, -120); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
