// 032 · Shakira y la canción de despecho que rompió récords (Music Session 53 con Bizarrap) — "🎤 Miércoles de artistas virales". No Don Tito.
// No faces, no lookalike drawings, no logos: stage, crowd from behind, phone counters, generic certificate.
// Sources (2 each): Guinness World Records (news 10-mar-2023 + record pages) and Rolling Stone / El País (Cali) / Noticias Caracol:
// released 11-12 Jan 2023 · 63,000,000 YouTube views in 24 h (most viewed Latin track in 24 h) · 100 M views in ≈ 2 days 22 h (fastest Latin
// track) · 14,393,342 Spotify streams in 24 h (most streamed Latin track in 24 h) · 4 shared Guinness records, presented 10-mar-2023 in New York.
// New today (CALIDAD paso 3): engine/stage2d.js — stage, marquee, mic, goldRecord, headline, phone, certificate, counter, confetti.
import * as M from './lib/motion.js';
import * as UI from './lib/ui.js';
import * as ST from './lib/style2d.js';
import * as SK from './lib/stickers2d.js';
import * as SG from './lib/stage2d.js';
const { W, H, E, prog, clamp, spring, SPRING, font, rrect } = M;

const S = [], T = {};
let CAP = { captions: [] };
const B = (s) => s / 0.5;
const HITS = [];
const hitList = () => [
  [B(0.05), 'open', 'impact', { gain: 0.6 }], [B(T.records - 0.05), 'q', 'pop', { pitch: 'C5' }], [B(T.bizarrap - 0.05), 'mic', 'whoosh', { len: 0.4 }],
  [B(T.enero - 0.05), 'cal', 'pop', { pitch: 'E5' }], [B(T.despecho - 0.05), 'heart', 'thud', { gain: 0.6 }], [B(T.mundo - 0.05), 'crowd', 'whoosh', { len: 0.6 }],
  [B(T.catorce - 0.05), 'n14', 'coins', { gain: 0.5 }], [B(T.latina - 0.05), 'disc', 'impact', { gain: 0.6 }], [B(T.cien - 0.05), 'n100', 'coins', { gain: 0.5 }],
  [B(T.tres - 0.05), 'clock', 'blip', { pitch: 'G5' }],
  [B(T.reto - 0.05), 'quiz', 'whoosh', { len: 0.4 }], [B(T.qa - 0.05), 'A', 'pop', { pitch: 'E5' }], [B(T.qb - 0.05), 'B', 'pop', { pitch: 'G5' }],
  [B(T.guarda), 'save', 'blip', { pitch: 'G6' }], [B(T.manda), 'share', 'whoosh', { len: 0.4 }], [B(T.cuatro - 0.05), 'cert', 'impact', { gain: 0.7 }],
  [B(T.respuesta + 0.4), 'reveal', 'coins', { gain: 0.6 }], [B(T.veinticuatro - 0.05), 'n63', 'impact', { gain: 0.7 }],
  [B(T.artista - 0.05), 'phone', 'pop', { pitch: 'C6' }], [B(S[16]), 'next', 'whoosh', { len: 0.5 }], [B(T.pisos - 0.05), 'lock', 'pop', { pitch: 'C6' }],
];
const GOLD = '#FFC94A', RED = '#FF5A66', INK = '#14121C', BLUE = '#2F6FE0', GREEN = '#3BE37A', CREAM = '#FFE9A8';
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
const source = (ctx, text, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * 0.9; ctx.font = font(30, 800, 'UI'); ctx.textAlign = 'center';
  const w = ctx.measureText(text).width + 40; ctx.fillStyle = 'rgba(10,14,30,0.55)'; rrect(ctx, W / 2 - w / 2, 1812, w, 52, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(text, W / 2, 1850); ctx.restore(); };
function bigYear(ctx, txt, t, t0, tEnd, y = 760) {
  const k = show(t, t0, tEnd, SPRING.bouncy); if (k <= 0) return;
  pop(ctx, k, 540, y, () => { ctx.rotate(-0.04); ctx.font = font(250, 400, 'Anton'); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.strokeText(txt, 0, 80); ctx.fillStyle = ST.lit(ctx, '#FFD84D', 0, -120, 0, 90); ctx.fillText(txt, 0, 80); });
}
// flat colour background with slow stripes (for the quiz / save / end cards)
function flat(ctx, t, col) { ctx.fillStyle = ST.lit(ctx, col, 0, 0, 0, H, { k: 0.6 }); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 70; const off = (t * 30) % 240; for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 240 + off, 0); ctx.lineTo(i * 240 + off - 900, H); ctx.stroke(); } }
const layer = (ctx, t, a, b, fn) => { const k = show(t, a, b); if (k <= 0) return 0; ctx.save(); ctx.globalAlpha = k; fn(); ctx.restore(); return k; };
const hero = (ctx, t, t0, tEnd, x, y, size, art, rot = 0) => ST.sticker(ctx, x, y, size, art, { k: show(t, t0, tEnd, SPRING.bouncy), pop: t - t0, breathe: t, rot: rot + Math.sin(t * 1.6) * 0.03 });


// a broken heart (despecho)
function heartArt(c, s, t = 0) { const r = s * 0.2, sp = s * 0.04 * (0.5 + 0.5 * Math.sin(t * 3));
  [-1, 1].forEach((d) => { c.save(); c.translate(d * sp, 0); c.rotate(d * 0.08); c.fillStyle = ST.radialLit(c, '#FF4F6D', -r, -r, s * 0.5);
    c.beginPath(); c.moveTo(0, s * 0.34); c.bezierCurveTo(d * -s * 0.02, s * 0.3, d * -s * 0.02, s * 0.3, 0, s * 0.34);
    c.lineTo(d * s * 0.04, s * 0.12); c.lineTo(-d * s * 0.04, -s * 0.02); c.lineTo(d * s * 0.03, -s * 0.14); c.lineTo(0, -s * 0.2);
    c.bezierCurveTo(d * s * 0.1, -s * 0.38, d * s * 0.46, -s * 0.36, d * s * 0.44, -s * 0.08); c.bezierCurveTo(d * s * 0.42, s * 0.1, d * s * 0.2, s * 0.22, 0, s * 0.34); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(d * s * 0.24, -s * 0.18, s * 0.06, s * 0.035, d * -0.6, 0, M.TAU); c.fill(); c.restore(); }); }
function calendarArt(c, s) { c.fillStyle = ST.lit(c, '#FFFFFF', -s * 0.4, -s * 0.4, s * 0.4, s * 0.4, { k: 0.4 }); rrect(c, -s * 0.4, -s * 0.34, s * 0.8, s * 0.74, s * 0.08); c.fill();
  c.fillStyle = ST.lit(c, '#FF4F6D', 0, -s * 0.34, 0, -s * 0.1); rrect(c, -s * 0.4, -s * 0.34, s * 0.8, s * 0.22, s * 0.08); c.fill(); c.fillRect(-s * 0.4, -s * 0.2, s * 0.8, s * 0.08);
  c.fillStyle = '#fff'; c.font = font(s * 0.12, 900, 'Heavy'); c.textAlign = 'center'; c.fillText('ENERO', 0, -s * 0.18);
  c.fillStyle = INK; c.font = font(s * 0.3, 400, 'Anton'); c.fillText('2023', 0, s * 0.24);
  c.fillStyle = '#5B6178'; [-0.22, 0.22].forEach((x) => { rrect(c, x * s - s * 0.03, -s * 0.42, s * 0.06, s * 0.14, s * 0.03); c.fill(); }); }
function globeArt(c, s, t = 0) { const r = s * 0.4; c.fillStyle = ST.radialLit(c, '#3FA4FF', -r * 0.3, -r * 0.3, r * 1.2); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, M.TAU); c.clip(); c.fillStyle = ST.lit(c, '#4FD07A', -r, -r, r, r);
  const off = (t * 40) % (r * 4); [[-r * 0.6, -r * 0.2, r * 0.5, r * 0.6], [r * 0.5, -r * 0.4, r * 0.4, r * 0.35], [r * 0.3, r * 0.4, r * 0.3, r * 0.3], [-r * 0.2, r * 0.5, r * 0.25, r * 0.2]]
    .forEach(([x, y, a, b]) => [0, r * 4].forEach((d) => { c.beginPath(); c.ellipse(((x + off + d + r * 2) % (r * 4)) - r * 2, y, a, b, 0.3, 0, M.TAU); c.fill(); }));
  c.restore(); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-r * 0.4, -r * 0.45, r * 0.25, r * 0.14, -0.6, 0, M.TAU); c.fill(); }
function hourglassArt(c, s, t) { const p = (t * 0.4) % 1; c.fillStyle = '#8A5A2A'; c.fillRect(-s * 0.3, -s * 0.42, s * 0.6, s * 0.07); c.fillRect(-s * 0.3, s * 0.35, s * 0.6, s * 0.07);
  c.fillStyle = 'rgba(200,230,255,0.9)'; c.beginPath(); c.moveTo(-s * 0.24, -s * 0.35); c.lineTo(s * 0.24, -s * 0.35); c.lineTo(s * 0.03, 0); c.lineTo(s * 0.24, s * 0.35); c.lineTo(-s * 0.24, s * 0.35); c.lineTo(-s * 0.03, 0); c.closePath(); c.fill();
  c.fillStyle = '#F2C14E'; c.beginPath(); c.moveTo(-s * 0.18 * (1 - p), -s * 0.3 + s * 0.25 * p); c.lineTo(s * 0.18 * (1 - p), -s * 0.3 + s * 0.25 * p); c.lineTo(0, -s * 0.02); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-s * 0.22, s * 0.35); c.lineTo(s * 0.22, s * 0.35); c.lineTo(0, s * 0.35 - s * 0.3 * p); c.closePath(); c.fill(); }
const fmt = (n) => Math.round(n).toLocaleString('es-CO').replace(/,/g, '.');
const roll = (t, a, d, to) => to * E.outCubic(clamp((t - a) / d));
// equalizer bars on the LED screen
const eq = (t) => (ctx, x, y, w, h) => { for (let i = 0; i < 18; i++) { const bh = h * (0.2 + 0.6 * Math.abs(Math.sin(t * 3 + i * 0.7) * Math.cos(t * 1.3 + i)));
  ctx.fillStyle = `rgba(255,255,255,${0.18 + 0.1 * (i % 3)})`; ctx.fillRect(x + 30 + i * (w - 60) / 18, y + h - bh, (w - 60) / 18 - 10, bh); } };

M.film({
  fonts: [font(100, 900, 'Heavy'), font(100, 800, 'UI'), font(100, 400, 'Anton')],
  hits: HITS, samples: 2,
  async init() {
    CAP = await fetch('captions.json').then((r) => r.json());
    const tm = await fetch('timing.json').then((r) => r.json()); S.push(...tm.S); Object.assign(T, tm.T);
    HITS.push(...hitList());
  },
  draw(ctx, u, t) {
    const si = S.reduce((a, s, i) => (t >= s ? i : a), 0), zoom = 1 + 0.035 * prog(t, S[si], S[si + 1] ?? T.end);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);

    // 1-2 · ¿Sabes cuántos récords rompió una canción de Shakira? — su sesión con Bizarrap
    if (t < S[2] + 0.3) {
      SG.stage(ctx, t, { hue: 0, crowd: 1, screen: eq(t) });
      SG.marquee(ctx, t, 'SHAKIRA', 540, 760, t < 0.05 ? 1 : show(t, 0, S[2], SPRING.bouncy), { size: 200 });
      card(ctx, '¿CUÁNTOS RÉCORDS?', 540, 1010, 70, show(t, T.records - 0.2, S[1]), GOLD);
      if (t > S[1] - 0.1) { hero(ctx, t, T.bizarrap - 0.3, S[2], 540, 1220, 360, SG.mic, -0.08);
        card(ctx, 'SESIÓN CON BIZARRAP · VOL. 53', 540, 1010, 50, show(t, T.bizarrap - 0.1, S[2]), CREAM, INK, 0.02); }
    }
    // 3 · Salió en enero de 2023
    if (t > S[2] - 0.1 && t < S[3] + 0.3) {
      layer(ctx, t, S[2], S[3], () => flat(ctx, t, '#4B3CC9'));
      hero(ctx, t, T.enero - 0.25, S[3], 540, 960, 520, calendarArt, -0.04);
      source(ctx, 'Guinness World Records · Rolling Stone', show(t, S[2] + 0.2, S[3]));
    }
    // 4 · Una canción de despecho, con frases muy directas
    if (t > S[3] - 0.1 && t < S[4] + 0.3) {
      layer(ctx, t, S[3], S[4], () => flat(ctx, t, '#7A1E4A'));
      hero(ctx, t, T.despecho - 0.25, S[4], 540, 860, 520, (c, s) => heartArt(c, s, t), 0.03);
      card(ctx, 'DESPECHO', 540, 1240, 96, show(t, T.despecho - 0.05, S[4], SPRING.bouncy), GOLD, INK, -0.04);
      card(ctx, 'FRASES MUY DIRECTAS', 540, 1400, 56, show(t, T.frases - 0.1, S[4]), CREAM, INK, 0.03);
    }
    // 5 · Y el mundo entero se puso a escucharla
    if (t > S[4] - 0.1 && t < S[5] + 0.3) {
      layer(ctx, t, S[4], S[5], () => SG.stage(ctx, t, { hue: 1, crowd: 1, screen: eq(t) }));
      hero(ctx, t, T.mundo - 0.25, S[5], 540, 880, 460, (c, s) => globeArt(c, s, t), 0);
      card(ctx, 'TODO EL MUNDO LA ESCUCHÓ', 540, 1240, 56, show(t, T.mundo, S[5]), GOLD);
    }
    // 6 · En Spotify: 14 millones de reproducciones en un día
    if (t > S[5] - 0.1 && t < S[6] + 0.3) {
      layer(ctx, t, S[5], S[6], () => flat(ctx, t, '#0E5A3A'));
      SG.phone(ctx, 540, 1000, 860, { t, k: show(t, S[5], S[6], SPRING.bouncy), count: fmt(roll(t, T.catorce - 0.3, 1.2, 14393342)), unit: 'REPRODUCCIONES · 24 H',
        comments: ['¡Otra vez!', 'La repito 🔁', 'Temazo 🔥', '¡Récord!'], likes: '' });
      card(ctx, 'EN UN SOLO DÍA', 540, 1560, 66, show(t, T.dia6 - 0.15, S[6]), GOLD, INK, 0.03);
    }
    // 7 · Ninguna canción latina había llegado tan alto
    if (t > S[6] - 0.1 && t < S[7] + 0.3) {
      layer(ctx, t, S[6], S[7], () => SG.stage(ctx, t, { hue: 2, crowd: 0.6 }));
      SG.goldRecord(ctx, 540, 900, 300, { t, k: show(t, S[6], S[7], SPRING.bouncy), label: 'Nº 1' });
      card(ctx, 'RÉCORD LATINO', 540, 1320, 90, show(t, T.latina - 0.1, S[7], SPRING.bouncy), GOLD, INK, -0.04);
    }
    // 8 · Cien millones de vistas, en menos de tres días
    if (t > S[7] - 0.1 && t < S[8] + 0.3) {
      layer(ctx, t, S[7], S[8], () => flat(ctx, t, '#7A1E1E'));
      SG.counter(ctx, 540, 760, fmt(roll(t, T.cien - 0.3, 1.0, 100000000)), { size: 150, k: show(t, S[7], S[8], SPRING.bouncy) });
      card(ctx, 'VISTAS EN YOUTUBE', 540, 920, 60, show(t, T.cien + 0.2, S[8]), CREAM);
      hero(ctx, t, T.tres - 0.3, S[8], 380, 1250, 300, (c, s) => hourglassArt(c, s, t), -0.08);
      card(ctx, '< 3 DÍAS', 740, 1250, 90, show(t, T.tres - 0.1, S[8], SPRING.bouncy), GOLD, INK, 0.05);
    }
    // 9-11 · RETO A/B: ¿cuántas vistas tuvo en su primer día? + escribe tu respuesta antes de ver el final
    if (t > S[8] - 0.1 && t < S[11] + 0.3) {
      layer(ctx, t, S[8], S[11], () => flat(ctx, t, '#4B3CC9'));
      card(ctx, 'RETO', 540, 520, 90, show(t, T.reto - 0.1, S[11], SPRING.bouncy), RED, '#fff', -0.04);
      card(ctx, '¿VISTAS EN SU PRIMER DÍA?', 540, 680, 56, show(t, T.reto + 0.2, S[11]), CREAM);
      UI.quiz(ctx, t, { a: '6 MILLONES', b: '63 MILLONES', t0: S[9], tA: T.qa, tB: T.qb, count: [T.escribe, T.escribe + 0.8, T.escribe + 1.6], tEnd: S[11], y: 1100, correct: 'b',
        banner: 'ESCRIBE A O B ANTES DEL FINAL', iconA: (c, s) => SG.mic(c, s), iconB: (c, s) => heartArt(c, s, t) });
    }
    // 12 · Guárdalo y mándaselo a quien escucha despecho
    if (t > S[11] - 0.1 && t < S[12] + 0.3) {
      layer(ctx, t, S[11], S[12], () => SG.stage(ctx, t, { hue: 3, crowd: 1 }));
      hero(ctx, t, T.guarda - 0.1, S[12], 300, 840, 260, SK.save, -0.08);
      hero(ctx, t, T.manda - 0.1, S[12], 780, 840, 260, SK.share, 0.08);
      card(ctx, 'GUÁRDALO', 540, 1100, 70, show(t, T.guarda, S[12], SPRING.bouncy), CREAM);
      card(ctx, 'MÁNDASELO A UN DESPECHADO', 540, 1240, 52, show(t, T.manda - 0.1, S[12]), GOLD, INK, -0.02);
    }
    // 13 · En marzo le entregaron cuatro récords Guinness
    if (t > S[12] - 0.1 && t < S[13] + 0.3) {
      layer(ctx, t, S[12], S[13], () => SG.stage(ctx, t, { hue: 0, crowd: 1 }));
      SG.certificate(ctx, 540, 980, 860, { t, k: show(t, T.marzo - 0.2, S[13], SPRING.bouncy), title: 'RÉCORD MUNDIAL', lines: ['CANCIÓN LATINA', 'MÁS VISTA EN 24 HORAS', 'MARZO DE 2023'] });
      SG.counter(ctx, 540, 560, '× 4', { size: 180, k: show(t, T.cuatro - 0.1, S[13], SPRING.bouncy) });
      SG.confetti(ctx, t, T.cuatro, show(t, T.cuatro, S[13]));
      source(ctx, 'Guinness World Records (10 de marzo de 2023)', show(t, S[12] + 0.3, S[13]));
    }
    // 14 · Respuesta: la B. Sesenta y tres millones
    if (t > S[13] - 0.1 && t < S[14] + 0.3) {
      layer(ctx, t, S[13], S[14], () => flat(ctx, t, '#4B3CC9'));
      card(ctx, 'RESPUESTA', 540, 560, 80, show(t, T.respuesta - 0.15, S[14], SPRING.bouncy), GREEN, INK, -0.03);
      UI.quiz(ctx, t, { a: '6 MILLONES', b: '63 MILLONES', t0: S[13], tA: S[13], tB: S[13], tReveal: T.respuesta + 0.4, tEnd: S[14], y: 1050, correct: 'b', banner: '',
        iconA: (c, s) => SG.mic(c, s), iconB: (c, s) => heartArt(c, s, t) });
    }
    // 15 · En solo 24 horas. Récord latino
    if (t > S[14] - 0.1 && t < S[15] + 0.3) {
      layer(ctx, t, S[14], S[15], () => SG.stage(ctx, t, { hue: 2, crowd: 1, screen: eq(t) }));
      SG.counter(ctx, 540, 820, fmt(roll(t, S[14], 1.2, 63000000)), { size: 140, k: show(t, S[14], S[15], SPRING.bouncy) });
      card(ctx, 'VISTAS EN 24 HORAS', 540, 990, 62, show(t, T.veinticuatro - 0.1, S[15]), CREAM);
      card(ctx, 'RÉCORD LATINO', 540, 1140, 80, show(t, T.record - 0.1, S[15], SPRING.bouncy), GOLD, INK, 0.03);
      SG.confetti(ctx, t, S[14], show(t, S[14] + 0.3, S[15]));
    }
    // 16 · ¿De qué artista quieres el próximo? Escríbelo
    if (t > S[15] - 0.1 && t < S[16] + 0.3) {
      layer(ctx, t, S[15], S[16], () => flat(ctx, t, '#2A2F7A'));
      SG.phone(ctx, 540, 1060, 820, { t, k: show(t, S[15], S[16], SPRING.bouncy), count: 'TU TURNO', unit: 'ESCRIBE TU ARTISTA',
        comments: ['El próximo 👇', '¿Y el mío?', 'Escríbelo aquí', '¡Este sí!'] });
      card(ctx, '¿QUÉ ARTISTA SIGUE?', 540, 560, 66, show(t, T.artista - 0.2, S[16], SPRING.bouncy), GOLD, INK, -0.03);
    }
    // 17 · Mañana: ¿subes cuatro pisos sin parar?
    if (t > S[16] - 0.1) {
      layer(ctx, t, S[16], 1e9, () => SG.stage(ctx, t, { hue: 1, crowd: 0.5 }));
      UI.seriesCard(ctx, t, S[16] + 0.05, { series: 'ESTA SEMANA', tEnd: T.end - 1.3, y: 620, eps: [
        { tag: 'HOY', title: 'SHAKIRA Y SUS RÉCORDS', done: true },
        { tag: '17 DIC', title: '¿SUBES 4 PISOS?' }] });
      hero(ctx, t, T.pisos - 0.2, T.end - 1.3, 540, 1180, 280, SK.stairs, 0.05);
    }
    ctx.restore();

    const kEnd = show(t, T.end - 1.4);
    if (kEnd > 0) { ctx.save(); ctx.globalAlpha = kEnd; ctx.fillStyle = 'rgba(10,8,30,0.92)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      pop(ctx, kEnd, 540, 900, () => { ctx.font = font(96, 900, 'Heavy'); ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillText(UI.HANDLE, 0, -200);
        ctx.font = font(46, 900, 'Heavy'); ctx.fillStyle = '#fff'; ctx.fillText('CADA MIÉRCOLES, UN ARTISTA', 0, -120); });
      SG.goldRecord(ctx, 540, 1150, 170, { t, k: kEnd }); }
    ST.grade(ctx, W, H, t);
    if (t < T.end - 1.4) karaoke(ctx, t);
    if (t < T.end - 1.4) UI.watermark(ctx, undefined, { y: 470 });
  },
});
