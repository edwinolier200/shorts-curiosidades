// 029 · ¿Qué le pasa a tu cuerpo si duermes solo 5 horas? — "🤯 Domingo: ¿Qué le pasa a tu cuerpo si…?" (last of the series;
// promised by 022; the end announces next Sunday: ¿por qué Venezuela se llama así?). Voice: Piper davefx (vidIQ credits: 4).
// Sources (2 each): ≥ 7 h for adults (AASM/SRS consensus 2015 + CDC) · hunger: Taheri 2004 PLoS Med (PubMed 15602591: 5 h vs 8 h
// → ghrelin +14.9 %, leptin −15.5 %, observational) + Spiegel 2004 Ann Intern Med (randomized: ghrelin +28 %, leptin −18 %) ·
// brain: Van Dongen 2003 Sleep (PubMed 12683469: 6 h for 14 days → deficits equal to up to 2 nights without sleep; subjects
// largely unaware) + ScienceDaily/Science News coverage · driving: AAA Foundation 2016 (4–5 h in the prior 24 h → 4.3× the crash
// rate) + AASM / AAA newsroom · cold: Prather 2015 Sleep (PMC4531398; ≤ 6 h: 39 % vs 18 % got sick) + CMU/UCSF/NPR ·
// diabetes: Cappuccio 2010 Diabetes Care meta-analysis + NIH/NHLBI · weekend: Depner 2019 Curr Biol (PubMed 30827911) + NIH.
// New today (MEJORAS paso 4 parte 2 + paso 5): human2d faces happy/tired/yawn/sleep with blinking, poses 'lie' (in bed) and 'sit',
// outfits (pajamas, barefoot) and a phone; stickers2d sleep kit (car, virus, drop, bed, bedBlanket, alarm).
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as HU from './lib/human2d.js';
import * as TL from './lib/timeline2d.js';
import * as O from './lib/organs2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'hook', 'pop', { pitch: 'C5' }], [B(0.35), 'h2', 'pop', { pitch: 'E5' }], [B(T.cinco1 - 0.05), 'five', 'impact', { gain: 0.6 }],
  [B(T.siete - 0.05), 'seven', 'pop', { pitch: 'G5' }],
  [B(S[2] - 0.05), 'day1', 'impact', { gain: 0.6 }], [B(T.hambre - 0.05), 'grr', 'thud', { gain: 0.5 }], [B(T.hormona), 'up', 'blip', { pitch: 'C6' }], [B(T.llena), 'down', 'blip', { pitch: 'E5' }],
  [B(S[5] - 0.05), 'week', 'impact', { gain: 0.6 }], [B(T.noches - 0.05), 'two', 'pop', { pitch: 'G5' }],
  [B(T.peor - 0.05), 'twist', 'whoosh', { len: 0.5 }], [B(T.volante - 0.05), 'car', 'whoosh', { len: 0.4 }], [B(T.cuatro - 0.05), 'x4', 'impact', { gain: 0.7 }],
  [B(S[9] - 0.05), 'month', 'impact', { gain: 0.6 }], [B(T.resfriado - 0.05), 'virus', 'pop', { pitch: 'A5' }], [B(T.doble - 0.05), 'double', 'coins', { gain: 0.5 }],
  [B(T.anos - 0.05), 'years', 'impact', { gain: 0.6 }], [B(T.finde - 0.05), 'weekend', 'pop', { pitch: 'E5' }], [B(T.arregla - 0.05), 'nope', 'thud', { gain: 0.5 }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }],
  [B(S[18]), 'next', 'whoosh', { len: 0.5 }], [B(T.venezuela - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
const PJ = { shirt: '#7B6BE0', shorts: '#4B3FA8', barefoot: true };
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
const source = (ctx, text, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * 0.85; ctx.font = font(30, 800, 'UI'); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(text, W / 2, 1850); ctx.restore(); };
const big = (ctx, text, x, y, size, k, col = GOLD) => pop(ctx, k, x, y, () => { ctx.font = font(size, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = size * 0.12; ctx.strokeText(text, 0, size * 0.35); ctx.fillStyle = col; ctx.fillText(text, 0, size * 0.35); });
// night background: flat colour + slow stripes + twinkling stars (sticker look)
function bg(ctx, t, col = '#2A2F7A') {
  ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 70; const off = (t * 30) % 240;
  for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); }
  for (let i = 0; i < 22; i++) { const x = M.hash01(i, 7) * W, y = M.hash01(i, 8) * H, tw = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * (1.5 + M.hash01(i, 9) * 2) + i)), r = 3 + M.hash01(i, 10) * 5;
    ctx.fillStyle = `rgba(255,236,170,${tw.toFixed(3)})`; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, rr = j % 2 ? r * 0.4 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
}
const layer = (ctx, t, a, b, col) => { const k = show(t, a, b); ctx.save(); ctx.globalAlpha = k; bg(ctx, t, col); ctx.restore(); return k; };
const hero = (ctx, t, t0, tEnd, x, y, size, art, rot = 0) => ST.sticker(ctx, x, y, size, art, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.6) * 0.03 });
// the person as a sticker (human2d)
const person = (ctx, t, t0, tEnd, x, y, size, o = {}, rot = 0) => ST.sticker(ctx, x, y, size, (c, s) => HU.human(c, 0, s * 0.42, s * 0.82, { shadow: false, t, ...o }),
  { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot, outline: 8, border: 14, shadow: 0.3 });
// the person in bed with the phone over the face (one sticker: bed + person + blanket)
const inBed = (ctx, t, t0, tEnd, x, y, size, { phone = true, face = 'tired' } = {}) => ST.sticker(ctx, x, y, size, (c, s) => {
  SK.bed(c, s); HU.human(c, -s * 0.08, -s * 0.03, s * 0.85, { pose: 'lie', p: phone ? 1 : 0, face, phone, shadow: false, t, ...PJ }); SK.bedBlanket(c, s);
}, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, outline: 8, border: 14, shadow: 0.3 });
// the timeline of the series (DÍA 1 → SEMANA 2 → MES 1 → AÑOS)
const STOPS = [{ at: 0.04, label: 'DÍA 1', col: GOLD }, { at: 0.36, label: 'SEMANA 2', col: '#FF9F43' }, { at: 0.68, label: 'MES 1', col: RED }, { at: 0.97, label: 'AÑOS', col: '#C04BFF' }];
const road = (ctx, t, p, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; TL.track(ctx, 120, 560, 840, STOPS, p, t); ctx.restore(); };
// a hormone gauge: label + arrow + value
function gauge(ctx, x, y, label, sub, val, up, k, t) {
  pop(ctx, k, x, y, () => { ctx.fillStyle = '#EFE8D6'; rrect(ctx, -200, -130, 400, 260, 34); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = font(50, 900, 'Heavy'); ctx.fillText(label, 0, -62); ctx.font = font(28, 800, 'UI'); ctx.fillStyle = '#555'; ctx.fillText(sub, 0, -22);
    const bob = Math.sin(t * 5) * 6 * (up ? -1 : 1); ctx.save(); ctx.translate(-110, 50 + bob); ctx.fillStyle = up ? RED : '#3BA7F5'; ctx.beginPath();
    if (up) { ctx.moveTo(0, -48); ctx.lineTo(40, 0); ctx.lineTo(14, 0); ctx.lineTo(14, 40); ctx.lineTo(-14, 40); ctx.lineTo(-14, 0); ctx.lineTo(-40, 0); }
    else { ctx.moveTo(0, 48); ctx.lineTo(40, 0); ctx.lineTo(14, 0); ctx.lineTo(14, -40); ctx.lineTo(-14, -40); ctx.lineTo(-14, 0); ctx.lineTo(-40, 0); }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    ctx.font = font(84, 400, 'Anton'); ctx.fillStyle = up ? '#C42A35' : '#1F6FB8'; ctx.fillText(val, 40, 82); });
}
// a close-up of the person's head for the quiz boxes (clipped to the box)
const faceIcon = (c, s, face, t, shirt) => { c.save(); c.beginPath(); c.roundRect(-s * 0.56, -s * 0.7, s * 1.12, s * 0.92, 24); c.clip();
  HU.human(c, -s * 0.12, s * 2.92, s * 3.6, { face, shadow: false, t, ...PJ, shirt }); c.restore(); };
// "Z z z" floating up from a point
function zzz(ctx, t, x, y, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = k * Math.sin(ph * Math.PI); ctx.font = font(40 + 30 * ph, 900, 'Heavy'); ctx.fillStyle = CREAM; ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.strokeText('Z', x + 40 * ph + Math.sin(ph * 6) * 10, y - 140 * ph); ctx.fillText('Z', x + 40 * ph + Math.sin(ph * 6) * 10, y - 140 * ph); } ctx.restore(); }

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

    // 1 · ¿Solo duermes cinco horas? (in bed, phone over the face, the alarm says 5 H)
    if (t < S[1] + 0.3) {
      bg(ctx, t, '#23286A');
      const kb = show(t, -0.2, S[1], SPRING.bouncy);
      if (kb > 0) { ctx.save(); ctx.globalAlpha = kb * 0.5; const g = ctx.createRadialGradient(390, 880, 10, 390, 900, 260); g.addColorStop(0, 'rgba(140,200,255,0.8)'); g.addColorStop(1, 'rgba(140,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(100, 600, 600, 600); ctx.restore(); }
      inBed(ctx, t, -0.2, S[1], 540, 1080, 860);
      ST.sticker(ctx, 830, 760, 260, (c, s) => SK.alarm(c, s, { label: '5 H', ring: clamp((t - T.cinco1 + 0.1) * 3), t }), { k: show(t, T.cinco1 - 0.15, S[1], SPRING.bouncy), pop: t - T.cinco1, rot: 0.1 });
      card(ctx, '¿DUERMES 5 HORAS?', 540, 1450, 84, show(t, 0.1, S[1]), CREAM);
      card(ctx, 'MIRA ESTO', 540, 1600, 60, show(t, T.mira - 0.1, S[1]), RED, '#fff', 0.03);
    }
    // 2 · un adulto necesita 7 horas o más (bars 5 vs 7)
    if (t > S[1] - 0.1 && t < S[2] + 0.3) {
      layer(ctx, t, S[1], S[2], '#2E3F8F');
      const bar = (x, h, col, lab, face, d) => { const kk = show(t, S[1] + d, S[2], SPRING.bouncy), hh = h * E.outCubic(prog(t, S[1] + d, S[1] + d + 0.6));
        if (kk <= 0) return; ctx.save(); ctx.globalAlpha = kk; ctx.fillStyle = ST.lit(ctx, col, x - 90, 0, x + 90, 0); rrect(ctx, x - 90, 1500 - hh, 180, hh, 26); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
          ctx.font = font(96, 400, 'Anton'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeText(lab, x, 1600); ctx.fillText(lab, x, 1600); ctx.restore();
          person(ctx, t, S[1] + d + 0.2, S[2], x, 1500 - hh - 190, 450, { face, ...PJ, shirt: col === RED ? '#7B6BE0' : '#3BA7F5' }); };
      bar(300, 220, RED, '5 H', 'tired', 0); bar(780, 400, GREEN, '7 H+', 'happy', 0.25);
      ST.sticker(ctx, 470, 1380, 130, SK.xmark, { k: show(t, T.siete - 0.1, S[2], SPRING.bouncy), pop: t - T.siete });
      ST.sticker(ctx, 950, 1200, 130, SK.check, { k: show(t, T.siete, S[2], SPRING.bouncy), pop: t - T.siete - 0.1 });
      card(ctx, 'ADULTOS: 7 HORAS O MÁS', 540, 640, 58, show(t, T.siete - 0.2, S[2]), CREAM);
    }
    // 3-5 · DÍA 1: más hambre — ghrelin up, leptin down
    if (t > S[2] - 0.1 && t < S[5] + 0.3) {
      const k = layer(ctx, t, S[2], S[5], '#8A3A2A'); road(ctx, t, 0.04 * E.outCubic(prog(t, S[2], S[2] + 0.6)), k);
      person(ctx, t, S[2] + 0.1, S[5], 280, 1290, 640, { face: t > T.hambre ? 'tired' : 'ok', ...PJ }, -0.02);
      if (t > T.hambre - 0.1 && t < S[3] + 0.6) { const kk = show(t, T.hambre - 0.1, S[3] + 0.4); pop(ctx, kk, 330, 1130, () => { ctx.rotate(-0.1 + Math.sin(t * 30) * 0.04); ctx.font = font(64, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
        ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('GRRR…', 0, 0); ctx.fillStyle = GOLD; ctx.fillText('GRRR…', 0, 0); }); }
      card(ctx, 'MÁS HAMBRE', 540, 760, 76, show(t, T.hambre - 0.15, S[5]), CREAM);
      gauge(ctx, 760, 1000, 'GRELINA', 'te pide comida', '+15 %', true, show(t, T.hormona - 0.1, S[5], SPRING.bouncy), t);
      gauge(ctx, 760, 1320, 'LEPTINA', 'te dice "ya basta"', '−16 %', false, show(t, T.llena - 0.1, S[5], SPRING.bouncy), t);
      source(ctx, '5 h frente a 8 h · Taheri y otros, PLoS Medicine 2004', show(t, T.hormona, S[5]));
    }
    // 6-7 · SEMANA 2: cerebro más lento, como hasta 2 noches sin dormir
    if (t > S[5] - 0.1 && t < S[7] + 0.3) {
      const k = layer(ctx, t, S[5], S[7], '#7A4A1A'); road(ctx, t, 0.04 + 0.32 * E.inOutCubic(prog(t, S[5], S[5] + 0.9)), k);
      const kb = show(t, T.cerebro - 0.15, S[7], SPRING.bouncy);
      ST.sticker(ctx, 540, 1000, 500, (c, s) => O.brain(c, 0, 0, s * 0.9, { dim: clamp((t - T.lento + 0.2) * 1.5) * 0.9 }), { k: kb, pop: t - T.cerebro, breathe: t });
      // loading bar that crawls
      pop(ctx, show(t, T.lento - 0.2, S[7]), 540, 1330, () => { ctx.fillStyle = '#EFE8D6'; rrect(ctx, -330, -40, 660, 80, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
        const p = 0.12 + 0.12 * Math.min(1, (t - T.lento) / 3); ctx.fillStyle = '#FF9F43'; rrect(ctx, -318, -28, 636 * p, 56, 28); ctx.fill();
        ctx.fillStyle = INK; ctx.font = font(36, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('CARGANDO…', 60, 13); });
      card(ctx, 'CEREBRO MÁS LENTO', 540, 760, 70, show(t, T.lento - 0.2, S[7]), CREAM);
      card(ctx, 'COMO HASTA 2 NOCHES SIN DORMIR', 540, 1520, 46, show(t, T.noches - 0.4, S[7]), GOLD, INK, 0.02);
      source(ctx, '6 h por noche durante 14 días · Van Dongen y otros, revista Sleep 2003', show(t, S[6], S[7]));
    }
    // 8 · Y lo peor: tú no lo notas (twist)
    if (t > S[7] - 0.1 && t < S[8] + 0.3) {
      layer(ctx, t, S[7], S[8], '#4B2C8A');
      person(ctx, t, S[7], S[8], 470, 1500, 820, { face: 'tired', ...PJ });
      pop(ctx, show(t, T.notas - 0.25, S[8], SPRING.bouncy), 780, 820, () => { ctx.rotate(0.05); ctx.fillStyle = '#EFE8D6'; ctx.strokeStyle = INK; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.ellipse(0, 0, 210, 110, 0, 0, M.TAU); ctx.fill(); ctx.stroke(); [[-150, 120, 26], [-190, 170, 16]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, M.TAU); ctx.fill(); ctx.stroke(); });
        ctx.fillStyle = INK; ctx.font = font(62, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('ESTOY', 0, -8); ctx.fillText('BIEN', 0, 58); });
      UI.punch(ctx, 'LO PEOR…', t, T.peor - 0.05, { tEnd: T.peor + 0.55, bg: RED, fg: '#fff' });
      card(ctx, 'NO LO NOTAS', 540, 620, 84, show(t, T.notas - 0.1, S[8]), GOLD, INK, -0.03);
    }
    // 9 · Al volante: hasta 4 veces más choques
    if (t > S[8] - 0.1 && t < S[9] + 0.3) {
      layer(ctx, t, S[8], S[9], '#1F4F8F');
      ctx.save(); ctx.globalAlpha = show(t, S[8], S[9]); ctx.fillStyle = '#2A2F3A'; ctx.fillRect(0, 1180, W, 220); ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.setLineDash([80, 60]); ctx.lineDashOffset = t * 600;
      ctx.beginPath(); ctx.moveTo(0, 1290); ctx.lineTo(W, 1290); ctx.stroke(); ctx.restore();
      const wob = Math.sin(t * 3.1) * 40;
      ST.sticker(ctx, 540 + wob, 1150, 560, (c, s) => SK.car(c, s, { t }), { k: show(t, T.volante - 0.2, S[9], SPRING.bouncy), pop: t - T.volante, rot: Math.sin(t * 3.1) * 0.05 });
      zzz(ctx, t, 760 + wob, 1060, show(t, T.volante, S[9]));
      big(ctx, '×4', 540, 780, 230, show(t, T.cuatro - 0.1, S[9], SPRING.bouncy));
      card(ctx, 'MÁS CHOQUES', 540, 1540, 76, show(t, T.choques - 0.15, S[9]), RED, '#fff', 0.03);
      source(ctx, 'Con 4-5 h de sueño en las últimas 24 h · AAA Foundation 2016', show(t, T.cuatro, S[9]));
    }
    // 10-11 · MES 1: te enfermas más fácil — 39 % vs 18 %
    if (t > S[9] - 0.1 && t < S[11] + 0.3) {
      const k = layer(ctx, t, S[9], S[11], '#2E6B4A'); road(ctx, t, 0.36 + 0.32 * E.inOutCubic(prog(t, S[9], S[9] + 0.9)), k);
      person(ctx, t, S[9] + 0.1, S[11], 300, 1420, 640, { face: 'tired', ...PJ });
      [[660, 960, 170, 0.3], [900, 1060, 130, 0.5], [780, 1180, 110, 0.7]].forEach(([x, y, sz, d]) =>
        ST.sticker(ctx, x + Math.sin(t * 2 + x) * 16, y + Math.cos(t * 1.7 + x) * 14, sz, (c, s) => SK.virus(c, s, { t }), { k: show(t, S[9] + d, S[10] + 0.1, SPRING.bouncy), pop: t - S[9] - d, rot: Math.sin(t + x) * 0.2 }));
      card(ctx, 'TE ENFERMAS MÁS', 540, 760, 70, show(t, T.enfermas - 0.2, S[10] + 0.1), CREAM);
      if (t > S[10] - 0.1) { const kk = show(t, S[10], S[11], SPRING.bouncy);
        const col = (x, pct, lab, c2, d) => { const hh = 4.6 * pct * E.outCubic(prog(t, S[10] + d, S[10] + d + 0.6)); pop(ctx, kk, x, 0, () => {
          ctx.fillStyle = ST.lit(ctx, c2, -70, 0, 70, 0); rrect(ctx, -70, 1420 - hh, 140, hh, 20); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
          ctx.font = font(70, 400, 'Anton'); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText(`${Math.round(pct * E.outCubic(prog(t, S[10] + d, S[10] + d + 0.6)))} %`, 0, 1400 - hh); ctx.fillText(`${Math.round(pct * E.outCubic(prog(t, S[10] + d, S[10] + d + 0.6)))} %`, 0, 1400 - hh);
          ctx.font = font(30, 900, 'Heavy'); ctx.fillText(lab, 0, 1470); }); };
        col(650, 18, 'MÁS DE 6 H', '#3BA7F5', 0); col(880, 39, '6 H O MENOS', RED, 0.2);
        card(ctx, 'EL DOBLE SE RESFRIÓ', 700, 1580, 52, show(t, T.doble - 0.15, S[11]), GOLD, INK, 0.02); }
      source(ctx, 'Expuestos al virus del resfriado · Prather y otros, revista Sleep 2015', show(t, S[10], S[11]));
    }
    // 12 · AÑOS: más riesgo de diabetes
    if (t > S[11] - 0.1 && t < S[12] + 0.3) {
      const k = layer(ctx, t, S[11], S[12], '#5A2A7A'); road(ctx, t, 0.68 + 0.29 * E.inOutCubic(prog(t, S[11], S[11] + 0.9)), k);
      hero(ctx, t, T.diabetes - 0.3, S[12], 540, 1050, 480, SK.drop);
      card(ctx, 'CON LOS AÑOS', 540, 760, 66, show(t, T.anos - 0.15, S[12]), CREAM);
      card(ctx, 'MÁS RIESGO DE DIABETES', 540, 1420, 60, show(t, T.diabetes - 0.15, S[12]), RED, '#fff', 0.02);
      source(ctx, 'Metaanálisis: Cappuccio y otros, Diabetes Care 2010 · NIH', show(t, T.diabetes, S[12]));
    }
    // 13 · Dormir más el fin de semana no lo arregla
    if (t > S[12] - 0.1 && t < S[13] + 0.3) {
      layer(ctx, t, S[12], S[13], '#2A2F7A');
      ['SÁB', 'DOM'].forEach((d, i) => pop(ctx, show(t, T.finde - 0.2 + i * 0.12, S[13], SPRING.bouncy), 330 + i * 420, 760, () => { ctx.rotate((i - 0.5) * 0.08);
        ctx.fillStyle = '#EFE8D6'; rrect(ctx, -150, -110, 300, 220, 28); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-150, -110, 300, 70, [28, 28, 0, 0]); ctx.fill();
        ctx.fillStyle = INK; ctx.font = font(96, 400, 'Anton'); ctx.textAlign = 'center'; ctx.fillText(d, 0, 90); }));
      inBed(ctx, t, T.finde - 0.1, S[13], 540, 1180, 760, { phone: false, face: 'sleep' });
      zzz(ctx, t, 330, 1060, show(t, T.finde, S[13]));
      ST.sticker(ctx, 860, 1080, 200, SK.xmark, { k: show(t, T.arregla - 0.15, S[13], SPRING.bouncy), pop: t - T.arregla });
      card(ctx, 'NO LO ARREGLA', 540, 1500, 80, show(t, T.arregla - 0.15, S[13]), GOLD, INK, -0.03);
      source(ctx, 'Depner y otros, Current Biology 2019', show(t, T.arregla, S[13]));
    }
    // 14 · Esto no reemplaza la consulta con tu médico
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      layer(ctx, t, S[13], S[14], '#2A2F7A');
      pop(ctx, show(t, S[13], S[14], SPRING.bouncy), 540, 900, () => { ctx.fillStyle = CREAM; rrect(ctx, -440, -150, 880, 300, 40); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
        ctx.fillStyle = INK; ctx.font = font(56, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillText('ESTO NO REEMPLAZA', 0, -30); ctx.fillText('LA CONSULTA MÉDICA', 0, 50);
        ST.sticker(ctx, 400, -140, 120, SK.cross, { rot: 0.2, outline: 6, border: 9 }); });
      hero(ctx, t, S[13] + 0.2, S[14], 540, 1330, 300, SK.moon, 0.1);
    }
    // 15-16 · RETO A/B: ¿cuántas horas duermes?
    if (t > S[14] - 0.1 && t < S[16] + 0.3) {
      layer(ctx, t, S[14], S[16], '#4B3CC9');
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[16], SPRING.bouncy), RED, '#fff', -0.04);
      card(ctx, '¿CUÁNTAS HORAS DUERMES?', 540, 680, 56, show(t, T.reto + 0.1, S[16]), CREAM);
      UI.quiz(ctx, t, { a: 'MENOS DE 7', b: '7 O MÁS', t0: S[15], tA: T.qa, tB: T.qb, count: [T.qb + 0.5], tEnd: S[16], y: 1100,
        iconA: (c, s) => faceIcon(c, s, 'yawn', t, '#7B6BE0'), iconB: (c, s) => faceIcon(c, s, 'happy', t, '#3BA7F5') });
    }
    // 17-18 · guárdalo y apaga el celular temprano · mándaselo a quien se trasnocha
    if (t > S[16] - 0.1 && t < S[18] + 0.3) {
      layer(ctx, t, S[16], S[18], '#2A2F7A');
      hero(ctx, t, T.guarda - 0.1, S[18], 300, 820, 260, SK.save, -0.08);
      hero(ctx, t, T.manda - 0.1, S[18], 780, 820, 260, SK.share, 0.08);
      card(ctx, 'GUÁRDALO', 540, 1080, 70, show(t, T.guarda, S[18], SPRING.bouncy), CREAM);
      card(ctx, 'APAGA EL CELULAR TEMPRANO', 540, 1210, 48, show(t, T.celular - 0.2, S[18]), GREEN, INK, 0.02);
      card(ctx, 'MÁNDASELO A QUIEN SE TRASNOCHA', 540, 1350, 46, show(t, T.manda - 0.1, S[18]), GOLD, INK, -0.02);
      inBed(ctx, t, S[16] + 0.2, S[18], 540, 1660, 520, { phone: false, face: 'sleep' });
    }
    // 19 · series card: the Sunday series closes; next Sunday: ¿por qué Venezuela se llama así?
    if (t > S[18] - 0.1) {
      layer(ctx, t, S[18], 1e9, '#1E3A8A');
      UI.seriesCard(ctx, t, S[18] + 0.05, { series: 'DOMINGOS', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: '6 DIC', title: 'SI CAMINAS 10.000 PASOS', done: true },
        { tag: 'HOY', title: 'SI DUERMES SOLO 5 HORAS', done: true },
        { tag: '20 DIC', title: '¿POR QUÉ VENEZUELA SE LLAMA ASÍ?' }] });
      hero(ctx, t, S[18] + 0.3, T.end - 1.3, 540, 1520, 300, SK.moon, -0.06);
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,18,44,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ST.sticker(ctx, 0, 260, 380, SK.moon, { rot: -0.05, breathe: t });
        ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('CADA DOMINGO, ALGO NUEVO', 0, -120);
        ctx.font = font(30, 800, 'UI'); ctx.globalAlpha *= 0.9; ctx.fillText('Esto no reemplaza la consulta con tu médico.', 0, 540); }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
