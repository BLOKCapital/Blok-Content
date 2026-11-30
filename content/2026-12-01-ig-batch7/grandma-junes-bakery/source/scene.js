// BLOK papercraft reel 3: Grandma June's bakery. Main Street, her bakery, the blue tin.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { createHarness2D } from './harness-2d.js';
const C = { ground: '#d8c9a0', wash: '#b4b27e', washWarm: '#dcbf86', road: '#efe2c0', river: '#7fb3c8', riverDark: '#5f93ab',
  trunk: '#74452a', ink: '#3a2412', shadow: '#6a3414', kraft: '#c9a77c' };
const GPA_AT = [-1.6, 1.6];
const H = createHarness2D({ ground: C.ground, shadow: C.shadow, kraft: C.kraft, view: { pitch: 46, dist: 26, across: 19 }, light: [-0.7, 1.1, 0.4], play: true, subject: GPA_AT });
const D = P2.draw2;
const RIV = [7.6, 9.4];
H.printGround(({ x, GQ, X, Z, rnd, washes, drifts }) => {
  washes([C.wash, C.washWarm, C.wash, C.washWarm, C.wash]);
  const rect = (x0, x1, z0, z1, col, a = 1) => { x.fillStyle = P2.rgba(col, a); x.beginPath(); x.moveTo(X(x0), Z(z0)); x.lineTo(X(x1), Z(z0)); x.lineTo(X(x1), Z(z1)); x.lineTo(X(x0), Z(z1)); x.closePath(); x.fill(); };
  rect(-40, 40, RIV[0], RIV[1], C.river, 0.95);
  for (let k = 0; k < 40; k++) { const xx = -30 + rnd() * 60, zz = RIV[0] + 0.3 + rnd() * 1.4; rect(xx, xx + 1 + rnd(), zz, zz + 0.12, C.riverDark, 0.7); }
  rect(-1.5, 1.5, -40, 40, C.road, 0.95); rect(-30, 30, -0.6, 0.6, C.road, 0.85);
  for (let z = -30; z < 30; z += 2.2) rect(-0.08, 0.08, z, z + 1, '#d2c094', 0.9);
  for (let k = 0; k < 300; k++) { const px = X(-30 + rnd() * 60), pz = Z(-30 + rnd() * 60); x.fillStyle = P2.rgba(rnd() < 0.5 ? '#6c7c4a' : '#8d9a58', 0.5); x.fillRect(px, pz, 0.08 * GQ, 0.25 * GQ); }
  drifts((px, py) => { if (rnd() < 0.8) { x.strokeStyle = P2.rgba('#7d8c50', 0.7); x.lineWidth = 0.07 * GQ; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rnd() - 0.5) * 0.15 * GQ, py - 0.35 * GQ); x.stroke(); } });
});
let rnd = P2.rng(91);
const G = { g0: [], g1: [], g2: [], g3: [], g4: [] };
const put = (grp, pp, x, z, o = {}) => { const p = H.piece(pp[0], pp[1], { x, z, ...o }); G[grp].push(p); return p; };
const between = (a, b) => a + rnd() * (b - a);
const mound = (w, h, lobes = 7, depth = 0.18) => P2.roughen(P2.shape.mound(rnd, { w, h, lobes, depth }), rnd);
const house = (wall, roof, w = 5, wallH = 3.2) => [EX.shape.house({ w, wallH, roofH: 2.6 }), EX.paintHouse({ wall, roof, window: '#ffc45a', ink: C.ink }, { wallH })];
const tree = () => { const h = between(5.5, 7.5); return [P2.roughen(EX.shape.tree(rnd, { w: h * 0.8, h, lobes: 8, canopy: 0.7 }), rnd), EX.paintTree({ leaf: rnd() < 0.5 ? '#d9a03a' : '#5f8f45', trunk: C.trunk }, { trunkTop: 0.3, leaves: 20 })]; };
const fence = (w) => [EX.shape.fence({ w, h: 1.2, pickets: Math.round(w * 1.4) }), EX.paintWood({ wood: '#a8683a' }, { planks: 1 })];
const sign = (h = 2.6) => [EX.props.signpost(h), EX.paintWood({ wood: '#b9844f' }, { planks: 1 })];
const bed = () => [mound(between(2.2, 3), 1.1, 9, 0.3), EX.paintBush({ leaf: '#6f8f5a' }, { bands: 0, flowers: true, motifs: false })];
// g0: Grandma June + her bakery
put('g0', house('#f3c9c0', '#8a4f7d', 4.4, 3.2), -3.9, -1.2, { yaw: 0.12 }); put('g0', sign(2.2), 2.3, 0.4, { yaw: -0.2 });
const gpa = put('g0', P2.drawnPiece((g, ink) => { g.save(); g.scale(1.6, 1.6);
  g.fillStyle = ink('#3a3a4a'); D.rect(g, -0.22, 0, 0.16, 0.45, 0.06); D.rect(g, 0.06, 0, 0.16, 0.45, 0.06);   // legs
  g.fillStyle = ink('#8a4f7d'); D.rect(g, -0.46, 0.4, 0.92, 1.6, 0.24);                                        // dress
  g.fillStyle = ink('#fbf6ea'); D.rect(g, -0.32, 0.5, 0.64, 1.15, 0.12);                                       // apron
  g.fillStyle = ink('#e3d7bf', 'print'); D.rect(g, -0.2, 0.95, 0.4, 0.3, 0.05);                                // apron pocket
  g.fillStyle = ink('#8a4f7d'); D.rect(g, 0.36, 1.2, 0.22, 0.62, 0.1);                                         // arm
  g.fillStyle = ink('#2f5fa8'); D.rect(g, 0.36, 0.98, 0.42, 0.34, 0.06);                                       // blue tin
  g.fillStyle = ink('#c9a23a', 'print'); D.rect(g, 0.36, 1.26, 0.42, 0.06, 0.02);                              // tin lid band
  g.fillStyle = ink('#e8b48c'); D.ell(g, 0.5, 1.2, 0.1, 0.09); D.ell(g, 0, 2.3, 0.36, 0.38);                 // hand + head
  g.fillStyle = ink('#dcdcdc'); D.ell(g, 0, 2.62, 0.38, 0.18); D.ell(g, 0, 2.82, 0.2, 0.16);                   // grey hair + bun
  g.fillStyle = ink('#3a2a1a', 'print'); D.ell(g, -0.13, 2.28, 0.04, 0.05); D.ell(g, 0.13, 2.28, 0.04, 0.05);
  g.strokeStyle = '#3a2a1a'; g.lineWidth = 0.035; g.beginPath(); g.arc(-0.13, 2.28, 0.11, 0, 6.3); g.stroke(); g.beginPath(); g.arc(0.13, 2.28, 0.11, 0, 6.3); g.stroke();
  g.fillStyle = ink('#c0392b', 'print'); D.ell(g, 0, 2.1, 0.09, 0.03); g.restore();
}, { w: 2.2, h: 5.0, name: 'grandma' }), GPA_AT[0], GPA_AT[1], { sway: 0.15, sharp: true });
H.setHero(gpa, { parts: [], step: 0.9 });
// g1: the route: bakery, bridge rails over the river
put('g1', house('#f1e2c2', '#b9503a', 4, 3.0), 3.8, 4.6, { yaw: -0.15 });
for (const xx of [-1.9, 1.9]) put('g1', fence(4.4), xx, (RIV[0] + RIV[1]) / 2, { yaw: 1.5708 });
// g2: Main Street shops across the road
put('g2', house('#d9d6cc', '#2f5fa8', 4.6, 3.4), 3.4, -3.6, { yaw: -0.1 }); put('g2', sign(2.6), 1.9, -1.2, { yaw: -0.2 });
// g3: forty years of the same street: neighbours' houses and trees
for (const [x, z, w, r] of [[-5, -8, '#e9dcb8', '#6a8a4a'], [7.5, -9, '#e4d3ae', '#b9503a'], [-9, -4, '#f1e2c2', '#5a6a8a'], [9, -2, '#ecd9b6', '#8a5a36']]) put('g3', house(w, r, 4.5, 2.8), x, z, { yaw: (rnd() - 0.5) * 0.3 });
for (const [x, z] of [[-1.5, -11], [4, -12], [-8, -11], [10, -6]]) put('g3', tree(), x, z, { sway: 0.6, slotted: true });
// g4: flower beds + near blurred beds
for (const [x, z] of [[-3.2, 4.5], [2.6, 1.5], [-2.6, 6.5]]) put('g4', bed(), x, z, { sway: 0.4 });
for (const [f, dz] of [[-0.85, 3.5], [0.85, 3]]) { const z = H.zBot + dz, x = H.frame.cx + f * H.frame.half(z); put('g4', bed(), x, z, { sway: 0.5 }); }
window.REEL_GROUPS = G;
H.start();
