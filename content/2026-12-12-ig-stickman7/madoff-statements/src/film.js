import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#2a2a3a', outfit: 'suit', hair: 'buzz', hairColor: '#e8e4dc', bodyW: 1.0, bodyH: 1.0, seed: 101 },
  f1: { color: '#844947', outfit: 'suit', hair: 'bun', hairColor: '#9a9590', bodyW: 1.0, bodyH: 1.0, seed: 103 },
  f2: { color: '#5a7a9a', outfit: 'hoodie', hair: 'tuft', hairColor: '#3a2418', bodyW: 1.05, bodyH: 1.0, seed: 105 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'NEW YORK · 2008', counter: false, wall: '#2a3a4a', cab: '#d8c08a' },
};
export const HOOK = [['FAKE TRADES.', '#ffffff', 104], ['REAL STATEMENTS.', '#ffffff', 88], ['150 YEARS.', '#ff5a5a', 110]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Madoff case, 2008. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
function stmt(g, x, y, s) { g.save(); g.fillStyle = '#ffffff'; g.strokeStyle = '#231a17'; g.lineWidth = 5; g.fillRect(x - 220 * s, y - 280 * s, 440 * s, 560 * s); g.strokeRect(x - 220 * s, y - 280 * s, 440 * s, 560 * s);
  g.font = `900 ${34 * s}px Poppins`; g.fillStyle = '#004EBA'; g.textAlign = 'center'; g.fillText('MONTHLY STATEMENT', x, y - 220 * s); g.strokeStyle = '#bbb'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 180 * s, y - 160 * s + i * 34 * s); g.lineTo(x + 180 * s, y - 160 * s + i * 34 * s); g.stroke(); }
  g.strokeStyle = '#1f8a3a'; g.lineWidth = 8; g.beginPath(); for (let i = 0; i <= 10; i++) { const px = x - 180 * s + i * 36 * s, py = y + 220 * s - i * 22 * s - Math.sin(i) * 4 * s; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
function arrow(g, x0, y0, x1, y1, col) { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 40 * Math.cos(a - 0.5), y1 - 40 * Math.sin(a - 0.5)); g.lineTo(x1 - 40 * Math.cos(a + 0.5), y1 - 40 * Math.sin(a + 0.5)); g.closePath(); g.fill(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { stmt(g, w / 2, 480, 1.2); if (t >= F(LS, 0, 0.55)) stamp(g, 'NO REAL TRADES', w / 2, 560, (t - F(LS, 0, 0.55)) / 0.15, '#d9342b', 70, -0.12); return; }
    if (t < LS(2)) { T(g, 'BERNIE MADOFF', w / 2, 120, 80, '#004EBA', 900); stick(g, w / 2, 640, 1.5, '#2a2a3a'); T(g, 'FORMER CHAIRMAN', w / 2, 760, 54, '#231a17', 900); T(g, 'OF THE NASDAQ', w / 2, 830, 54, '#231a17', 900); return; }
    if (t < LS(3)) { T(g, 'EVERY MONTH', w / 2, 120, 76, '#231a17', 900); for (let i = 0; i < 12; i++) { const up = i !== 7; const hgt = up ? 80 + (i * 37 % 60) : 40; g.fillStyle = up ? '#1f8a3a' : '#d9342b'; g.fillRect(110 + i * 50, up ? 560 - hgt : 560, 36, hgt); }
      g.strokeStyle = '#231a17'; g.lineWidth = 4; g.beginPath(); g.moveTo(90, 560); g.lineTo(710, 560); g.stroke(); T(g, 'ALMOST NEVER', w / 2, 720, 64, '#231a17', 900); T(g, 'A LOSING MONTH', w / 2, 800, 64, '#231a17', 900); return; }
    if (t < LS(4)) { T(g, 'NEW CLIENTS', w / 2, 160, 70, '#231a17', 900); arrow(g, w / 2, 220, w / 2, 400, '#1f8a3a'); T(g, '$', w / 2, 470, 120, '#1f8a3a', 900); arrow(g, w / 2, 540, w / 2, 680, '#1f8a3a'); T(g, 'OLD CLIENTS', w / 2, 750, 70, '#231a17', 900);
      if (t >= F(LS, 3, 0.1)) stamp(g, 'NO INVESTING', w / 2, 470, (t - F(LS, 3, 0.1)) / 0.15, '#d9342b', 70, -0.1); return; }
    if (t < LS(5)) { T(g, 'LATE 2008', w / 2, 130, 80, '#231a17', 900); T(g, 'CLIENTS ASKED FOR', w / 2, 260, 58, '#231a17', 900); stamp(g, '$7 BILLION', w / 2, 410, (t - F(LS, 4, 0.35)) / 0.15, '#004EBA', 96, -0.04);
      if (t >= F(LS, 4, 0.7)) { T(g, "THE MONEY", w / 2, 620, 76, '#d9342b', 900); T(g, "WASN'T THERE", w / 2, 710, 76, '#d9342b', 900); } return; }
    if (t < LS(6)) { T(g, 'ON STATEMENTS', w / 2, 140, 60, '#231a17', 900); T(g, '$65 BILLION', w / 2, 260, 100, '#6b4a2e', 900); g.strokeStyle = '#d9342b'; g.lineWidth = 14; g.beginPath(); g.moveTo(110, 300); g.lineTo(690, 220); g.stroke(); T(g, 'NEVER EXISTED', w / 2, 360, 54, '#d9342b', 900);
      if (t >= F(LS, 5, 0.55)) { T(g, 'REAL LOSSES', w / 2, 560, 64, '#231a17', 900); stamp(g, '~$17 BILLION', w / 2, 690, (t - F(LS, 5, 0.55)) / 0.15, '#d9342b', 90, -0.04); } return; }
    T(g, 'SENTENCED', w / 2, 200, 96, '#231a17', 900); stamp(g, '150 YEARS', w / 2, 420, (t - LS(6)) / 0.15, '#d9342b', 120, -0.05); g.strokeStyle = '#231a17'; g.lineWidth = 10; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(190 + i * 84, 560); g.lineTo(190 + i * 84, 860); g.stroke(); }
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, "A STATEMENT", w / 2, 200, 90, '#f6f3e8', 900); T(g, "IS NOT PROOF", w / 2, 320, 90, '#ffd84a', 900); T(g, "SEE WHAT", w / 2, 520, 90, '#7ED116', 900); T(g, "YOU OWN", w / 2, 630, 96, '#7ED116', 900); return; }
    T(g, "WOULD YOU HAVE", w / 2, 180, 80, '#f6f3e8', 900); T(g, "TRUSTED THEM?", w / 2, 300, 90, '#ffd84a', 900); T(g, "COMMENT", w / 2, 600, 90, '#7ED116', 900); T(g, "YES OR NO", w / 2, 720, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const OPEN = { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 };
  const crowd = () => [{ c: 'f1', pos: [-0.95, 0, -11.9], pose: 'raise', prop: 'paper', look: 1, faces: [[0, 'squint angry line']] }, { c: 'ron', pos: [0.05, 0, -11.7], pose: 'shrug', look: 0, faces: [[0, 'squint worried frown sweat']] }, { c: 'f2', pos: [0.95, 0, -11.9], pose: 'point', look: -1, faces: [[0, 'squint angry line']] }];
  S({ id: 'Madoff', t: 0, set: 'hall', cam: OPEN, actors: [N('hold', 'happy raised smile', 'paper')] });
  S({ id: 'board: statement, no trades', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: Madoff, Nasdaq', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 'board: never a losing month', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 'board: new pays old', t: LS(3), set: 'hall', cam: BOARD(0.1) });
  S({ id: 'clients demand money', t: LS(4), set: 'hall', trans: 'flash', cam: { from: [0.3, 1.5, -6.6], to: [0.2, 1.55, -7.3], look: [0, 1.5, -13.5], fov: 52 }, actors: crowd() });
  S({ id: 'board: $7B', t: F(LS, 4, 0.3), set: 'hall', cam: BOARD(0) });
  S({ id: 'board: $65B, $17B', t: LS(5), set: 'hall', trans: 'whip', cam: BOARD(-0.1) });
  S({ id: 'Madoff caught', t: LS(6), set: 'hall', trans: 'flash', cam: RC, actors: [N('facepalm', 'squint worried frown sweat')] });
  S({ id: 'board: 150 years', t: F(LS, 6, 0.3), set: 'hall', cam: BOARD(0) });
  S({ id: 'Pip takeaway', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
