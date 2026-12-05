// R6 "What a $100 bill costs to print" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  st1: { color: '#f28a2e', outfit: 'hoodie', hair: 'beanie', hatColor: '#004EBA', bodyW: 1.0, bodyH: 1.0, seed: 9 },
  st2: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 7 },
  prn: { color: '#3c5a7a', outfit: 'suit', tie: '#7ED116', hair: 'bald', hairColor: '#6b6b6b', glasses: true, mustache: true, bodyW: 1.05, bodyH: 1.1, seed: 13 },
};
export const EMPH = [[0, 7], [1, 1], [1, 5], [2, 1], [3, 6], [5, 9], [6, 11], [9, 3]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#dcd0f0', wall2: '#c8b9e6', rug: '#7ED116', chair: 0x7d4fc9, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'THE MONEY PRINTING ROOM', counter: false, wall: '#3f6a5a', cab: '#9ccc7a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#7a6ab0', awning: '#7ED116', chalk: [['SEE THE', 110], ['RECORD', 160, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['WHAT DOES A $100', '#ffffff', 96], ['BILL COST', '#ffd84a', 124], ['TO PRINT?', '#ffd84a', 124]];
export const FOOT = [{ l0: 2, l1: 4, text: 'Source: Federal Reserve, 2025 cost per note ($100: 11.3¢, $1: 4.1¢)' }, { l0: 4, l1: 5, text: 'Source: uscurrency.gov' }, { l0: 6, l1: 7, text: 'Source: Federal Reserve H.6 (currency vs M2), Dec 2025' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';


function hundred(g, cx, cy, sc, k = 1) { g.save(); g.translate(cx, cy); g.scale(sc, sc);
  g.fillStyle = '#d7e6cf'; g.strokeStyle = '#231a17'; g.lineWidth = 8; g.beginPath(); g.roundRect(-310, -135, 620, 270, 18); g.fill(); g.stroke();
  g.strokeStyle = '#6f8f66'; g.lineWidth = 5; g.strokeRect(-280, -110, 560, 220);
  g.fillStyle = '#b9cdb0'; g.beginPath(); g.ellipse(-60, 0, 85, 100, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6f8f66'; g.beginPath(); g.arc(-60, -15, 36, 0, 7); g.fill(); g.fillRect(-100, 22, 80, 55);
  g.fillStyle = '#2a6fd6'; g.fillRect(40, -135, 26, 270);
  T(g, '100', -220, -70, 64, '#3f5a3a', 900); T(g, '100', 200, 80, 80, k > 0.5 ? '#2f8a4a' : '#b0703a', 900);
  g.globalAlpha = 0.35; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(200, -40, 45, 55, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.restore(); }

export const DRAW = {
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t >= LS(9)) { T(g, 'YOUR GUESS?', w / 2, 150, 84, '#ffd84a', 900); hundred(g, w / 2, 420, 0.95); T(g, 'COMMENT', w / 2, 700, 80, '#7ED116', 900); T(g, 'YOUR NUMBER', w / 2, 800, 72, '#7ED116', 900); return; }
    T(g, 'COST TO PRINT', w / 2, 120, 72, '#f6f3e8', 900); T(g, 'ONE $100 BILL?', w / 2, 210, 72, '#ffd84a', 900);
    T(g, '$1.00', w / 2, 420, 110, '#f6f3e8', 900); T(g, '25¢', w / 2, 640, 110, '#f6f3e8', 900);
    if (t >= LS(1)) { g.strokeStyle = '#ff5a5a'; g.lineWidth = 16; const k1 = clamp((t - LS(1)) / 0.3, 0, 1); g.beginPath(); g.moveTo(200, 420); g.lineTo(200 + 360 * k1, 420); g.stroke();
      const k2 = clamp((t - F(LS, 1, 0.5)) / 0.3, 0, 1); if (k2 > 0) { g.beginPath(); g.moveTo(250, 640); g.lineTo(250 + 260 * k2, 640); g.stroke(); } }
    else T(g, '?', w / 2, 850, 110, '#7DD2FD', 900);
  },
  'office.screen': (g, t, shot, { LS }) => {
    g.fillStyle = '#0e2346'; g.fillRect(0, 0, 768, 480); g.fillStyle = '#004EBA'; g.fillRect(0, 0, 768, 80); T(g, "PIP'S FUND STATEMENT", 384, 42, 40, '#fff', 900);
    T(g, 'VALUE', 384, 160, 44, '#7DD2FD', 800); T(g, '$1,240.18', 384, 250, 96, '#f6f3e8', 900);
    T(g, 'HOLDINGS: SEE REPORT', 384, 350, 40, '#ffd84a', 800); T(g, 'UPDATED: NOW AND THEN', 384, 420, 36, '#ff9a6a', 800);
  },
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#eef3f6');
    if (t < LS(4)) {
      hundred(g, w / 2, 220, 0.95); T(g, 'COSTS', w / 2, 430, 64, '#6b4a2e', 900);
      const k = clamp((t - LS(2)) / 0.25, 0, 1); g.save(); g.globalAlpha = k; T(g, '~11¢', w / 2, 570, 190, '#d9342b', 900); g.restore();
      if (t >= LS(3)) { T(g, '$1 BILL: ~4¢', w / 2, 790, 74, '#004EBA', 900); }
    } else if (t < LS(5)) {
      hundred(g, w / 2, 220, 0.95, (t - LS(4)) / 2.5); const items = [['3D BLUE RIBBON', '#2a6fd6'], ['COLOR-SHIFTING INK', '#b0703a'], ['HIDDEN PORTRAIT', '#3f5a3a']];
      const n = Math.min(3, 1 + Math.floor((t - F(LS, 4, 0.35)) / 0.9)); items.forEach(([s, c], i) => { if (t >= F(LS, 4, 0.35) && i < n) T(g, '✓ ' + s, w / 2, 470 + i * 120, 60, c, 900); });
    } else if (t < LS(6)) {
      hundred(g, w / 2, 220, 0.95); T(g, 'WORTH $100', w / 2, 460, 80, '#231a17', 900); T(g, 'BECAUSE OF', w / 2, 560, 60, '#6b4a2e', 900);
      stamp(g, 'TRUST', w / 2, 730, (t - F(LS, 5, 0.6)) / 0.15, '#1f8a3a', 120, -0.06);
    } else {
      T(g, "AMERICA'S MONEY", w / 2, 100, 64, '#231a17', 900);
      const x0 = 120, y0 = 200, bw = w - 240, bh = 560; const k = easeOutCubic(clamp((t - LS(6)) / 1.2, 0, 1));
      g.fillStyle = '#1f8a3a'; g.fillRect(x0, y0, bw, bh * 0.9 * k); g.fillStyle = '#9ccc7a'; g.fillRect(x0, y0 + bh * 0.9 * k, bw, bh * 0.1 * k);
      g.strokeStyle = '#231a17'; g.lineWidth = 6; g.strokeRect(x0, y0, bw, bh);
      if (k > 0.6) { T(g, '~90%', w / 2, y0 + bh * 0.38, 120, '#f6f3e8', 900); T(g, 'BANK BALANCES', w / 2, y0 + bh * 0.58, 52, '#f6f3e8', 900); T(g, '~10% CASH', w / 2, y0 + bh * 0.95, 44, '#231a17', 900); }
    }
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OB = { from: [2.2, 2.0, 0.4], to: [2.3, 2.05, 0.1], look: [2.35, 2.15, -2.5], fov: 46 };
  S({ id: 's01 Pip holds a $100, board asks', t: 0, set: 'office',
    cam: { from: [1.1, 1.45, 2.3], to: [1.3, 1.45, 1.9], look: [1.9, 1.5, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.45, 0, -0.9], pose: 'holdUp', prop: 'bill100', look: 1, faces: [[0, 'wide raised o']] }] });
  S({ id: 's02 board: guess', t: F(LS, 0, 0.55), set: 'office', cam: OB });
  S({ id: 's03 board: not a dollar, not a quarter', t: LS(1), set: 'office', cam: { ...OB, from: [2.1, 2.0, 0.2] } });
  S({ id: 's04 printing room reveal: 11 cents', t: LS(2), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 's05 printer smug', t: F(LS, 2, 0.6), set: 'hall',
    cam: { from: [0.5, 1.35, -6.3], to: [0.4, 1.35, -6.6], look: [0.1, 1.15, -8.6], fov: 46 },
    actors: [{ c: 'prn', pos: [0.1, 0, -8.6], pose: 'hold', prop: 'bill100', look: 0, faces: [[0, 'smug raised smirk sparkle']] }] });
  S({ id: 's06 board: $1 = 4 cents', t: LS(3), set: 'hall', cam: BOARD(0.25) });
  S({ id: 's07 board: security features', t: LS(4), set: 'hall', cam: BOARD(-0.25) });
  S({ id: 's08 board: worth = trust', t: LS(5), set: 'hall', trans: 'whip', cam: BOARD(0.1) });
  S({ id: 's09 crowd nods', t: F(LS, 5, 0.55), set: 'hall',
    cam: { from: [-0.9, 1.4, -5.2], to: [-0.7, 1.4, -5.6], look: [0, 1.1, -8.8], fov: 50 },
    actors: [{ c: 'st1', pos: [-0.9, 0, -8.6], pose: 'hold', prop: 'bill100', look: 1, faces: [[0, 'happy raised smile']] }, { c: 'aud', pos: [0.9, 0, -8.9], pose: 'hip', look: -1, faces: [[0, 'happy flat smile']] }, { c: 'pip', pos: [0, 0, -7.9], pose: 'pointUp', look: 0, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's10 board: 90% is bank balances', t: LS(6), set: 'hall', trans: 'dissolve', cam: BOARD(0) });
  S({ id: 's11 Pip looks at his statement', t: LS(7), set: 'office', trans: 'dissolve',
    cam: { from: [-0.9, 1.3, 1.1], to: [-0.75, 1.3, 0.85], look: [-0.1, 1.05, -1.0], fov: 52 },
    actors: [{ c: 'pip', pos: [-0.5, 0, -0.75], pose: 'hip', look: 1, faces: [[0, 'squint raised line']] }] });
  S({ id: 's12 screen: statement', t: F(LS, 7, 0.45), set: 'office',
    cam: { from: [0.3, 1.18, -0.6], to: [0.27, 1.12, -0.82], look: [0.25, 1.0, -1.55], fov: 44 } });
  S({ id: 's13 street: see the record', t: LS(8), set: 'street2', trans: 'dissolve',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's14 office: comment your guess', t: LS(9), set: 'office', iris: true, trans: 'dissolve',
    cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
