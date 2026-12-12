// 028 · 5 alimentos que te ayudan a dormir mejor — "🌱 Sábado: Top 5" (last of the series; promised by 021).
// Sources: Sleep Foundation ("The Best Foods To Help You Sleep": milk has melatonin and tryptophan; nuts (almonds, walnuts)
// bring melatonin and magnesium; fatty fish — salmon 3 times a week → better sleep; two kiwis 1 h before bed → fell asleep
// faster) + Lin et al. 2011, Asia Pac J Clin Nutr (PubMed 21669584: 24 adults, 2 kiwis 1 h before bed for 4 weeks → sleep onset
// latency −35.4 %, small and without a control group) + chamomile: meta-analysis of 10 trials (PubMed 39106912, 2024: fewer
// night awakenings) and an RCT in older adults (PubMed 29154054). No Don Tito (Saturday).
// New today (MEJORAS paso 4, secondary animation): ST.sticker({ pop, breathe }) — squash & stretch when a sticker lands and a
// slow idle breath — plus the food kit in stickers2d.js (milk, nuts, fish, tea, kiwi, moon).
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as T5 from './lib/top5.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'hook', 'pop', { pitch: 'C5' }], [B(0.25), 'h2', 'pop', { pitch: 'E5' }], [B(0.45), 'h3', 'pop', { pitch: 'G5' }], [B(0.65), 'h4', 'pop', { pitch: 'C6' }],
  [B(T.sorprender - 0.05), 'mystery', 'impact', { gain: 0.5 }],
  [B(T.n5 - 0.05), 'b5', 'impact', { gain: 0.6 }], [B(T.n4 - 0.05), 'b4', 'impact', { gain: 0.6 }], [B(T.n3 - 0.05), 'b3', 'impact', { gain: 0.6 }], [B(T.n2 - 0.05), 'b2', 'impact', { gain: 0.6 }],
  [B(T.leche - 0.05), 'milk', 'pop', { pitch: 'E5' }], [B(T.nueces - 0.05), 'nuts', 'pop', { pitch: 'G5' }], [B(T.sardina - 0.05), 'fish1', 'pop', { pitch: 'C6' }], [B(T.salmon - 0.05), 'fish2', 'pop', { pitch: 'E6' }],
  [B(T.manzanilla - 0.05), 'tea', 'pop', { pitch: 'A5' }], [B(T.despertares - 0.05), 'ten', 'blip', { pitch: 'C6' }],
  [B(T.kiwi - 0.05), 'kiwi', 'impact', { gain: 0.8 }], [B(T.dos - 0.05), 'k2', 'pop', { pitch: 'G5' }],
  [B(T.treinta - 0.05), 'count', 'coins', { gain: 0.5 }], [B(T.ojo - 0.05), 'warn', 'thud', { gain: 0.5 }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }],
  [B(S[18]), 'next', 'whoosh', { len: 0.5 }], [B(T.artistas - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
const show = (t, a, b = 1e9, cfg = SPRING.snappy) => (t < a - 0.05 || t > b + 0.3 ? 0 : Math.max(0, Math.min(1, spring(t - a + 0.05, cfg)) * (1 - E.inCubic(prog(t, b - 0.05, b + 0.25)))));
const pop = (ctx, k, x, y, fn) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, k * 1.4); fn(); ctx.restore(); };
const salmon = (c, s) => SK.fish(c, s, { col: '#E8826A' });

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
function confetti(ctx, t, t0, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; const C = [GOLD, BLUE, RED, GREEN, CREAM];
  for (let i = 0; i < 60; i++) { const x = M.hash01(i, 4) * W, sp = 380 + M.hash01(i, 5) * 300, y = -40 + ((t - t0) * sp + M.hash01(i, 6) * 300) % (H + 80);
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(t * 4 + i); ctx.fillStyle = C[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }
// night background: flat colour + slow stripes + twinkling stars (sticker look)
function bg(ctx, t, col = '#2A2F7A') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 70; const off = (t * 30) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const x = M.hash01(i, 7) * W, y = M.hash01(i, 8) * H, tw = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1.5 + M.hash01(i, 9) * 2) + i)), r = 3 + M.hash01(i, 10) * 5;
    ctx.fillStyle = `rgba(255,236,170,${tw.toFixed(3)})`; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, rr = j % 2 ? r * 0.4 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
}
// a hero sticker: lands with squash & stretch (pop) and then breathes
const hero = (ctx, t, t0, tEnd, x, y, size, art, rot = 0) => ST.sticker(ctx, x, y, size, art, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.6) * 0.03 });
// the Top-5 badge in the corner while an item is on screen
const badge = (ctx, t, n, t0, tEnd) => T5.badge(ctx, 170, 600, 100, n, show(t, t0 - 0.05, tEnd, SPRING.bouncy));
// the 5 foods as a small row (rail) with the current one big
const FOODS = [[5, SK.milk], [4, SK.nuts], [3, SK.fish], [2, SK.tea], [1, SK.kiwi]];
function foodRail(ctx, t, cur, k, y = 1740) {
  if (k <= 0) return;
  FOODS.forEach(([n, art], i) => { const done = n > cur || cur === 0, on = n === cur, x = 160 + i * 190;
    if (n === 1 && cur > 1) { ST.sticker(ctx, x, y, 120, (c, s) => { c.fillStyle = '#5A5F8A'; c.beginPath(); c.arc(0, 0, s * 0.4, 0, M.TAU); c.fill(); c.fillStyle = CREAM; c.font = font(s * 0.5, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('?', 0, s * 0.18); }, { k, outline: 5, border: 8, shadow: 0.2 }); return; }
    ST.sticker(ctx, x, y - (on ? 14 : 0), on ? 150 : 120, (c, s) => art(c, s, { t }), { k: k * (done || on ? 1 : 0.85), outline: 5, border: 8, shadow: 0.2, breathe: on ? t : null });
    if (!done && !on) { ctx.save(); ctx.globalAlpha = k * 0.55; ctx.fillStyle = '#1A1E4A'; ctx.beginPath(); ctx.arc(x, y, 64, 0, M.TAU); ctx.fill(); ctx.restore(); }
  });
}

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

    // 1-2 · cinco alimentos para dormir mejor · el número 1 te va a sorprender
    if (t < S[2] + 0.3) {
      bg(ctx, t, '#2A2F7A');
      hero(ctx, t, -0.2, S[2], 540, 1000, 380, SK.moon, -0.1);
      [[SK.milk, 250, 760, 0.05], [SK.nuts, 830, 760, 0.25], [SK.fish, 230, 1250, 0.45], [SK.tea, 850, 1250, 0.65]].forEach(([art, x, y, d]) =>
        ST.sticker(ctx, x, y + Math.sin(t * 2 + x) * 10, 230, (c, s) => art(c, s, { t }), { k: show(t, d, S[1] + 0.2, SPRING.bouncy), pop: t - d, rot: Math.sin(t * 1.5 + x) * 0.06 }));
      card(ctx, '5 ALIMENTOS PARA DORMIR', 540, 560, 64, show(t, 0.1, S[1]), CREAM);
      card(ctx, '¿CUÁNTOS COMES?', 540, 1560, 70, show(t, T.cuantos - 0.1, S[1]), GOLD, INK, 0.03);
      // the mystery Nº 1: a question-mark sticker that shakes
      const km = show(t, S[1], S[2], SPRING.bouncy);
      ST.sticker(ctx, 540, 1250, 320, (c, s) => { c.fillStyle = ST.radialLit(c, '#5A5F8A', 0, 0, s * 0.42); c.beginPath(); c.arc(0, 0, s * 0.42, 0, M.TAU); c.fill();
        c.fillStyle = CREAM; c.font = font(s * 0.55, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('?', 0, s * 0.19); }, { k: km, pop: t - S[1], rot: Math.sin(t * 22) * 0.06 * clamp((t - T.sorprender + 0.3) * 3) });
      card(ctx, 'EL Nº 1 TE VA A SORPRENDER', 540, 1560, 56, show(t, S[1] + 0.1, S[2]), '#FF4D8D', '#fff', -0.02);
    }

    // 3-4 · Nº 5 leche tibia
    if (t > S[2] - 0.1 && t < S[4] + 0.3) {
      const k = show(t, S[2], S[4]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#3B3F9E'); ctx.restore();
      badge(ctx, t, 5, T.n5, S[4]); hero(ctx, t, T.leche - 0.15, S[4], 560, 960, 520, (c, s) => SK.milk(c, s, { t }));
      card(ctx, 'LECHE TIBIA', 540, 1340, 80, show(t, T.leche - 0.1, S[4]), CREAM);
      card(ctx, 'TRIPTÓFANO + MELATONINA', 540, 1480, 50, show(t, T.trip - 0.15, S[4]), GREEN, INK, 0.02);
      foodRail(ctx, t, 5, k);
    }
    // 5 · Nº 4 nueces o almendras (magnesio y melatonina en pantalla)
    if (t > S[4] - 0.1 && t < S[5] + 0.3) {
      const k = show(t, S[4], S[5]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#4A2F8A'); ctx.restore();
      badge(ctx, t, 4, T.n4, S[5]); hero(ctx, t, T.nueces - 0.15, S[5], 560, 960, 520, SK.nuts);
      card(ctx, 'NUECES O ALMENDRAS', 540, 1340, 68, show(t, T.nueces - 0.1, S[5]), CREAM);
      card(ctx, 'MAGNESIO + MELATONINA', 540, 1480, 50, show(t, T.almendras, S[5]), GREEN, INK, 0.02);
      foodRail(ctx, t, 4, k);
    }
    // 6-7 · Nº 3 pescado azul, 3 veces por semana
    if (t > S[5] - 0.1 && t < S[7] + 0.3) {
      const k = show(t, S[5], S[7]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#1F5F9E'); ctx.restore();
      badge(ctx, t, 3, T.n3, S[7]);
      hero(ctx, t, Math.min(T.sardina, T.n3 + 0.4) - 0.15, S[7], 420, 880, 430, SK.fish, -0.1); hero(ctx, t, T.salmon - 0.15, S[7], 700, 1120, 430, salmon, 0.1);
      card(ctx, 'SARDINA', 300, 1100, 50, show(t, T.sardina - 0.1, S[6]), CREAM, INK, -0.05); card(ctx, 'SALMÓN', 800, 900, 50, show(t, T.salmon - 0.1, S[6]), CREAM, INK, 0.05);
      // 3 days of 7 ticked
      if (t > S[6] - 0.1) { const kk = show(t, T.semana - 0.4, S[7]);
        pop(ctx, kk, 540, 1420, () => { ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((d, i) => { const on = [0, 2, 4].includes(i) && t > T.semana - 0.3 + i * 0.08, x = (i - 3) * 118;
          ctx.fillStyle = on ? GREEN : 'rgba(255,255,255,0.18)'; rrect(ctx, x - 50, -50, 100, 100, 22); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
          if (on) { ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 22, 0); ctx.lineTo(x - 6, 18); ctx.lineTo(x + 24, -18); ctx.stroke(); } else { ctx.fillStyle = '#fff'; ctx.font = font(48, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText(d, x, 17); } }); });
        card(ctx, '3 VECES POR SEMANA', 540, 1560, 56, show(t, T.semana - 0.2, S[7]), GOLD, INK, 0.02); }
      foodRail(ctx, t, 3, k);
    }
    // 8-9 · Nº 2 manzanilla, menos despertares
    if (t > S[7] - 0.1 && t < S[9] + 0.3) {
      const k = show(t, S[7], S[9]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2E7B5A'); ctx.restore();
      badge(ctx, t, 2, T.n2, S[9]); hero(ctx, t, T.manzanilla - 0.15, S[9], 560, 960, 520, (c, s) => SK.tea(c, s, { t }));
      card(ctx, 'AROMÁTICA DE MANZANILLA', 540, 1330, 56, show(t, T.manzanilla - 0.1, S[9]), CREAM);
      card(ctx, '10 ESTUDIOS: MENOS DESPERTARES', 540, 1470, 46, show(t, T.diez - 0.1, S[9]), GREEN, INK, 0.02);
      foodRail(ctx, t, 2, k);
    }
    // 10 · Y el número 1… ¡EL KIWI! (punch + confetti)
    if (t > S[9] - 0.1 && t < S[12] + 0.3) {
      const k = show(t, S[9], S[12]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#8A2F6A'); ctx.restore();
      badge(ctx, t, 1, T.n1, S[12]);
      if (t < T.kiwi) ST.sticker(ctx, 540, 1000, 400, (c, s) => { c.fillStyle = ST.radialLit(c, '#5A5F8A', 0, 0, s * 0.42); c.beginPath(); c.arc(0, 0, s * 0.42, 0, M.TAU); c.fill();
        c.fillStyle = CREAM; c.font = font(s * 0.55, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('?', 0, s * 0.19); }, { k: show(t, S[9], T.kiwi - 0.05, SPRING.bouncy), pop: t - S[9], rot: Math.sin(t * 24) * 0.08 });
      if (t < S[10]) { hero(ctx, t, T.kiwi - 0.1, S[10], 540, 1000, 560, SK.kiwi); confetti(ctx, t, T.kiwi, show(t, T.kiwi, S[10] + 0.3)); }
      else {                                                                                   // 11-12 · 2 kiwis, 1 h before bed → 35 % faster
        hero(ctx, t, S[10], S[12], 360, 860, 330, SK.kiwi, -0.1); hero(ctx, t, T.dos - 0.05, S[12], 650, 820, 300, SK.kiwi, 0.15);
        ST.sticker(ctx, 860, 1010, 220, (c, s) => SK.stopwatch(c, s, { p: clamp((t - T.hora) / 1.2), label: '1 H' }), { k: show(t, T.hora - 0.1, S[12], SPRING.bouncy), pop: t - T.hora, rot: 0.1 });
        card(ctx, '1 HORA ANTES DE DORMIR', 540, 1200, 50, show(t, T.hora - 0.1, S[11]), CREAM, INK, -0.03);
        if (t > S[11] - 0.1) { const kk = show(t, S[11], S[12], SPRING.bouncy), n = Math.round(35 * E.outCubic(prog(t, T.treinta - 0.1, T.treinta + 0.9)));
          pop(ctx, kk, 540, 1400, () => { ctx.font = font(220, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 26; ctx.strokeText(`${n} %`, 0, 60); ctx.fillStyle = GOLD; ctx.fillText(`${n} %`, 0, 60); });
          card(ctx, 'MÁS RÁPIDO PARA DORMIRTE', 540, 1560, 50, show(t, T.rapido - 0.2, S[12]), GREEN, INK, 0.02);
          card(ctx, 'AL MES', 220, 1250, 50, show(t, T.mes - 0.1, S[12]), CREAM, INK, -0.08); }
      }
      UI.punch(ctx, '¡EL KIWI!', t, T.kiwi, { tEnd: T.kiwi + 0.6, bg: '#7CC243', fg: INK, icon: SK.kiwi });
      foodRail(ctx, t, t < T.kiwi ? 1.5 : 1, k);
    }
    // 13 · Ojo: estudio pequeño, no es magia
    if (t > S[12] - 0.1 && t < S[13] + 0.3) {
      const k = show(t, S[12], S[13]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#6A4A1A'); ctx.restore();
      hero(ctx, t, T.ojo - 0.15, S[13], 540, 860, 340, SK.warn);
      card(ctx, 'ESTUDIO PEQUEÑO', 540, 1180, 72, show(t, T.pequeno - 0.15, S[13]), CREAM);
      card(ctx, '24 PERSONAS · 4 SEMANAS', 540, 1320, 48, show(t, T.pequeno + 0.2, S[13]), GOLD, INK, 0.02);
      card(ctx, 'NO ES MAGIA', 540, 1470, 66, show(t, T.magia - 0.1, S[13], SPRING.bouncy), RED, '#fff', -0.03);
    }
    // 14 · Esto no reemplaza la consulta con tu médico
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      const k = show(t, S[13], S[14]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2A2F7A'); ctx.restore();
      pop(ctx, show(t, S[13], S[14], SPRING.bouncy), 540, 900, () => { ctx.fillStyle = CREAM; rrect(ctx, -440, -150, 880, 300, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('ESTO NO REEMPLAZA', 0, -30); ctx.fillText('LA CONSULTA MÉDICA', 0, 50);
        ST.sticker(ctx, 400, -140, 120, SK.cross, { rot: 0.2, outline: 6, border: 9 }); });
      hero(ctx, t, S[13] + 0.2, S[14], 540, 1330, 300, SK.moon, 0.1);
    }
    // 15-16 · RETO A/B: ¿cuántos de los cinco comes?
    if (t > S[14] - 0.1 && t < S[16] + 0.3) {
      const k = show(t, S[14], S[16]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#4B3CC9'); ctx.restore();
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[16], SPRING.bouncy), RED, '#fff', -0.04);
      foodRail(ctx, t, 0, k, 680);
      UI.quiz(ctx, t, { a: '2 O MENOS', b: '3 O MÁS', t0: S[15], tA: T.qa, tB: T.qb, count: [T.qb + 0.5], tEnd: S[16], y: 1100,
        iconA: (c, s) => SK.milk(c, s * 0.8, { t }), iconB: (c, s) => SK.kiwi(c, s * 0.8) });
    }
    // 17-18 · guárdalo para esta noche · mándaselo a quien nunca puede dormir
    if (t > S[16] - 0.1 && t < S[18] + 0.3) {
      const k = show(t, S[16], S[18]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#2A2F7A'); ctx.restore();
      hero(ctx, t, T.guarda - 0.1, S[18], 330, 860, 280, SK.save, -0.08);
      hero(ctx, t, T.manda - 0.1, S[18], 750, 860, 280, SK.share, 0.08);
      card(ctx, 'GUÁRDALO PARA ESTA NOCHE', 540, 1150, 56, show(t, T.guarda, S[18], SPRING.bouncy), CREAM);
      card(ctx, 'MÁNDASELO A QUIEN', 540, 1290, 54, show(t, T.manda - 0.1, S[18]), GOLD, INK, 0.03);
      card(ctx, 'NUNCA PUEDE DORMIR', 540, 1400, 54, show(t, T.dormir3 - 0.3, S[18]), GOLD, INK, -0.02);
      hero(ctx, t, S[16] + 0.2, S[18], 540, 1640, 220, SK.moon, 0.1);
    }
    // 19 · series card: the Top 5 closes, next Saturday: artists' controversies
    if (t > S[18] - 0.1) {
      const k = show(t, S[18]); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, '#1E3A8A'); ctx.restore();
      UI.seriesCard(ctx, t, S[18] + 0.05, { series: 'SÁBADOS', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: '5 DIC', title: 'HÁBITOS PARA ENVEJECER LENTO', done: true },
        { tag: 'HOY', title: '5 ALIMENTOS PARA DORMIR', done: true },
        { tag: '19 DIC', title: 'POLÉMICAS DE ARTISTAS' }] });
      hero(ctx, t, S[18] + 0.3, T.end - 1.3, 540, 1520, 300, SK.kiwi, -0.06);
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 260, 380, SK.moon, { rot: -0.05, breathe: t });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('CADA SÁBADO, ALGO NUEVO', 0, -120);
        ctx.font = font(30, 800, 'UI'); ctx.globalAlpha *= 0.9; ctx.fillText('Esto no reemplaza la consulta con tu médico.', 0, 540); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
