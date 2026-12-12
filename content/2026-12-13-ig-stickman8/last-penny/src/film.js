import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#c25b4a', outfit: 'hoodie', hair: 'bun', hairColor: '#2a1a10', bodyW: 0.95, bodyH: 1.0, seed: 141 },
};
export const EMPH = [];
export const SETCFG = {
  street: { type: 'street' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#5a7fa8', awning: '#ffd84a', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#e9dcc4', wall2: '#d8c6a4', rug: '#c8733a', chair: 0xc8733a, screen: false, noChair: true, floor: '#6a4a30' },
};
export const HOOK = [["AMERICA'S", '#ffffff', 96], ['LAST PENNY.', '#ffffff', 104], ['3.69¢ TO MAKE.', '#ffd84a', 100]];
export const FOOT = [{ l0: 4, l1: 4, text: 'US Mint, Nov 12, 2025. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
function stick(g, x, y, s, col) { g.save(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 150 * s, 28 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 85 * s, 30 * s, 40 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 12 * s, y - 50 * s); g.lineTo(x - 18 * s, y); g.moveTo(x + 12 * s, y - 50 * s); g.lineTo(x + 18 * s, y); g.stroke(); g.restore(); }
function penny(g, x, y, r, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#c8733a'; g.strokeStyle = '#f6f3e8'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#e8a06a'; g.beginPath(); g.arc(-r * 0.15, -r * 0.15, r * 0.62, 0, 7); g.fill(); g.strokeStyle = '#7a3e1a'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, r * 0.86, 0, 7); g.stroke();
  T(g, '1¢', 0, r * 0.05, r * 0.8, '#7a3e1a', 900); g.restore(); }
const CH = '#f6f3e8', YL = '#ffd84a', GR = '#7ED116', RD = '#ff6b5e';
export const DRAW = {
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(1)) { const k = clamp((t - F(LS, 0, 0.45)) / 0.4, 0, 1); penny(g, w / 2, 440, lerp(60, 170, easeOutBack(k))); T(g, 'THE LAST ONE', w / 2, 650, 66, CH, 900); stamp(g, 'NOV 2025', w / 2, 860, (t - F(LS, 0, 0.7)) / 0.15, RD, 60, -0.05); return; }
    if (t < LS(2)) { T(g, 'COST TO MAKE', w / 2, 120, 64, CH, 900); T(g, 'ONE PENNY', w / 2, 195, 64, YL, 900);
      const k = clamp((t - F(LS, 1, 0.45)) / 0.4, 0, 1); const base = 820; g.fillStyle = '#7DD2FD'; g.fillRect(150, base - 210, 180, 210); g.fillStyle = RD; const hh = lerp(210, 470, easeOutCubic(k)); g.fillRect(430, base - hh, 180, hh);
      g.strokeStyle = CH; g.lineWidth = 6; g.beginPath(); g.moveTo(100, base); g.lineTo(660, base); g.stroke();
      T(g, '1.42¢', 240, base - 250, 58, CH, 900); if (k > 0.05) T(g, '3.69¢', 520, base - hh - 40, 66, YL, 900); T(g, '2014', 240, base + 55, 46, CH, 800); T(g, '2024', 520, base + 55, 46, CH, 800); return; }
    if (t < LS(3)) { penny(g, w / 2, 300, 150); T(g, 'WORTH 1¢', w / 2, 540, 70, CH, 900); T(g, 'COSTS 3.69¢', w / 2, 630, 70, YL, 900); stamp(g, 'LOSES MONEY', w / 2, 850, (t - F(LS, 2, 0.45)) / 0.15, RD, 70, -0.05); return; }
    if (t < LS(4)) { T(g, 'MADE FOR', w / 2, 200, 70, CH, 900); T(g, '232', w / 2, 400, 230, YL, 900); T(g, 'YEARS', w / 2, 560, 90, CH, 900); stamp(g, 'STOPPED', w / 2, 860, (t - F(LS, 3, 0.45)) / 0.15, RD, 100, -0.06); return; }
    if (t < LS(5)) { penny(g, w / 2, 280, 140); T(g, 'STILL', w / 2, 500, 80, CH, 900); T(g, 'REAL MONEY', w / 2, 600, 84, GR, 900); return; }
    if (t < LS(7)) { T(g, 'TINY COSTS', w / 2, 200, 84, CH, 900); T(g, 'HIDE IN', w / 2, 310, 84, CH, 900); T(g, 'PLAIN SIGHT', w / 2, 420, 84, YL, 900); T(g, 'KNOW WHAT', w / 2, 620, 76, GR, 900); T(g, 'YOU PAY', w / 2, 720, 76, GR, 900); return; }
    T(g, 'WOULD YOU', w / 2, 170, 84, CH, 900); T(g, 'PICK UP', w / 2, 280, 96, YL, 900); T(g, 'A PENNY?', w / 2, 390, 96, YL, 900); penny(g, w / 2, 560, 80, -0.2); T(g, 'COMMENT', w / 2, 720, 80, GR, 900); T(g, 'YES OR NO', w / 2, 820, 80, GR, 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const OB = (x = 0) => ({ from: [2.2 + x, 2.0, 0.4], to: [2.3 + x * 0.5, 2.05, 0.1], look: [2.35, 2.15, -2.5], fov: 46 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const R = (pose, face, prop, pos = [-2.0, 0, -0.5]) => ({ c: 'ron', pos, pose, prop, look: 1, faces: [[0, face]] });
  const SC = { from: [-1.35, 1.0, 1.6], to: [-1.55, 1.0, 1.3], look: [-2.0, 0.85, -0.5], fov: 44 };
  S({ id: 'street: holds up the penny', t: 0, set: 'street', cam: { from: [-0.9, 1.15, 2.2], to: [-1.3, 1.1, 1.6], look: [-2.0, 0.95, -0.5], fov: 48 }, actors: [R('holdUp', 'shock', 'coin')] });
  S({ id: 'board: last penny', t: F(LS, 0, 0.45), set: 'office', trans: 'whip', cam: OB(0) });
  S({ id: 'board: cost chart', t: LS(1), set: 'office', trans: 'whip', cam: OB(0.12) });
  S({ id: 'street: squint at coin', t: LS(2), set: 'street', trans: 'whip', cam: SC, actors: [R('hold', 'squint worried frown sweat', 'coin')] });
  S({ id: 'board: loses money', t: F(LS, 2, 0.35), set: 'office', cam: OB(-0.1) });
  S({ id: 'board: 232 years', t: LS(3), set: 'office', trans: 'flash', cam: OB(0) });
  S({ id: 'street: shrug', t: LS(4), set: 'street', trans: 'dissolve', cam: SC, actors: [R('shrug', 'happy raised smile', 'coin')] });
  S({ id: 'board: still money', t: F(LS, 4, 0.4), set: 'office', cam: OB(0.1) });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) {}
export const RIM = {};
