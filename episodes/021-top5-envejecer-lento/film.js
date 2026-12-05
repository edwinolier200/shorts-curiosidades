// 021 · 5 hábitos que frenan el envejecimiento — "🌱 Sábado: Top 5 de autocuidado" (first episode of the series).
// Countdown 5 → 1 with the new engine/top5.js kit (badge, progress rail, recap list, self-care objects). Twist: Nº 1 = your friends.
// Facts: Hughes et al. 2013 (Ann Intern Med; sunscreen), AASM/SRS 2015 (≥ 7 h sleep), WHO 2020 (150 min + strength 2 days),
// Holt-Lunstad et al. 2010 (PLoS Med; 148 studies, social relationships, OR 1.50 for survival).
import * as M from './lib/motion.js';
import * as K from './lib/props2d.js';
import * as A from './lib/athlete2d.js';
import * as O from './lib/organs2d.js';
import * as T5 from './lib/top5.js';
import * as UI from './lib/ui.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect, hash01 } = M;

const S = [], T = {};
let CAP = { captions: [] }, MOUTH = { fps: 60, v: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'title', 'pop', { pitch: 'C5' }], [B(T.dedos), 'fingers', 'tok'], [B(T.sorprender), 'surprise', 'blip', { pitch: 'E6' }],
  [B(S[1]), 'n5', 'impact', { gain: 0.6 }], [B(T.protector), 'tube', 'pop', { pitch: 'E5' }],
  [B(S[2]), 'study', 'whoosh', { len: 0.4 }], [B(T.veinticuatro), '-24', 'impact'],
  [B(S[3]), 'n4', 'impact', { gain: 0.6 }], [B(T.siete), '7h', 'tick'], [B(T.corazon), 'heart', 'tok'],
  [B(S[4]), 'n3', 'impact', { gain: 0.6 }], [B(T.ciento), '150', 'pop', { pitch: 'G5' }], [B(T.veinte), '20', 'pop', { pitch: 'C6' }],
  [B(S[5]), 'n2', 'impact', { gain: 0.6 }], [B(T.fuerza), 'lift', 'thud', { gain: 0.6 }],
  [B(T.uno - 0.05), 'n1', 'sub', { gain: 0.8 }], [B(T.amigos), 'friends', 'impact'],
  [B(S[7]), 'study', 'whoosh', { len: 0.4 }], [B(T.cincuenta), '+50', 'impact', { gain: 0.7 }],
  [B(S[8]), 'rule', 'whoosh', { len: 0.4 }], [B(T.gente), 'rule', 'pop', { pitch: 'G5' }],
  [B(S[9]), 'recap', 'whoosh', { len: 0.4 }], [B(T.guarda), 'save', 'blip', { pitch: 'G6' }],
  [B(S[10]), 'share', 'whoosh', { len: 0.4 }], [B(S[11]), 'next', 'whoosh', { len: 0.4 }], [B(T.alimentos), 'next', 'pop', { pitch: 'E5' }],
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
function bookmark(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-s / 2, -s * 0.7); ctx.lineTo(s / 2, -s * 0.7); ctx.lineTo(s / 2, s * 0.7); ctx.lineTo(0, s * 0.35); ctx.lineTo(-s / 2, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore(); }
const ITEMS = [
  { n: 5, label: 'PROTECTOR SOLAR', icon: (c, s) => T5.sunscreen(c, 0, -2, 110 * s * 1.1) },
  { n: 4, label: 'DORMIR 7 HORAS', icon: (c, s, col = '#14121C') => { c.fillStyle = col; c.font = `900 ${56 * s}px Heavy`; c.textAlign = 'center'; c.fillText('Z', 0, 20 * s); } },
  { n: 3, label: 'MOVERTE 150 MIN', icon: (c, s) => T5.sneaker(c, 0, 0, 120 * s) },
  { n: 2, label: 'FUERZA 2 DÍAS', icon: (c, s) => T5.dumbbell(c, 0, 0, 120 * s) },
  { n: 1, label: 'TUS AMIGOS', icon: (c, s, col = '#14121C') => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 22 * s); c.bezierCurveTo(-50 * s, -10 * s, -25 * s, -48 * s, 0, -22 * s); c.bezierCurveTo(25 * s, -48 * s, 50 * s, -10 * s, 0, 22 * s); c.fill(); } },
];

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
    K.texturedBg(ctx, W, H, si === 6 ? ['#4A2430', '#170A10'] : si === 7 ? ['#4A2440', '#170A1A'] : si === 2 ? ['#1C2C5A', '#070D1F'] : ['#1B4B5A', '#0A1E28']);
    ctx.restore();
    const mo = mouthAt(t), bl = blinkAt(t);
    const cur = si >= 1 && si <= 2 ? 5 : si === 3 ? 4 : si === 4 ? 3 : si === 5 ? 2 : si >= 6 && si <= 7 && t >= T.uno ? 1 : 0;
    if (si >= 1 && si <= 7) { ctx.save(); ctx.globalAlpha = show(t, S[1], S[8]); T5.rail(ctx, W / 2, 1720, ITEMS, cur, t); ctx.restore(); }

    // 1 · gancho: ¿cuántos de estos 5 haces tú? (5 mystery slots + counting fingers) · el Nº 1 te va a sorprender
    const k1 = show(t, 0.0, S[1]);
    if (k1 > 0) {
      card(ctx, '¿CUÁNTOS HACES TÚ?', 540, 620, 76, show(t, 0.0, S[1], SPRING.bouncy), GOLD);
      ITEMS.forEach((it, i) => pop(ctx, show(t, 0.15 + i * 0.12, S[1], SPRING.bouncy), 160 + i * 190, 900, () => { ctx.fillStyle = T5.COLORS[it.n]; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#14121C'; ctx.font = font(84, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(t > T.dedos + i * 0.18 ? String(it.n) : '?', 0, 30); }));
      card(ctx, 'CUENTA CON LOS DEDOS', 540, 1110, 56, show(t, T.dedos - 0.15, S[1]), '#FFFFFF', '#14121C', 0.02);
      card(ctx, 'EL Nº 1 TE VA A SORPRENDER', 540, 1300, 58, show(t, T.uno0 - 0.1, S[1]), '#FF4D8D', '#fff', -0.02);
      pop(ctx, k1, 210, 1700, () => K.tito(ctx, 0, 0, 520, { mouth: mo, blink: bl, mood: 'wow', look: [0.6, -0.4] }));
    }

    // 2 · Nº 5: protector solar todos los días
    const k2 = show(t, S[1], S[2]);
    if (k2 > 0) {
      T5.badge(ctx, 260, 700, 130, 5, show(t, S[1], S[2], SPRING.bouncy));
      pop(ctx, k2, 820, 640, () => T5.sun(ctx, 0, 0, 90, t));
      pop(ctx, show(t, T.protector - 0.2, S[2], SPRING.bouncy), 560, 1180, () => T5.sunscreen(ctx, 0, 0, 560, { squeeze: Math.max(0, Math.sin(t * 4)) }));
      card(ctx, 'TODOS LOS DÍAS', 540, 1520, 66, show(t, T.dias - 0.2, S[2]), '#FFFFFF');
    }

    // 3 · estudio: −24 % envejecimiento de la piel (a diario vs de vez en cuando)
    const k3 = show(t, S[2], S[3]);
    if (k3 > 0) {
      glass(ctx, 70, 470, W - 140, 1100, k3);
      ctx.save(); ctx.globalAlpha = k3; ctx.textAlign = 'center'; ctx.font = font(34, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText('ESTUDIO · Australia · Annals of Internal Medicine, 2013', W / 2, 550); ctx.fillText('903 adultos menores de 55 años · 4 años y medio', W / 2, 596); ctx.restore();
      const kb = clamp((t - T.diario + 0.3) * 1.4);
      ctx.save(); ctx.globalAlpha = k3; K.bars(ctx, 140, 720, 800, [['de vez en cuando', 1, '#7C8AA8', ''], ['a diario', 0.76, '#FFB703', '']], kb); ctx.restore();
      pop(ctx, show(t, T.veinticuatro - 0.1, S[3], SPRING.bouncy), 540, 1250, () => { ctx.font = font(190, 900, 'Heavy'); ctx.textAlign = 'center'; const g = ctx.createLinearGradient(0, -170, 0, 0); g.addColorStop(0, '#FFE9A8'); g.addColorStop(1, '#FFB703');
        ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillText('−24 %', 0, 0); ctx.shadowBlur = 0; ctx.font = font(40, 800, 'UI'); ctx.fillStyle = '#fff'; ctx.fillText('envejecimiento de la piel', 0, 70); });
      ctx.save(); ctx.globalAlpha = k3 * clamp((t - T.vez) * 2); ctx.font = font(28, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText('medido en la piel del dorso de las manos', W / 2, 1450); ctx.restore();
    }

    // 4 · Nº 4: dormir al menos 7 horas · dormir poco → corazón y azúcar
    const k4 = show(t, S[3], S[4]);
    if (k4 > 0) {
      T5.badge(ctx, 260, 700, 130, 4, show(t, S[3], S[4], SPRING.bouncy));
      pop(ctx, show(t, T.siete - 0.2, S[4]), 790, 690, () => { K.clock(ctx, 0, 0, 120, { sweep: clamp((t - T.siete + 0.2) / 1.2) * (7 / 12) }); });
      card(ctx, '7 HORAS O MÁS', 790, 900, 54, show(t, T.siete, S[4]), '#7B8CFF', '#fff');
      const asleep = t < T.poco; pop(ctx, k4, 540, 1300, () => T5.bed(ctx, 0, 0, 640, { z: asleep ? clamp((t - S[3]) / 1.5) : 0 }));
      pop(ctx, show(t, T.corazon - 0.15, S[4]), 330, 1530, () => O.heart(ctx, 0, 0, 170, { beat: Math.max(0, Math.sin(t * 9)) }));
      pop(ctx, show(t, T.azucar - 0.15, S[4]), 760, 1530, () => K.sugarCube(ctx, 0, 0, 120, 0.3));
    }

    // 5 · Nº 3: moverte 150 min a la semana ≈ 20 min al día
    const k5 = show(t, S[4], S[5]);
    if (k5 > 0) {
      T5.badge(ctx, 260, 700, 130, 3, show(t, S[4], S[5], SPRING.bouncy));
      ctx.save(); ctx.globalAlpha = k5; ctx.fillStyle = '#2E5A6A'; ctx.fillRect(0, 1560, W, 12); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(((i * 180 - (t - S[4]) * 260) % (W + 180) + W + 180) % (W + 180) - 90, 1600, 90, 8); } ctx.restore();
      pop(ctx, k5, 560, 1250, () => K.walker(ctx, 0, 0, 760, (t - S[4]) * 1.1, { shirt: '#3BE37A', pants: '#2E7D4F' }));
      card(ctx, '150 MIN / SEMANA', 760, 640, 58, show(t, T.ciento - 0.1, S[5]), '#3BE37A', '#0B2414');
      card(ctx, '≈ 20 MIN AL DÍA', 760, 800, 58, show(t, T.veinte - 0.1, S[5]), '#FFFFFF', '#14121C', 0.03);
    }

    // 6 · Nº 2: fuerza 2 días por semana (para no perder músculo)
    const k6 = show(t, S[5], S[6]);
    if (k6 > 0) {
      T5.badge(ctx, 260, 700, 130, 2, show(t, S[5], S[6], SPRING.bouncy));
      ctx.save(); ctx.globalAlpha = k6; ctx.fillStyle = '#2E5A6A'; ctx.fillRect(60, 1560, W - 120, 10); A.athlete(ctx, 380, 1560, 640, { pose: 'squat', p: (t * 0.7) % 1, effort: 0.5 }); ctx.restore();
      pop(ctx, show(t, T.fuerza - 0.2, S[6]), 820, 1300, () => T5.dumbbell(ctx, 0, 0, 380, { lift: Math.max(0, Math.sin(t * 3.5)) }));
      card(ctx, '2 DÍAS / SEMANA', 760, 660, 58, show(t, T.dos - 0.1, S[6]), '#FF7A45', '#fff');
      card(ctx, 'NO PIERDAS MÚSCULO', 760, 820, 50, show(t, T.musculo - 0.2, S[6]), '#FFFFFF', '#14121C', 0.03);
    }

    // 7 · el giro: Nº 1 … tus amigos
    const k7 = show(t, S[6], S[7]);
    if (k7 > 0) {
      const big = show(t, T.uno - 0.1, S[7], SPRING.bouncy);
      T5.badge(ctx, 540, t < T.amigos ? 900 : 700, t < T.amigos ? 230 : 140, 1, big);
      if (t < T.uno) { ctx.save(); ctx.globalAlpha = k7; ctx.font = font(200, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText('…', 540, 960); ctx.restore(); }
      pop(ctx, show(t, T.amigos - 0.05, S[7], SPRING.bouncy), 540, 1520, () => T5.friends(ctx, 0, 0, 640, { hug: clamp((t - T.amigos) * 2), t }));
      card(ctx, 'TUS AMIGOS', 540, 1000, 96, show(t, T.amigos - 0.05, S[7], SPRING.bouncy), '#FF4D8D', '#fff');
    }

    // 8 · estudio: 148 estudios, +50 % probabilidad de seguir vivo con buenas relaciones
    const k8 = show(t, S[7], S[8]);
    if (k8 > 0) {
      glass(ctx, 70, 470, W - 140, 1130, k8);
      ctx.save(); ctx.globalAlpha = k8; ctx.textAlign = 'center'; ctx.font = font(34, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText('ANÁLISIS · PLoS Medicine, 2010', W / 2, 550); ctx.fillText('148 estudios · 308.849 personas', W / 2, 596); ctx.restore();
      const n = Math.round(148 * E.outCubic(clamp((t - S[7]) / 2.2)));
      ctx.save(); ctx.globalAlpha = k8; for (let i = 0; i < n; i++) { ctx.fillStyle = i % 9 === 4 ? '#FF4D8D' : 'rgba(156,203,255,0.8)'; ctx.beginPath(); ctx.roundRect(130 + (i % 20) * 41, 650 + Math.floor(i / 20) * 34, 30, 24, 5); ctx.fill(); } ctx.restore();
      pop(ctx, show(t, T.relaciones - 0.2, S[8]), 540, 1530, () => T5.friends(ctx, 0, 0, 230, { hug: 1, t }));
      pop(ctx, show(t, T.cincuenta - 0.1, S[8], SPRING.bouncy), 540, 1100, () => { ctx.font = font(170, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#FF8AB5'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillText('+50 %', 0, 0); ctx.shadowBlur = 0;
        ctx.font = font(36, 800, 'UI'); ctx.fillStyle = '#fff'; ctx.fillText('probabilidad de seguir vivas', 0, 60); });
      ctx.save(); ctx.globalAlpha = k8 * clamp((t - T.vivas) * 2); ctx.font = font(28, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText('personas con relaciones fuertes vs. débiles', W / 2, 1560); ctx.restore();
    }

    // 9 · regla de Don Tito
    const k9 = show(t, S[8], S[9]);
    if (k9 > 0) {
      pop(ctx, k9, 540, 1560, () => K.tito(ctx, 0, 0, 1000, { mouth: mo, blink: bl, mood: 'smile' }));
      card(ctx, 'CUIDA TU CUERPO,', 540, 620, 70, show(t, T.cuida - 0.2, S[9]), '#FFFFFF');
      card(ctx, 'PERO TAMBIÉN A TU GENTE', 540, 790, 66, show(t, T.gente - 0.6, S[9], SPRING.bouncy), GOLD, '#14121C', 0.02);
    }

    // 10 · recap 5 → 1 · ¿cuántos haces tú? · guárdalo
    const k10 = show(t, S[9], S[10]);
    if (k10 > 0) {
      ctx.save(); ctx.globalAlpha = k10; T5.recap(ctx, 110, 560, 860, ITEMS, clamp((t - S[9]) / 1.4), t); ctx.restore();
      card(ctx, '¿CUÁNTOS HACES? 0 A 5', 540, 1330, 62, show(t, T.cero - 0.3, S[10]), GOLD);
      pop(ctx, show(t, T.guarda - 0.1, S[10], SPRING.bouncy), 540, 1560, () => { bookmark(ctx, 0, 0, 100); ctx.font = font(40, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('GUÁRDALO', 0, 115); });
    }

    // 11 · mándaselo a ese amigo que hace tiempo no ves
    const k11 = show(t, S[10], S[11]);
    if (k11 > 0) {
      card(ctx, 'MÁNDASELO A ESE AMIGO', 540, 640, 60, show(t, T.amigo - 0.15, S[11]), '#FF4D8D', '#fff');
      card(ctx, 'QUE HACE TIEMPO NO VES', 540, 800, 54, show(t, T.ves - 0.4, S[11]), '#FFFFFF', '#14121C', 0.02);
      pop(ctx, k11, 540, 1520, () => T5.friends(ctx, 0, 0, 640, { hug: clamp((t - S[10]) * 1.5), t }));
    }

    // 12 · próximo sábado: 5 alimentos para dormir mejor → tarjeta final
    const k12 = show(t, S[11], T.end - 1.3);
    if (k12 > 0) {
      card(ctx, 'PRÓXIMO SÁBADO', 540, 620, 80, show(t, T.sabado - 0.2, T.end - 1.3), GOLD);
      card(ctx, '5 ALIMENTOS PARA DORMIR MEJOR', 540, 800, 52, show(t, T.alimentos - 0.2, T.end - 1.3), '#7B8CFF', '#fff', 0.02);
      pop(ctx, show(t, T.dormir2 - 0.3, T.end - 1.3), 600, 1300, () => T5.bed(ctx, 0, 0, 560, { z: clamp((t - T.dormir2) / 1.2) }));
      pop(ctx, show(t, S[11], T.end - 1.3), 210, 1700, () => K.tito(ctx, 0, 0, 480, { mouth: mo, blink: bl, mood: 'smile', look: [0.6, -0.3] }));
    }
    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(8,24,32,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { T5.badge(ctx, 0, 60, 150, 5, 1, { hue: '#3BE37A' }); ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText('@EdinTops16', 0, -330);
        ctx.font = font(52, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('TOP 5 DE AUTOCUIDADO', 0, -250); });
      ctx.save(); ctx.globalAlpha = kEnd * 0.9; ctx.font = font(32, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Esto no reemplaza la consulta con tu médico.', W / 2, 1420); ctx.restore(); }
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
