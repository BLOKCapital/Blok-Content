// R11 "He sold 10% of Apple for $800" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#844947', outfit: 'uniform', hair: 'buzz', hairColor: '#9a9590', bodyW: 1.05, bodyH: 1.08, seed: 61 },
  f1: { color: '#231a17', outfit: 'hoodie', hair: 'tuft', hairColor: '#2b1d16', bodyW: 0.95, bodyH: 1.0, seed: 63 },
  f2: { color: '#f28a2e', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.1, bodyH: 1.0, seed: 65 },
};
export const EMPH = [];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'GARAGE STARTUP · 1976', counter: false, wall: '#5a6a3a', cab: '#d8c08a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['HE OWNED 10%', '#ffffff', 104], ['OF APPLE.', '#ffffff', 104], ['SOLD IT FOR $800.', '#ff5a5a', 96]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Ronald Wayne, Apple co-founder, 1976. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(2)) { T(g, 'APPLE, 1976', w / 2, 100, 80, '#004EBA', 900); pie(g, w / 2, 430, 230, t >= F(LS, 0, 0.3));
      T(g, 'JOBS', 170, 760, 46, '#231a17', 900); T(g, 'WOZNIAK', 400, 760, 46, '#231a17', 900); T(g, 'WAYNE', 630, 760, 46, '#d9342b', 900);
      if (t < LS(1) && t >= F(LS, 0, 0.6)) stamp(g, 'OUT IN 12 DAYS', w / 2, 860, (t - F(LS, 0, 0.6)) / 0.15, '#d9342b', 64, -0.05); return; }
    if (t < LS(3)) { T(g, 'HE DREW THE', w / 2, 100, 64, '#231a17', 900); T(g, 'FIRST LOGO', w / 2, 170, 70, '#004EBA', 900);
      g.strokeStyle = '#231a17'; g.lineWidth = 8; g.strokeRect(150, 240, 500, 560); g.lineWidth = 5; g.strokeRect(175, 265, 450, 510);
      g.fillStyle = '#6b4a2e'; g.fillRect(380, 470, 40, 260); g.fillStyle = '#5a8a3a'; g.beginPath(); g.ellipse(400, 420, 170, 120, 0, 0, 7); g.fill(); g.stroke();
      stick(g, 300, 740, 0.8, '#d8d0bc'); g.fillStyle = '#d9342b'; g.beginPath(); g.arc(360, 480, 16, 0, 7); g.fill(); T(g, 'PEN & INK, 1976', w / 2, 860, 40, '#6b4a2e', 900); return; }
    if (t < LS(5)) { T(g, 'IF APPLE FAILED...', w / 2, 120, 62, '#231a17', 900); stick(g, 250, 720, 1.6, '#844947'); T(g, 'HIS DEBTS', 540, 340, 80, '#d9342b', 900); T(g, 'TOO', 540, 440, 90, '#d9342b', 900);
      if (t >= LS(4)) stamp(g, '$800', w / 2, 700, (t - LS(4)) / 0.15, '#d9342b', 100, -0.05); if (t >= F(LS, 4, 0.55)) T(g, '+ $1,500 LATER', w / 2, 810, 54, '#004EBA', 900); return; }
    if (t < LS(6)) { T(g, 'THAT 10%', w / 2, 180, 96, '#231a17', 900); T(g, 'TODAY:', w / 2, 300, 80, '#231a17', 900); T(g, 'HUNDREDS OF', w / 2, 430, 84, '#1f8a3a', 900); stamp(g, 'BILLIONS', w / 2, 560, (t - F(LS, 5, 0.4)) / 0.15, '#1f8a3a', 110, -0.05); T(g, '(ON PAPER, ESTIMATES)', w / 2, 740, 48, '#6b4a2e', 900); return; }
    T(g, 'NO', w / 2, 260, 150, '#004EBA', 900); T(g, 'REGRETS', w / 2, 410, 120, '#004EBA', 900); T(g, 'BEST CALL WITH', w / 2, 600, 58, '#231a17', 900); T(g, 'WHAT HE KNEW THEN', w / 2, 670, 54, '#231a17', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'NOBODY', w / 2, 200, 100, '#f6f3e8', 900); T(g, 'KNOWS THE', w / 2, 310, 90, '#f6f3e8', 900); T(g, 'FUTURE', w / 2, 430, 120, '#ffd84a', 900); T(g, 'KNOW WHAT', w / 2, 610, 70, '#7ED116', 900); T(g, 'YOU OWN NOW', w / 2, 690, 70, '#7ED116', 900); return; }
    T(g, 'WOULD YOU', w / 2, 170, 90, '#f6f3e8', 900); T(g, 'HAVE SOLD?', w / 2, 290, 100, '#ffd84a', 900); pie(g, w / 2, 470, 110, true);
    T(g, 'COMMENT', w / 2, 690, 80, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 790, 80, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const trio = (fr) => [{ c: 'f1', pos: [-0.9, 0, -11.8], pose: 'hip', look: 1, faces: [[0, 'happy raised smile']] }, { c: 'f2', pos: [0.1, 0, -12.0], pose: 'wave', look: 0, faces: [[0, 'happy raised grin']] }, { c: 'ron', pos: [0.95, 0, -11.6], pose: 'clip', prop: 'clipboard', look: -1, faces: [[0, fr]] }];
  S({ id: 's01 three founders', t: 0, set: 'hall', cam: { from: [0.3, 1.5, -6.6], to: [0.2, 1.55, -7.3], look: [0, 1.5, -13.5], fov: 52 }, actors: trio('dot raised line') });
  S({ id: 's02 board: 45/45/10, sold $800', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 board: the founders', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's04 board: first logo', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 's05 Wayne worried', t: LS(3), set: 'hall', cam: RC, actors: [{ c: 'ron', pos: [-0.3, 0, -11.6], pose: 'clip', prop: 'clipboard', look: 0, faces: [[0, 'squint worried frown sweat']] }] });
  S({ id: 's06 board: debts, sold', t: F(LS, 3, 0.5), set: 'hall', cam: BOARD(0.1) });
  S({ id: 's07 board: billions on paper', t: LS(5), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 's08 Wayne calm', t: LS(6), set: 'hall', trans: 'dissolve', cam: RC, actors: [{ c: 'ron', pos: [-0.3, 0, -11.6], pose: 'hip', look: 0, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's09 board: no regrets', t: F(LS, 6, 0.45), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 's10 Pip: nobody knows the future', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's11 street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's12 office: would you have sold?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
