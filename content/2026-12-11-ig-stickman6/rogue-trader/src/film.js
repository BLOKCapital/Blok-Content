import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#2a3a6a', outfit: 'suit', hair: 'tuft', hairColor: '#3a2418', bodyW: 0.95, bodyH: 1.02, seed: 91 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'SINGAPORE · 1995', counter: false, wall: '#3a4a6a', cab: '#d8c08a' },
};
export const HOOK = [['ONE TRADER.', '#ffffff', 104], ['A 233-YEAR BANK.', '#ffffff', 88], ['GONE.', '#ff5a5a', 120]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Barings Bank collapse, February 1995. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
function bank(g, cx, by, s) { g.save(); g.fillStyle = '#e8dcc0'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 230 * s, by - 300 * s); g.lineTo(cx, by - 420 * s); g.lineTo(cx + 230 * s, by - 300 * s); g.closePath(); g.fill(); g.stroke();
  g.fillRect(cx - 240 * s, by - 30 * s, 480 * s, 30 * s); g.strokeRect(cx - 240 * s, by - 30 * s, 480 * s, 30 * s); for (let i = 0; i < 5; i++) { const x = cx - 190 * s + i * 95 * s; g.fillRect(x - 18 * s, by - 300 * s, 36 * s, 270 * s); g.strokeRect(x - 18 * s, by - 300 * s, 36 * s, 270 * s); } g.restore(); }
function arrow(g, x0, y0, x1, y1, col) { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 40 * Math.cos(a - 0.5), y1 - 40 * Math.sin(a - 0.5)); g.lineTo(x1 - 40 * Math.cos(a + 0.5), y1 - 40 * Math.sin(a + 0.5)); g.closePath(); g.fill(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { bank(g, w / 2, 700, 1.2); T(g, 'FOUNDED 1762', w / 2, 760, 50, '#6b4a2e', 900); if (t >= F(LS, 0, 0.55)) stamp(g, 'COLLAPSED', w / 2, 500, (t - F(LS, 0, 0.55)) / 0.15, '#d9342b', 100, -0.1); return; }
    if (t < LS(2)) { T(g, 'NICK LEESON', w / 2, 120, 84, '#004EBA', 900); T(g, 'AGE 28', w / 2, 220, 64, '#231a17', 900); stick(g, w / 2, 700, 1.5, '#2a3a6a'); T(g, 'TRADER · SINGAPORE', w / 2, 820, 50, '#6b4a2e', 900); return; }
    if (t < LS(3)) { T(g, 'SECRET ACCOUNT', w / 2, 150, 70, '#231a17', 900); T(g, '88888', w / 2, 400, 190, '#004EBA', 900); if (t >= F(LS, 2, 0.3)) stamp(g, 'HIDDEN LOSSES', w / 2, 650, (t - F(LS, 2, 0.3)) / 0.15, '#d9342b', 80, -0.06); return; }
    if (t < LS(4)) { T(g, 'ON PAPER:', w / 2, 130, 70, '#231a17', 900); T(g, 'STAR TRADER', w / 2, 240, 90, '#1f8a3a', 900); T(g, 'LONDON', 170, 520, 54, '#231a17', 900); T(g, 'LEESON', 630, 520, 54, '#231a17', 900);
      const k = clamp((t - F(LS, 3, 0.4)) / 0.6, 0, 1); if (k > 0) { arrow(g, 260, 600, lerp(260, 560, k), 600, '#1f8a3a'); T(g, 'MORE MONEY', w / 2, 690, 54, '#1f8a3a', 900); } return; }
    if (t < LS(5)) { T(g, 'JAN 1995', w / 2, 120, 70, '#231a17', 900); T(g, 'EARTHQUAKE', w / 2, 220, 84, '#d9342b', 900); T(g, 'IN JAPAN', w / 2, 310, 70, '#231a17', 900);
      const k = clamp((t - F(LS, 4, 0.35)) / 0.5, 0, 1); g.strokeStyle = '#d9342b'; g.lineWidth = 12; g.beginPath(); const P = [[120, 450], [220, 430], [300, 500], [380, 480], [470, 600], [560, 640], [680, 800]]; const n = 1 + Math.floor(k * (P.length - 1)); P.slice(0, n).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); if (k >= 1) T(g, 'MARKET FELL', w / 2, 870, 54, '#d9342b', 900); return; }
    if (t < LS(6)) { T(g, 'LOSSES', w / 2, 160, 90, '#231a17', 900); stamp(g, '$1.4 BILLION', w / 2, 400, (t - LS(5)) / 0.15, '#d9342b', 96, -0.05); if (t >= F(LS, 5, 0.5)) { T(g, 'MORE THAN THE', w / 2, 640, 60, '#231a17', 900); T(g, "BANK'S CAPITAL", w / 2, 720, 60, '#231a17', 900); } return; }
    bank(g, w / 2, 470, 0.75); g.strokeStyle = '#d9342b'; g.lineWidth = 16; g.beginPath(); g.moveTo(200, 150); g.lineTo(600, 480); g.moveTo(600, 150); g.lineTo(200, 480); g.stroke();
    T(g, 'SOLD FOR', w / 2, 590, 60, '#231a17', 900); T(g, 'ALMOST NOTHING', w / 2, 660, 62, '#231a17', 900); if (t >= F(LS, 6, 0.5)) stamp(g, 'LEESON: PRISON', w / 2, 810, (t - F(LS, 6, 0.5)) / 0.15, '#004EBA', 62, -0.04);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, "WARNING SIGNS", w / 2, 200, 80, '#f6f3e8', 900); T(g, "NOBODY CHECKED", w / 2, 310, 72, '#ffd84a', 900); T(g, "KNOW WHERE", w / 2, 520, 86, '#7ED116', 900); T(g, "YOUR MONEY IS", w / 2, 630, 86, '#7ED116', 900); return; }
    T(g, "WOULD YOU HAVE", w / 2, 180, 80, '#f6f3e8', 900); T(g, "CAUGHT HIM?", w / 2, 300, 96, '#ffd84a', 900); T(g, "COMMENT", w / 2, 600, 90, '#7ED116', 900); T(g, "YES OR NO", w / 2, 720, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const OPEN = { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 };
  S({ id: 'Leeson', t: 0, set: 'hall', cam: OPEN, actors: [N('hip', 'happy raised grin')] });
  S({ id: 'board: bank collapsed', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: Leeson 28', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 'Leeson hides losses', t: LS(2), set: 'hall', trans: 'whip', cam: RC, actors: [N('holdUp', 'squint worried frown', 'papers')] });
  S({ id: 'board: 88888', t: F(LS, 2, 0.25), set: 'hall', cam: BOARD(0) });
  S({ id: 'board: star trader', t: LS(3), set: 'hall', cam: BOARD(-0.15) });
  S({ id: 'board: earthquake', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(0.1) });
  S({ id: 'board: $1.4B', t: LS(5), set: 'hall', cam: BOARD(0) });
  S({ id: 'Leeson shocked', t: LS(6), set: 'hall', trans: 'whip', cam: RC, actors: [N('facepalm', 'squint worried frown sweat')] });
  S({ id: 'board: sold, prison', t: F(LS, 6, 0.3), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'Pip takeaway', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
