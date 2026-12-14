import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#b84a3a', outfit: 'hoodie', hair: 'beanie', hairColor: '#3a2418', bodyW: 1.1, bodyH: 1.0, seed: 201 },
  clerk: { color: '#5a7a9a', outfit: 'uniform', hair: 'bun', hairColor: '#2a1a10', bodyW: 0.95, bodyH: 0.95, seed: 211 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#6a8a5a', awning: '#ffd84a', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#e6e0d0', wall2: '#cfc6b0', rug: '#c8733a', chair: 0xc8733a, screen: false, noChair: true, floor: '#5a4430' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'PLEASE TAKE A NUMBER', counter: true, counterText: 'PAYMENTS', counterZ: -11.5, piles: true, wall: '#7a8c8a', cab: '#a8b4bc' },
};
export const HOOK = [['$2,987', '#ffffff', 110], ['PAID IN', '#ffffff', 96], ['PENNIES.', '#ffd84a', 116]];
export const FOOT = [{ l0: 1, l1: 3, text: 'Lebanon, Virginia, January 2017. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const INK = '#231a17', RD = '#d9342b', GN = '#1f8a3a', BL = '#004EBA', CU = '#c8733a';
function coin(g, x, y, r) { g.fillStyle = CU; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8a06a'; g.beginPath(); g.arc(x - r * 0.2, y - r * 0.2, r * 0.55, 0, 7); g.fill(); }
function pile(g, cx, cy, n, seed = 1) { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 1; coin(g, cx + Math.cos(a) * d * 120, cy - Math.abs(Math.sin(a)) * d * 70 + (1 - d) * -30, 18); } }
function barrow(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#4a6a8a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-90, -40); g.lineTo(80, -40); g.lineTo(50, 30); g.lineTo(-60, 30); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#231a17'; g.beginPath(); g.arc(60, 48, 20, 0, 7); g.fill(); g.beginPath(); g.moveTo(-60, 30); g.lineTo(-120, 50); g.moveTo(-90, -40); g.lineTo(-140, -10); g.stroke(); pile(g, 0, -40, 14, Math.round(x)); g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h);
    if (t < LS(1)) { pile(g, w / 2, 620, 60, 7); stamp(g, '~300,000 PENNIES', w / 2, 730, (t - F(LS, 0, 0.5)) / 0.15, CU, 56, -0.05); return; }
    if (t < LS(2)) { T(g, '5 WHEELBARROWS', w / 2, 140, 64, INK, 900); for (let i = 0; i < 5; i++) { if (t >= F(LS, 1, 0.1 + i * 0.1)) barrow(g, 170 + (i % 3) * 230 + (i > 2 ? 115 : 0), 330 + (i > 2 ? 210 : 0), 0.9); } if (t >= F(LS, 1, 0.65)) stamp(g, '1,600 LB', w / 2, 720, (t - F(LS, 1, 0.65)) / 0.15, RD, 80, -0.05); return; }
    if (t < LS(3)) { T(g, 'EVERY ROLL', w / 2, 160, 76, INK, 900); T(g, 'BROKEN OPEN', w / 2, 250, 76, RD, 900); pile(g, w / 2, 560, 80, 3); return; }
    if (t < LS(4)) { T(g, 'HOURS OF', w / 2, 170, 66, INK, 900); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, 440, 150, 0, 7); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, 440); g.lineTo(w / 2, 330); g.moveTo(w / 2, 440); g.lineTo(w / 2 + 40, 375); g.stroke(); stamp(g, 'BY HAND', w / 2, 690, (t - F(LS, 3, 0.4)) / 0.15, BL, 80, -0.05); return; }
    T(g, 'LEGAL TENDER', w / 2, 160, 72, GN, 900); T(g, 'FOR TAXES + DEBTS', w / 2, 240, 52, INK, 900); coin(g, w / 2, 400, 80);
    if (t >= F(LS, 4, 0.5)) { T(g, 'BUT STORES', w / 2, 560, 64, INK, 900); stamp(g, 'CAN SAY NO', w / 2, 680, (t - F(LS, 4, 0.55)) / 0.15, RD, 70, -0.05); }
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(7)) { T(g, 'MONEY IS ONLY', w / 2, 200, 76, '#f6f3e8', 900); T(g, 'AS USEFUL AS', w / 2, 300, 76, '#f6f3e8', 900); T(g, 'HOW EASILY', w / 2, 420, 80, '#ffd84a', 900); T(g, 'YOU CAN USE IT', w / 2, 520, 72, '#ffd84a', 900); return; }
    T(g, 'SHOULD STORES', w / 2, 170, 76, '#f6f3e8', 900); T(g, 'HAVE TO', w / 2, 280, 90, '#ffd84a', 900); T(g, 'TAKE CASH?', w / 2, 390, 90, '#ffd84a', 900); T(g, 'COMMENT', w / 2, 640, 86, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 750, 86, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const CU2 = { from: [0.9, 1.3, -7.6], to: [0.7, 1.3, -8.2], look: [0.0, 1.0, -11.2], fov: 50 };
  const MAN = (pose, face, prop) => ({ c: 'ron', pos: [0.45, 0, -9.9], pose, prop, look: -1, faces: [[0, face]] });
  const CLK = (pose, face) => ({ c: 'clerk', pos: [-0.35, 0, -12.1], pose, look: 1, faces: [[0, face]] });
  S({ id: 'man at DMV counter, penny piles', t: 0, set: 'hall', cam: { from: [1.2, 1.3, -6.2], to: [1.0, 1.3, -7.0], look: [0.0, 1.0, -11.0], fov: 52 }, actors: [MAN('holdUp', 'smug raised smirk sparkle', 'coin')] });
  S({ id: 'board: penny pile', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: wheelbarrows', t: LS(1), set: 'hall', trans: 'whip', cam: BOARD(0.12) });
  S({ id: 'man grins at counter', t: LS(2), set: 'hall', trans: 'whip', cam: CU2, actors: [MAN('hip', 'happy raised grin')] });
  S({ id: 'board: rolls broken', t: F(LS, 2, 0.4), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'board: hours by hand', t: LS(3), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 'board: legal tender', t: LS(4), set: 'hall', trans: 'whip', cam: BOARD(0.1) });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
let tinted = false;
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles && !tinted) { G.userData.piles.traverse((o) => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.set(0xc8733a); } }); tinted = true; } }
export const RIM = {};
