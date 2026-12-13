import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#4a3a5a', outfit: 'suit', hair: 'buzz', hairColor: '#2a1a10', bodyW: 1.0, bodyH: 1.0, seed: 161 },
  buy: { color: '#8a6a3a', outfit: 'suit', hair: 'tuft', hairColor: '#3a2418', bodyW: 1.05, bodyH: 0.95, seed: 171 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#a8664a', awning: '#7ED116', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#efe0c8', wall2: '#dcc7a4', rug: '#7a3a2a', chair: 0x7a3a2a, screen: false, noChair: true, floor: '#5a3e28' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'HOTEL SUITE · 1920s', counter: false, piles: false, wall: '#7a3a34', cab: '#c9a26a' },
};
export const HOOK = [['A BOX THAT', '#ffffff', 96], ['PRINTS $100', '#ffffff', 104], ['BILLS?', '#ffd84a', 116]];
export const FOOT = [{ l0: 1, l1: 3, text: 'Victor Lustig, 1920s-1935. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const INK = '#231a17', RD = '#d9342b', GN = '#1f8a3a', BL = '#004EBA';
function bill(g, x, y, s, rot = 0, blank = false) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = blank ? '#ffffff' : '#cfe3c0'; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-110 * s, -48 * s, 220 * s, 96 * s); g.strokeRect(-110 * s, -48 * s, 220 * s, 96 * s);
  if (!blank) { g.strokeStyle = '#3f7a3a'; g.strokeRect(-98 * s, -38 * s, 196 * s, 76 * s); T(g, '$100', 0, 3 * s, 46 * s, '#2f6a2a', 900); } g.restore(); }
function box(g, x, y, s, xray = false) { g.save(); g.translate(x, y); g.fillStyle = '#8a5a34'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-180 * s, -110 * s, 360 * s, 220 * s); g.strokeRect(-180 * s, -110 * s, 360 * s, 220 * s);
  g.fillStyle = '#231a17'; g.fillRect(-120 * s, -90 * s, 240 * s, 14 * s); for (const dx of [-90, 0, 90]) { g.fillStyle = '#d2a843'; g.beginPath(); g.arc(dx * s, 30 * s, 26 * s, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(dx * s, 30 * s); g.lineTo(dx * s + 14 * s, 14 * s); g.stroke(); }
  if (xray) { g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(-170 * s, -100 * s, 340 * s, 200 * s); bill(g, -50 * s, -20 * s, 0.55 * s, -0.1); bill(g, 50 * s, 10 * s, 0.55 * s, 0.08); g.strokeStyle = RD; g.lineWidth = 6; g.setLineDash([14, 10]); g.strokeRect(-170 * s, -100 * s, 340 * s, 200 * s); g.setLineDash([]); }
  g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h);
    if (t < LS(1)) { box(g, w / 2, 520, 1.3); stamp(g, '$100 COPIER?', w / 2, 730, (t - F(LS, 0, 0.5)) / 0.15, GN, 70, -0.05); return; }
    if (t < LS(2)) { const k = clamp((t - F(LS, 1, 0.1)) / 0.35, 0, 1); box(g, w / 2, 500, 1.2); bill(g, w / 2, lerp(200, 380, k), 0.9, 0); g.globalAlpha = 1;
      if (t >= F(LS, 1, 0.55)) { T(g, 'WAIT', w / 2, 700, 70, INK, 900); stamp(g, '6 HOURS', w / 2, 790, (t - F(LS, 1, 0.6)) / 0.15, BL, 70, -0.04); } return; }
    if (t < LS(3)) { box(g, w / 2, 300, 1.0); const k = clamp((t - F(LS, 2, 0.1)) / 0.4, 0, 1); bill(g, w / 2 - 120, lerp(330, 560, k), 0.9, -0.12); bill(g, w / 2 + 120, lerp(330, 580, k), 0.9, 0.1); if (k >= 1) T(g, '2 BILLS!', w / 2, 730, 90, GN, 900); return; }
    if (t < LS(4)) { T(g, 'THE TRICK', w / 2, 140, 84, INK, 900); box(g, w / 2, 420, 1.3, t >= F(LS, 3, 0.25)); stamp(g, 'PRE-LOADED', w / 2, 690, (t - F(LS, 3, 0.45)) / 0.15, RD, 76, -0.05); return; }
    T(g, 'LATER:', w / 2, 140, 70, INK, 900); bill(g, w / 2, 300, 1.1, -0.05, true); T(g, 'BLANK PAPER', w / 2, 420, 60, '#6b4a2e', 900);
    stamp(g, 'ARRESTED 1935', w / 2, 600, (t - F(LS, 4, 0.45)) / 0.15, RD, 66, -0.05); if (t >= F(LS, 4, 0.7)) T(g, 'ALCATRAZ', w / 2, 730, 70, INK, 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(7)) { T(g, "CAN'T SEE", w / 2, 200, 84, '#f6f3e8', 900); T(g, 'HOW IT WORKS?', w / 2, 310, 76, '#ffd84a', 900); T(g, 'ASK BEFORE', w / 2, 540, 80, '#7ED116', 900); T(g, 'YOU PAY', w / 2, 650, 80, '#7ED116', 900); return; }
    T(g, 'WOULD YOU', w / 2, 170, 84, '#f6f3e8', 900); T(g, 'HAVE BOUGHT', w / 2, 280, 84, '#ffd84a', 900); T(g, 'THE BOX?', w / 2, 390, 96, '#ffd84a', 900); T(g, 'COMMENT', w / 2, 640, 86, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 750, 86, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const B = (pose, face, prop) => ({ c: 'buy', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  S({ id: 'con man shows a $100', t: 0, set: 'hall', cam: { from: [0.6, 1.4, -6.6], to: [0.3, 1.35, -7.9], look: [-0.3, 1.15, -11.6], fov: 48 }, actors: [N('holdUp', 'smug raised smirk sparkle', 'bill100')] });
  S({ id: 'board: the box', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: bill in, 6 hours', t: LS(1), set: 'hall', trans: 'whip', cam: BOARD(0.12) });
  S({ id: 'board: two bills', t: LS(2), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 'buyer amazed', t: F(LS, 2, 0.6), set: 'hall', trans: 'whip', cam: RC, actors: [B('holdUp', 'happy raised grin', 'bill100')] });
  S({ id: 'board: pre-loaded', t: LS(3), set: 'hall', trans: 'whip', cam: BOARD(-0.12) });
  S({ id: 'con man waves bye', t: LS(4), set: 'hall', trans: 'dissolve', cam: RC, actors: [N('wave', 'smug raised smirk sparkle')] });
  S({ id: 'board: blank, Alcatraz', t: F(LS, 4, 0.3), set: 'hall', cam: BOARD(0.1) });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) {}
export const RIM = {};
