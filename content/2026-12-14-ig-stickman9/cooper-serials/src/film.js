import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

globalThis.BILL_DEN = '20';
export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  ron: { color: '#2a2f3a', outfit: 'suit', hair: 'buzz', hairColor: '#1a1410', bodyW: 1.0, bodyH: 1.05, seed: 181 },
  kid: { color: '#f2b632', outfit: 'hoodie', hair: 'tuft', hairColor: '#c98a3a', bodyW: 0.85, bodyH: 0.72, seed: 191 },
};
export const EMPH = [];
export const SETCFG = {
  street: { type: 'street' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#4f6a8a', awning: '#ffd84a', chalk: [['ANYONE', 120], ['CAN START', 120, '#ffd84a'], ['SEE EVERY HOLDING', 70], ['NO MINIMUM', 96, '#7ED116']] },
  office: { type: 'office', x: 400, wall: '#c9d4dc', wall2: '#aebcc8', rug: '#2a2f3a', chair: 0x2a2f3a, screen: false, noChair: true, floor: '#4a3a2c' },
};
export const HOOK = [['HE JUMPED', '#ffffff', 100], ['WITH', '#ffffff', 96], ['$200,000.', '#ffd84a', 116]];
export const FOOT = [{ l0: 1, l1: 2, text: 'FBI case file, 1971-1980. Sources in caption.' }, { l0: 6, l1: 7, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
function stick(g, x, y, s, col) { g.save(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 150 * s, 28 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 85 * s, 30 * s, 40 * s, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 12 * s, y - 50 * s); g.lineTo(x - 18 * s, y); g.moveTo(x + 12 * s, y - 50 * s); g.lineTo(x + 18 * s, y); g.stroke(); g.restore(); }
const CH = '#f6f3e8', YL = '#ffd84a', GR = '#7ED116', RD = '#ff6b5e', SK = '#7DD2FD';
function plane(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = CH; g.strokeStyle = CH; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 200, 34, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(-20, 110); g.lineTo(-70, 110); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-170, -10); g.lineTo(-200, -90); g.lineTo(-150, -90); g.lineTo(-120, -10); g.closePath(); g.fill();
  g.fillStyle = '#1e3a2c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-90 + i * 40, -6, 8, 0, 7); g.fill(); } g.restore(); }
function chute(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = RD; g.strokeStyle = CH; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 70, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  for (const dx of [-66, -22, 22, 66]) { g.beginPath(); g.moveTo(dx, 0); g.lineTo(0, 90); g.stroke(); } g.beginPath(); g.arc(0, 104, 14, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, 118); g.lineTo(0, 150); g.moveTo(0, 150); g.lineTo(-12, 175); g.moveTo(0, 150); g.lineTo(12, 175); g.stroke(); g.restore(); }
function bill20(g, x, y, s, rot = 0, serial = true) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#cfe3c0'; g.strokeStyle = '#231a17'; g.lineWidth = 4; g.fillRect(-120 * s, -52 * s, 240 * s, 104 * s); g.strokeRect(-120 * s, -52 * s, 240 * s, 104 * s);
  g.strokeStyle = '#3f7a3a'; g.strokeRect(-108 * s, -42 * s, 216 * s, 84 * s); T(g, '$20', 0, 6 * s, 50 * s, '#2f6a2a', 900); if (serial) { g.fillStyle = '#2f6a2a'; g.fillRect(-100 * s, -36 * s, 70 * s, 12 * s); g.fillRect(30 * s, 24 * s, 70 * s, 12 * s); } g.restore(); }
export const DRAW = {
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(1)) { const k = clamp((t - F(LS, 0, 0.45)) / 0.6, 0, 1); plane(g, w / 2 + 60, 470, 1.0); chute(g, lerp(w / 2 - 60, w / 2 - 160, k), lerp(480, 600, k), lerp(0.4, 0.75, k)); stamp(g, 'NOV 1971', w / 2, 870, (t - F(LS, 0, 0.75)) / 0.15, YL, 60, -0.05); return; }
    if (t < LS(2)) { T(g, 'NEVER', w / 2, 220, 100, CH, 900); T(g, 'FOUND', w / 2, 330, 100, CH, 900); T(g, '?', w / 2, 560, 260, RD, 900); return; }
    if (t < LS(3)) { T(g, 'EVERY BILL', w / 2, 130, 76, CH, 900); T(g, 'ON RECORD', w / 2, 210, 76, YL, 900); for (let i = 0; i < 6; i++) { const yy = 310 + i * 62; if (t >= F(LS, 2, 0.15 + i * 0.1)) { T(g, '$20  ·  SERIAL #', 230, yy, 36, CH, 800); g.fillStyle = SK; g.fillRect(400, yy - 12, 230, 24); } }
      stamp(g, '10,000 BILLS', w / 2, 860, (t - F(LS, 2, 0.75)) / 0.15, GR, 60, -0.04); return; }
    if (t < LS(4)) { T(g, '1980', w / 2, 130, 110, YL, 900); g.fillStyle = '#d8c08a'; g.fillRect(40, 470, w - 80, 200); g.strokeStyle = SK; g.lineWidth = 10; for (let r = 0; r < 3; r++) { g.beginPath(); for (let x = 40; x <= w - 40; x += 20) { const yy = 420 - r * 40 + Math.sin(x / 40 + r) * 10; x === 40 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
      const k = clamp((t - F(LS, 3, 0.45)) / 0.4, 0, 1); bill20(g, w / 2 - 70, lerp(620, 560, k), 0.7, -0.15); bill20(g, w / 2 + 80, lerp(630, 580, k), 0.7, 0.12); stamp(g, '$5,800', w / 2, 870, (t - F(LS, 3, 0.7)) / 0.15, GR, 70, -0.05); return; }
    if (t < LS(5)) { bill20(g, w / 2 - 140, 300, 0.85, -0.05); bill20(g, w / 2 + 140, 300, 0.85, 0.05); T(g, 'FOUND', w / 2 - 140, 420, 44, CH, 800); T(g, 'RECORD', w / 2 + 140, 420, 44, CH, 800); stamp(g, 'MATCH', w / 2, 590, (t - F(LS, 4, 0.2)) / 0.15, GR, 110, -0.05); return; }
    if (t < LS(7)) { T(g, 'A RECORD', w / 2, 200, 84, CH, 900); T(g, 'YOU CAN CHECK', w / 2, 310, 72, YL, 900); T(g, 'BEATS', w / 2, 430, 84, CH, 900); T(g, 'ANY STORY', w / 2, 550, 84, GR, 900); return; }
    T(g, 'DID COOPER', w / 2, 180, 86, CH, 900); T(g, 'SURVIVE', w / 2, 290, 100, YL, 900); T(g, 'THE JUMP?', w / 2, 400, 96, YL, 900); T(g, 'COMMENT', w / 2, 640, 86, GR, 900); T(g, 'YES OR NO', w / 2, 750, 86, GR, 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const OB = (x = 0) => ({ from: [2.2 + x, 2.0, 0.4], to: [2.3 + x * 0.5, 2.05, 0.1], look: [2.35, 2.15, -2.5], fov: 46 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const CC = { from: [-0.1, 1.3, 2.6], to: [-0.25, 1.25, 2.2], look: [-0.5, 0.95, -0.8], fov: 48 };
  const K = (pose, face, prop) => ({ c: 'kid', pos: [-2.0, 0, -0.5], pose, prop, look: 1, faces: [[0, face]] });
  const SC = { from: [-1.2, 0.9, 2.1], to: [-1.45, 0.88, 1.8], look: [-2.0, 0.6, -0.5], fov: 46 };
  S({ id: 'Cooper holds the cash', t: 0, set: 'office', cam: CC, actors: [{ c: 'ron', pos: [-0.5, 0, -0.8], pose: 'holdUp', prop: 'bill', look: 0, faces: [[0, 'dot raised line']] }] });
  S({ id: 'board: plane + chute', t: F(LS, 0, 0.45), set: 'office', trans: 'whip', cam: OB(0) });
  S({ id: 'board: never found', t: LS(1), set: 'office', trans: 'whip', cam: OB(0.12) });
  S({ id: 'board: serial record', t: LS(2), set: 'office', trans: 'whip', cam: OB(-0.1) });
  S({ id: 'street: boy finds cash', t: LS(3), set: 'street', trans: 'dissolve', cam: SC, actors: [K('holdUp', 'wide raised o', 'bill')] });
  S({ id: 'board: riverbank $5,800', t: F(LS, 3, 0.35), set: 'office', cam: OB(0) });
  S({ id: 'board: match', t: LS(4), set: 'office', trans: 'flash', cam: OB(0.1) });
  S({ id: 'street: boy grins', t: F(LS, 4, 0.55), set: 'street', trans: 'whip', cam: SC, actors: [K('hold', 'happy raised grin', 'bill')] });
  S({ id: 'Pip takeaway', t: LS(5), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 'street2: anyone can start', t: LS(6), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 'office: question', t: LS(7), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 7, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) {}
export const RIM = {};
