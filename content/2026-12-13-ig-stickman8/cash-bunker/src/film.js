import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#3f5a7a', outfit: 'guard', hair: 'cap', hairColor: '#2a1a10', bodyW: 1.05, bodyH: 1.0, seed: 151 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#8a6a9a', awning: '#7DD2FD', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#d6dde0', wall2: '#bcc8cc', rug: '#3f5a7a', chair: 0x3f5a7a, screen: false, noChair: true, floor: '#6a5440' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'AUTHORIZED STAFF ONLY', counter: false, piles: true, wall: '#6f726c', cab: '#7d8a62' },
};
export const HOOK = [['$4 BILLION', '#ffffff', 104], ['HIDDEN IN', '#ffffff', 96], ['A HILL.', '#7ED116', 116]];
export const FOOT = [{ l0: 1, l1: 4, text: 'Mount Pony, Culpeper, Virginia. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const CH = '#f6f3e8', YL = '#ffd84a', GR = '#7ED116', RD = '#ff6b5e';
function slate(g, w, h) { g.fillStyle = '#2b3138'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd84a'; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); g.save(); g.globalAlpha = 0.25; for (let x = -h; x < w; x += 70) { g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(x, h - 40); g.lineTo(x + 35, h - 40); g.lineTo(x + 75, h); g.lineTo(x + 40, h); g.fill(); } g.restore(); }
function hill(g, cx, base, wd, ht, door = true) { g.fillStyle = '#5a8a3a'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - wd / 2, base); g.quadraticCurveTo(cx, base - ht * 2, cx + wd / 2, base); g.closePath(); g.fill(); g.stroke();
  if (door) { g.fillStyle = '#8a8f96'; g.fillRect(cx - 40, base - 90, 80, 90); g.strokeRect(cx - 40, base - 90, 80, 90); } }
function bill2(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#cfe3c0'; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.fillRect(-90 * s, -40 * s, 180 * s, 80 * s); g.strokeRect(-90 * s, -40 * s, 180 * s, 80 * s); g.strokeStyle = '#3f7a3a'; g.strokeRect(-80 * s, -32 * s, 160 * s, 64 * s); T(g, '$2', 0, 2 * s, 44 * s, '#2f6a2a', 900); g.restore(); }
function cashStack(g, x, y, n) { for (let i = 0; i < n; i++) bill2(g, x, y - i * 14, 0.9, (i % 2 ? 0.03 : -0.03)); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; slate(g, w, h);
    if (t < LS(1)) { hill(g, w / 2, 760, 640, 260); const k = clamp((t - F(LS, 0, 0.45)) / 0.2, 0, 1); stamp(g, '$4 BILLION', w / 2, 560, k, GR, 100, -0.05); if (k > 0) T(g, 'IN CASH', w / 2, 690, 60, CH, 900); return; }
    if (t < LS(2)) { T(g, 'BUILT 1969', w / 2, 130, 80, YL, 900); g.fillStyle = '#5a8a3a'; g.fillRect(60, 260, w - 120, 120); g.fillStyle = '#8a8f96'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillRect(140, 380, w - 280, 300); g.strokeRect(140, 380, w - 280, 300);
      g.fillStyle = '#4a4f56'; g.fillRect(190, 430, w - 380, 200); cashStack(g, w / 2 - 110, 600, 4); cashStack(g, w / 2 + 110, 600, 5); T(g, 'STEEL + CONCRETE', w / 2, 760, 58, CH, 900); T(g, 'NUCLEAR-HARDENED', w / 2, 840, 52, RD, 900); return; }
    if (t < LS(3)) { T(g, 'IF THE WORST', w / 2, 170, 76, CH, 900); T(g, 'HAPPENED...', w / 2, 260, 76, CH, 900); cashStack(g, w / 2, 560, 8); stamp(g, 'KEEP THE ECONOMY RUNNING', w / 2, 760, (t - F(LS, 2, 0.4)) / 0.15, GR, 46, -0.04); return; }
    if (t < LS(4)) { T(g, 'ON PALLETS', w / 2, 140, 84, YL, 900); for (let i = 0; i < 3; i++) { g.fillStyle = '#8a6a44'; g.fillRect(90 + i * 220, 690, 180, 26); cashStack(g, 180 + i * 220, 660, 10 + i * 3); } T(g, 'PILES OF $2 BILLS', w / 2, 800, 58, GR, 900); return; }
    T(g, 'CASH STORED', w / 2, 170, 76, CH, 900); T(g, 'UNTIL 1988', w / 2, 260, 84, YL, 900); g.strokeStyle = CH; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, 500, 130, 0, 7); g.stroke(); for (let a = 0; a < 6; a++) { g.beginPath(); g.arc(w / 2 + Math.cos(a) * 75, 500 + Math.sin(a) * 75, 30, 0, 7); g.stroke(); }
    T(g, 'TODAY: FILMS + SOUND', w / 2, 730, 62, GR, 900); T(g, 'LIBRARY OF CONGRESS', w / 2, 810, 46, CH, 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(7)) { T(g, "CAN'T SEE IT?", w / 2, 210, 80, CH, 900); T(g, 'TAKE IT ON TRUST', w / 2, 320, 70, YL, 900); T(g, "CAN CHECK IT?", w / 2, 560, 80, CH, 900); T(g, 'VERIFY IT YOURSELF', w / 2, 670, 66, GR, 900); return; }
    T(g, 'EMERGENCY', w / 2, 170, 90, CH, 900); T(g, 'CASH', w / 2, 290, 120, YL, 900); T(g, 'AT HOME?', w / 2, 410, 100, YL, 900); T(g, 'COMMENT', w / 2, 640, 86, GR, 900); T(g, 'YES OR NO', w / 2, 750, 86, GR, 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const LOW = { from: [1.3, 0.55, -2.5], to: [1.0, 0.6, -4.0], look: [-0.4, 0.5, -12.0], fov: 52 };
  S({ id: 'guard among cash piles', t: 0, set: 'hall', cam: { from: [0.9, 0.8, -6.0], to: [0.5, 0.95, -7.6], look: [-0.3, 1.0, -11.6], fov: 50 }, actors: [N('holdUp', 'squint angry line', 'bill2')] });
  S({ id: 'board: $4B in a hill', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: 1969 bunker', t: LS(1), set: 'hall', trans: 'whip', cam: BOARD(0.15) });
  S({ id: 'guard worried', t: LS(2), set: 'hall', trans: 'whip', cam: RC, actors: [N('hold', 'squint worried frown sweat', 'bill2')] });
  S({ id: 'board: keep economy running', t: F(LS, 2, 0.35), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'low dolly over cash piles', t: LS(3), set: 'hall', trans: 'dissolve', cam: LOW });
  S({ id: 'board: pallets of $2 bills', t: F(LS, 3, 0.45), set: 'hall', cam: BOARD(0.1) });
  S({ id: 'board: until 1988, films', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
let tinted = false;
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles && !tinted) { G.userData.piles.traverse((o) => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.set(0x9cc48a); } }); tinted = true; } }
export const RIM = {};
