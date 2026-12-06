// 022 · ¿Qué le pasa a tu cuerpo si caminas 10.000 pasos al día durante un mes? — "🤯 Domingo" (first episode of the series).
// Timeline día 1 → semana → mes → meses with the new engine/timeline2d.js kit (track, calendar, phone step counter, 1960s counter,
// plateau curve). Twist: the 10.000 number came from a 1960s Japanese step counter's marketing, not from a study.
// Facts: ADA/012 sources (walking after meals), WHO physical-activity fact sheet (better sleep), Murtagh et al. 2015 (32 RCTs, −3,6 mmHg
// systolic, mean 19 weeks), Paluch et al. 2022 Lancet Public Health (15 cohorts; plateau 6-8k ≥ 60 y, 8-10k < 60 y).
import * as M from './lib/motion.js';
import * as K from './lib/props2d.js';
import * as T5 from './lib/top5.js';
import * as TL from './lib/timeline2d.js';
import * as UI from './lib/ui.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect, hash01 } = M;

const S = [], T = {};
let CAP = { captions: [] }, MOUTH = { fps: 60, v: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.1), 'title', 'pop', { pitch: 'C5' }], [B(T.mes0), 'calendar', 'tok'], [B(T.cuerpo), 'body', 'blip', { pitch: 'E6' }],
  [B(S[1]), 'road', 'whoosh', { len: 0.4 }], [B(T.kilometros), 'km', 'pop', { pitch: 'G5' }], [B(T.hora), 'clock', 'tick'],
  [B(S[2]), 'day1', 'impact', { gain: 0.5 }], [B(T.azucar), 'sugar', 'coins', { gain: 0.4 }],
  [B(S[3]), 'week1', 'impact', { gain: 0.5 }], [B(T.dormir), 'sleep', 'pop', { pitch: 'E5' }],
  [B(S[4]), 'month', 'impact', { gain: 0.5 }], [B(T.presion), 'bp', 'blip', { pitch: 'C6' }],
  [B(T.curioso - 0.05), 'twist', 'sub', { gain: 0.8 }], [B(T.estudio), 'x', 'thud'],
  [B(S[6]), 'retro', 'whoosh', { len: 0.4 }], [B(T.sonaba), 'ding', 'blip', { pitch: 'G6' }],
  [B(S[7]), 'chart', 'whoosh', { len: 0.4 }], [B(T.seis), 'zone', 'pop', { pitch: 'E5' }], [B(T.ocho2), 'zone', 'pop', { pitch: 'G5' }],
  [B(S[8]), 'rule', 'whoosh', { len: 0.4 }], [B(T.hoy), 'rule', 'pop', { pitch: 'G5' }],
  [B(S[9]), 'phone', 'whoosh', { len: 0.4 }], [B(T.comentarios), 'comment', 'blip', { pitch: 'E6' }],
  [B(S[10]), 'share', 'whoosh', { len: 0.4 }], [B(S[11]), 'next', 'whoosh', { len: 0.4 }], [B(T.horas), 'next', 'pop', { pitch: 'E5' }],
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
const STOPS = [{ at: 0.0, label: 'DÍA 1', col: '#3BE37A' }, { at: 0.33, label: 'SEMANA 1', col: '#7B8CFF' }, { at: 0.66, label: 'MES 1', col: '#FFC94A' }, { at: 1.0, label: 'MESES', col: '#FF7A45' }];
const ROAD = (ctx, k, t, y = 1560, speed = 260) => { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#2E4A6A'; ctx.fillRect(0, y, W, 12); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(((i * 180 - t * speed) % (W + 180) + W + 180) % (W + 180) - 90, y + 40, 90, 8); } ctx.restore(); };
const fmt = (n) => Math.round(n).toLocaleString('es-CO').replace(/,/g, '.');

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
    K.texturedBg(ctx, W, H, si === 5 || si === 6 ? ['#4A2430', '#170A10'] : si === 7 ? ['#1C2C5A', '#070D1F'] : ['#3A2A5A', '#120C24']);
    ctx.restore();
    const mo = mouthAt(t), bl = blinkAt(t);
    // timeline (scenes 3-5): the runner moves between stops in step with the voice
    if (si >= 2 && si <= 4) { const p = si === 2 ? 0 : si === 3 ? lerp(0, 0.33, clamp((t - S[3]) * 2)) : t < T.meses ? lerp(0.33, 0.66, clamp((t - S[4]) * 2)) : lerp(0.66, 1, clamp((t - T.meses) * 2));
      ctx.save(); ctx.globalAlpha = show(t, S[2], S[5]); TL.track(ctx, 150, 1700, W - 300, STOPS, p, t); ctx.restore(); }

    // 1 · gancho: 10.000 pasos × 1 mes (phone counting up, calendar flipping, walker)
    const k1 = show(t, 0.0, S[1]);
    if (k1 > 0) {
      ROAD(ctx, k1, t);
      pop(ctx, k1, 330, 1200, () => K.walker(ctx, 0, 0, 640, t * 1.1, { shirt: '#3BA7F5' }));
      pop(ctx, show(t, 0.05, S[1], SPRING.bouncy), 800, 860, () => TL.phone(ctx, 0, 0, 520, { steps: Math.min(10000, 10000 * E.outCubic(clamp(t / (T.pasos + 0.6)))) }));
      const day = Math.min(30, 1 + Math.floor(29 * clamp((t - T.mes0 + 0.2) / 1.6)));
      pop(ctx, show(t, T.mes0 - 0.2, S[1], SPRING.bouncy), 800, 1380, () => TL.calendar(ctx, 0, 0, 260, day, { flip: ((t - T.mes0) * 18) % 1, month: 'DÍA' }));
      card(ctx, '10.000 PASOS × 30 DÍAS', 540, 620, 70, show(t, 0.0, S[1], SPRING.bouncy), GOLD);
    }

    // 2 · 7-8 km ≈ hora y media
    const k2 = show(t, S[1], S[2]);
    if (k2 > 0) {
      ROAD(ctx, k2, t, 1450, 420);
      pop(ctx, k2, 540, 1140, () => K.walker(ctx, 0, 0, 600, t * 1.4));
      card(ctx, '≈ 7-8 KM', 300, 680, 84, show(t, T.kilometros - 0.15, S[2], SPRING.bouncy), GOLD);
      pop(ctx, show(t, T.hora - 0.2, S[2]), 790, 690, () => { K.clock(ctx, 0, 0, 110, { sweep: clamp((t - T.hora + 0.2) / 1.2) * 1.5 }); ctx.font = font(48, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('≈ 1 H 30', 0, 170); });
    }

    // 3 · día 1: los músculos usan el azúcar
    const k3 = show(t, S[2], S[3]);
    if (k3 > 0) {
      card(ctx, 'DÍA 1', 540, 620, 96, show(t, S[2], S[3], SPRING.bouncy), '#3BE37A', '#0B2414');
      const glow = clamp((t - T.musculos) * 2) * (0.6 + 0.4 * Math.sin(t * 8));
      pop(ctx, k3, 540, 1300, () => K.walker(ctx, 0, 0, 700, (t - S[2]) * 1.1, { glow }));
      for (let i = 0; i < 10; i++) { const pp = ((t - S[2]) * 0.7 + hash01(i, 7)) % 1; ctx.save(); ctx.globalAlpha = k3 * (1 - pp) * clamp((t - T.azucar + 0.3) * 2);
        K.sugarCube(ctx, 540 + (hash01(i, 3) - 0.5) * 700 * (1 - pp), 720 + pp * 620, 44 * (1 - pp * 0.6), pp * 4 + i); ctx.restore(); }
      card(ctx, 'MÁS SI CAMINAS DESPUÉS DE COMER', 540, 800, 42, show(t, T.comer - 0.3, S[3]), '#FFFFFF', '#14121C', 0.02);
    }

    // 4 · semana 1: duermes mejor (OMS)
    const k4 = show(t, S[3], S[4]);
    if (k4 > 0) {
      card(ctx, 'SEMANA 1', 540, 620, 90, show(t, S[3], S[4], SPRING.bouncy), '#7B8CFF', '#fff');
      pop(ctx, show(t, T.dormir - 0.3, S[4], SPRING.bouncy), 540, 1250, () => T5.bed(ctx, 0, 0, 640, { z: clamp((t - T.dormir + 0.2) / 1.2) }));
      card(ctx, 'DUERMES MEJOR', 540, 840, 70, show(t, T.dormir - 0.1, S[4]), '#FFFFFF');
      ctx.save(); ctx.globalAlpha = show(t, T.organizacion - 0.2, S[4]); ctx.font = font(32, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText('Fuente: Organización Mundial de la Salud', W / 2, 1520); ctx.restore();
    }

    // 5 · al mes: rutina · unos meses: presión −3 a −4
    const k5 = show(t, S[4], S[5]);
    if (k5 > 0) {
      const months = t >= T.meses;
      card(ctx, months ? 'UNOS MESES' : 'MES 1', 540, 620, 90, months ? show(t, T.meses - 0.1, S[5], SPRING.bouncy) : show(t, S[4], T.meses - 0.1, SPRING.bouncy), months ? '#FF7A45' : GOLD, months ? '#fff' : '#14121C');
      if (!months) { pop(ctx, k5, 540, 1150, () => TL.calendar(ctx, 0, 0, 460, 30, { month: 'DÍA' })); card(ctx, 'YA ES TU RUTINA', 540, 1500, 60, show(t, T.rutina - 0.2, T.meses), '#FFFFFF'); }
      else {
        const v = Math.round(lerp(130, 126, E.outCubic(clamp((t - T.tres + 0.3) / 1.2))));
        pop(ctx, show(t, T.presion - 0.3, S[5]), 340, 1120, () => K.meter(ctx, 0, 0, 420, { value: String(v), unit: 'mmHg', state: 'ok', strip: false }));
        pop(ctx, show(t, T.tres - 0.1, S[5], SPRING.bouncy), 780, 1050, () => { ctx.font = font(130, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#6FF09A'; ctx.fillText('−3 a −4', 0, 0); ctx.font = font(40, 800, 'UI'); ctx.fillStyle = '#fff'; ctx.fillText('puntos de presión', 0, 60); ctx.fillText('(la "alta", sistólica)', 0, 110); });
        ctx.save(); ctx.globalAlpha = k5 * clamp((t - T.tres) * 2); ctx.font = font(28, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillText('32 ensayos · caminatas de unos 4 meses · Preventive Medicine, 2015', W / 2, 1470); ctx.fillText('valores de ejemplo en el medidor', W / 2, 1515); ctx.restore();
      }
    }

    // 6 · el giro: "10.000" no salió de un estudio
    const k6 = show(t, S[5], S[6]);
    if (k6 > 0) {
      pop(ctx, show(t, S[5], S[6], SPRING.bouncy), 540, 1050, () => { ctx.font = font(250, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText('10.000', 0, 0);
        const x = clamp((t - T.estudio + 0.1) * 3); if (x > 0) { ctx.strokeStyle = '#E63B2E'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-400, -150); ctx.lineTo(-400 + 800 * x, -150 + 220 * x); ctx.stroke(); } });
      card(ctx, '¿DE DÓNDE SALIÓ?', 540, 640, 80, show(t, T.curioso - 0.1, S[6]), '#FFFFFF');
      card(ctx, 'NO DE UN ESTUDIO', 540, 1350, 74, show(t, T.estudio - 0.1, S[6], SPRING.bouncy), '#E63B2E', '#fff', 0.02);
    }

    // 7 · un contador de pasos japonés de los años 60, porque sonaba bien
    const k7 = show(t, S[6], S[7]);
    if (k7 > 0) {
      pop(ctx, show(t, T.japones - 0.4, S[7], SPRING.bouncy), 540, 1130, () => TL.retroCounter(ctx, 0, 0, 520, { dial: ((t - S[6]) * 0.6) % 1 }));
      card(ctx, 'JAPÓN · AÑOS 60', 540, 640, 80, show(t, T.japones - 0.1, S[7]), GOLD);
      card(ctx, '…PORQUE SONABA BIEN', 540, 1530, 64, show(t, T.sonaba - 0.1, S[7], SPRING.bouncy), '#FF7A45', '#fff', 0.03);
    }

    // 8 · Lancet Public Health 2022: el beneficio deja de crecer antes
    const k8 = show(t, S[7], S[8]);
    if (k8 > 0) {
      glass(ctx, 60, 470, W - 120, 1140, k8);
      ctx.save(); ctx.globalAlpha = k8; ctx.textAlign = 'center'; ctx.font = font(34, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText('ANÁLISIS · Lancet Public Health, 2022 · 15 estudios', W / 2, 550); ctx.fillText('pasos al día vs. riesgo de morir', W / 2, 596);
      const zones = []; if (t > T.seis - 0.2) zones.push({ a: 6000, b: 8000, col: '#7B8CFF', label: '60+ años', row: 0 }); if (t > T.ocho2 - 0.2) zones.push({ a: 8000, b: 10000, col: '#FFC94A', label: 'menores de 60', row: 1 });
      TL.plateau(ctx, 150, 1300, 800, 480, { draw: clamp((t - S[7]) / 2), zones, xmax: 12000, ticks: [0, 4000, 8000, 12000] });
      ctx.fillStyle = '#fff'; ctx.font = font(36, 900, 'Heavy'); ctx.textAlign = 'left'; ctx.fillText('BENEFICIO', 150, 760);
      ctx.font = font(28, 800, 'UI'); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.textAlign = 'center'; ctx.fillText('forma de la curva ilustrativa', W / 2, 1420); ctx.restore();
      if (t > S[7] + 2) { const bx = 150 + ((t - S[7] - 2) / 1.6 % 1) * 800; ctx.save(); ctx.globalAlpha = k8 * 0.35; const g = ctx.createLinearGradient(bx - 60, 0, bx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 60, 820, 120, 480); ctx.restore(); }   // scan band (keeps the chart moving)
      card(ctx, 'DEJA DE CRECER ANTES', 540, 1530, 56, show(t, T.antes - 0.2, S[8]), '#3BE37A', '#0B2414');
    }

    // 9 · regla de Don Tito
    const k9 = show(t, S[8], S[9]);
    if (k9 > 0) {
      pop(ctx, k9, 540, 1560, () => K.tito(ctx, 0, 0, 1000, { mouth: mo, blink: bl, mood: 'smile' }));
      card(ctx, 'EL MEJOR PASO', 540, 620, 84, show(t, T.paso - 0.3, S[9]), '#FFFFFF');
      card(ctx, 'ES EL QUE DAS HOY', 540, 790, 80, show(t, T.hoy - 0.4, S[9], SPRING.bouncy), GOLD, '#14121C', 0.02);
    }

    // 10 · ¿cuántos pasos das tú? mira tu celular
    const k10 = show(t, S[9], S[10]);
    if (k10 > 0) {
      pop(ctx, show(t, S[9], S[10], SPRING.bouncy), 540, 1150, () => TL.phone(ctx, 0, 0, 720, { steps: '¿?', goal: 10000 }));
      card(ctx, '¿CUÁNTOS PASOS DAS TÚ?', 540, 620, 66, show(t, S[9], S[10]), GOLD);
      card(ctx, 'ESCRÍBELO EN LOS COMENTARIOS', 540, 1600, 46, show(t, T.comentarios - 0.4, S[10]), '#FFFFFF');
    }

    // 11 · mándaselo al amigo que "no tiene tiempo para el gimnasio"
    const k11 = show(t, S[10], S[11]);
    if (k11 > 0) {
      ROAD(ctx, k11, t);
      card(ctx, 'MÁNDASELO A ESE AMIGO', 540, 640, 60, show(t, T.amigo - 0.15, S[11]), GOLD);
      pop(ctx, k11, 380, 1200, () => K.walker(ctx, 0, 0, 640, t * 1.1));
      pop(ctx, show(t, T.gimnasio - 0.3, S[11]), 800, 1100, () => { T5.dumbbell(ctx, 0, 0, 320); ctx.strokeStyle = '#E63B2E'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-150, -110); ctx.lineTo(150, 110); ctx.stroke(); });
      card(ctx, 'NO NECESITAS GIMNASIO', 760, 1380, 44, show(t, T.gimnasio, S[11]), '#FFFFFF', '#14121C', 0.03);
    }

    // 12 · próximo domingo: dormir solo 5 horas → tarjeta final
    const k12 = show(t, S[11], T.end - 1.3);
    if (k12 > 0) {
      card(ctx, 'PRÓXIMO DOMINGO', 540, 620, 80, show(t, T.domingo - 0.2, T.end - 1.3), GOLD);
      card(ctx, '¿Y SI DUERMES SOLO 5 HORAS?', 540, 800, 54, show(t, T.horas - 0.4, T.end - 1.3), '#7B8CFF', '#fff', 0.02);
      pop(ctx, show(t, S[11] + 0.3, T.end - 1.3), 600, 1280, () => T5.bed(ctx, 0, 0, 560, { z: clamp((t - S[11]) / 1.5) }));
      pop(ctx, show(t, T.horas - 0.2, T.end - 1.3), 860, 1000, () => K.clock(ctx, 0, 0, 90, { sweep: 5 / 12 }));
      pop(ctx, show(t, S[11], T.end - 1.3), 200, 1700, () => K.tito(ctx, 0, 0, 480, { mouth: mo, blink: bl, mood: 'smile', look: [0.6, -0.3] }));
    }
    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(16,10,32,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { TL.calendar(ctx, 0, 120, 360, 30, { month: 'DÍA' }); ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText('@EdinTops16', 0, -330);
        ctx.font = font(44, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('¿QUÉ LE PASA A TU CUERPO SI…?', 0, -250); });
      ctx.save(); ctx.globalAlpha = kEnd * 0.9; ctx.font = font(32, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Esto no reemplaza la consulta con tu médico.', W / 2, 1480); ctx.restore(); }
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
