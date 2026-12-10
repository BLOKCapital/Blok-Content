import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#d9342b', outfit: 'hoodie', hair: 'buzz', hairColor: '#1a1210', bodyW: 1.15, bodyH: 1.0, seed: 95 },
  f1: { color: '#231a17', outfit: 'suit', hair: 'tuft', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.0, seed: 97 },
  f2: { color: '#f28a2e', outfit: 'hoodie', hair: 'cap', hairColor: '#3a2418', bodyW: 1.1, bodyH: 1.0, seed: 99 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'CHAMPION · 1986', counter: false, wall: '#5a2a2a', cab: '#d8c08a' },
};
export const HOOK = [['EARNED MILLIONS.', '#ffffff', 88], ['OWNED TIGERS.', '#ffffff', 96], ['WENT BANKRUPT.', '#ff5a5a', 92]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Mike Tyson, Chapter 11 filing, August 2003. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
function tiger(g, cx, cy, s) { g.save(); g.fillStyle = '#f28a2e'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, 150 * s, 70 * s, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(cx + 150 * s, cy - 40 * s, 55 * s, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 9 * s; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 50 * s, cy - 65 * s); g.lineTo(cx + i * 50 * s + 10 * s, cy - 10 * s); g.stroke(); } g.lineWidth = 8 * s; for (const dx of [-100, -40, 40, 100]) { g.beginPath(); g.moveTo(cx + dx * s, cy + 55 * s); g.lineTo(cx + dx * s, cy + 120 * s); g.stroke(); }
  g.fillStyle = '#231a17'; g.beginPath(); g.arc(cx + 170 * s, cy - 50 * s, 7 * s, 0, 7); g.fill(); g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { stick(g, w / 2, 620, 1.6, '#d9342b'); T(g, 'HUNDREDS OF MILLIONS', w / 2, 690, 48, '#1f8a3a', 900); if (t >= F(LS, 0, 0.6)) stamp(g, 'BANKRUPT', w / 2, 810, (t - F(LS, 0, 0.6)) / 0.15, '#d9342b', 96, -0.06); return; }
    if (t < LS(2)) { T(g, 'YOUNGEST', w / 2, 130, 84, '#231a17', 900); T(g, 'HEAVYWEIGHT', w / 2, 230, 84, '#231a17', 900); T(g, 'CHAMPION EVER', w / 2, 330, 76, '#004EBA', 900);
      g.fillStyle = '#e8b830'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillRect(170, 470, 460, 120); g.strokeRect(170, 470, 460, 120); g.beginPath(); g.arc(400, 530, 90, 0, 7); g.fill(); g.stroke(); T(g, 'AGE 20', w / 2, 760, 90, '#d9342b', 900); return; }
    if (t < LS(3)) { T(g, 'HE BOUGHT', w / 2, 110, 80, '#231a17', 900); const k = (t - LS(2)) / (LS(3) - LS(2));
      if (k > 0.05) T(g, 'MANSIONS ✓', w / 2, 240, 70, '#004EBA', 900); if (k > 0.25) T(g, 'CARS ✓', w / 2, 340, 70, '#004EBA', 900); if (k > 0.45) { T(g, 'TIGERS ✓', w / 2, 440, 80, '#d9342b', 900); tiger(g, 360, 650, 1.1); } return; }
    if (t < LS(4)) { T(g, 'THE ENTOURAGE', w / 2, 130, 76, '#231a17', 900); for (let i = 0; i < 5; i++) { stick(g, 140 + i * 130, 620, 0.9, ['#231a17', '#f28a2e', '#5a7a9a', '#844947', '#2fb5a6'][i]); T(g, '$', 140 + i * 130, 360, 70, '#1f8a3a', 900); } T(g, 'ALL ON THE PAYROLL', w / 2, 760, 52, '#d9342b', 900); return; }
    if (t < LS(5)) { T(g, 'FIGHTS', 220, 200, 70, '#231a17', 900); T(g, 'BILLS', 580, 200, 70, '#231a17', 900); const k = clamp((t - LS(4)) / (F(LS, 4, 0.6) - LS(4)), 0, 1);
      g.strokeStyle = '#d9342b'; g.lineWidth = 14; g.beginPath(); g.moveTo(220, 300); g.lineTo(220, 300 + 420 * k); g.stroke(); g.strokeStyle = '#d9342b'; g.beginPath(); g.moveTo(580, 720); g.lineTo(580, 720 - 420 * k); g.stroke(); T(g, k > 0.9 ? '↓' : '', 220, 760, 90, '#d9342b', 900); T(g, k > 0.9 ? '↑' : '', 580, 260, 90, '#d9342b', 900); return; }
    if (t < LS(6)) { T(g, '2003', w / 2, 150, 110, '#231a17', 900); T(g, 'OWED', w / 2, 300, 80, '#231a17', 900); stamp(g, '$20M+', w / 2, 450, (t - F(LS, 5, 0.2)) / 0.15, '#d9342b', 130, -0.05); if (t >= F(LS, 5, 0.55)) T(g, 'FILED FOR BANKRUPTCY', w / 2, 680, 50, '#d9342b', 900); return; }
    T(g, 'HE', w / 2, 260, 120, '#1f8a3a', 900); T(g, 'REBUILT', w / 2, 400, 130, '#1f8a3a', 900); T(g, 'AND TALKS ABOUT', w / 2, 590, 56, '#231a17', 900); T(g, 'THE LESSONS', w / 2, 670, 56, '#231a17', 900);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, "WHAT YOU", w / 2, 200, 90, '#f6f3e8', 900); T(g, "EARN", w / 2, 310, 110, '#f6f3e8', 900); T(g, "MATTERS LESS THAN", w / 2, 450, 60, '#ffd84a', 900); T(g, "WHAT YOU", w / 2, 590, 86, '#7ED116', 900); T(g, "KEEP", w / 2, 700, 120, '#7ED116', 900); return; }
    T(g, "WOULD YOU HAVE", w / 2, 170, 80, '#f6f3e8', 900); T(g, "BOUGHT", w / 2, 290, 100, '#ffd84a', 900); T(g, "THE TIGER?", w / 2, 400, 96, '#ffd84a', 900); T(g, "COMMENT", w / 2, 620, 90, '#7ED116', 900); T(g, "YES OR NO", w / 2, 740, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const OPEN = { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 };
  const crowd = () => [{ c: 'f1', pos: [-0.95, 0, -11.9], pose: 'hip', look: 1, faces: [[0, 'happy raised grin']] }, { c: 'ron', pos: [0.05, 0, -11.7], pose: 'fist', look: 0, faces: [[0, 'happy raised grin']] }, { c: 'f2', pos: [0.95, 0, -11.9], pose: 'wave', look: -1, faces: [[0, 'happy raised grin']] }];
  S({ id: 'Tyson', t: 0, set: 'hall', cam: OPEN, actors: [N('fist', 'happy raised grin')] });
  S({ id: 'board: millions, bankrupt', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: youngest champion', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 'board: mansions cars tigers', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 'entourage', t: LS(3), set: 'hall', cam: { from: [0.3, 1.5, -6.6], to: [0.2, 1.55, -7.3], look: [0, 1.5, -13.5], fov: 52 }, actors: crowd() });
  S({ id: 'board: entourage', t: F(LS, 3, 0.45), set: 'hall', cam: BOARD(0) });
  S({ id: 'board: fights down bills up', t: LS(4), set: 'hall', trans: 'whip', cam: BOARD(0.1) });
  S({ id: 'Tyson worried', t: LS(5), set: 'hall', trans: 'flash', cam: RC, actors: [N('facepalm', 'squint worried frown sweat')] });
  S({ id: 'board: $20M owed', t: F(LS, 5, 0.15), set: 'hall', cam: BOARD(0) });
  S({ id: 'Tyson rebuilt', t: LS(6), set: 'hall', trans: 'dissolve', cam: RC, actors: [N('hip', 'happy raised smile')] });
  S({ id: 'board: rebuilt', t: F(LS, 6, 0.4), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'Pip takeaway', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
