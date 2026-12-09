// R13 "Newton lost a fortune on one stock" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#6a2a4a', outfit: 'suit', hair: 'bun', hairColor: '#e8e4dc', bodyW: 1.0, bodyH: 1.05, seed: 81 },
  f1: { color: '#231a17', outfit: 'suit', hair: 'tuft', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.0, seed: 83 },
  f2: { color: '#f28a2e', outfit: 'suit', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.1, bodyH: 1.0, seed: 85 },
};
export const EMPH = [];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'LONDON · 1720', counter: false, wall: '#6a3a3a', cab: '#d8c08a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['ISAAC NEWTON', '#ffffff', 96], ['LOST A THIRD', '#ffffff', 96], ['OF HIS WEALTH.', '#ff5a5a', 96]];
export const FOOT = [{ l0: 1, l1: 7, text: 'South Sea Company, 1720. Price path simplified. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
const PTS = [[0, 0.08], [0.12, 0.14], [0.22, 0.24], [0.3, 0.33], [0.38, 0.5], [0.46, 0.8], [0.53, 1.0], [0.58, 0.93], [0.64, 0.7], [0.72, 0.35], [0.82, 0.18], [1, 0.14]];
const CX = (x) => 90 + x * 620, CY = (y) => 820 - y * 520;
function yAt(x) { for (let i = 1; i < PTS.length; i++) if (x <= PTS[i][0]) { const [a, b] = [PTS[i - 1], PTS[i]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return PTS[PTS.length - 1][1]; }
function chart(g, upto, col = '#004EBA') { g.strokeStyle = '#231a17'; g.lineWidth = 5; g.beginPath(); g.moveTo(CX(0), CY(1.08)); g.lineTo(CX(0), CY(0)); g.lineTo(CX(1), CY(0)); g.stroke();
  T(g, '1720', CX(0.5), CY(0) + 44, 40, '#6b4a2e', 900); g.strokeStyle = col; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath();
  for (let x = 0; x <= upto + 1e-6; x += 0.01) { const px = CX(x), py = CY(yAt(x)); if (x === 0) g.moveTo(px, py); else g.lineTo(px, py); } g.stroke(); }
function mark(g, x, label, col, dy = -70) { const px = CX(x), py = CY(yAt(x)); g.fillStyle = col; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.beginPath(); g.arc(px, py, 16, 0, 7); g.fill(); g.stroke(); T(g, label, px, py + dy, 40, col, 900); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { stick(g, w / 2, 670, 1.5, '#6a2a4a');
      if (t >= F(LS, 0, 0.55)) stamp(g, '-1/3 OF HIS WEALTH', w / 2, 790, (t - F(LS, 0, 0.55)) / 0.15, '#d9342b', 60, -0.05); return; }
    if (t < LS(2)) { T(g, 'SOUTH SEA', w / 2, 120, 90, '#004EBA', 900); T(g, 'COMPANY', w / 2, 220, 90, '#004EBA', 900); for (let i = 0; i < 5; i++) stick(g, 160 + i * 120, 760, 0.95, ['#231a17', '#f28a2e', '#5a7a9a', '#844947', '#2fb5a6'][i]); T(g, 'A BUYING FRENZY', w / 2, 860, 46, '#d9342b', 900); return; }
    T(g, 'SOUTH SEA STOCK', w / 2, 100, 64, '#231a17', 900);
    if (t < LS(3)) { const k = clamp((t - LS(2)) / (F(LS, 2, 0.7) - LS(2)), 0, 1); chart(g, 0.3 * k); mark(g, 0.08, 'OWNED', '#1f8a3a'); if (t >= F(LS, 2, 0.6)) { mark(g, 0.3, 'SELL', '#004EBA', -80); T(g, '+ PROFIT', CX(0.3) + 40, CY(yAt(0.3)) - 150, 50, '#1f8a3a', 900); } return; }
    if (t < LS(4)) { const k = clamp((t - LS(3)) / (F(LS, 3, 0.8) - LS(3)), 0, 1); chart(g, lerp(0.3, 0.5, k)); mark(g, 0.08, 'OWNED', '#1f8a3a'); mark(g, 0.3, 'SELL', '#004EBA', -80); T(g, 'FRIENDS GETTING RICHER', w / 2, 190, 44, '#d9342b', 900); return; }
    if (t < LS(5)) { chart(g, 0.53); mark(g, 0.08, 'OWNED', '#1f8a3a'); mark(g, 0.3, 'SELL', '#004EBA', -80); if (t >= F(LS, 4, 0.3)) mark(g, 0.53, 'JUNE: BUY AGAIN', '#d9342b', -60); return; }
    if (t < LS(6)) { const k = clamp((t - LS(5)) / (F(LS, 5, 0.6) - LS(5)), 0, 1); chart(g, lerp(0.53, 1, k), k > 0.3 ? '#d9342b' : '#004EBA'); mark(g, 0.53, 'BUY AGAIN', '#d9342b', -60); if (t >= F(LS, 5, 0.6)) stamp(g, 'CRASH', CX(0.8), CY(0.62), (t - F(LS, 5, 0.6)) / 0.15, '#d9342b', 100, -0.08); return; }
    chart(g, 1, '#d9342b'); g.fillStyle = 'rgba(246,239,216,0.85)'; g.fillRect(60, 260, 680, 520); T(g, 'ALL HIS PROFIT', w / 2, 340, 70, '#231a17', 900); T(g, 'AND MORE', w / 2, 420, 70, '#231a17', 900); stamp(g, '-1/3 OF HIS WEALTH', w / 2, 600, (t - F(LS, 6, 0.45)) / 0.15, '#d9342b', 60, -0.05);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'EVEN A', w / 2, 180, 90, '#f6f3e8', 900); T(g, 'GENIUS CAN', w / 2, 290, 90, '#f6f3e8', 900); T(g, 'CHASE THE CROWD', w / 2, 400, 70, '#ffd84a', 900); T(g, 'KNOW WHAT', w / 2, 600, 80, '#7ED116', 900); T(g, 'YOU OWN & WHY', w / 2, 700, 76, '#7ED116', 900); return; }
    T(g, 'WOULD YOU', w / 2, 170, 96, '#f6f3e8', 900); T(g, 'HAVE BOUGHT', w / 2, 290, 90, '#ffd84a', 900); T(g, 'BACK IN?', w / 2, 400, 100, '#ffd84a', 900);
    T(g, 'COMMENT', w / 2, 620, 90, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 740, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const crowd = () => [{ c: 'f1', pos: [-0.95, 0, -11.9], pose: 'raise', prop: 'papers', look: 1, faces: [[0, 'happy raised grin']] }, { c: 'f2', pos: [0.1, 0, -12.1], pose: 'fist', look: 0, faces: [[0, 'happy raised grin']] }, { c: 'ron', pos: [0.95, 0, -11.6], pose: 'hip', look: -1, faces: [[0, 'dot raised line']] }];
  S({ id: 's01 Newton', t: 0, set: 'hall', cam: { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 }, actors: [N('pointUp', 'happy raised smile')] });
  S({ id: 's02 board: lost a fortune', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 crowd buying', t: LS(1), set: 'hall', cam: { from: [0.3, 1.5, -6.6], to: [0.2, 1.55, -7.3], look: [0, 1.5, -13.5], fov: 52 }, actors: crowd() });
  S({ id: 's04 board: buy, sell, profit', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's05 board: friends richer', t: LS(3), set: 'hall', cam: BOARD(0.15) });
  S({ id: 's06 Newton buys back', t: LS(4), set: 'hall', trans: 'whip', cam: RC, actors: [N('holdUp', 'squint worried frown', 'papers')] });
  S({ id: 's07 board: buy again', t: F(LS, 4, 0.25), set: 'hall', cam: BOARD(0) });
  S({ id: 's08 board: crash', t: LS(5), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 's09 Newton shocked', t: LS(6), set: 'hall', trans: 'flash', cam: RC, actors: [N('facepalm', 'squint worried frown sweat')] });
  S({ id: 's10 board: millions', t: F(LS, 6, 0.4), set: 'hall', cam: BOARD(0) });
  S({ id: 's11 Pip: genius crowd', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's12 street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's13 office: would you?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
