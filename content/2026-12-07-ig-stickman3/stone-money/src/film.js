// R7 "The stone at the bottom of the sea" (Yap) (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ya: { color: '#e8a03a', outfit: 'hoodie', hair: 'buzz', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.08, seed: 23 },
  yb: { color: '#d9342b', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 25 },
  yc: { color: '#7ED116', outfit: 'hoodie', hair: 'tuft', hairColor: '#2b1d16', bodyW: 0.8, bodyH: 0.8, seed: 27 },
  yd: { color: '#7d4fc9', outfit: 'hoodie', hair: 'beanie', hatColor: '#f5c518', bodyW: 1.0, bodyH: 1.0, seed: 29 },
};
export const EMPH = [[0, 8], [0, 13], [0, 19], [1, 6], [3, 7], [4, 8], [5, 6], [6, 2], [7, 6], [9, 10]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f2e2c0', wall2: '#e6d2a8', rug: '#2fb5a6', chair: 0x2fb5a6, screen: false, noChair: true, floor: '#8a5a34' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'YAP ISLAND · STONE MONEY', counter: false, wall: '#2f7a7a', cab: '#e8c98a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#e0a860', awning: '#2fb5a6', chalk: [['CHECK WHAT', 104], ['YOU OWN', 150, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['RICH FROM A STONE', '#ffffff', 92], ['AT THE BOTTOM', '#ffd84a', 112], ['OF THE SEA', '#ffd84a', 112]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Yap stone money (rai). Sources: Furness 1910; NPR Planet Money.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';


function stone(g, cx, cy, r) { g.save(); g.fillStyle = '#d9d2c0'; g.strokeStyle = '#231a17'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#4a3a2e'; g.beginPath(); g.arc(cx, cy, r * 0.22, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(35,26,23,0.25)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(cx, cy, r * (0.4 + i * 0.11), 0.3 * i, 0.3 * i + 1.2); g.stroke(); g.beginPath(); } g.restore(); }
function stick(g, x, y, s, col) { g.save(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 150 * s, 28 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 85 * s, 30 * s, 40 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 12 * s, y - 50 * s); g.lineTo(x - 18 * s, y); g.moveTo(x + 12 * s, y - 50 * s); g.lineTo(x + 18 * s, y); g.stroke(); g.restore(); }
function sea(g, w, h, y0) { const gr = g.createLinearGradient(0, 0, 0, y0); gr.addColorStop(0, '#9fd8f5'); gr.addColorStop(1, '#e8f6ff'); g.fillStyle = gr; g.fillRect(0, 0, w, y0); const gs = g.createLinearGradient(0, y0, 0, h); gs.addColorStop(0, '#2a9fc9'); gs.addColorStop(1, '#0d3f66'); g.fillStyle = gs; g.fillRect(0, y0, w, h - y0);
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(40 + i * 130, y0 + 8); g.quadraticCurveTo(80 + i * 130, y0 - 6, 120 + i * 130, y0 + 8); g.stroke(); } }

export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h;
    if (t < LS(1) || (t >= LS(4) && t < LS(6))) { // under the sea
      sea(g, w, h, 330); g.fillStyle = '#e8c98a'; g.beginPath(); g.ellipse(120, 340, 200, 50, 0, Math.PI, 0); g.fill();
      g.strokeStyle = '#6b4a2e'; g.lineWidth = 10; g.beginPath(); g.moveTo(110, 300); g.quadraticCurveTo(120, 200, 150, 140); g.stroke(); g.fillStyle = '#1f8a3a'; for (let i = 0; i < 5; i++) { g.save(); g.translate(150, 140); g.rotate(-1.2 + i * 0.6); g.beginPath(); g.ellipse(45, 0, 55, 14, 0, 0, 7); g.fill(); g.restore(); }
      let sy = 760; if (t >= LS(4) && t < LS(5)) { const k = easeOutCubic(clamp((t - F(LS, 4, 0.3)) / 2.0, 0, 1)); sy = lerp(300, 760, k); g.fillStyle = '#8a5a34'; g.fillRect(420, 296, 240, 30); }
      stone(g, 540, sy, 120); g.fillStyle = '#e8c98a'; g.fillRect(0, h - 70, w, 70);
      if (t < LS(1)) { T(g, 'OWNER:', 540, 520, 44, '#ffffff', 900); T(g, 'A YAP FAMILY', 540, 570, 44, '#ffd84a', 900); }
      if (t >= LS(5)) stamp(g, 'STILL COUNTS', w / 2, 140, (t - F(LS, 5, 0.55)) / 0.15, '#1f8a3a', 76, -0.05);
      return;
    }
    paper(g, w, h, '#f6efd8');
    if (t < LS(3)) { if (t < LS(2)) T(g, 'STONE MONEY', w / 2, 90, 74, '#004EBA', 900); stone(g, 300, 470, 230); stick(g, 650, 700, 1.3, '#e8a03a');
      g.strokeStyle = '#d9342b'; g.lineWidth = 6; g.beginPath(); g.moveTo(560, 240); g.lineTo(560, 700); g.stroke(); T(g, 'TALLER THAN', 640, 790, 46, '#d9342b', 900); T(g, 'A PERSON', 640, 845, 46, '#d9342b', 900);
      if (t >= LS(2)) stamp(g, 'TOO HEAVY TO MOVE', w / 2, 170, (t - LS(2)) / 0.15, '#231a17', 52, -0.04); return; }
    if (t < LS(4)) { T(g, 'WHO OWNS IT?', w / 2, 90, 74, '#004EBA', 900); stone(g, w / 2, 340, 170);
      T(g, 'BEFORE:', 80, 600, 54, '#6b4a2e', 900, 'left'); T(g, 'FAMILY A', w - 80, 600, 54, '#231a17', 900, 'right');
      if (t >= F(LS, 3, 0.4)) { T(g, 'NOW:', 80, 700, 54, '#6b4a2e', 900, 'left'); T(g, 'FAMILY B', w - 80, 700, 54, '#1f8a3a', 900, 'right'); g.strokeStyle = '#d9342b'; g.lineWidth = 8; g.beginPath(); g.moveTo(w - 360, 600); g.lineTo(w - 70, 600); g.stroke(); }
      if (t >= F(LS, 3, 0.7)) T(g, 'EVERYONE REMEMBERS', w / 2, 850, 50, '#004EBA', 900); return; }
    T(g, 'THE WHOLE ISLAND', w / 2, 120, 64, '#231a17', 900); T(g, 'AGREED', w / 2, 220, 110, '#1f8a3a', 900);
    for (let i = 0; i < 7; i++) stick(g, 110 + i * 97, 720, 0.85, ['#e8a03a', '#d9342b', '#7ED116', '#7d4fc9', '#2fb5a6', '#f5c518', '#844947'][i]);
    T(g, '✓', w / 2, 400, 160, '#1f8a3a', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'MONEY =', w / 2, 250, 96, '#f6f3e8', 900); T(g, 'TRUST', w / 2, 400, 150, '#ffd84a', 900); T(g, 'WHO OWNS WHAT?', w / 2, 530, 72, '#f6f3e8', 900); return; }
    T(g, 'WOULD YOU TAKE', w / 2, 120, 66, '#f6f3e8', 900); T(g, 'A STONE YOU', w / 2, 200, 66, '#f6f3e8', 900); T(g, "CAN'T SEE?", w / 2, 285, 76, '#ffd84a', 900);
    g.save(); g.translate(0, 0); stone(g, w / 2, 500, 120); g.restore(); T(g, 'COMMENT', w / 2, 730, 74, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 820, 74, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const fam = (f = 'happy raised smile') => [{ c: 'ya', pos: [-0.7, 0, -12.0], pose: 'point', look: 1, faces: [[0, f]] }, { c: 'yb', pos: [0.75, 0, -12.2], pose: 'hip', look: -1, faces: [[0, f]] }, { c: 'yc', pos: [0.05, 0, -11.4], pose: 'wave', look: 0, faces: [[0, 'happy raised grin']] }];
  S({ id: 's01 family + board: stone under the sea', t: 0, set: 'hall', cam: { from: [0.3, 1.5, -6.6], to: [0.2, 1.55, -7.3], look: [0, 1.5, -13.5], fov: 52 }, actors: fam() });
  S({ id: 's02 board: sunken stone, owner', t: F(LS, 0, 0.5), set: 'hall', cam: BOARD(0) });
  S({ id: 's03 board: stone taller than a person', t: LS(1), set: 'hall', trans: 'whip', cam: BOARD(-0.2) });
  S({ id: 's04 islanders shrug: too heavy', t: LS(2), set: 'hall', cam: { from: [-0.8, 1.35, -8.2], to: [-0.6, 1.35, -8.6], look: [0, 1.15, -11.8], fov: 50 },
    actors: [{ c: 'ya', pos: [-0.5, 0, -11.8], pose: 'push', look: 1, faces: [[0, 'squint worried sweat']] }, { c: 'yd', pos: [0.6, 0, -11.6], pose: 'shrug', look: -1, faces: [[0, 'dot flat line']] }] });
  S({ id: 's05 board: who owns it', t: LS(3), set: 'hall', trans: 'whip', cam: BOARD(0.2) });
  S({ id: 's06 board: the stone sinks', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 's07 islanders gasp', t: F(LS, 4, 0.8), set: 'hall', cam: { from: [0.6, 1.35, -8.3], to: [0.5, 1.35, -8.6], look: [0, 1.2, -11.8], fov: 46 }, actors: fam('wide worried o') });
  S({ id: 's08 board: still counts', t: LS(5), set: 'hall', cam: BOARD(-0.2) });
  S({ id: 's09 board: the whole island agreed', t: LS(6), set: 'hall', trans: 'dissolve', cam: BOARD(0.15) });
  S({ id: 's10 Pip: money is a record', t: LS(7), set: 'office', trans: 'dissolve', cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's11 street: see the record', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's12 office: would you take it?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
