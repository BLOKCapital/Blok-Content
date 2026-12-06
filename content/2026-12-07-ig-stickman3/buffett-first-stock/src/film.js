// R8 "Buffett's first stock, at eleven" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  kid: { color: '#d9342b', outfit: 'hoodie', hair: 'tuft', hairColor: '#3a2418', bodyW: 0.8, bodyH: 0.78, seed: 31 },
  brk: { color: '#1d2a4d', outfit: 'uniform', hair: 'buzz', hairColor: '#5a5048', bodyW: 1.0, bodyH: 1.08, seed: 33 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'beanie', hatColor: '#f5c518', bodyW: 1.0, bodyH: 1.0, seed: 35 },
};
export const EMPH = [[0, 1], [0, 5], [0, 14], [1, 5], [2, 3], [2, 6], [3, 3], [3, 11], [4, 3], [4, 6], [5, 5], [5, 12], [6, 8], [7, 3], [7, 13], [9, 1], [9, 11]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#e3d6f0', wall2: '#d2c2e6', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'FIRST STOCK · 1942', counter: false, wall: '#3a5a7a', cab: '#d8c08a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#004EBA', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['BUFFETT, AGE 11:', '#ffffff', 92], ['FIRST STOCK.', '#ffd84a', 116], ['THEN IT DROPPED.', '#ff5a5a', 100]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Cities Service, 1942. Source: The Snowball (2008).' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';

const PTS = [[130, 38], [320, 27], [480, 40], [700, 200]];
const yv = (v) => 840 - v * (560 / 220);
function chart(g, w, h, t, LS) {
  paper(g, w, h, '#f6efd8');
  g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 250); g.lineTo(90, 850); g.lineTo(740, 850); g.stroke();
  T(g, 'PRICE PER SHARE', w / 2, 80, 54, '#004EBA', 900);
  const seg = (i, k, col, dash) => { const [x0, v0] = PTS[i], [x1, v1] = PTS[i + 1]; g.save(); g.strokeStyle = col; g.lineWidth = 12; g.lineCap = 'round'; if (dash) g.setLineDash([22, 18]); g.beginPath(); g.moveTo(x0, yv(v0)); g.lineTo(lerp(x0, x1, k), lerp(yv(v0), yv(v1), k)); g.stroke(); g.restore(); };
  const dot = (i, col, lab, dx = 0, dy = -60) => { const [x, v] = PTS[i]; g.fillStyle = col; g.strokeStyle = '#231a17'; g.lineWidth = 5; g.beginPath(); g.arc(x, yv(v), 20, 0, 7); g.fill(); g.stroke(); if (lab) T(g, lab, x + dx, yv(v) + dy, 58, col, 900); };
  dot(0, '#004EBA', '$38', 0, -60);
  if (t >= LS(1)) T(g, '3 SHARES', 210, 560, 46, '#231a17', 900);
  if (t >= LS(2)) { const k = easeOutCubic(clamp((t - LS(2)) / 1.2, 0, 1)); seg(0, k, '#d9342b'); if (k >= 1) dot(1, '#d9342b', '$27', 0, 70); }
  if (t >= LS(3)) { const k = easeOutCubic(clamp((t - F(LS, 3, 0.35)) / 1.0, 0, 1)); seg(1, k, '#1f8a3a'); if (k >= 1) dot(2, '#1f8a3a', '$40', -70, -62); }
  if (t >= F(LS, 3, 0.7)) stamp(g, 'SOLD', 300, 300, (t - F(LS, 3, 0.7)) / 0.15, '#d9342b', 70, -0.08);
  if (t >= LS(4)) { const k = easeOutCubic(clamp((t - LS(4)) / 1.4, 0, 1)); seg(2, k, '#8a7a6a', true); if (k >= 1) { dot(3, '#ffd84a', '', 0, 0); T(g, '$200', 580, yv(200) + 10, 62, '#b8893a', 900); T(g, 'AFTER HE SOLD', 300, 420, 42, '#6b4a2e', 900); } }
}

export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h;
    if (t < F(LS, 0, 0.45)) { paper(g, w, h, '#f6efd8'); T(g, 'HIS FIRST', w / 2, 260, 96, '#231a17', 900); T(g, 'STOCK', w / 2, 380, 130, '#004EBA', 900); T(g, 'AGE 11', w / 2, 560, 120, '#d9342b', 900); T(g, '1942', w / 2, 690, 80, '#6b4a2e', 900); return; }
    if (t < LS(5)) { chart(g, w, h, t, LS); if (t < LS(1)) { g.strokeStyle = '#d9342b'; g.lineWidth = 14; g.lineCap = 'round'; const k = clamp((t - F(LS, 0, 0.7)) / 0.6, 0, 1); if (k > 0) { g.beginPath(); g.moveTo(400, 300); g.lineTo(400, 300 + 250 * k); g.stroke(); g.beginPath(); g.moveTo(350, 300 + 250 * k - 50); g.lineTo(400, 300 + 250 * k); g.lineTo(450, 300 + 250 * k - 50); g.stroke(); } } return; }
    paper(g, w, h, '#eef3f6');
    if (t < LS(6)) { T(g, 'TWO LESSONS', w / 2, 110, 80, '#004EBA', 900);
      const k1 = clamp((t - F(LS, 5, 0.25)) / 0.3, 0, 1), k2 = clamp((t - F(LS, 5, 0.62)) / 0.3, 0, 1);
      g.globalAlpha = k1; T(g, '1', 110, 330, 120, '#d9342b', 900); T(g, "DON'T FIXATE", 460, 300, 60, '#231a17', 900); T(g, 'ON WHAT YOU PAID', 460, 370, 52, '#231a17', 900);
      g.globalAlpha = k2; T(g, '2', 110, 610, 120, '#d9342b', 900); T(g, "DON'T RUSH", 460, 580, 60, '#231a17', 900); T(g, 'A SMALL PROFIT', 460, 650, 52, '#231a17', 900); g.globalAlpha = 1; return; }
    T(g, 'ONE OF THE', w / 2, 260, 80, '#231a17', 900); T(g, 'MOST IMPORTANT', w / 2, 370, 84, '#d9342b', 900); T(g, 'LESSONS', w / 2, 480, 84, '#231a17', 900); T(g, 'OF HIS LIFE', w / 2, 590, 84, '#231a17', 900);
    T(g, '★', w / 2, 760, 140, '#f5c518', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'PRICES', w / 2, 200, 100, '#f6f3e8', 900); T(g, 'MOVE', w / 2, 310, 110, '#ffd84a', 900);
      g.strokeStyle = '#7ED116'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 120 + i * 14, y = 470 + Math.sin(i * 0.7 + t * 2) * 50 + Math.sin(i * 1.9) * 20; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      T(g, 'YOU LEARN', w / 2, 650, 76, '#f6f3e8', 900); T(g, 'BY STARTING', w / 2, 740, 76, '#7ED116', 900); return; }
    T(g, 'HOW OLD', w / 2, 150, 96, '#f6f3e8', 900); T(g, 'WERE YOU?', w / 2, 260, 96, '#ffd84a', 900); T(g, 'YOUR FIRST', w / 2, 400, 64, '#f6f3e8', 900); T(g, 'INVESTMENT', w / 2, 470, 64, '#f6f3e8', 900);
    T(g, 'COMMENT', w / 2, 650, 80, '#7ED116', 900); T(g, 'YOUR AGE', w / 2, 750, 80, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const KC = { from: [-0.3, 1.1, -8.6], to: [-0.25, 1.1, -8.9], look: [-0.3, 0.9, -11.6], fov: 46 };
  S({ id: 's01 kid with his first stock', t: 0, set: 'hall', cam: { from: [0.4, 1.4, -6.6], to: [0.3, 1.45, -7.3], look: [0, 1.4, -13.5], fov: 52 },
    actors: [{ c: 'kid', pos: [-0.4, 0, -11.6], pose: 'holdUp', prop: 'paper', look: 1, faces: [[0, 'happy raised grin sparkle']] }, { c: 'brk', pos: [0.7, 0, -11.9], pose: 'hip', look: -1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's02 board: then it dropped', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 kid worried', t: F(LS, 0, 0.85), set: 'hall', cam: KC, actors: [{ c: 'kid', pos: [-0.3, 0, -11.6], pose: 'shock', look: 0, faces: [[0, 'wide worried o']] }] });
  S({ id: 's04 board: 3 shares at $38', t: LS(1), set: 'hall', cam: BOARD(-0.2) });
  S({ id: 's05 board: falls to $27', t: LS(2), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's06 kid nervous', t: F(LS, 2, 0.75), set: 'hall', cam: KC, actors: [{ c: 'kid', pos: [-0.3, 0, -11.6], pose: 'clip', prop: 'clipboard', look: 0, faces: [[0, 'squint worried frown sweat']] }] });
  S({ id: 's07 board: back to $40, sold', t: F(LS, 3, 0.25), set: 'hall', cam: BOARD(0) });
  S({ id: 's08 board: climbs to $200', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(-0.15) });
  S({ id: 's09 kid facepalm', t: F(LS, 4, 0.7), set: 'hall', cam: KC, actors: [{ c: 'kid', pos: [-0.3, 0, -11.6], pose: 'facepalm', look: 0, faces: [[0, 'squint worried frown']] }] });
  S({ id: 's10 board: two lessons', t: LS(5), set: 'hall', trans: 'whip', cam: BOARD(0.15) });
  S({ id: 's11 board: most important lesson', t: LS(6), set: 'hall', trans: 'dissolve', cam: BOARD(-0.1) });
  S({ id: 's12 Pip: prices move', t: LS(7), set: 'office', trans: 'dissolve', cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's13 street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's14 office: how old were you?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
