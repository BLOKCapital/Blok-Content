import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#7a8a5a', outfit: 'hoodie', hair: 'cap', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.0, seed: 111 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'FLEA MARKET · 1989', counter: false, wall: '#6a5a3a', cab: '#d8c08a' },
};
export const HOOK = [['$4 FLEA MARKET', '#ffffff', 96], ['PAINTING.', '#ffffff', 104], ['$8M SECRET.', '#7ED116', 110]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Dunlap broadside found 1989, Pennsylvania. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';

function stick(g, x, y, s, col) { g.save(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 150 * s, 28 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 85 * s, 30 * s, 40 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 12 * s, y - 50 * s); g.lineTo(x - 18 * s, y); g.moveTo(x + 12 * s, y - 50 * s); g.lineTo(x + 18 * s, y); g.stroke(); g.restore(); }
function pie(g, cx, cy, r, hl) { const parts = [[0.45, '#7DD2FD', '45%'], [0.45, '#f28a2e', '45%'], [0.10, '#d9342b', '10%']]; let a = -Math.PI / 2;
  parts.forEach(([f, c, l], i) => { const a1 = a + f * 2 * Math.PI; g.fillStyle = c; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * (hl && i === 2 ? 1.12 : 1), a, a1); g.closePath(); g.fill(); g.stroke(); const m = (a + a1) / 2; T(g, l, cx + Math.cos(m) * r * 0.62, cy + Math.sin(m) * r * 0.62, i === 2 ? 40 : 52, '#231a17', 900); a = a1; }); }
function frame(g, x, y, fw, fh) { g.save(); g.fillStyle = '#b8893a'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillRect(x - fw / 2, y - fh / 2, fw, fh); g.strokeRect(x - fw / 2, y - fh / 2, fw, fh); g.fillStyle = '#7aa0b8'; g.fillRect(x - fw / 2 + 40, y - fh / 2 + 40, fw - 80, fh - 80);
  g.fillStyle = '#5a8a3a'; g.beginPath(); g.moveTo(x - fw / 2 + 40, y + fh / 2 - 40); g.lineTo(x - 60, y - 20); g.lineTo(x + 40, y + 40); g.lineTo(x + fw / 2 - 40, y - 60); g.lineTo(x + fw / 2 - 40, y + fh / 2 - 40); g.closePath(); g.fill(); g.strokeRect(x - fw / 2 + 40, y - fh / 2 + 40, fw - 80, fh - 80); g.restore(); }
function decl(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#f1e4c0'; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.fillRect(-200 * s, -260 * s, 400 * s, 520 * s); g.strokeRect(-200 * s, -260 * s, 400 * s, 520 * s);
  g.fillStyle = '#231a17'; g.textAlign = 'center'; g.font = `900 ${22 * s}px Poppins`; g.fillText('IN CONGRESS, JULY 4, 1776.', 0, -210 * s); g.font = `900 ${34 * s}px Poppins`; g.fillText('A DECLARATION', 0, -160 * s);
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { const ww = (i % 3 === 2 ? 260 : 340) * s; g.beginPath(); g.moveTo(-ww / 2, -110 * s + i * 30 * s); g.lineTo(ww / 2, -110 * s + i * 30 * s); g.stroke(); } g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { frame(g, w / 2, 470, 520, 420); g.fillStyle = '#ffd84a'; g.strokeStyle = '#231a17'; g.lineWidth = 5; g.beginPath(); g.moveTo(560, 680); g.lineTo(690, 680); g.lineTo(690, 760); g.lineTo(560, 760); g.closePath(); g.fill(); g.stroke(); T(g, '$4', 625, 722, 56, '#231a17', 900);
      if (t >= F(LS, 0, 0.6)) stamp(g, 'A FORTUNE BEHIND IT', w / 2, 830, (t - F(LS, 0, 0.6)) / 0.15, '#1f8a3a', 54, -0.04); return; }
    if (t < LS(2)) { T(g, 'HE WANTED', w / 2, 110, 70, '#231a17', 900); T(g, 'THE FRAME', w / 2, 190, 76, '#004EBA', 900); const k = clamp((t - F(LS, 1, 0.4)) / 0.5, 0, 1); frame(g, 300, 480, 380, 320);
      g.save(); g.globalAlpha = k; decl(g, lerp(300, 540, k), lerp(480, 620, k), 0.55, lerp(0, 0.25, k)); g.restore(); return; }
    if (t < LS(3)) { decl(g, w / 2, 450, 1.3); T(g, 'FIRST PRINTING · JULY 1776', w / 2, 860, 44, '#d9342b', 900); return; }
    if (t < LS(4)) { T(g, 'ONLY ABOUT', w / 2, 220, 80, '#231a17', 900); T(g, '26', w / 2, 440, 260, '#004EBA', 900); T(g, 'KNOWN COPIES', w / 2, 660, 76, '#231a17', 900); return; }
    if (t < LS(5)) { T(g, 'AUTHENTIC', w / 2, 150, 90, '#1f8a3a', 900); T(g, '1991 AUCTION', w / 2, 300, 70, '#231a17', 900); stamp(g, '$2.4 MILLION', w / 2, 500, (t - F(LS, 4, 0.45)) / 0.15, '#1f8a3a', 96, -0.05); return; }
    if (t < LS(6)) { T(g, 'SOLD AGAIN', w / 2, 200, 90, '#231a17', 900); stamp(g, '$8 MILLION+', w / 2, 430, (t - F(LS, 5, 0.3)) / 0.15, '#1f8a3a', 110, -0.05); T(g, 'SAME PAPER', w / 2, 660, 64, '#6b4a2e', 900); return; }
    frame(g, w / 2, 440, 500, 400); T(g, '?', w / 2, 440, 260, '#d9342b', 900); T(g, 'HIDDEN FOR YEARS', w / 2, 760, 64, '#231a17', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, "YOU CAN'T JUDGE", w / 2, 200, 80, '#f6f3e8', 900); T(g, "WHAT YOU CAN'T SEE", w / 2, 310, 70, '#ffd84a', 900); T(g, "KNOW EXACTLY", w / 2, 520, 80, '#7ED116', 900); T(g, "WHAT YOU HOLD", w / 2, 630, 80, '#7ED116', 900); return; }
    T(g, "WOULD YOU HAVE", w / 2, 180, 80, '#f6f3e8', 900); T(g, "SOLD IT?", w / 2, 300, 110, '#ffd84a', 900); T(g, "COMMENT", w / 2, 600, 90, '#7ED116', 900); T(g, "YES OR NO", w / 2, 720, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const OPEN = { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 };
  S({ id: 'buyer', t: 0, set: 'hall', cam: OPEN, actors: [N('hold', 'happy raised smile', 'paper')] });
  S({ id: 'board: $4 painting', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: frame, paper falls', t: LS(1), set: 'hall', cam: BOARD(0.15) });
  S({ id: 'buyer shocked', t: LS(2), set: 'hall', trans: 'whip', cam: RC, actors: [N('shock', 'shock')] });
  S({ id: 'board: declaration', t: F(LS, 2, 0.3), set: 'hall', cam: BOARD(0) });
  S({ id: 'board: 26 copies', t: LS(3), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 'board: $2.4M', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(0.1) });
  S({ id: 'board: $8M+', t: LS(5), set: 'hall', cam: BOARD(0) });
  S({ id: 'buyer grin', t: LS(6), set: 'hall', trans: 'dissolve', cam: RC, actors: [N('hip', 'happy raised grin')] });
  S({ id: 'board: hidden', t: F(LS, 6, 0.4), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'Pip takeaway', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
