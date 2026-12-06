// R9 "The $100,000 bill" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  clerk: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  v1: { color: '#d9342b', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 41 },
  v2: { color: '#7d4fc9', outfit: 'hoodie', hair: 'beanie', hatColor: '#7ED116', bodyW: 0.95, bodyH: 1.0, seed: 43 },
  v3: { color: '#f28a2e', outfit: 'hoodie', hair: 'tuft', hairColor: '#2b1d16', bodyW: 0.8, bodyH: 0.8, seed: 45 },
};
export const EMPH = [[0, 4], [0, 11], [1, 0], [2, 2], [3, 1], [3, 15], [4, 7], [5, 3], [5, 10], [6, 8], [7, 13], [9, 3], [9, 4]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f3e3b8', wall2: '#e8d39a', rug: '#d9342b', chair: 0xd9342b, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'RARE MONEY · EXHIBIT', counterText: 'GIFT SHOP', wall: '#6a2f3a', cab: '#d8c08a', counterZ: -11.5 },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#5a7aa0', awning: '#d9342b', chalk: [['SEE EVERY', 110], ['HOLDING', 140, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['THE BIGGEST BILL', '#ffffff', 92], ['EVER PRINTED:', '#ffffff', 92], ['$100,000', '#ffd84a', 140]];
export const FOOT = [{ l0: 2, l1: 7, text: 'Series 1934 gold certificate. Sources: BEP; Smithsonian NMAH.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
globalThis.BILL_DEN = '100K';
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';

function bigBill(g, cx, cy, sc, reveal, rot = 0) { g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(sc, sc);
  g.fillStyle = '#f2c35a'; g.strokeStyle = '#231a17'; g.lineWidth = 8; g.beginPath(); g.roundRect(-320, -140, 640, 280, 18); g.fill(); g.stroke();
  g.strokeStyle = '#8a5a14'; g.lineWidth = 5; g.strokeRect(-290, -112, 580, 224);
  g.fillStyle = '#fbe6b0'; g.beginPath(); g.ellipse(0, -5, 82, 96, 0, 0, 7); g.fill(); g.stroke();
  if (reveal) { g.fillStyle = '#6b3f0a'; g.beginPath(); g.arc(0, -25, 34, 0, 7); g.fill(); g.fillRect(-42, 12, 84, 55); g.strokeStyle = '#fbe6b0'; g.lineWidth = 4; g.beginPath(); g.arc(-12, -27, 9, 0, 7); g.arc(16, -27, 9, 0, 7); g.stroke(); }
  else T(g, '?', 0, -5, 130, '#d9342b', 900);
  T(g, '100,000', -205, -60, 46, '#6b3f0a', 900); T(g, '100,000', 205, 70, 46, '#6b3f0a', 900); T(g, 'GOLD CERTIFICATE', 0, 118, 28, '#6b3f0a', 900); g.restore(); }
function bank(g, x, y, s, col = '#eef3f6') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = '#231a17'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(-110, -60); g.lineTo(0, -130); g.lineTo(110, -60); g.closePath(); g.fill(); g.stroke(); g.fillRect(-100, -60, 200, 140); g.strokeRect(-100, -60, 200, 140);
  for (let i = 0; i < 4; i++) { g.fillStyle = '#c9b48a'; g.fillRect(-80 + i * 46, -45, 20, 110); g.strokeRect(-80 + i * 46, -45, 20, 110); } g.fillStyle = '#231a17'; g.fillRect(-115, 80, 230, 14); g.restore(); }
function goldBar(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f5c518'; g.strokeStyle = '#231a17'; g.lineWidth = 5; g.beginPath(); g.moveTo(-50, 20); g.lineTo(50, 20); g.lineTo(35, -20); g.lineTo(-35, -20); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function stick(g, x, y, s, col) { g.save(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 150 * s, 28 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 85 * s, 30 * s, 40 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 12 * s, y - 50 * s); g.lineTo(x - 18 * s, y); g.moveTo(x + 12 * s, y - 50 * s); g.lineTo(x + 18 * s, y); g.stroke(); g.restore(); }
function cross(g, x, y, r) { g.save(); g.strokeStyle = '#d9342b'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); g.restore(); }

export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(3)) { T(g, t < LS(1) ? 'BIGGEST US BILL' : t < LS(2) ? 'WHOSE FACE?' : 'WOODROW WILSON', w / 2, 110, t >= LS(2) ? 70 : 74, t >= LS(2) ? '#1f8a3a' : '#004EBA', 900);
      bigBill(g, w / 2, 420, 1.1, t >= LS(2), -0.03);
      if (t < LS(1)) stamp(g, '$100,000', w / 2, 760, (t - F(LS, 0, 0.7)) / 0.15, '#d9342b', 110, -0.05);
      else if (t < LS(2)) T(g, 'GUESS IN 3...', w / 2, 760, 72, '#231a17', 900);
      else stamp(g, 'WILSON', w / 2, 760, (t - LS(2)) / 0.15, '#1f8a3a', 110, -0.05);
      return; }
    if (t < LS(5)) { T(g, 'ONLY BETWEEN', w / 2, 100, 66, '#231a17', 900); T(g, 'FEDERAL RESERVE BANKS', w / 2, 175, 50, '#004EBA', 900);
      bank(g, 190, 470, 1.0); bank(g, 610, 470, 1.0); T(g, 'FED BANK', 190, 600, 40, '#231a17', 900); T(g, 'FED BANK', 610, 600, 40, '#231a17', 900);
      g.strokeStyle = '#1f8a3a'; g.lineWidth = 10; g.beginPath(); g.moveTo(320, 420); g.lineTo(480, 420); g.moveTo(455, 400); g.lineTo(480, 420); g.lineTo(455, 440); g.moveTo(480, 500); g.lineTo(320, 500); g.moveTo(345, 480); g.lineTo(320, 500); g.lineTo(345, 520); g.stroke();
      if (t >= LS(4)) { const k = ((t - LS(4)) / 1.6) % 1; goldBar(g, lerp(330, 470, k), 380, 0.7); goldBar(g, lerp(470, 330, k), 540, 0.7); T(g, '1934 – 1935', w / 2, 760, 84, '#b8893a', 900); T(g, 'GOLD TRANSACTIONS', w / 2, 850, 50, '#231a17', 900); }
      else if (t >= F(LS, 3, 0.4)) { T(g, 'NOT IN SHOPS', w / 2, 780, 76, '#d9342b', 900); }
      return; }
    if (t < LS(6)) { T(g, 'REGULAR PEOPLE', w / 2, 110, 72, '#231a17', 900); stick(g, 260, 640, 1.6, '#f28a2e'); bigBill(g, 560, 430, 0.45, true); cross(g, 410, 480, 150);
      stamp(g, 'NOT ALLOWED', w / 2, 800, (t - F(LS, 5, 0.25)) / 0.15, '#d9342b', 84, -0.05); if (t >= F(LS, 5, 0.65)) T(g, 'STILL TRUE TODAY', w / 2, 200, 56, '#004EBA', 900); return; }
    if (t < LS(7)) { T(g, 'ON DISPLAY', w / 2, 110, 84, '#004EBA', 900); g.fillStyle = '#cfe8f2'; g.strokeStyle = '#231a17'; g.lineWidth = 10; g.fillRect(120, 230, 560, 380); g.strokeRect(120, 230, 560, 380); bigBill(g, w / 2, 420, 0.75, true);
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(160, 290); g.lineTo(240, 250); g.moveTo(170, 340); g.lineTo(300, 260); g.stroke(); T(g, 'A FEW, IN MUSEUMS', w / 2, 720, 58, '#231a17', 900); return; }
    T(g, 'BIG PAYMENTS', w / 2, 110, 80, '#231a17', 900); bank(g, 200, 430, 0.85); bank(g, 600, 430, 0.85);
    g.strokeStyle = '#1f8a3a'; g.lineWidth = 10; g.beginPath(); g.moveTo(320, 400); g.lineTo(480, 400); g.stroke();
    g.fillStyle = '#8a5a34'; g.fillRect(60, 560, 680, 60); g.strokeStyle = '#231a17'; g.lineWidth = 5; g.strokeRect(60, 560, 680, 60); for (let i = 0; i < 6; i++) stick(g, 130 + i * 108, 830, 0.8, ['#e8a03a', '#d9342b', '#7ED116', '#7d4fc9', '#2fb5a6', '#f5c518'][i]);
    T(g, 'OUT OF PUBLIC VIEW', w / 2, 200, 54, '#d9342b', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'BIGGEST', w / 2, 220, 96, '#f6f3e8', 900); T(g, 'BILL EVER?', w / 2, 330, 96, '#f6f3e8', 900); T(g, '$100,000', w / 2, 500, 130, '#ffd84a', 900); return; }
    T(g, 'DID YOU', w / 2, 140, 90, '#f6f3e8', 900); T(g, 'GUESS WILSON?', w / 2, 240, 80, '#ffd84a', 900); bigBill(g, w / 2, 470, 0.85, true);
    T(g, 'COMMENT', w / 2, 720, 76, '#7ED116', 900); T(g, 'YOUR GUESS', w / 2, 815, 76, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  S({ id: 's01 Pip finds out: $100,000', t: 0, set: 'office', cam: { from: [0.6, 1.2, 1.5], to: [0.55, 1.2, 1.25], look: [0.45, 1.0, -0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.45, 0, -0.4], pose: 'holdUp', prop: 'bill100', look: 1, faces: [[0, 'wide raised o sparkle']] }] });
  S({ id: 's02 board: biggest bill', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 board: whose face?', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's04 board: Wilson', t: LS(2), set: 'hall', trans: 'flash', cam: BOARD(-0.1) });
  S({ id: 's05 shop: clerk refuses', t: LS(3), set: 'hall', cam: { from: [-1.2, 1.35, -7.3], to: [-1.0, 1.35, -7.8], look: [0.1, 1.15, -11.4], fov: 50 },
    actors: [{ c: 'clerk', pos: [0.7, 0, -11.0], pose: 'shrug', look: -1, faces: [[0, 'squint worried frown']] }, { c: 'pip', pos: [-0.5, 0, -10.6], pose: 'holdR', prop: 'bill100R', look: 1, faces: [[0, 'happy raised smile'], [F(LS, 3, 0.3), 'wide worried o']] }] });
  S({ id: 's06 board: only between Fed banks', t: F(LS, 3, 0.4), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's07 board: gold transactions', t: LS(4), set: 'hall', cam: BOARD(0.15) });
  S({ id: 's08 board: not allowed', t: LS(5), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 's09 visitors shrug', t: F(LS, 5, 0.6), set: 'hall', cam: { from: [1.0, 1.35, -6.2], to: [0.8, 1.35, -6.6], look: [0, 1.1, -10.2], fov: 50 },
    actors: [{ c: 'v1', pos: [0.9, 0, -9.6], pose: 'shrug', look: -1, faces: [[0, 'dot flat line']] }, { c: 'v2', pos: [-0.8, 0, -9.9], pose: 'hip', look: 1, faces: [[0, 'side worried frown']] }, { c: 'v3', pos: [0.05, 0, -8.8], pose: 'shrug', look: 0, faces: [[0, 'wide worried o']] }] });
  S({ id: 's10 board: on display', t: LS(6), set: 'hall', trans: 'dissolve', cam: BOARD(0.1) });
  S({ id: 's11 board: out of public view', t: LS(7), set: 'hall', trans: 'dissolve', cam: BOARD(-0.1) });
  S({ id: 's12 street: money you can see', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's13 office: did you guess?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
