// 027 · ¿Aguantas la rutina de un Navy SEAL? El reto "Murph" — "🥊 Viernes: ¿Aguantas la rutina de…?" (promised by 020).
// Sources: CrossFit.com (benchmark "Murph" + WOD of 2005-08-18: 1 mile run, 100 pull-ups, 200 push-ups, 300 squats, 1 mile run,
// with a 20-lb vest or body armor; named after Navy Lt. Michael Murphy, 29, killed in Afghanistan on 2005-06-28; it was one of his
// favourites and he called it "Body Armor"; partition is allowed) and Military.com / VA News (same standard; beginners without the
// vest; split it into sets). 1 mile = 1.6 km, 20 lb = 9 kg. No portrait of Murphy (never faces of real people): a name plate + medal.
// New today: engine/stickers2d.js (common sticker library: glass, warn, cross, save, share, stairs, stopwatch, vest, bar, shoe,
// medal, flag, check, xmark) and athlete2d pose 'run' + { vest, shadow } — the athlete is now a sticker too.
import * as M from './lib/motion.js';
import * as A from './lib/athlete2d.js';
import * as HU from './lib/human2d.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'hook', 'impact', { gain: 0.6 }], [B(T.error - 0.05), 'error', 'thud'],
  [B(T.milla - 0.05), 'r1', 'pop', { pitch: 'C5' }], [B(T.cien - 0.05), 'r2', 'pop', { pitch: 'D5' }], [B(T.doscientas - 0.05), 'r3', 'pop', { pitch: 'E5' }],
  [B(T.trescientas - 0.05), 'r4', 'pop', { pitch: 'G5' }], [B(T.milla2 - 0.05), 'r5', 'pop', { pitch: 'C6' }],
  [B(T.nueve - 0.05), 'vest', 'impact', { gain: 0.6 }],
  [B(T.murph - 0.05), 'name', 'whoosh', { len: 0.4 }], [B(T.afganistan - 0.05), 'medal', 'bell', { pitch: 'E5', gain: 0.4 }], [B(T.body - 0.05), 'armor', 'pop', { pitch: 'G5' }],
  [B(T.error2 - 0.05), 'error2', 'impact', { gain: 0.7 }], [B(T.seguidas - 0.05), 'X', 'thud'], [B(T.brazos), 'fail', 'boing', { gain: 0.5 }],
  [B(T.veinte - 0.05), 'twenty', 'impact', { gain: 0.6 }],
  [B(T.cinco - 0.05), 'p1', 'pop', { pitch: 'C5' }], [B(T.diez - 0.05), 'p2', 'pop', { pitch: 'E5' }], [B(T.quince - 0.05), 'p3', 'pop', { pitch: 'G5' }],
  [B(T.mitad - 0.05), 'half', 'blip', { pitch: 'C6' }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }],
  [B(S[19]), 'next', 'whoosh', { len: 0.5 }], [B(T.imposible - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', OLIVE = '#46562F';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };
const rep = (t, rate) => (t * rate) % 1;

function karaoke(ctx, t, y = 330) {
  const c = CAP.captions.find((c) => t >= c.t - 0.03 && t < c.end); if (!c) return;
  const words = c.words.map((w) => w.o || w.w); let sz = 66;
  const wd = (w, k) => { ctx.font = font(sz, k ? 900 : 800, k ? 'Heavy' : 'UI'); return ctx.measureText(w).width; };
  const total = () => words.reduce((a, w, i) => a + wd(w, c.words[i].k) + (i ? sz * 0.3 : 0), 0);
  while (total() > W - 140 && sz > 40) sz -= 2;
  let x = W / 2 - total() / 2;
  const k = Math.min(1, spring(t - c.t + 0.03, { stiffness: 600, damping: 28 }));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12); ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(10,14,30,0.55)'; rrect(ctx, W / 2 - total() / 2 - 30, y - sz * 1.0, total() + 60, sz * 1.45, 24); ctx.fill();
  c.words.forEach((w, i) => {
    if (i) x += sz * 0.3; const on = t >= w.t - 0.03, ww = wd(words[i], w.k);
    if (w.k && on) { ctx.save(); ctx.fillStyle = BLUE; rrect(ctx, x - 10, y - sz * 0.86, ww + 20, sz * 1.12, 10); ctx.fill(); ctx.restore(); }
    ctx.font = font(sz, w.k ? 900 : 800, w.k ? 'Heavy' : 'UI'); ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.6)'; ctx.fillText(words[i], x, y); x += ww;
  });
  ctx.restore();
}
function card(ctx, text, x, y, size, k, bg = GOLD, fg = INK, rot = -0.03) {
  pop(ctx, k, x, y, () => { ctx.rotate(rot); ctx.font = font(size, 900, 'Heavy'); const w = ctx.measureText(text).width, p = size * 0.35;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 - p + 8, -size * 0.75 + 10, w + p * 2, size * 1.35, 18); ctx.fill();
    ctx.fillStyle = bg; rrect(ctx, -w / 2 - p, -size * 0.75, w + p * 2, size * 1.35, 18); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(text, 0, size * 0.32); });
}
// background: flat colour + sliding stripes + floating chevrons (sticker look, workout energy)
function bg(ctx, t, col = '#E8492E') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 70; const off = (t * 60) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 10; i++) { const x = M.hash01(i, 7) * W, y = H + 60 - ((t * (90 + M.hash01(i, 9) * 80) + M.hash01(i, 10) * H) % (H + 120)), r = 18 + M.hash01(i, 8) * 16;
    ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.6); ctx.lineTo(x, y - r * 0.4); ctx.lineTo(x + r, y + r * 0.6); ctx.stroke(); }
}
// the athlete as a sticker (white die-cut border around the whole figure)
function guy(ctx, x, y, size, k, o = {}, rot = 0) {
  ST.sticker(ctx, x, y, size, (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { shadow: false, ...o }), { k, rot, outline: 8, border: 14, shadow: 0.3 });
}
// a routine row: icon sticker + big number + label on a cream card
function row(ctx, t, y, k, big, label, art, active) {
  pop(ctx, k, 540, y, () => {
    const w = 860, h = 150; ctx.rotate(active ? -0.015 : 0);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(ctx, -w / 2 + 8, -h / 2 + 10, w, h, 30); ctx.fill();
    ctx.fillStyle = active ? '#FFE9A8' : '#EFE8D6'; rrect(ctx, -w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = active ? 9 : 6; ctx.stroke();
    ST.sticker(ctx, -w / 2 + 90, 0, 140, art, { outline: 5, border: 9, shadow: 0.2, rot: active ? Math.sin(t * 6) * 0.06 : 0 });
    ctx.textAlign = 'left'; ctx.fillStyle = RED; ctx.font = font(92, 400, 'Anton'); ctx.fillText(big, -w / 2 + 185, 34);
    const bw = ctx.measureText(big).width; ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.fillText(label, -w / 2 + 205 + bw, 22);
  });
}
// a mini athlete inside a row icon
const mini = (pose, t, o = {}) => (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { pose, p: rep(t, 1.2), shadow: false, ...o });
// name plate (no portrait: we never draw real people)
const plate = (c, s) => { c.fillStyle = ST.lit(c, '#C9D2E0', 0, -s * 0.3, 0, s * 0.3); rrect(c, -s * 0.46, -s * 0.26, s * 0.92, s * 0.52, s * 0.12); c.fill();
  c.fillStyle = '#5E687A'; c.beginPath(); c.arc(-s * 0.36, -s * 0.15, s * 0.04, 0, M.TAU); c.fill();
  c.textAlign = 'center'; c.fillStyle = INK; c.font = font(s * 0.1, 900, 'Heavy'); c.fillText('TENIENTE', 0, -s * 0.07); c.font = font(s * 0.12, 400, 'Anton'); c.fillText('MICHAEL MURPHY', 0, s * 0.1);
  c.font = font(s * 0.07, 900, 'Heavy'); c.fillStyle = '#3A4256'; c.fillText('NAVY SEAL · 29 AÑOS', 0, s * 0.2); };

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.03 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1-2 · ¿Aguantas la rutina de un Navy SEAL? · casi todos revientan por un solo error
    if (t < S[2] + 0.3) {
      bg(ctx, t, '#E8492E');
      A.scoreboard(ctx, 540, 600, 'NAVY SEAL', 'SÍ', 'MURPH', t > T.revientan ? 'NO' : '?', show(t, 0.05, S[2]), { midLabel: '' });
      const fail = t > T.error;
      guy(ctx, 540, 1180, 640, show(t, -0.3, S[2], SPRING.bouncy), { pose: 'pullup', p: fail ? 0.02 : rep(t, 1.1), effort: clamp(t / 3), face: fail ? 'dead' : t > S[1] ? 'strain' : 'ok', vest: true }, Math.sin(t * 2) * 0.03);
      ST.sticker(ctx, 860, 900, 190, SK.xmark, { k: show(t, T.error - 0.1, S[2], SPRING.bouncy), rot: 0.12 });
      card(ctx, '¿LA AGUANTAS?', 540, 1600, 76, show(t, 0.3, S[1]), '#FFFFFF');
      card(ctx, 'UN SOLO ERROR', 540, 1600, 76, show(t, T.error - 0.1, S[2]), GOLD, INK, 0.03);
    }

    // 3-7 · the routine builds row by row; the athlete below does the active exercise
    if (t > S[2] - 0.1 && t < S[7] + 0.3) {
      const k = show(t, S[2], S[7]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2E7BE8'); ctx.restore();
      card(ctx, 'EL RETO MURPH', 540, 540, 64, k, GOLD);
      const rows = [[T.milla, '1', 'MILLA (1,6 KM)', SK.shoe, 'run'], [T.cien, '100', 'DOMINADAS', SK.bar, 'pullup'], [T.doscientas, '200', 'FLEXIONES', mini('pushup', t), 'pushup'],
        [T.trescientas, '300', 'SENTADILLAS', mini('squat', t), 'squat'], [T.milla2, '1', 'MILLA MÁS', SK.flag, 'run']];
      const act = rows.reduce((a, r, i) => (t >= r[0] - 0.1 ? i : a), 0);
      rows.forEach(([ta, big, lab, art], i) => row(ctx, t, 700 + i * 168, show(t, ta - 0.12, S[7], SPRING.bouncy), big, lab, art, i === act));
      guy(ctx, 540, 1620, 380, k, { pose: rows[act][4], p: rep(t, rows[act][4] === 'run' ? 1.6 : 1.1), effort: 0.3 + act * 0.12, face: act > 2 ? 'strain' : 'ok' });
    }

    // 8 · los duros llevan chaleco de 9 kilos
    if (t > S[7] - 0.1 && t < S[8] + 0.3) {
      const k = show(t, S[7], S[8]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, OLIVE); ctx.restore();
      ST.sticker(ctx, 540, 900, 520, (c, s) => SK.vest(c, s, { label: '9 KG' }), { k: show(t, S[7], S[8], SPRING.bouncy), rot: -0.06 + Math.sin(t * 3) * 0.03 });
      card(ctx, 'CHALECO DE 9 KG', 540, 1300, 72, show(t, T.chaleco - 0.1, S[8]), GOLD);
      guy(ctx, 300, 1620, 360, show(t, S[7] + 0.2, S[8]), { pose: 'run', p: rep(t, 1.4), effort: 0.8, face: 'strain', vest: true });
      UI.punch(ctx, '+9 KG', t, T.nueve, { tEnd: T.nueve + 0.6, bg: GOLD, fg: INK, icon: (c, s) => SK.vest(c, s * 0.9, { label: '9 KG' }) });
    }

    // 9-11 · the story: name plate, Afghanistan 2005, "Body Armor"
    if (t > S[8] - 0.1 && t < S[11] + 0.3) {
      const k = show(t, S[8], S[11]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#1E3A8A'); ctx.restore();
      card(ctx, '¿POR QUÉ "MURPH"?', 540, 560, 64, show(t, S[8], S[11]), '#FFFFFF');
      ST.sticker(ctx, 540, 860, 560, plate, { k: show(t, T.teniente - 0.15, S[11], SPRING.bouncy), rot: -0.04 });
      ST.sticker(ctx, 830, 1140, 220, (c, s) => SK.medal(c, s, { label: '' }), { k: show(t, T.afganistan - 0.15, S[11], SPRING.bouncy), rot: 0.12 });
      card(ctx, 'AFGANISTÁN · 2005', 440, 1180, 58, show(t, T.afganistan - 0.1, S[10]), GOLD, INK, -0.03);
      ST.sticker(ctx, 300, 1420, 300, (c, s) => SK.vest(c, s, { label: 'ARMOR' }), { k: show(t, T.favorita - 0.1, S[11], SPRING.bouncy), rot: -0.1 });
      card(ctx, 'SU FAVORITA', 700, 1330, 54, show(t, T.favorita - 0.1, S[11]), GREEN, INK, 0.03);
      card(ctx, '"BODY ARMOR"', 700, 1470, 66, show(t, T.body - 0.1, S[11], SPRING.bouncy), '#FFFFFF', INK, -0.03);
      ctx.save(); ctx.globalAlpha = k * 0.85; ctx.font = font(30, 800, 'UI'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
      ctx.fillText('Fuentes: CrossFit.com (2005) · Military.com', 540, 1680); ctx.restore();
    }

    // 12-13 · the error: the 100 pull-ups in a row → arms die before the push-ups
    if (t > S[11] - 0.1 && t < S[13] + 0.3) {
      const k = show(t, S[11], S[13]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#B8323A'); ctx.restore();
      const n = Math.min(100, Math.floor(clamp((t - T.cien2) / Math.max(0.5, T.seguidas + 0.6 - T.cien2)) * 100)), dead = t > T.brazos - 0.1;
      guy(ctx, 540, 1180, 680, k, { pose: dead ? 'pushup' : 'pullup', p: dead ? 0.5 : rep(t, 2.4), effort: 0.9, face: dead ? 'dead' : 'strain' });
      if (!dead) A.repPill(ctx, 540, 640, Math.max(1, n), show(t, T.cien2 - 0.1, S[12]), { size: 76 });
      ST.sticker(ctx, 840, 700, 200, SK.xmark, { k: show(t, T.seguidas - 0.1, S[13], SPRING.bouncy), rot: 0.1 });
      card(ctx, 'TODAS SEGUIDAS', 540, 1620, 70, show(t, T.seguidas - 0.15, S[12]), GOLD);
      card(ctx, 'BRAZOS: 0 %', 540, 1620, 76, show(t, T.brazos - 0.1, S[13], SPRING.bouncy), '#FFFFFF', RED, 0.03);
      UI.punch(ctx, '¿EL ERROR?', t, T.error2, { tEnd: T.error2 + 0.65, bg: RED, fg: '#fff', icon: SK.xmark });
    }

    // 14-15 · the fix: 20 rounds of 5 / 10 / 15
    if (t > S[13] - 0.1 && t < S[15] + 0.3) {
      const k = show(t, S[13], S[15]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2BA35A'); ctx.restore();
      ST.sticker(ctx, 540, 760, 330, (c, s) => SK.stopwatch(c, s, { p: clamp((t - T.veinte) / 3.5), label: '×20', col: GREEN }), { k: show(t, S[13], S[15], SPRING.bouncy), rot: Math.sin(t * 3) * 0.04 });
      card(ctx, '20 RONDAS DE:', 540, 1010, 64, show(t, T.veinte - 0.1, S[15]), '#FFFFFF');
      [[T.cinco, '5', 'pullup'], [T.diez, '10', 'pushup'], [T.quince, '15', 'squat']].forEach(([ta, nn, pose], i) => {
        const kk = show(t, ta - 0.12, S[15], SPRING.bouncy), x = 220 + i * 320;
        guy(ctx, x, 1330, 280, kk, { pose, p: rep(t + i * 0.3, 1.3), effort: 0.3 }, (i - 1) * 0.05);
        card(ctx, nn, x, 1560, 84, kk, GOLD, INK, (i - 1) * 0.04);
      });
      UI.punch(ctx, '20 RONDAS', t, T.veinte, { tEnd: T.veinte + 0.6, bg: GREEN, fg: INK, icon: (c, s) => SK.stopwatch(c, s * 0.9, { p: 0.6, col: RED }) });
    }

    // 16 · beginners: half of everything, no vest
    if (t > S[15] - 0.1 && t < S[16] + 0.3) {
      const k = show(t, S[15], S[16]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2E7BE8'); ctx.restore();
      card(ctx, '¿ESTÁS EMPEZANDO?', 540, 560, 64, k, '#FFFFFF');
      card(ctx, 'LA MITAD', 540, 720, 100, show(t, T.mitad - 0.1, S[16], SPRING.bouncy), GOLD);
      [['800 M', 'CORRIENDO'], ['50', 'DOMINADAS'], ['100', 'FLEXIONES'], ['150', 'SENTADILLAS'], ['800 M', 'CORRIENDO']].forEach(([n, l], i) =>
        pop(ctx, show(t, T.mitad + 0.05 + i * 0.1, S[16]), 540, 880 + i * 92, () => { ctx.font = font(60, 400, 'Anton'); ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(n, -20, 22);
          ctx.textAlign = 'left'; ctx.font = font(44, 900, 'Heavy'); ctx.fillText(l, 10, 18); }));
      ST.sticker(ctx, 760, 1500, 260, (c, s) => SK.vest(c, s, { label: '9 KG' }), { k: show(t, T.chaleco2 - 0.2, S[16], SPRING.bouncy), rot: 0.08 });
      ST.sticker(ctx, 860, 1420, 150, SK.xmark, { k: show(t, T.chaleco2, S[16], SPRING.bouncy), rot: 0.1 });
      card(ctx, 'SIN CHALECO', 380, 1520, 56, show(t, T.chaleco2 - 0.1, S[16]), GREEN, INK, -0.04);
    }

    // 17-18 · RETO A/B: how many pull-ups in a row?
    if (t > S[16] - 0.1 && t < S[18] + 0.3) {
      const k = show(t, S[16], S[18]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#4B3CC9'); ctx.restore();
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[18], SPRING.bouncy), RED, '#fff', -0.04);
      card(ctx, '¿CUÁNTAS DOMINADAS SEGUIDAS?', 540, 660, 50, show(t, T.cuantas - 0.1, S[18]), '#FFFFFF');
      UI.quiz(ctx, t, { a: 'MENOS DE 5', b: '5 O MÁS', t0: S[17], tA: T.qa, tB: T.qb, count: [T.qb + 0.6], tEnd: S[18], y: 1060,
        iconA: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: 0.1, effort: 0.9, face: 'strain', shadow: false }),
        iconB: (c, s) => HU.human(c, 0, s * 0.42, s * 0.8, { pose: 'pullup', p: rep(t, 1.4), effort: 0.2, shadow: false }) });
      if (t < S[17]) guy(ctx, 540, 1250, 560, show(t, S[16], S[17], SPRING.bouncy), { pose: 'pullup', p: rep(t, 1.2), effort: 0.5 });
    }

    // 19 · guárdalo y mándaselo
    if (t > S[18] - 0.1 && t < S[19] + 0.3) {
      const k = show(t, S[18], S[19]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2BA35A'); ctx.restore();
      ST.sticker(ctx, 330, 860, 280, SK.save, { k: show(t, T.guarda - 0.1, S[19], SPRING.bouncy), rot: -0.08 });
      ST.sticker(ctx, 750, 860, 280, SK.share, { k: show(t, T.manda - 0.1, S[19], SPRING.bouncy), rot: 0.08 });
      card(ctx, 'GUÁRDALO', 540, 1140, 84, show(t, T.guarda, S[19], SPRING.bouncy), '#FFFFFF');
      card(ctx, 'Y MÁNDASELO AL QUE', 540, 1280, 54, show(t, T.manda - 0.1, S[19]), GOLD, INK, 0.03);
      card(ctx, '"ENTRENA TODOS LOS DÍAS"', 540, 1390, 54, show(t, T.entrena - 0.3, S[19]), GOLD, INK, -0.02);
      guy(ctx, 540, 1680, 300, k, { pose: 'stand', effort: 0.4 });
    }

    // 20 · series card: Viernes, ¿aguantas la rutina de…?
    if (t > S[19] - 0.1) {
      const k = show(t, S[19]);
      ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#1E3A8A'); ctx.restore();
      UI.seriesCard(ctx, t, S[19] + 0.05, { series: 'VIERNES: ¿LA AGUANTAS?', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: '4 DIC', title: 'RUTINA DE MIKE TYSON', done: true },
        { tag: 'HOY', title: 'EL RETO MURPH', done: true },
        { tag: '18 DIC', title: '¿OTRA RUTINA IMPOSIBLE?' }] });
      guy(ctx, 540, 1560, 420, show(t, S[19] + 0.2, T.end - 1.3, SPRING.bouncy), { pose: 'run', p: rep(t, 1.6), effort: 0.5, vest: true });
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 260, 420, (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { pose: 'stand', shadow: false }), { rot: -0.05 });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('¿AGUANTAS LA RUTINA DE…? · VIERNES', 0, -120);
        ctx.font = font(30, 800, 'UI'); ctx.globalAlpha *= 0.9; ctx.fillText('Si tienes una lesión o sientes dolor, para.', 0, 540); ctx.fillText('Esto no reemplaza la consulta con tu médico.', 0, 585); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
