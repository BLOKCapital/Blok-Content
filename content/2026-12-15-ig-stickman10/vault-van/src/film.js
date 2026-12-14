import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

globalThis.BILL_DEN = '100';
export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#5a6a4a', outfit: 'uniform', hair: 'buzz', hairColor: '#4a3018', bodyW: 1.0, bodyH: 1.0, seed: 221 },
};
export const EMPH = [];
export const SETCFG = {
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#7a5a8a', awning: '#7ED116', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#dcd6c4', wall2: '#c4bca6', rug: '#5a6a4a', chair: 0x5a6a4a, screen: false, noChair: true, floor: '#5a4430' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'VAULT · NIGHT SHIFT', counter: false, piles: true, wall: '#5e6670', cab: '#8a96a2' },
};
export const HOOK = [['$17 MILLION', '#ffffff', 104], ['IN A', '#ffffff', 96], ['COMPANY VAN.', '#7ED116', 100]];
export const FOOT = [{ l0: 1, l1: 4, text: 'Charlotte, NC, 1997-1998. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const CH = '#f6f3e8', YL = '#ffd84a', GR = '#7ED116', RD = '#ff6b5e';
function slate(g, w, h) { g.fillStyle = '#2b3138'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd84a'; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); g.save(); g.globalAlpha = 0.25; for (let x = -h; x < w; x += 70) { g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(x, h - 40); g.lineTo(x + 35, h - 40); g.lineTo(x + 75, h); g.lineTo(x + 40, h); g.fill(); } g.restore(); }
function hill(g, cx, base, wd, ht, door = true) { g.fillStyle = '#5a8a3a'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - wd / 2, base); g.quadraticCurveTo(cx, base - ht * 2, cx + wd / 2, base); g.closePath(); g.fill(); g.stroke();
  if (door) { g.fillStyle = '#8a8f96'; g.fillRect(cx - 40, base - 90, 80, 90); g.strokeRect(cx - 40, base - 90, 80, 90); } }
function bill2(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#cfe3c0'; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.fillRect(-90 * s, -40 * s, 180 * s, 80 * s); g.strokeRect(-90 * s, -40 * s, 180 * s, 80 * s); g.strokeStyle = '#3f7a3a'; g.strokeRect(-80 * s, -32 * s, 160 * s, 64 * s); T(g, '$100', 0, 2 * s, 34 * s, '#2f6a2a', 900); g.restore(); }
function cashStack(g, x, y, n) { for (let i = 0; i < n; i++) bill2(g, x, y - i * 14, 0.9, (i % 2 ? 0.03 : -0.03)); }
function van(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#e8e4da'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillRect(-200, -110, 300, 150); g.strokeRect(-200, -110, 300, 150); g.beginPath(); g.moveTo(100, -70); g.lineTo(170, -70); g.lineTo(200, -10); g.lineTo(200, 40); g.lineTo(100, 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#7DD2FD'; g.fillRect(115, -60, 50, 40); g.fillStyle = '#231a17'; for (const wx of [-130, 130]) { g.beginPath(); g.arc(wx, 45, 30, 0, 7); g.fill(); } g.restore(); }
function house(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f6efd8'; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillRect(-150, -80, 300, 160); g.strokeRect(-150, -80, 300, 160); g.fillStyle = '#d9342b'; g.beginPath(); g.moveTo(-180, -80); g.lineTo(0, -200); g.lineTo(180, -80); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#7DD2FD'; g.fillRect(-110, -40, 60, 50); g.fillRect(50, -40, 60, 50); g.fillStyle = '#8a5a34'; g.fillRect(-25, 10, 50, 70); g.restore(); }
function car(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = '#231a17'; g.lineWidth = 6; g.beginPath(); g.moveTo(-150, 20); g.lineTo(-150, -20); g.lineTo(-80, -30); g.lineTo(-40, -80); g.lineTo(60, -80); g.lineTo(100, -30); g.lineTo(150, -20); g.lineTo(150, 20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#231a17'; for (const wx of [-90, 90]) { g.beginPath(); g.arc(wx, 25, 28, 0, 7); g.fill(); } g.restore(); }
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; slate(g, w, h);
    if (t < LS(1)) { const k = clamp((t - F(LS, 0, 0.55)) / 0.5, 0, 1); van(g, lerp(w / 2, w / 2 + 120, k), 520, 1.3); cashStack(g, lerp(w / 2 - 80, w / 2 + 40, k), 470, 4); stamp(g, '$17 MILLION', w / 2, 700, (t - F(LS, 0, 0.5)) / 0.15, GR, 84, -0.05); return; }
    if (t < LS(2)) { T(g, 'HE FLED', w / 2, 140, 84, CH, 900); T(g, 'TO MEXICO', w / 2, 230, 84, YL, 900); g.strokeStyle = YL; g.lineWidth = 10; g.setLineDash([24, 16]); g.beginPath(); g.moveTo(180, 380); g.quadraticCurveTo(w / 2, 300, w - 180, 520); g.stroke(); g.setLineDash([]); T(g, '✈', w - 180, 560, 90, CH, 900);
      T(g, 'PARTNERS', 180, 600, 48, CH, 900); T(g, 'KEPT THE CASH', 220, 660, 44, GR, 900); cashStack(g, 180, 520, 5); return; }
    if (t < LS(3)) { T(g, 'THEN THEY', w / 2, 130, 76, CH, 900); T(g, 'STARTED SPENDING', w / 2, 210, 64, YL, 900); if (t >= F(LS, 2, 0.35)) house(g, w / 2, 470, 1.0); if (t >= F(LS, 2, 0.65)) car(g, w / 2, 680, 1.0, RD); return; }
    if (t < LS(4)) { g.fillStyle = '#8a8f96'; g.fillRect(120, 160, w - 240, 300); g.fillStyle = '#7DD2FD'; g.fillRect(170, 200, w - 340, 200); T(g, 'TELLER', w / 2, 300, 70, '#231a17', 900);
      T(g, '"HOW MUCH CASH', w / 2, 610, 58, CH, 900); T(g, 'BEFORE IT GETS', w / 2, 675, 58, CH, 900); T(g, 'REPORTED?"', w / 2, 745, 64, RD, 900); stamp(g, 'BANK FLAGGED IT', w / 2, 515, (t - F(LS, 3, 0.7)) / 0.15, RD, 60, -0.05); return; }
    T(g, 'WITHIN', w / 2, 200, 84, CH, 900); T(g, '5 MONTHS', w / 2, 300, 100, YL, 900); stamp(g, 'ARRESTED', w / 2, 520, (t - F(LS, 4, 0.3)) / 0.15, RD, 110, -0.06);
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(7)) { T(g, 'EVERY DOLLAR', w / 2, 220, 80, CH, 900); T(g, 'LEAVES A TRAIL', w / 2, 330, 72, YL, 900); T(g, 'KEEP A CLEAR', w / 2, 540, 76, GR, 900); T(g, 'RECORD', w / 2, 640, 90, GR, 900); return; }
    T(g, 'COULD YOU', w / 2, 160, 84, CH, 900); T(g, 'SIT ON $17M', w / 2, 270, 84, YL, 900); T(g, "AND NOT SPEND?", w / 2, 380, 70, YL, 900); T(g, 'COMMENT', w / 2, 640, 86, GR, 900); T(g, 'YES OR NO', w / 2, 750, 86, GR, 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const RC = { from: [-0.3, 1.25, -8.4], to: [-0.25, 1.25, -8.7], look: [-0.3, 1.05, -11.6], fov: 46 };
  const N = (pose, face, prop) => ({ c: 'ron', pos: [-0.3, 0, -11.6], pose, prop, look: 0, faces: [[0, face]] });
  const LOW = { from: [1.3, 0.55, -2.5], to: [1.0, 0.6, -4.0], look: [-0.4, 0.5, -12.0], fov: 52 };
  S({ id: 'supervisor in the vault', t: 0, set: 'hall', cam: { from: [0.9, 0.8, -6.0], to: [0.5, 0.95, -7.6], look: [-0.3, 1.0, -11.6], fov: 50 }, actors: [N('holdUp', 'smug raised smirk sparkle', 'bill100')] });
  S({ id: 'board: van + $17M', t: F(LS, 0, 0.45), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: Mexico', t: LS(1), set: 'hall', trans: 'whip', cam: BOARD(0.12) });
  S({ id: 'low over cash', t: LS(2), set: 'hall', trans: 'dissolve', cam: LOW });
  S({ id: 'board: house + car', t: F(LS, 2, 0.3), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 'board: teller', t: LS(3), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 'board: arrested', t: LS(4), set: 'hall', trans: 'flash', cam: BOARD(0.1) });
  S({ id: 'supervisor caught', t: F(LS, 4, 0.6), set: 'hall', trans: 'whip', cam: RC, actors: [N('shock', 'squint worried frown sweat')] });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
let tinted = false;
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles && !tinted) { G.userData.piles.traverse((o) => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.set(0x9cc48a); } }); tinted = true; } }
export const RIM = {};
