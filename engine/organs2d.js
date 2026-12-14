// organs2d.js — drawn (cartoon) organs for the "cuerpo" series. Simplified but recognisable anatomy:
// not the ❤ symbol, not the exact medical mesh. Pure canvas, a pure function of its arguments.
//   import { heart } from './lib/organs2d.js';
//   heart(ctx, x, y, size, { style: 'flat'|'face'|'kids'|'sticker', beat: 0..1, look: [dx,dy], mood: 'happy'|'tired'|'shock'|'sleep', t })
// Styles (genre references, never copies): 'flat' = rounded vector infographic with soft shading (science-explainer look);
// 'face' = the same organ as a friendly character (organ-personification shorts); 'kids' = thick outline, few colours
// (children's health cartoons); 'sticker' = bold outline + white border (meme/sticker look).
import { lit, radialLit, contact } from './style2d.js';
const P = {
  flat:    { body: '#E8434F', shade: '#B8263A', light: '#FF8A8F', aorta: '#F0656E', aortaS: '#C23A4A', pulm: '#5A6CF0', pulmS: '#3D4BC0', vena: '#4256D6', cor: '#FFC94A', line: null, lw: 0 },
  face:    { body: '#F0505A', shade: '#C2304A', light: '#FF9AA0', aorta: '#F56F78', aortaS: '#CC4454', pulm: '#6676F5', pulmS: '#4655C8', vena: '#4A5EDC', cor: '#FFD25A', line: '#3A0F1C', lw: 7 },
  kids:    { body: '#FF5A5F', shade: '#FF5A5F', light: '#FFB3B5', aorta: '#FF7B80', aortaS: '#FF7B80', pulm: '#6E8BFF', pulmS: '#6E8BFF', vena: '#5B76F5', cor: '#FFD84D', line: '#2B1B2E', lw: 11 },
  sticker: { body: '#FF3B4E', shade: '#D21F3C', light: '#FF8C96', aorta: '#FF5C6A', aortaS: '#D63A4C', pulm: '#4C6BFF', pulmS: '#3550D6', vena: '#3F5BE8', cor: '#FFE14D', line: '#1A0B14', lw: 9 },
};
function tube(ctx, pts, w, fill, shade, line, lw) {          // a rounded vessel along a polyline of [x,y]
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; ctx.quadraticCurveTo(...pts[i], ...m); } ctx.lineTo(...pts[pts.length - 1]); };
  if (line) { path(); ctx.strokeStyle = line; ctx.lineWidth = w + lw * 2; ctx.stroke(); }
  path(); ctx.strokeStyle = shade; ctx.lineWidth = w; ctx.stroke();
  path(); ctx.strokeStyle = fill; ctx.lineWidth = w * 0.62; ctx.save(); ctx.translate(-w * 0.12, -w * 0.12); ctx.stroke(); ctx.restore();
}
function bodyPath(ctx) {                                     // heart body in a 200x220 box, apex low and to the viewer's right
  ctx.beginPath();
  ctx.moveTo(-58, -48);                                      // top of right atrium (viewer's left)
  ctx.bezierCurveTo(-92, -46, -104, -8, -96, 22);            // right atrium bulge
  ctx.bezierCurveTo(-86, 64, -40, 98, 22, 122);              // right ventricle sweeping to the apex
  ctx.bezierCurveTo(40, 130, 56, 126, 62, 112);              // apex (rounded)
  ctx.bezierCurveTo(92, 66, 104, 14, 94, -22);               // left ventricle wall
  ctx.bezierCurveTo(86, -50, 58, -62, 30, -56);              // left atrium shoulder
  ctx.bezierCurveTo(6, -52, -24, -58, -58, -48);
  ctx.closePath();
}
export function heart(ctx, x, y, size, { style = 'flat', beat = 0, look = [0, 0], mood = 'happy', t = 0, wave = -1, glow = 0 } = {}) {
  const c = P[style] || P.flat, s = size / 220, sq = 1 - 0.06 * beat;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (style === 'sticker') { ctx.save(); ctx.scale(1.0, 1.0); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#fff'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 46; bodyPath(ctx); ctx.stroke(); ctx.fill();
    tube(ctx, [[-40, -50], [-44, -110], [-42, -150]], 38 + 46, '#fff', '#fff'); tube(ctx, [[10, -52], [6, -110], [40, -152], [86, -124], [92, -70]], 44 + 46, '#fff', '#fff');
    ctx.restore(); }
  // vessels behind: superior vena cava (viewer's left), aorta arch with 3 branches, pulmonary trunk splitting
  tube(ctx, [[-44, -40], [-46, -100], [-44, -148]], 38, c.vena, c.pulmS, c.line, c.lw);
  [[-6, -130, -16, -176], [24, -146, 24, -192], [52, -140, 64, -184]].forEach(([x0, y0, x1, y1]) => tube(ctx, [[x0, y0], [x1, y1]], 16, c.aorta, c.aortaS, c.line, c.lw * 0.8));
  tube(ctx, [[8, -40], [4, -112], [38, -150], [84, -126], [92, -66], [94, -20]], 44, c.aorta, c.aortaS, c.line, c.lw);
  tube(ctx, [[30, -36], [34, -86], [-10, -104], [-62, -92]], 34, c.pulm, c.pulmS, c.line, c.lw);
  tube(ctx, [[34, -86], [80, -100], [120, -92]], 26, c.pulm, c.pulmS, c.line, c.lw);
  // body (beats: squeezes toward the apex)
  ctx.save(); ctx.translate(20, 40); ctx.scale(sq, 1 - 0.04 * beat); ctx.translate(-20, -40);
  if (c.line) { ctx.lineJoin = 'round'; ctx.strokeStyle = c.line; ctx.lineWidth = c.lw * 2; bodyPath(ctx); ctx.stroke(); }
  bodyPath(ctx); const g = ctx.createLinearGradient(-90, -60, 90, 120);
  if (style === 'kids') { ctx.fillStyle = c.body; } else { g.addColorStop(0, c.light); g.addColorStop(0.35, c.body); g.addColorStop(1, c.shade); ctx.fillStyle = g; }
  ctx.fill();
  ctx.save(); bodyPath(ctx); ctx.clip();
  if (style !== 'kids') { ctx.fillStyle = 'rgba(0,0,0,0.13)'; ctx.beginPath(); ctx.ellipse(70, 60, 70, 110, -0.5, 0, 6.283); ctx.fill(); }  // shaded side
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-50, -14, 22, 42, 0.5, 0, 6.283); ctx.fill();               // highlight
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-62, -30, 7, 12, 0.5, 0, 6.283); ctx.fill();
  // coronary arteries: the groove between ventricles + the one around the top
  ctx.strokeStyle = c.cor; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -44); ctx.bezierCurveTo(10, 10, 20, 60, 44, 118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, -26); ctx.bezierCurveTo(-30, -36, 20, -38, 70, -30); ctx.stroke();
  ctx.lineWidth = 4; [[6, 0, -22, 30], [14, 34, 50, 50], [24, 70, -6, 96]].forEach(([a, b, c2, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c2) / 2 + 8, (b + d) / 2, c2, d); ctx.stroke(); });
  // electrical wave from the sinoatrial node (top of the right atrium) spreading over the muscle
  if (wave > 0) { ctx.save(); ctx.shadowColor = '#7FF0FF'; ctx.shadowBlur = 30; ctx.strokeStyle = 'rgba(160,245,255,0.95)'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(-66, -40, wave, 0, 6.283); ctx.stroke(); ctx.fillStyle = 'rgba(127,240,255,0.10)'; ctx.fill(); ctx.restore(); }
  if (glow > 0) { ctx.fillStyle = `rgba(255,170,150,${0.35 * glow})`; ctx.fillRect(-200, -200, 400, 400); }
  ctx.restore();
  // face
  if (style === 'face' || style === 'sticker') face(ctx, look, mood, t, beat);
  ctx.restore(); ctx.restore();
}
function face(ctx, [lx, ly], mood, t, beat) {
  const blink = (t % 3.7) > 3.55 ? 0.15 : 1, ex = 30, ey = 18;
  [-1, 1].forEach((sd) => {
    const cx = sd * ex + 6, cy = ey;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx, cy, 19, 23 * (mood === 'sleep' ? 0.12 : blink), 0, 0, 6.283); ctx.fill();
    if (mood !== 'sleep' && blink > 0.5) { ctx.fillStyle = '#1A0B14'; ctx.beginPath(); ctx.arc(cx + lx * 6, cy + ly * 6 + 3, mood === 'shock' ? 7 : 11, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + lx * 6 + 4, cy + ly * 6 - 2, 3.5, 0, 6.283); ctx.fill(); }
  });
  ctx.strokeStyle = '#1A0B14'; ctx.fillStyle = '#7A1026'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  if (mood === 'happy') { ctx.moveTo(-8, 58); ctx.quadraticCurveTo(10, 78, 30, 58); ctx.stroke(); }
  if (mood === 'tired') { ctx.moveTo(-6, 66); ctx.quadraticCurveTo(10, 58, 28, 66); ctx.stroke(); }
  if (mood === 'shock') { ctx.ellipse(11, 66, 10, 14, 0, 0, 6.283); ctx.fill(); ctx.stroke(); }
  if (mood === 'sleep') { ctx.moveTo(0, 64); ctx.lineTo(22, 64); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,120,140,0.55)'; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.ellipse(sd * 52 + 6, 48, 13, 8, 0, 0, 6.283); ctx.fill(); });
}

// sinoatrial node position in heart-local units (for sparks drawn by the film)
export const SA_NODE = [-66, -40];
export const heartLocal = (x, y, size, [lx, ly]) => [x + lx * size / 220, y + ly * size / 220];

// ---- liver (flat infographic): big right lobe on the viewer's left, gallbladder underneath
export function liver(ctx, x, y, size, { glow = 0 } = {}) {
  const s = size / 320; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shape = () => { ctx.beginPath(); ctx.moveTo(-150, -20); ctx.bezierCurveTo(-130, -96, 40, -104, 150, -62); ctx.bezierCurveTo(176, -52, 168, -26, 134, -18);
    ctx.bezierCurveTo(64, 2, 4, 42, -40, 84); ctx.bezierCurveTo(-96, 118, -160, 66, -150, -20); ctx.closePath(); };
  if (glow > 0) { ctx.save(); ctx.shadowColor = `rgba(255,190,90,${glow})`; ctx.shadowBlur = 70; shape(); ctx.fillStyle = '#A8443A'; ctx.fill(); ctx.restore(); }
  const g = ctx.createLinearGradient(-150, -100, 150, 100); g.addColorStop(0, '#D9705F'); g.addColorStop(0.45, '#B04A3E'); g.addColorStop(1, '#7E2C27');
  shape(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); shape(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.ellipse(40, 60, 170, 70, -0.25, 0, 6.283); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-80, -50, 50, 16, -0.25, 0, 6.283); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(80,20,20,0.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, -82); ctx.quadraticCurveTo(4, -30, 10, 10); ctx.stroke();
  ctx.fillStyle = '#6FBF73'; ctx.beginPath(); ctx.ellipse(-34, 66, 16, 28, 0.5, 0, 6.283); ctx.fill();
  ctx.restore();
}
// ---- flat human torso silhouette (generic, nobody in particular) and a hand to place on the chest
export function torso(ctx, x, y, size, { a = 1 } = {}) {
  const s = size / 900; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2C4A7E'; ctx.beginPath(); ctx.arc(0, -560, 120, 0, 6.283); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -460); ctx.lineTo(60, -460); ctx.lineTo(70, -380);
  ctx.bezierCurveTo(260, -380, 380, -330, 400, -200); ctx.lineTo(430, 600); ctx.lineTo(-430, 600); ctx.lineTo(-400, -200);
  ctx.bezierCurveTo(-380, -330, -260, -380, -70, -380); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 14; ctx.lineCap = 'round';           // a hint of ribs
  for (let i = 0; i < 5; i++) { const yy = -250 + i * 70; ctx.beginPath(); ctx.moveTo(-40, yy); ctx.quadraticCurveTo(-220, yy + 10, -280, yy + 70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(40, yy); ctx.quadraticCurveTo(220, yy + 10, 280, yy + 70); ctx.stroke(); }
  ctx.restore();
}
export function hand(ctx, x, y, size, { rot = -0.5 } = {}) {
  const s = size / 300; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#E9A77E'; ctx.strokeStyle = '#B87552'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-70, -20, 150, 170, 60); ctx.fill(); ctx.stroke();
  [[-62, -110, 34, 130], [-24, -140, 36, 160], [16, -132, 36, 150], [54, -100, 32, 118]].forEach(([fx, fy, w, h]) => { ctx.beginPath(); ctx.roundRect(fx, fy, w, h, 18); ctx.fill(); ctx.stroke(); });
  ctx.beginPath(); ctx.ellipse(-92, 40, 26, 70, -0.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// ---- flat red blood cell (biconcave disc seen at an angle)
export function bloodCell(ctx, x, y, r, rot = 0, tilt = 0.7) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, tilt);
  ctx.fillStyle = '#E8434F'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#B8263A'; ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, 6.283); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.35, r * 0.25, 0, 6.283); ctx.fill();
  ctx.restore();
}

// ---- leg with its nerve (2026-12-07, "se te duerme el pie"): seated leg seen from the side, infographic body,
// skin + shorts, the nerve drawn on top as a glowing yellow cable from the hip, round the OUTSIDE of the knee, down to the foot. Sensation pulses run foot → hip.
//   legNerve(ctx, x, y, size, { t, press: 0..1 (the other leg pressing the knee), block: 0..1 (pulses stop at the knee),
//            wake: 0..1 (fibres firing in chaos), numb: 0..1 (foot greys out), glowKnee: 0..1 })   → returns { knee:[x,y], foot:[x,y], hip:[x,y] } in canvas px
const NPATH = [[-250, -40], [-120, -28], [10, -22], [62, -2], [84, 40], [96, 130], [106, 230], [150, 262], [215, 282]];
function npt(u) {                                            // point at fraction u (0 = hip, 1 = toes) along NPATH
  const seg = []; let L = 0; for (let i = 1; i < NPATH.length; i++) { const d = Math.hypot(NPATH[i][0] - NPATH[i - 1][0], NPATH[i][1] - NPATH[i - 1][1]); seg.push(d); L += d; }
  let r = Math.max(0, Math.min(1, u)) * L;
  for (let i = 0; i < seg.length; i++) { if (r <= seg[i] || i === seg.length - 1) { const f = Math.min(1, r / seg[i]); return [NPATH[i][0] + (NPATH[i + 1][0] - NPATH[i][0]) * f, NPATH[i][1] + (NPATH[i + 1][1] - NPATH[i][1]) * f]; } r -= seg[i]; }
}
export function legNerve(ctx, x, y, size, { t = 0, press = 0, block = 0, wake = 0, numb = 0, glowKnee = 0 } = {}) {
  const s = size / 600, KU = 0.42;                           // KU = where the knee sits along the nerve
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const limb = (pts, w, fill, edge) => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) ctx.lineTo(...pts[i]);
    ctx.strokeStyle = edge; ctx.lineWidth = w + 14; ctx.stroke(); ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke(); };
  // seat
  ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.beginPath(); ctx.roundRect(-330, 30, 330, 34, 14); ctx.fill();
  const ink = '#2A1A14', skin = '#F2C29B', shade = '#D99C74', shorts = '#2F6FE0';
  const footPath = () => { ctx.beginPath(); ctx.moveTo(48, 215); ctx.quadraticCurveTo(44, 300, 110, 306); ctx.lineTo(268, 306); ctx.quadraticCurveTo(296, 300, 288, 276); ctx.quadraticCurveTo(250, 250, 160, 232); ctx.lineTo(140, 205); ctx.closePath(); };
  // the leg: skin with an ink outline, shorts on the thigh, a foot with toes
  contact(ctx, 170, 312, 330, { a: 0.45 });
  limb([[60, -30], [98, 225]], 96, lit(ctx, skin, 20, 0, 150, 0), ink);
  footPath(); ctx.fillStyle = lit(ctx, skin, 0, 215, 0, 306); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 7; ctx.stroke();
  [[226, 262, 13], [248, 268, 12], [268, 275, 11], [283, 285, 10]].forEach(([cx, cy, r]) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fillStyle = skin; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 5; ctx.stroke(); });
  limb([[-120, -45], [40, -45]], 128, lit(ctx, skin, 0, -110, 0, 20), ink);
  ctx.fillStyle = radialLit(ctx, shade, 52, -38, 40); ctx.beginPath(); ctx.arc(52, -38, 40, 0, 6.283); ctx.fill();                                   // knee
  ctx.fillStyle = lit(ctx, shorts, 0, -114, 0, 24); ctx.strokeStyle = ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-300, -114, 230, 138, 30); ctx.fill(); ctx.stroke();
  // numb foot
  if (numb > 0) { ctx.save(); ctx.globalAlpha = numb * 0.7; footPath(); ctx.fillStyle = '#8A93A8'; ctx.fill(); ctx.restore(); }
  // nerve
  const path = () => { ctx.beginPath(); ctx.moveTo(...NPATH[0]); for (let i = 1; i < NPATH.length - 1; i++) { const m = [(NPATH[i][0] + NPATH[i + 1][0]) / 2, (NPATH[i][1] + NPATH[i + 1][1]) / 2]; ctx.quadraticCurveTo(...NPATH[i], ...m); } ctx.lineTo(...NPATH[NPATH.length - 1]); };
  const live = 1 - 0.6 * block * (1 - wake);
  ctx.save(); ctx.shadowColor = '#FFD84D'; ctx.shadowBlur = 24 * live; path(); ctx.strokeStyle = `rgba(255,216,77,${0.35 + 0.65 * live})`; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
  path(); ctx.strokeStyle = '#FFF3B8'; ctx.lineWidth = 5; ctx.stroke();
  [[0.93, [262, 268]], [0.96, [270, 290]]].forEach(([u, e]) => { const p = npt(u); ctx.strokeStyle = '#FFD84D'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...e); ctx.stroke(); });
  // pulses (sensation travelling up to the brain)
  for (let i = 0; i < 9; i++) {
    let u = 1 - (((t * 0.45) + i / 9) % 1);                 // toes → hip
    let a = 1, r = 11;
    if (block > 0 && u < KU + 0.02) a *= 1 - block;            // stopped at the squeezed knee
    if (wake > 0) { u += Math.sin(t * 40 + i * 7) * 0.012 * wake; r = 11 + 9 * wake * (0.5 + 0.5 * Math.sin(t * 30 + i)); a = i % 3 === 0 ? 1 - 0.8 * wake : 1; }
    if (a <= 0.02) continue;
    const p = npt(u); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#FFE680'; ctx.shadowBlur = 22; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.283); ctx.fill(); ctx.restore();
  }
  const kn = npt(KU);
  if (glowKnee > 0) { ctx.save(); ctx.globalAlpha = glowKnee; ctx.strokeStyle = '#FFC94A'; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.arc(kn[0], kn[1], 70, 0, 6.283); ctx.stroke(); ctx.restore(); }
  // the other leg crossed on top, pressing the outside of the knee
  if (press > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, press * 1.5); ctx.translate(0, -60 * (1 - press));
    limb([[66, -96], [250, 40]], 92, '#E8B48C', '#2A1A14');
    ctx.fillStyle = '#E8B48C'; ctx.strokeStyle = '#2A1A14'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(285, 80, 70, 40, 0.9, 0, 6.283); ctx.fill(); ctx.stroke();
    limb([[-210, -250], [60, -98]], 122, '#E8B48C', '#2A1A14');
    limb([[-420, -370], [-140, -212]], 146, '#245BC2', '#2A1A14');
    if (press > 0.6) { ctx.globalAlpha = (press - 0.6) / 0.4; ctx.strokeStyle = '#FF5A66'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(kn[0], kn[1], 58 + 6 * Math.sin(t * 10), 0, 6.283); ctx.stroke();
      ctx.fillStyle = '#FF5A66'; [[-1], [1]].forEach(([d]) => { ctx.beginPath(); ctx.moveTo(kn[0] + d * 95, kn[1] - 40); ctx.lineTo(kn[0] + d * 75, kn[1] - 6); ctx.lineTo(kn[0] + d * 115, kn[1] - 14); ctx.fill(); }); }
    ctx.restore();
  }
  ctx.restore();
  const P = (p) => [x + p[0] * s, y + p[1] * s];
  return { knee: P(kn), foot: P([190, 275]), hip: P(NPATH[0]) };
}

// ---- brain v2 (2026-12-14, MEJORAS paso 1 en organs2d): side view facing LEFT (frontal lobe left), real silhouette:
// cerebrum with frontal / temporal lobes, the lateral (Sylvian) fissure and the central sulcus, embossed folds (dark groove +
// light lip), cerebellum with folia, a tapered brainstem; one light from the top-left (style2d lit/radialLit) + rim + bottom shade.
//   brain(ctx, x, y, size, { glow, dim, face: null|'happy'|'hungry'|'strain'|'calm'|'sleep', t, energy: 0..1, look: [dx,dy] })
// energy = sparks running along the folds (neurons firing); glow = warm halo; dim greys it out. Same extents as v1 (≈ 420×370).
const BR_OUT = [[-188, 4], [-182, -58], [-146, -112], [-80, -150], [0, -162], [82, -150], [146, -112], [184, -52], [190, 10], [172, 52], [124, 66],
  [70, 62], [26, 76], [-36, 92], [-100, 86], [-146, 64], [-174, 38]];
const BR_SULCI = [
  [[-120, 34], [-62, 16], [4, 2], [62, -20], [104, -6]],                         // lateral (Sylvian) fissure — deepest
  [[8, -160], [-8, -112], [22, -72], [4, -26]],                                   // central sulcus
  [[-166, -22], [-142, -62], [-152, -98]], [[-118, -124], [-98, -84], [-124, -44], [-108, -4]],
  [[-58, -146], [-72, -100], [-42, -70], [-62, -30]], [[-96, -10], [-54, -40], [-16, -14]],
  [[62, -148], [46, -102], [78, -76], [60, -40]], [[122, -122], [100, -84], [132, -52], [116, -22]],
  [[168, -64], [142, -24], [166, 18]], [[-124, 62], [-64, 50], [-4, 52], [52, 40]], [[96, 22], [138, 34], [160, 8]],
  [[-24, -112], [-4, -84]], [[92, -110], [110, -96]],
];
function brSmooth(ctx, pts, closed = false) {                // Catmull-Rom through the points
  const n = pts.length, P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  ctx.moveTo(...pts[0]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  if (closed) ctx.closePath();
}
function brAlong(pts, u) {                                    // point at fraction u along a polyline
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = u * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const f = r / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } r -= L[i]; }
  return pts[pts.length - 1];
}
export function brain(ctx, x, y, size, { glow = 0, dim = 0, face = null, t = 0, energy = 0, look = [0, 0] } = {}) {
  const s = size / 400; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const BODY = '#F59AB4', DEEP = '#C9577D', EDGE = '#6E2445';
  if (glow > 0) { ctx.save(); ctx.globalAlpha = glow; const g = ctx.createRadialGradient(0, -30, 40, 0, -20, 260); g.addColorStop(0, 'rgba(255,232,130,0.55)'); g.addColorStop(1, 'rgba(255,232,130,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 260, 0, 6.283); ctx.fill(); ctx.restore(); }
  // brainstem (tapered, behind) and cerebellum (behind the occipital lobe)
  ctx.beginPath(); ctx.moveTo(18, 50); ctx.bezierCurveTo(16, 110, 30, 150, 34, 196); ctx.lineTo(78, 196); ctx.bezierCurveTo(80, 150, 92, 104, 96, 52); ctx.closePath();
  ctx.fillStyle = lit(ctx, '#E5809F', 18, 0, 96, 0); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 9; ctx.stroke();
  ctx.save(); ctx.translate(118, 92); ctx.rotate(-0.12);
  ctx.beginPath(); ctx.ellipse(0, 0, 82, 50, 0, 0, 6.283); ctx.fillStyle = radialLit(ctx, '#EC8DAA', 0, 0, 82); ctx.fill(); ctx.lineWidth = 9; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(110,36,69,0.55)'; ctx.lineWidth = 4.5;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(-8, i * 13 + 6, 92, 20 + Math.abs(i) * 2, 0, 3.4, 6.0); ctx.stroke(); }
  ctx.restore(); ctx.restore();
  // cerebrum: thick ink outline under a lit fill
  const out = () => { ctx.beginPath(); brSmooth(ctx, BR_OUT, true); };
  out(); ctx.strokeStyle = EDGE; ctx.lineWidth = 18; ctx.stroke();
  out(); ctx.fillStyle = lit(ctx, BODY, -150, -150, 150, 90, { k: 1.1 }); ctx.fill();
  ctx.save(); out(); ctx.clip();
  // bottom/back shade and a soft top-left sheen
  let g = ctx.createLinearGradient(0, -40, 40, 100); g.addColorStop(0, 'rgba(150,40,80,0)'); g.addColorStop(1, 'rgba(150,40,80,0.35)'); ctx.fillStyle = g; ctx.fillRect(-200, -170, 400, 280);
  g = ctx.createRadialGradient(-90, -110, 10, -90, -110, 150); g.addColorStop(0, 'rgba(255,255,255,0.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -170, 400, 280);
  // embossed folds: light lip (offset up-left), then the dark groove
  BR_SULCI.forEach((pts, i) => { const w = i === 0 ? 13 : i === 1 ? 10 : 8;
    ctx.beginPath(); brSmooth(ctx, pts.map(([a, b]) => [a - 3, b - 4])); ctx.strokeStyle = 'rgba(255,225,235,0.7)'; ctx.lineWidth = w * 0.7; ctx.stroke();
    ctx.beginPath(); brSmooth(ctx, pts); ctx.strokeStyle = i === 0 ? EDGE : DEEP; ctx.lineWidth = w; ctx.stroke(); });
  // temporal lobe gets its own slightly darker tone under the Sylvian fissure
  ctx.beginPath(); brSmooth(ctx, [[-180, 30], ...BR_SULCI[0], [190, 0], [190, 120], [-190, 120]]); ctx.closePath(); ctx.fillStyle = 'rgba(170,50,95,0.12)'; ctx.fill();
  ctx.restore();
  // rim light on the top-left edge
  ctx.save(); out(); ctx.clip(); out(); ctx.strokeStyle = 'rgba(255,240,245,0.55)'; ctx.lineWidth = 10; ctx.translate(6, 8); ctx.stroke(); ctx.restore();
  // energy: sparks running along the folds
  if (energy > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    BR_SULCI.slice(0, 11).forEach((pts, i) => { for (let j = 0; j < 2; j++) {
      const u = (t * (0.45 + (i % 4) * 0.12) + i * 0.37 + j * 0.5) % 1, [px, py] = brAlong(pts, u), r = (9 + 5 * Math.sin(t * 9 + i)) * energy;
      const gg = ctx.createRadialGradient(px, py, 0, px, py, r * 3); gg.addColorStop(0, `rgba(255,250,200,${0.95 * energy})`); gg.addColorStop(0.35, `rgba(255,210,80,${0.6 * energy})`); gg.addColorStop(1, 'rgba(255,200,60,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(px, py, r * 3, 0, 6.283); ctx.fill(); } });
    ctx.restore();
  }
  // optional face on the side of the brain (eyes + mouth), blinking every ~3.4 s
  if (face) {
    const [lx, ly] = look, blink = face === 'sleep' || ((t + 0.6) % 3.4) < 0.12;
    const eye = (ex, ey) => { ctx.save(); ctx.translate(ex, ey);
      if (blink || face === 'happy') { ctx.strokeStyle = '#2A0E1C'; ctx.lineWidth = 8; ctx.beginPath(); if (face === 'happy' && !blink) ctx.arc(0, 8, 20, 3.5, 5.9); else ctx.arc(0, -4, 20, 0.4, 2.7); ctx.stroke(); ctx.restore(); return; }
      const sq = face === 'strain' ? 0.55 : 1;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#2A0E1C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 24, 30 * sq, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2A0E1C'; ctx.beginPath(); ctx.arc(lx * 8 - 3, ly * 8 + 3 * sq, 13 * Math.min(1, sq + 0.2), 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(lx * 8 - 8, ly * 8 - 5 * sq, 4.5, 0, 6.283); ctx.fill();
      if (face === 'strain') { ctx.strokeStyle = '#2A0E1C'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(24, -22); ctx.stroke(); }
      ctx.restore(); };
    eye(-96, -40); eye(-26, -46);
    ctx.fillStyle = 'rgba(255,90,120,0.35)'; [[-128, 4], [6, -6]].forEach(([cx, cy]) => { ctx.beginPath(); ctx.ellipse(cx, cy, 20, 11, 0, 0, 6.283); ctx.fill(); });
    ctx.strokeStyle = '#2A0E1C'; ctx.lineWidth = 7; ctx.fillStyle = '#7A1E3C';
    if (face === 'hungry') { const o = 14 + 8 * Math.abs(Math.sin(t * 6)); ctx.beginPath(); ctx.ellipse(-60, 8, 26, o, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF7F9A'; ctx.beginPath(); ctx.ellipse(-60, 8 + o * 0.5, 15, o * 0.35, 0, 0, 6.283); ctx.fill(); }
    else if (face === 'strain') { ctx.beginPath(); ctx.moveTo(-84, 10); for (let k = 0; k <= 6; k++) ctx.lineTo(-84 + k * 8, 10 + (k % 2 ? -6 : 6)); ctx.stroke();
      ctx.fillStyle = '#7FD3FF'; ctx.beginPath(); ctx.ellipse(-150, -70 + ((t * 40) % 30), 9, 14, 0, 0, 6.283); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); }
    else if (face === 'sleep') { ctx.beginPath(); ctx.ellipse(-60, 8, 10, 7, 0, 0, 6.283); ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(-60, -6, 26, 0.35, 2.8); ctx.stroke(); }
  }
  if (dim > 0) { ctx.save(); ctx.globalAlpha = dim * 0.45; out(); ctx.fillStyle = '#3A3F55'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
