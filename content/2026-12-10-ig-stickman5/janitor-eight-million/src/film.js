// R12 "The janitor who left $8 million" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#5a7a9a', outfit: 'coverall', hair: 'cap', hairColor: '#9a9590', bodyW: 1.0, bodyH: 1.02, seed: 71 },
};
export const EMPH = [];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f0e6d2', wall2: '#e2d4b8', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'BRATTLEBORO · VERMONT', counter: false, wall: '#4a6a8a', cab: '#d8c08a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a5a', awning: '#7d4fc9', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['A JANITOR DIED.', '#ffffff', 96], ['HE LEFT NEARLY', '#ffffff', 92], ['$8 MILLION.', '#7ED116', 110]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Ronald Read, Vermont, died 2014. Sources in caption.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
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
function cert(g, x, y, w, h, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#efe3c0'; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.fillRect(-w / 2, -h / 2, w, h); g.strokeRect(-w / 2, -h / 2, w, h); g.strokeStyle = '#1f8a3a'; g.lineWidth = 5; g.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20); g.fillStyle = '#1f8a3a'; g.font = '900 22px Poppins'; g.textAlign = 'center'; g.fillText('SHARES', 0, 6); g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#f6efd8');
    if (t < LS(1)) { stick(g, w / 2, 660, 1.5, '#5a7a9a');
      if (t >= F(LS, 0, 0.6)) stamp(g, '$8 MILLION', w / 2, 790, (t - F(LS, 0, 0.6)) / 0.15, '#1f8a3a', 96, -0.05); return; }
    if (t < LS(2)) { T(g, 'HIS JOBS', w / 2, 110, 84, '#004EBA', 900); T(g, 'PUMPED GAS', w / 2, 300, 80, '#231a17', 900); T(g, '~25 YEARS', w / 2, 380, 50, '#6b4a2e', 900); T(g, 'then', w / 2, 460, 50, '#6b4a2e', 800); T(g, 'JANITOR', w / 2, 560, 96, '#231a17', 900); T(g, 'NO BIG SALARY', w / 2, 780, 58, '#d9342b', 900); return; }
    if (t < LS(3)) { T(g, 'HOW HE LIVED', w / 2, 110, 78, '#004EBA', 900); T(g, 'USED CAR', w / 2, 330, 90, '#231a17', 900); T(g, 'SAFETY PIN', w / 2, 520, 90, '#231a17', 900); T(g, 'ON HIS JACKET', w / 2, 620, 76, '#231a17', 900);
      g.strokeStyle = '#8a8a8a'; g.lineWidth = 7; for (let i = 0; i < 1; i++) { const x = 400; g.beginPath(); g.ellipse(x, 760, 34, 12, 0, 0, 7); g.stroke(); } return; }
    if (t < LS(5)) { T(g, 'FOR DECADES:', w / 2, 100, 72, '#231a17', 900); T(g, 'BUY. HOLD.', w / 2, 190, 84, '#1f8a3a', 900);
      const n = Math.min(14, Math.floor((t - LS(3)) / Math.max(0.01, LS(5) - LS(3)) * 30)); for (let i = 0; i < n; i++) cert(g, w / 2 + Math.sin(i * 2.3) * 14, 780 - i * 28, 360, 120, Math.sin(i * 1.7) * 0.05);
      if (t >= F(LS, 4, 0.4)) { T(g, '≈ 5 INCHES', w / 2, 300, 56, '#d9342b', 900); g.strokeStyle = '#d9342b'; g.lineWidth = 6; g.beginPath(); g.moveTo(720, 790); g.lineTo(720, 790 - 14 * 28 - 40); g.stroke(); }
      if (t >= LS(4)) T(g, 'PAPER STOCK CERTIFICATES', w / 2, 880, 40, '#6b4a2e', 900); return; }
    if (t < LS(6)) { T(g, 'HE GAVE IT AWAY', w / 2, 110, 70, '#231a17', 900); T(g, 'HOSPITAL', w / 2, 260, 80, '#004EBA', 900); stamp(g, '$4.8M', w / 2, 380, (t - F(LS, 5, 0.25)) / 0.15, '#1f8a3a', 100, -0.04);
      T(g, 'LIBRARY', w / 2, 560, 80, '#004EBA', 900); stamp(g, '$1.2M', w / 2, 680, (t - F(LS, 5, 0.6)) / 0.15, '#1f8a3a', 100, 0.04); return; }
    T(g, 'NO TRICK.', w / 2, 260, 120, '#231a17', 900); T(g, 'JUST', w / 2, 420, 90, '#231a17', 900); T(g, 'TIME.', w / 2, 560, 150, '#1f8a3a', 900); T(g, '(and a lot of boring)', w / 2, 720, 50, '#6b4a2e', 800);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'SKIP THE FADS', w / 2, 220, 88, '#f6f3e8', 900); T(g, 'KNOW WHAT', w / 2, 420, 90, '#ffd84a', 900); T(g, 'YOU OWN', w / 2, 530, 100, '#ffd84a', 900); T(g, 'GIVE IT TIME', w / 2, 700, 80, '#7ED116', 900); return; }
    T(g, 'COULD YOU', w / 2, 190, 100, '#f6f3e8', 900); T(g, 'LIVE LIKE HIM?', w / 2, 320, 86, '#ffd84a', 900);
    T(g, 'COMMENT', w / 2, 600, 90, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 720, 90, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const R = (pose, face, prop) => [{ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] }];
  S({ id: 's01 janitor', t: 0, set: 'hall', cam: { from: [0.3, 1.5, -7.0], to: [0.1, 1.45, -7.8], look: [-0.3, 1.2, -13.5], fov: 50 }, actors: R('hip', 'dot raised line') });
  S({ id: 's02 board: $8 million', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 board: jobs', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's04 board: used car, coat', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(-0.15) });
  S({ id: 's05 Read with shares', t: LS(3), set: 'hall', cam: RC, actors: R('hold', 'happy raised smile', 'papers') });
  S({ id: 's06 board: certificates', t: F(LS, 3, 0.45), set: 'hall', cam: BOARD(0.1) });
  S({ id: 's07 board: hospital, library', t: LS(5), set: 'hall', trans: 'flash', cam: BOARD(0) });
  S({ id: 's08 board: just time', t: LS(6), set: 'hall', trans: 'dissolve', cam: BOARD(-0.1) });
  S({ id: 's09 Pip: no hot tips', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's10 street: anyone can start', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's11 office: could you?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
