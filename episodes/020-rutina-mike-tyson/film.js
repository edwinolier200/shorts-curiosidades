// 018 · ¿Aguantas la rutina de Mike Tyson? — pilot of the series "🥊 ¿Aguantas la rutina de…?" (2026-12-01).
// Engagement strategy copied from the reference Reel the user sent (@curiosotactico, Tom Holland's Spider-Man routine:
// 48,8 k likes · 32,5 k saves · 9,6 k shares): famous person vs TÚ scoreboard, "you blow up because of ONE error",
// the routine as stacked cards, form cues with ✓/✗, the error, the fix with rep counters, and a SAVE call to action.
// Our own art (athlete2d.js: generic cartoon athlete, never a lookalike), our own data with sources.
import * as M from './lib/motion.js';
import * as A from './lib/athlete2d.js';
import * as UI from './lib/ui.js';
const { W, H, E, prog, lerp, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'scoreboard', 'impact', { gain: 0.6 }], [B(T.error - 0.05), 'error', 'thud'],
  [B(T.abd), 'card', 'pop', { pitch: 'C5' }], [B(T.fondos), 'card', 'pop', { pitch: 'D5' }], [B(T.flex), 'card', 'pop', { pitch: 'E5' }], [B(T.enc), 'card', 'pop', { pitch: 'G5' }],
  [B(T.rondas), 'x10', 'impact', { gain: 0.6 }], [B(T.dosmil), 'counter', 'coins', { gain: 0.5 }], [B(T.quinientas), 'counter', 'coins', { gain: 0.5 }],
  [B(T.tabla), 'ok', 'blip', { pitch: 'C6' }], [B(T.cuello), 'ok', 'blip', { pitch: 'C6' }],
  [B(T.error2), 'X', 'impact'], [B(T.brazos), 'fail', 'boing', { gain: 0.5 }],
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [B(T.partelo + 0.15 + i * 0.13), 'rep', 'tick', { gain: 0.35 }]),
  [B(T.respira), 'rest', 'bell', { pitch: 'E5', gain: 0.5 }],
  [B(T.cuantas), 'question', 'pop', { pitch: 'E6' }], [B(T.guardalo), 'save', 'pop', { pitch: 'G5' }], [B(T.proximo), 'next', 'whoosh', { len: 0.4 }],
];
const GOLD = '#FFC94A';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1.1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };

function karaoke(ctx, t, y = 330) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end); if (!c) return;
  const words = c.words.map((w) => w.o || w.w); let sz = 66;
  const wd = (w, k) => { ctx.font = font(sz, k ? 900 : 800, k ? 'Heavy' : 'UI'); return ctx.measureText(w).width; };
  const total = () => words.reduce((a, w, i) => a + wd(w, c.words[i].k) + (i ? sz * 0.3 : 0), 0);
  while (total() > W - 140 && sz > 40) sz -= 2;
  let x = W / 2 - total() / 2; const k = Math.min(1, spring(t - c.t + 0.03, { stiffness: 600, damping: 28 }));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12); ctx.textAlign = 'left'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 14;
  c.words.forEach((w, i) => { if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = '#2F4FD8'; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; ctx.fillText(words[i], x, y); x += ww; });
  ctx.restore();
}
function bigText(ctx, s, x, y, size, k, col = '#fff') { pop(ctx, k, x, y, () => { ctx.font = font(size, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#120E24'; ctx.lineWidth = size * 0.18; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); }); }
function panel(ctx, x, y, w, h, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, k); ctx.fillStyle = 'rgba(18,16,44,0.9)'; ctx.strokeStyle = 'rgba(255,201,74,0.55)'; ctx.lineWidth = 3; rrect(ctx, x, y, w, h, 28); ctx.fill(); ctx.stroke(); ctx.restore(); }
// a tiny athlete inside each routine card
const icon = (ctx, pose) => (cx, cy, s) => A.athlete(ctx, cx, cy, s, { pose, p: 0.25 });

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    A.skyline(ctx, W, H, t);
    const rep = (rate) => (t * rate) % 1;                       // a rep phase at `rate` reps per second

    // 1 · hook: athlete grinding push-ups, scoreboard TYSON 10 vs TÚ ?, red ✗ on "error"
    const k1 = show(t, 0, S[1]);
    if (k1 > 0) { pop(ctx, k1, 500, 1460, () => A.athlete(ctx, 0, 0, 760, { pose: 'pushup', p: rep(1.3), effort: clamp(t / 3), face: t > T.revientas ? 'strain' : 'ok' }));
      A.scoreboard(ctx, 540, 640, 'MIKE TYSON', '10', '1', t > T.revientas ? '0' : '?', show(t, 0.05, S[1]));
      A.mark(ctx, 860, 900, 70, 'x', show(t, T.error - 0.05, S[1], SPRING.bouncy)); }

    // 2 · the circuit as stacked cards
    const k2 = show(t, S[1], S[3]);
    if (k2 > 0) {
      [[T.abd, '200', 'ABDOMINALES', 'situp'], [T.fondos, '50', 'FONDOS', 'dip'], [T.flex, '50', 'FLEXIONES', 'pushup'], [T.enc, '50', 'ENCOGIMIENTOS', 'shrug']].forEach(([ta, big, lab, pose], i) =>
        A.card(ctx, 140, 470 + i * 190, 800, 160, big, lab, show(t, ta - 0.1, S[3]), icon(ctx, pose)));
      // 3 · ×10 a day, 6 days a week (source shown on screen)
      if (t > S[2] - 0.1) {
        bigText(ctx, '× 10 RONDAS AL DÍA', 540, 1330, 76, show(t, T.rondas - 0.1, S[3], SPRING.bouncy), GOLD);
        bigText(ctx, '6 DÍAS A LA SEMANA', 540, 1430, 54, show(t, T.seis - 0.1, S[3]));
        ctx.save(); ctx.globalAlpha = show(t, T.terapeuta - 0.1, S[3]) * 0.85; ctx.font = font(28, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
        ctx.fillText('Según el Dr. Scott Weiss, su fisioterapeuta, en semanas de preparación', 540, 1520); ctx.restore();
      }
    }

    // 4 · 2.000 sit-ups and 500 push-ups in one day (count-up)
    const k4 = show(t, S[3], S[4]);
    if (k4 > 0) { panel(ctx, 110, 520, W - 220, 760, k4);
      const c1 = Math.round(2000 * E.outCubic(prog(t, T.dosmil - 0.1, T.dosmil + 0.9))), c2 = Math.round(500 * E.outCubic(prog(t, T.quinientas - 0.1, T.quinientas + 0.8)));
      bigText(ctx, c1.toLocaleString('es-CO').replace(/,/g, '.'), 540, 730, 170, k4, GOLD); bigText(ctx, 'ABDOMINALES', 540, 810, 52, k4);
      bigText(ctx, String(c2), 540, 1050, 170, show(t, T.quinientas - 0.1, S[4]), GOLD); bigText(ctx, 'FLEXIONES', 540, 1130, 52, show(t, T.quinientas - 0.1, S[4]));
      bigText(ctx, 'EN UN SOLO DÍA', 540, 1230, 46, show(t, T.dia - 0.1, S[4]), '#FF8A8A'); }

    // 5 · push-up form: chest near the floor + straight body
    const k5 = show(t, S[4], S[5]);
    if (k5 > 0) { pop(ctx, k5, 500, 1420, () => { A.athlete(ctx, 0, 0, 780, { pose: 'pushup', p: rep(0.6), effort: 0.4 });
        ctx.setLineDash([22, 16]); ctx.strokeStyle = '#3BE37A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-470, -150); ctx.lineTo(420, -340); ctx.stroke(); ctx.setLineDash([]); });
      A.mark(ctx, 540, 820, 80, 'ok', show(t, T.tabla - 0.1, S[5], SPRING.bouncy)); bigText(ctx, 'CUERPO RECTO', 540, 980, 64, show(t, T.tabla - 0.1, S[5]), '#7CF2A8'); }

    // 6 · sit-up form: lift with the belly, not pulling the neck
    const k6 = show(t, S[5], S[6]);
    if (k6 > 0) { pop(ctx, k6, 520, 1460, () => A.athlete(ctx, 0, 0, 800, { pose: 'situp', p: rep(0.7), effort: 0.4 }));
      A.mark(ctx, 330, 820, 70, 'x', show(t, T.cuello - 0.4, S[6])); bigText(ctx, 'NO JALES EL CUELLO', 540, 980, 58, show(t, T.cuello - 0.4, S[6]), '#FF8A8A');
      A.mark(ctx, 750, 820, 70, 'ok', show(t, T.barriga - 0.1, S[6])); }

    // 7 · the error: all at once → arms give up halfway
    const k7 = show(t, S[6], S[7]);
    if (k7 > 0) { const fast = clamp((t - S[6]) / (T.mitad - S[6] + 0.01)), dead = t > T.brazos;
      pop(ctx, k7, 500, 1460, () => A.athlete(ctx, 0, 0, 760, { pose: 'pushup', p: dead ? 0.5 : rep(2.2), effort: 0.6 + 0.4 * fast, face: dead ? 'dead' : 'strain' }));
      A.repPill(ctx, 540, 820, Math.min(25, Math.floor(fast * 25) + 1), show(t, S[6] + 0.1, S[7]), { size: 70 });
      A.mark(ctx, 540, 640, 90, 'x', show(t, T.error2 - 0.05, S[7], SPRING.bouncy)); bigText(ctx, 'DE UN TIRÓN', 540, 1000, 70, show(t, T.tiron - 0.1, S[7]), '#FF8A8A'); }

    // 8 · the fix: 10 reps → breathe 10 s → again (rep counter + rest ring)
    const k8 = show(t, S[7], S[8]);
    if (k8 > 0) { const n = Math.min(10, Math.floor((t - T.partelo) / 0.13) + 1), resting = t > T.respira - 0.1 && t < T.otra;
      pop(ctx, k8, 500, 1560, () => A.athlete(ctx, 0, 0, resting ? 460 : 760, { pose: resting ? 'stand' : 'pushup', p: resting ? 0 : rep(1.6), effort: 0.3 }));
      if (!resting) A.repPill(ctx, 540, 820, Math.max(1, n), k8, { done: n >= 10, size: 70 });
      if (resting) { const rp = clamp((t - T.respira + 0.1) / Math.max(0.5, T.otra - T.respira)); ctx.save(); ctx.translate(540, 820); ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = '#4DA3FF'; ctx.beginPath(); ctx.arc(0, 0, 110, -Math.PI / 2, -Math.PI / 2 + rp * 6.283); ctx.stroke(); ctx.font = font(64, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('10 s', 0, 22); ctx.restore();
        bigText(ctx, 'RESPIRA', 540, 1010, 64, 1, '#9CCBFF'); }
      bigText(ctx, 'PÁRTELO', 540, 640, 96, show(t, T.partelo - 0.1, S[8], SPRING.bouncy), GOLD); }

    // 9 · beginners: one round with half of everything
    const k9 = show(t, S[8], S[9]);
    if (k9 > 0) { panel(ctx, 110, 500, W - 220, 820, k9);
      bigText(ctx, 'SI ESTÁS EMPEZANDO', 540, 610, 58, k9, '#9CCBFF'); bigText(ctx, '1 RONDA · LA MITAD', 540, 700, 56, show(t, T.mitad2 - 0.1, S[9]), GOLD);
      [['100', 'ABDOMINALES'], ['25', 'FONDOS'], ['25', 'FLEXIONES'], ['25', 'ENCOGIMIENTOS']].forEach(([n, l], i) => { const kk = show(t, T.mitad2 + i * 0.12, S[9]);
        pop(ctx, kk, 540, 820 + i * 120, () => { ctx.font = font(56, 900, 'Heavy'); ctx.textAlign = 'right'; ctx.fillStyle = GOLD; ctx.fillText(n, -30, 20); ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = font(44, 900, 'Heavy'); ctx.fillText(l, 0, 18); }); }); }

    // 10 · comments: how many rounds would YOU last?
    const k10 = show(t, S[9], S[10]);
    if (k10 > 0) { pop(ctx, k10, 540, 1600, () => A.athlete(ctx, 0, 0, 460, { pose: 'stand', effort: 0.5, face: 'strain' }));
      A.scoreboard(ctx, 540, 640, 'MIKE TYSON', '10', 'RONDAS', `¿${Math.floor(t * 4) % 2 ? '?' : ''}?`, k10, { midLabel: '' });
      bigText(ctx, '¿CUÁNTAS RONDAS?', 540, 880, 76, show(t, T.cuantas - 0.1, S[10], SPRING.bouncy), GOLD); bigText(ctx, 'ESCRÍBELO EN LOS COMENTARIOS', 540, 980, 52, show(t, T.comentarios - 0.1, S[10])); }

    // 11 · save it + share it
    const k11 = show(t, S[10], S[11]);
    if (k11 > 0) { pop(ctx, show(t, T.guardalo - 0.1, S[11], SPRING.bouncy), 540, 820, () => { ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-90, -130); ctx.lineTo(90, -130); ctx.lineTo(90, 130); ctx.lineTo(0, 60); ctx.lineTo(-90, 130); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#120E24'; ctx.lineWidth = 10; ctx.stroke(); });
      bigText(ctx, 'GUÁRDALO', 540, 1080, 92, show(t, T.guardalo - 0.1, S[11]), GOLD); bigText(ctx, 'Y MÁNDASELO A TU AMIGO', 540, 1180, 50, show(t, T.amigo - 0.1, S[11])); bigText(ctx, 'QUE "ENTRENA TODOS LOS DÍAS"', 540, 1250, 44, show(t, T.todos - 0.1, S[11]), '#9CCBFF'); }

    // 12 · next episode teaser → closing card
    const k12 = show(t, S[11], T.end - 1.4);
    if (k12 > 0) { pop(ctx, k12, 540, 1640, () => A.athlete(ctx, 0, 0, 520, { pose: 'pullup', p: rep(0.8), effort: 0.6 }));
      bigText(ctx, 'PRÓXIMO:', 540, 620, 64, show(t, T.proximo - 0.1, T.end - 1.4), '#9CCBFF'); bigText(ctx, 'RETO MURPH (NAVY SEAL)', 540, 720, 62, show(t, T.navy - 0.1, T.end - 1.4, SPRING.bouncy), GOLD); }
    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(18,14,40,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      bigText(ctx, '@EdinTops16', 540, 700, 96, kEnd, GOLD); bigText(ctx, '¿AGUANTAS LA RUTINA DE…?', 540, 800, 54, kEnd);
      pop(ctx, kEnd, 540, 1420, () => A.athlete(ctx, 0, 0, 420, { pose: 'stand', effort: 0.2 }));
      ctx.save(); ctx.globalAlpha = kEnd * 0.9; ctx.font = font(30, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Si tienes una lesión o sientes dolor, consulta a un profesional.', W / 2, 1500); ctx.restore(); }

    if (t < T.end - 1.4) { karaoke(ctx, t); UI.watermark(ctx, undefined, { y: 470 }); }
  },
});
