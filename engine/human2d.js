// human2d.js — a more HUMAN athlete (2026-12-12, user: "el personaje se ve muy mal editado … quiero un personaje que parezca más humano").
// Replaces the capsule-limbed athlete2d figure for new films. A generic person (never a lookalike of anyone real), side view facing
// right, built on a real skeleton: fixed bone lengths (≈ 6.5 heads tall), forward kinematics for free limbs and 2-bone IK for limbs
// that must touch something (hands on the floor or the bar, feet on the floor). Every body part is a smooth tapered shape with
// muscle bulges (deltoid, biceps/triceps, quads, calves, glutes, chest), lit from the top-left like the rest of style2d, with a thin
// ink line between overlapping parts. The far arm/leg is drawn first and darker, the near ones last (depth + natural asymmetry).
//   import * as HU from './lib/human2d.js';
//   HU.human(ctx, x, y, size, { pose: 'stand'|'squat'|'pushup'|'pullup'|'run', p: 0..1 (rep / stride phase), effort: 0..1,
//                               face: 'ok'|'happy'|'tired'|'yawn'|'sleep'|'strain'|'dead', vest: bool, shadow: bool, t: seconds (idle sway + blink),
//                               shirt, shorts: colours (pajamas…), barefoot: bool, phone: bool (held in the near hand) })   poses also 'lie' (in bed) and 'sit'
// Same frame as athlete2d.athlete: (x, y) is the floor point under the figure, size 600 ≈ a 550 px tall person.
import { lit, radialLit, shadeHex } from './style2d.js';

const SKIN = '#C98A5E';
let SHIRT = '#2F6FE0', SHORTS = '#262B3D', BARE = false;   // set per call from { shirt, shorts, barefoot }
const SHOE = '#F2F2F0', SOLE = '#8C95A6', ACC = '#FFC94A',
  HAIR = '#21160F', LINE = 'rgba(40,22,14,0.85)', VEST = '#4A5A31', VESTD = '#2F3A1E';
const LEN = { thigh: 140, shin: 132, upper: 112, fore: 104, torso: 185 };
const R = (d) => (d * Math.PI) / 180, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, k) => [a[0] * k, a[1] * k],
  len: (a) => Math.hypot(a[0], a[1]), unit: (a) => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; },
  lerp: (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir: (deg) => [Math.cos(R(deg)), Math.sin(R(deg))] };
const fk = (a, deg, l) => V.add(a, V.mul(V.dir(deg), l));
function ik(a, target, l1, l2, hint) {          // 2-bone IK: returns [joint, end]; of the two bends, the one closer to `hint`
  const d0 = V.sub(target, a), d = clamp(V.len(d0), Math.abs(l1 - l2) + 0.5, l1 + l2 - 0.5), base = Math.atan2(d0[1], d0[0]);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const j1 = [a[0] + l1 * Math.cos(base + al), a[1] + l1 * Math.sin(base + al)], j2 = [a[0] + l1 * Math.cos(base - al), a[1] + l1 * Math.sin(base - al)];
  const dot = (j) => (j[0] - a[0]) * hint[0] + (j[1] - a[1]) * hint[1];
  return [dot(j1) >= dot(j2) ? j1 : j2, [a[0] + d * Math.cos(base), a[1] + d * Math.sin(base)]];
}
function smooth(ctx, pts) {                       // closed Catmull-Rom curve through the points
  const n = pts.length; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  ctx.closePath();
}
// a tapered limb segment a→b. r = [[sideA, sideB] at a, [sideA, sideB] at the bulge, [sideA, sideB] at b]; side A is the normal
// (-dy, dx) — for a bone pointing DOWN on a figure facing right, side A is the BACK of the body, side B the FRONT.
function part(ctx, a, b, r, col, { at = 0.42, shade = 0, line = true } = {}) {
  const d = V.unit(V.sub(b, a)), nA = [-d[1], d[0]], nB = [d[1], -d[0]], m = V.lerp(a, b, at), [ra, rm, rb] = r;
  const pts = [V.add(a, V.mul(nA, ra[0])), V.add(m, V.mul(nA, rm[0])), V.add(b, V.mul(nA, rb[0])), V.add(b, V.mul(d, (rb[0] + rb[1]) * 0.45)),
    V.add(b, V.mul(nB, rb[1])), V.add(m, V.mul(nB, rm[1])), V.add(a, V.mul(nB, ra[1])), V.add(a, V.mul(d, -(ra[0] + ra[1]) * 0.42))];
  const base = shade ? dark(col, shade) : col;
  const lightN = (nA[0] + nA[1] < nB[0] + nB[1]) ? nA : nB, rr = Math.max(...rm);
  smooth(ctx, pts); ctx.fillStyle = lit(ctx, base, m[0] + lightN[0] * rr, m[1] + lightN[1] * rr, m[0] - lightN[0] * rr, m[1] - lightN[1] * rr, { k: 1.1 }); ctx.fill();
  if (line) { ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.stroke(); }
  return { d, nA, nB, m };
}
const dark = (c, f) => { const n = parseInt(c.slice(1), 16), m = (v) => Math.round(v * (1 + f)); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => m(v).toString(16).padStart(2, '0')).join(''); };

// ---------------------------------------------------------------- pieces
function shoe(ctx, ank, deg, col = SHOE) {        // deg = direction heel→toe
  ctx.save(); ctx.translate(ank[0], ank[1]); ctx.rotate(R(deg));
  const pts = [[-20, -14], [-24, 2], [-18, 12], [30, 13], [52, 9], [56, 0], [46, -10], [22, -16], [4, -22], [-10, -22]];
  smooth(ctx, pts); ctx.fillStyle = lit(ctx, col, 0, -22, 0, 14); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.fillStyle = SOLE; ctx.beginPath(); ctx.moveTo(-22, 6); ctx.quadraticCurveTo(-20, 13, -14, 13); ctx.lineTo(48, 12); ctx.quadraticCurveTo(56, 9, 56, 3); ctx.lineTo(-22, 6); ctx.fill();
  ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8, -6); ctx.quadraticCurveTo(14, -2, 34, -9); ctx.stroke();   // plain stripe (no brand)
  ctx.restore();
}
function fist(ctx, wr, deg, col, { flat = false } = {}) {   // deg = forearm direction (elbow → wrist)
  ctx.save(); ctx.translate(wr[0], wr[1]); ctx.rotate(R(deg));
  if (flat) { smooth(ctx, [[-12, -12], [8, -10], [36, -3], [42, 4], [10, 6], [-14, 4]]); }
  else smooth(ctx, [[-2, -13], [14, -16], [26, -9], [28, 6], [16, 15], [0, 12]]);
  ctx.fillStyle = radialLit(ctx, col, 12, 0, 18); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke();
  if (!flat) { ctx.beginPath(); ctx.moveTo(10, -6); ctx.quadraticCurveTo(18, 0, 12, 7); ctx.stroke(); }   // thumb
  ctx.restore();
}
function head(ctx, C, ang, k, face, effort, t = 0) {
  ctx.save(); ctx.translate(C[0], C[1]); ctx.rotate(ang); ctx.scale(k, k);
  const skull = [[-42, -4], [-36, -34], [-8, -50], [24, -42], [38, -24], [41, -12], [44, -2], [53, 9], [44, 15], [45, 24], [42, 34], [34, 44], [12, 44], [-6, 34], [-24, 24], [-38, 12]];
  smooth(ctx, skull); ctx.fillStyle = radialLit(ctx, SKIN, 6, -4, 50); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.stroke();
  // hair: short fade, clean hairline over the forehead and a sideburn
  smooth(ctx, [[-45, -4], [-40, -38], [-8, -57], [26, -48], [40, -30], [30, -30], [16, -33], [2, -28], [-6, -12], [-14, 0], [-24, 6], [-38, 8]]);
  ctx.fillStyle = lit(ctx, HAIR, -20, -50, 10, 10, { k: 1.4 }); ctx.fill();
  // ear
  ctx.fillStyle = radialLit(ctx, SKIN, -8, 4, 12); ctx.beginPath(); ctx.ellipse(-8, 4, 8.5, 12.5, -0.1, 0, 6.283); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(-7, 4, 5, -1.2, 1.4); ctx.stroke();
  // eye + brow + mouth: 'ok' | 'happy' | 'tired' | 'yawn' | 'sleep' | 'strain' | 'dead' (2026-12-13: tired/yawn/sleep/happy + blink)
  ctx.lineCap = 'round'; const strain = face === 'strain' || (effort > 0.65 && face === 'ok');
  const blink = (face === 'ok' || face === 'tired') && ((t + 0.37 * k) % 3.7) < 0.13;
  const closed = (bend) => { ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(25, -8); ctx.quadraticCurveTo(31, -8 + bend, 37, -8); ctx.stroke(); };
  const openEye = (lid = 0) => { ctx.fillStyle = '#FBF7F0'; ctx.beginPath(); ctx.ellipse(31, -8, 6.5, 5, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#2A1B12'; ctx.beginPath(); ctx.arc(34, -8 + lid * 2, 3.6, 0, 6.283); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(35, -9.5 + lid * 2, 1.2, 0, 6.283); ctx.fill();
    if (lid > 0) { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.rect(23, -14, 16, 6 + 6 * lid); ctx.fill(); ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(24, -8 + 6 * lid - 2); ctx.lineTo(38, -8 + 6 * lid - 2); ctx.stroke(); }
    ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(31, -8, 6.5, 5, 0, 0, 6.283); ctx.stroke(); };
  if (face === 'tired' || face === 'yawn' || face === 'sleep') {   // dark circles under the eye
    ctx.strokeStyle = 'rgba(95,55,110,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(31, -4, 8, 0.35, 2.6); ctx.stroke(); }
  if (face === 'dead') { ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(25, -13); ctx.lineTo(35, -3); ctx.moveTo(35, -13); ctx.lineTo(25, -3); ctx.stroke(); }
  else if (strain) { ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(24, -11); ctx.lineTo(36, -7); ctx.lineTo(25, -3); ctx.stroke(); }
  else if (face === 'sleep' || face === 'yawn' || blink) closed(face === 'yawn' ? -3 : 3);
  else if (face === 'happy') { ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(25, -6); ctx.quadraticCurveTo(31, -14, 37, -6); ctx.stroke(); }
  else openEye(face === 'tired' ? 0.6 : 0);
  ctx.strokeStyle = HAIR; ctx.lineWidth = 5; ctx.beginPath();
  if (strain || face === 'dead') { ctx.moveTo(20, -24); ctx.lineTo(39, -16); }
  else if (face === 'tired' || face === 'yawn') { ctx.moveTo(20, -18); ctx.quadraticCurveTo(30, -25, 40, -24); }        // brow lifted at the inside: worn out
  else { ctx.moveTo(20, -21); ctx.quadraticCurveTo(30, -25, 40, -20); } ctx.stroke();
  // nose line, mouth
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(44, 13); ctx.quadraticCurveTo(39, 14, 38, 10); ctx.stroke();
  if (strain) { ctx.fillStyle = '#FBF7F0'; ctx.beginPath(); ctx.roundRect(33, 24, 12, 7, 2); ctx.fill(); ctx.strokeStyle = '#1A1210'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(33, 27.5); ctx.lineTo(45, 27.5); ctx.stroke(); }
  else if (face === 'dead') { ctx.fillStyle = '#5A1E1E'; ctx.beginPath(); ctx.ellipse(40, 28, 5, 6, 0, 0, 6.283); ctx.fill(); }
  else if (face === 'yawn') { const o = 0.75 + 0.25 * Math.sin(t * 3); ctx.fillStyle = '#4A1712'; ctx.beginPath(); ctx.ellipse(39, 30, 6, 10 * o, 0.1, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#C8565A'; ctx.beginPath(); ctx.ellipse(39, 30 + 6 * o, 4, 3, 0, 0, 6.283); ctx.fill(); }
  else if (face === 'tired' || face === 'sleep') { ctx.strokeStyle = '#5A2A1E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(35, 29); ctx.quadraticCurveTo(40, 26, 45, 29); ctx.stroke(); }
  else if (face === 'happy') { ctx.fillStyle = '#4A1712'; ctx.beginPath(); ctx.moveTo(33, 25); ctx.quadraticCurveTo(40, 36, 46, 24); ctx.closePath(); ctx.fill(); }
  else { ctx.strokeStyle = '#5A2A1E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(34, 27); ctx.quadraticCurveTo(40, 31, 45, 26); ctx.stroke(); }
  if (effort > 0.35) { ctx.fillStyle = `rgba(230,80,70,${0.25 * clamp((effort - 0.35) * 2)})`; ctx.beginPath(); ctx.ellipse(22, 12, 11, 7, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(140,210,255,0.95)'; [[-14, -58, 6], [8, -64, 4.5]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r, y, x, y + r); ctx.quadraticCurveTo(x - r, y, x, y - r * 1.8); ctx.fill(); }); }
  ctx.restore();
}
function torso(ctx, hip, sh, { vest = false, effort = 0 } = {}) {
  const u = V.unit(V.sub(sh, hip)), f = [-u[1], u[0]], L = V.len(V.sub(sh, hip)) / 185;
  const P = (x, y) => V.add(hip, V.add(V.mul(f, x), V.mul(u, y * L)));
  const pts = [[-30, -20], [-46, 2], [-38, 44], [-27, 84], [-33, 132], [-36, 168], [-22, 200], [14, 202], [34, 182], [46, 152], [40, 118], [31, 88], [33, 42], [35, 2], [20, -22]].map(([x, y]) => P(x, y));
  ctx.save(); smooth(ctx, pts); ctx.clip();
  ctx.fillStyle = lit(ctx, SHIRT, ...P(-40, 200), ...P(46, 0)); ctx.fill();
  smooth(ctx, [P(-60, 26), P(60, 26), P(60, -40), P(-60, -40)]); ctx.fillStyle = lit(ctx, SHORTS, ...P(-40, 26), ...P(40, -30)); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(...P(-60, 26)); ctx.lineTo(...P(60, 26)); ctx.stroke();       // waistband
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...P(40, 120)); ctx.quadraticCurveTo(...P(20, 112), ...P(8, 128)); ctx.stroke();   // chest fold
  if (vest) {
    smooth(ctx, [P(-50, 46), P(-48, 176), P(-20, 190), P(20, 186), P(52, 168), P(54, 48)]); ctx.fillStyle = lit(ctx, VEST, ...P(-40, 180), ...P(50, 40)); ctx.fill();
    ctx.strokeStyle = VESTD; ctx.lineWidth = 4; ctx.stroke();
    [70, 100].forEach((y) => { ctx.strokeStyle = VESTD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...P(-46, y)); ctx.lineTo(...P(52, y)); ctx.stroke(); });   // straps
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(...P(30, 140), 7, 0, 6.283); ctx.fill();
  }
  ctx.restore();
  smooth(ctx, pts); ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.stroke();
  return { u, f, P };
}
// ---------------------------------------------------------------- skeleton per pose
const shJ = (J) => { const u = V.unit(V.sub(J.sh, J.hip)); return V.add(J.sh, V.add(V.mul(u, -26), V.mul([-u[1], u[0]], -4))); };   // shoulder joint: below the top of the torso
const ease = (p) => 0.5 - 0.5 * Math.cos(p * Math.PI * 2);   // 0 → 1 → 0 over a rep
function pose(name, p, t) {
  const e = ease(p), J = { handFlat: false, bar: null, headTilt: 0 };
  const legIK = (hip, ank, hint = [1, 0]) => ik(hip, ank, LEN.thigh, LEN.shin, hint);
  if (name === 'squat') {
    J.hip = [mix(0, -78, e), mix(-268, -150, e)]; const ta = mix(-92, -55, e); J.sh = fk(J.hip, ta, LEN.torso);
    J.ank1 = [18, -18]; J.ank2 = [-6, -18]; J.foot1 = 0; J.foot2 = -4;
    [J.kn1] = legIK(J.hip, J.ank1); [J.kn2] = legIK(J.hip, J.ank2);
    const ua = mix(88, -4, e), fa = mix(72, -6, e); J.el1 = fk(shJ(J), ua, LEN.upper); J.wr1 = fk(J.el1, fa, LEN.fore);
    J.el2 = fk(shJ(J), ua + 6, LEN.upper); J.wr2 = fk(J.el2, fa + 8, LEN.fore); J.headTilt = mix(0, 18, e);
  } else if (name === 'pushup') {            // e: 0 arms straight (top) → 1 chest near the floor
    const ank = [-262, -26], shY = mix(-196, -92, e), Lb = LEN.thigh + LEN.shin + LEN.torso - 4;
    const a = -Math.asin(clamp((ank[1] - shY) / Lb, -1, 1)), dir = [Math.cos(a), Math.sin(a)];
    J.hip = V.add(ank, V.mul(dir, LEN.thigh + LEN.shin - 2)); J.sh = V.add(ank, V.mul(dir, Lb));
    J.ank1 = ank; J.ank2 = [ank[0] - 6, ank[1] - 2]; J.kn1 = V.add(ank, V.mul(dir, LEN.shin)); J.kn2 = V.add(J.ank2, V.mul(dir, LEN.shin));
    J.foot1 = 68; J.foot2 = 66; J.handFlat = true;
    const hand = [shJ(J)[0] + 14, -14]; [J.el1, J.wr1] = ik(shJ(J), hand, LEN.upper, LEN.fore, [-1, -0.6]); [J.el2, J.wr2] = ik(shJ(J), [hand[0] - 10, hand[1]], LEN.upper, LEN.fore, [-1, -0.6]);
    J.headTilt = 6;
  } else if (name === 'pullup') {            // e: 0 dead hang → 1 chin over the bar
    const B = [-44, -722]; J.bar = B; J.sh = [mix(4, 26, e), mix(-502, -688, e)];
    J.hip = fk(J.sh, mix(92, 100, e), LEN.torso);
    J.kn1 = fk(J.hip, mix(84, 70, e), LEN.thigh); J.ank1 = fk(J.kn1, mix(140, 150, e), LEN.shin); J.foot1 = mix(60, 70, e);
    J.kn2 = fk(J.hip, mix(92, 80, e), LEN.thigh); J.ank2 = fk(J.kn2, mix(150, 160, e), LEN.shin); J.foot2 = mix(66, 74, e);
    [J.el1, J.wr1] = ik(shJ(J), [B[0] + 6, B[1] + 4], LEN.upper, LEN.fore, [1, 0.5]); [J.el2, J.wr2] = ik(shJ(J), [B[0], B[1] + 2], LEN.upper, LEN.fore, [1, 0.5]);
    J.headTilt = mix(-4, -12, e);
  } else if (name === 'run') {
    const ph = p * 6.283, bob = 12 * Math.abs(Math.sin(ph)), lean = 7; J.hip = [0, -258 - bob]; J.sh = fk(J.hip, -90 + lean, LEN.torso);
    const leg = (q) => { const th = 84 - 44 * Math.sin(q), kn = th + 8 + 95 * Math.pow(Math.max(0, Math.cos(q - 0.4)), 1.3); const K = fk(J.hip, th, LEN.thigh); return [K, fk(K, kn, LEN.shin), kn - 82]; };
    [J.kn1, J.ank1, J.foot1] = leg(ph); [J.kn2, J.ank2, J.foot2] = leg(ph + Math.PI);
    const arm = (q) => { const a = 90 + 48 * Math.sin(q), E = fk(shJ(J), a, LEN.upper); return [E, fk(E, a - 92, LEN.fore)]; };
    [J.el1, J.wr1] = arm(ph + Math.PI); [J.el2, J.wr2] = arm(ph); J.headTilt = lean * 0.6;
  } else if (name === 'lie') {              // on the back, head to the left (bed top = y 0); p > 0 lifts the phone hand
    J.hip = [70, -44]; J.sh = [70 - LEN.torso, -46];
    J.kn1 = fk(J.hip, -10, LEN.thigh); J.ank1 = fk(J.kn1, 10, LEN.shin); J.foot1 = -80; J.kn2 = fk(J.hip, -4, LEN.thigh); J.ank2 = fk(J.kn2, 4, LEN.shin); J.foot2 = -84;
    const hand = [mix(-60, -150, p), mix(-70, -200, p)];
    [J.el1, J.wr1] = ik(shJ(J), hand, LEN.upper, LEN.fore, [1, -0.2]); J.el2 = fk(shJ(J), 8, LEN.upper); J.wr2 = fk(J.el2, 2, LEN.fore); J.headTilt = mix(0, -14, p);
  } else if (name === 'sit') {              // sitting on an edge at height 150, slumped forward, forearms on the knees
    J.hip = [-10, -160]; J.sh = fk(J.hip, -78 + 6 * e, LEN.torso); J.kn1 = fk(J.hip, 2, LEN.thigh); J.ank1 = fk(J.kn1, 96, LEN.shin); J.foot1 = 0;
    J.kn2 = fk(J.hip, -2, LEN.thigh); J.ank2 = fk(J.kn2, 92, LEN.shin); J.foot2 = -4;
    [J.el1, J.wr1] = ik(shJ(J), V.add(J.kn1, [10, -14]), LEN.upper, LEN.fore, [-0.2, 1]); [J.el2, J.wr2] = ik(shJ(J), V.add(J.kn2, [0, -18]), LEN.upper, LEN.fore, [-0.2, 1]); J.headTilt = 16 + 6 * e;
  } else {                                   // stand: weight on the back leg, a relaxed, slightly asymmetric idle
    const sw = Math.sin(t * 1.3); J.hip = [2 + 2 * sw, -282]; J.sh = fk(J.hip, -91 + 0.8 * sw, LEN.torso);
    J.ank1 = [22, -18]; J.ank2 = [-18, -18]; J.foot1 = 4; J.foot2 = -6; [J.kn1] = legIK(J.hip, J.ank1); [J.kn2] = legIK(J.hip, J.ank2);
    J.el1 = fk(shJ(J), 97 + 2 * sw, LEN.upper); J.wr1 = fk(J.el1, 78, LEN.fore); J.el2 = fk(shJ(J), 84, LEN.upper); J.wr2 = fk(J.el2, 94, LEN.fore);
  }
  return J;
}
// a generic phone (no brand) held in the near hand; facing = screen towards the face (lying down) shows its back + glow
function phoneProp(ctx, wr, overHead, t) {
  ctx.save(); ctx.translate(wr[0] + 6, wr[1] - 10); ctx.rotate(overHead ? 0.25 : -0.35);
  // (the screen glow is left to the film, outside the sticker, so the die-cut outline stays clean)
  ctx.fillStyle = lit(ctx, '#2B2F3A', -16, -40, 16, 20); ctx.beginPath(); ctx.roundRect(-32, -12, 64, 20, 6); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(150,215,255,0.9)'; ctx.fillRect(-26, overHead ? 4 : -8, 52, 3);
  ctx.restore();
}
// ---------------------------------------------------------------- the figure
const RAD = { upper: [[23, 24], [20, 25], [14, 15]], fore: [[17, 18], [18, 16], [11, 11]], thigh: [[27, 31], [26, 30], [18, 18]], shin: [[18, 17], [24, 16], [11, 10]] };
function arm(ctx, J, i, far) {
  const S = shJ(J), E = J['el' + i], Wr = J['wr' + i], col = far ? dark(SKIN, -0.16) : SKIN;
  part(ctx, E, Wr, RAD.fore, col, { at: 0.3 });
  part(ctx, S, E, RAD.upper, col, { at: 0.45 });
  const d = V.unit(V.sub(E, S)); part(ctx, V.add(S, V.mul(d, -12)), V.add(S, V.mul(d, 46)), [[22, 24], [27, 28], [16, 18]], col, { at: 0.35 });   // deltoid, blends into the arm
  const fd = V.sub(Wr, E); fist(ctx, Wr, J.handFlat ? 0 : Math.atan2(fd[1], fd[0]) * 57.3, col, { flat: J.handFlat });   // flat palm lies on the floor
}
function leg(ctx, J, i, far) {
  const H = J.hip, K = J['kn' + i], A = J['ank' + i], col = far ? dark(SKIN, -0.16) : SKIN;
  part(ctx, K, A, RAD.shin, col, { at: 0.3 });
  if (BARE) { ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(R(J['foot' + i])); smooth(ctx, [[-14, -12], [-16, 6], [36, 8], [44, 2], [30, -8], [6, -14]]); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  else shoe(ctx, A, J['foot' + i], far ? dark(SHOE, -0.12) : SHOE);
  part(ctx, H, K, RAD.thigh, col, { at: 0.4 });
  const sk = V.lerp(H, K, 0.5); part(ctx, H, sk, [[34, 36], [32, 35], [30, 32]], far ? dark(SHORTS, -0.2) : SHORTS, { at: 0.5 });   // shorts leg
  ctx.strokeStyle = 'rgba(60,30,20,0.35)'; ctx.lineWidth = 2.5; const kd = V.unit(V.sub(A, K)), kn = [kd[1], -kd[0]];
  ctx.beginPath(); ctx.arc(K[0] + kn[0] * 10, K[1] + kn[1] * 10, 8, 0, 6.283); ctx.stroke();                                     // kneecap
}
export function human(ctx, x, y, size, { pose: name = 'stand', p = 0, effort = 0, face = 'ok', vest = false, shadow = true, t = 0, shirt = '#2F6FE0', shorts = '#262B3D', barefoot = false, phone = false } = {}) {
  SHIRT = shirt; SHORTS = shorts; BARE = barefoot;
  const s = size / 600, J = pose(name, p, t);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (shadow && name !== 'pullup' && name !== 'lie') { const g = ctx.createRadialGradient(0, 6, 0, 0, 6, 260); g.addColorStop(0, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.scale(1, 0.12); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(name === 'pushup' ? -100 : 0, 50, 260, 0, 6.283); ctx.fill(); ctx.restore(); }
  if (J.bar) {                                // wall-mounted pull-up bar, seen from the side: wall plate + bracket + the bar end
    const B = J.bar; ctx.fillStyle = lit(ctx, '#5B6475', -220, -800, -180, -640); ctx.beginPath(); ctx.roundRect(-232, -800, 28, 170, 8); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#7C8698'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-206, -722); ctx.lineTo(B[0] - 4, B[1]); ctx.stroke();
  }
  if (J.bar) { const B = J.bar; ctx.fillStyle = radialLit(ctx, '#A9B3C4', B[0], B[1], 15); ctx.beginPath(); ctx.arc(B[0], B[1], 15, 0, 6.283); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke(); }
  arm(ctx, J, 2, true); leg(ctx, J, 2, true);
  const T = torso(ctx, J.hip, J.sh, { vest, effort });
  leg(ctx, J, 1, false);
  // neck + head
  const N = V.add(J.sh, V.mul(T.u, 4)), ta = Math.atan2(T.u[1], T.u[0]) + Math.PI / 2 + R(J.headTilt), hu = [Math.sin(ta), -Math.cos(ta)];
  const C = V.add(V.add(N, V.mul(hu, 58)), V.mul([Math.cos(ta), Math.sin(ta)], 4));
  part(ctx, V.add(J.sh, V.mul(T.u, -14)), V.add(C, V.mul(hu, -24)), [[20, 20], [17, 18], [16, 16]], SKIN, { at: 0.5 });
  head(ctx, C, ta, 0.86, face, effort, t);
  if (J.bar && J.bar[0] > C[0]) { const B = J.bar; ctx.fillStyle = radialLit(ctx, '#A9B3C4', B[0], B[1], 15); ctx.beginPath(); ctx.arc(B[0], B[1], 15, 0, 6.283); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.stroke(); }
  arm(ctx, J, 1, false);
  if (phone) phoneProp(ctx, J.wr1, name === 'lie', t);
  if (J.bar) head(ctx, C, ta, 0.86, face, effort, t);   // pull-up: the face stays readable over the near arm
  ctx.restore();
  return J;
}
