// R5 "Arrested for real money" ($2 bill) (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  man: { color: '#d9342b', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 17 },
  clerk: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  cop: { color: '#1d2a4d', outfit: 'uniform', hair: 'cap', hairColor: '#1d2a4d', bodyW: 1.05, bodyH: 1.1, seed: 19 },
  st1: { color: '#f28a2e', outfit: 'hoodie', hair: 'beanie', hatColor: '#004EBA', bodyW: 1.0, bodyH: 1.0, seed: 9 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 7 },
};
export const EMPH = [[0, 9], [0, 19], [1, 2], [2, 6], [3, 4], [5, 13], [7, 9], [9, 4]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#cfe3d0', wall2: '#b9d6bb', rug: '#d9342b', chair: 0xd9342b, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'CAR AUDIO · INSTALL DESK', counterText: 'PAY HERE', wall: '#5a3f6a', cab: '#c9b48a', counterZ: -11.5 },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#4b8a6e', awning: '#f5c518', chalk: [['SEE EVERY', 110], ['HOLDING', 140, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['HE PAID WITH', '#ffffff', 92], ['REAL MONEY.', '#ffd84a', 116], ['GOT HANDCUFFED.', '#ff5a5a', 100]];
export const FOOT = [{ l0: 0, l1: 2, text: 'Baltimore County, MD, 2005 (Baltimore Sun). The bills were real.' }, { l0: 2, l1: 3, text: 'Source: Federal Reserve currency print orders, 2025' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
globalThis.JAR_LABEL = '$2 STASH';
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';


function twoBill(g, cx, cy, sc, rot = 0) { g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(sc, sc);
  g.fillStyle = '#a9cf8a'; g.strokeStyle = '#231a17'; g.lineWidth = 8; g.beginPath(); g.roundRect(-300, -130, 600, 260, 18); g.fill(); g.stroke();
  g.strokeStyle = '#4f7a3a'; g.lineWidth = 5; g.strokeRect(-270, -105, 540, 210);
  g.fillStyle = '#e3f0d3'; g.beginPath(); g.ellipse(0, 0, 80, 92, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#4f7a3a'; g.beginPath(); g.arc(0, -10, 34, 0, 7); g.fill(); g.fillRect(-40, 25, 80, 50);
  T(g, '2', -215, -55, 90, '#2f5a25', 900); T(g, '2', 215, 60, 90, '#2f5a25', 900); T(g, 'TWO DOLLARS', 0, 115, 30, '#2f5a25', 900); g.restore(); }

export const DRAW = {
  'hall.board': (g, t, shot, { LS, W, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#eef3f6');
    if (t < LS(3)) {
      twoBill(g, w / 2, 300, 1.1, -0.04);
      if (t >= LS(1)) stamp(g, 'REAL', w / 2, 560, (t - LS(1)) / 0.15, '#1f8a3a', 110, -0.08);
      if (t >= LS(2)) { T(g, 'NEW ONES PRINTED:', w / 2, 730, 56, '#6b4a2e', 900); T(g, '2025', w / 2, 830, 110, '#004EBA', 900); }
      else if (t >= LS(1)) T(g, 'LEGAL U.S. MONEY', w / 2, 760, 62, '#231a17', 900);
    } else if (t < LS(5)) { // the loop
      T(g, 'WHY YOU NEVER', w / 2, 90, 62, '#231a17', 900); T(g, 'SEE ONE', w / 2, 160, 62, '#d9342b', 900);
      const cx = w / 2, cy = 520, R = 240; const items = [['STORES', 'DON\'T STOCK', -Math.PI / 2], ['PEOPLE', 'DON\'T SPEND', Math.PI / 6], ['NOBODY', 'SEES ONE', 5 * Math.PI / 6]];
      const n = t >= LS(4) ? Math.min(3, 1 + Math.floor((t - LS(4)) / 1.0)) : 0;
      g.strokeStyle = '#1f8a3a'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * clamp((t - LS(4)) / 3.0, 0, 1)); g.stroke();
      items.forEach(([a, b, ang], i) => { if (i < n || t < LS(4) && i === 2) { const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R; g.fillStyle = '#f6efd8'; g.beginPath(); g.roundRect(x - 170, y - 70, 340, 140, 20); g.fill(); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.stroke(); T(g, a, x, y - 25, 54, '#004EBA', 900); T(g, b, x, y + 32, 44, '#231a17', 800); } });
    } else {
      twoBill(g, w / 2, 280, 1.0, 0.05); T(g, 'MOST MODERN', w / 2, 520, 64, '#231a17', 900); T(g, '$2 BILLS ARE WORTH', w / 2, 600, 58, '#231a17', 900);
      stamp(g, '$2', w / 2, 760, (t - F(LS, 5, 0.6)) / 0.15, '#d9342b', 130, -0.05);
    }
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(9)) { T(g, 'TRUST WHAT', w / 2, 300, 80, '#f6f3e8', 900); T(g, 'YOU CAN', w / 2, 400, 80, '#f6f3e8', 900); T(g, 'SEE', w / 2, 530, 150, '#ffd84a', 900); return; }
    T(g, 'EVER HELD', w / 2, 140, 84, '#f6f3e8', 900); T(g, 'A $2 BILL?', w / 2, 240, 84, '#ffd84a', 900); twoBill(g, w / 2, 470, 0.95, -0.05);
    T(g, 'COMMENT', w / 2, 730, 74, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 820, 74, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const counter = (ex = []) => [{ c: 'clerk', pos: [0.7, 0, -11.0], pose: 'hold', prop: 'bill2', look: -1, faces: [[0, 'squint worried frown']] }, ...ex];
  S({ id: 's01 man pays with $2 bills', t: 0, set: 'hall',
    cam: { from: [-1.3, 1.35, -7.3], to: [-1.0, 1.35, -7.9], look: [0.1, 1.15, -11.6], fov: 50 },
    actors: counter([{ c: 'man', pos: [-0.5, 0, -10.6], pose: 'holdR', prop: 'bill2R', look: 1, faces: [[0, 'happy raised smile']] }]) });
  S({ id: 's02 clerk suspicious', t: F(LS, 0, 0.45), set: 'hall',
    cam: { from: [-0.2, 1.35, -9.0], to: [-0.1, 1.35, -9.3], look: [0.7, 1.2, -11.0], fov: 44 },
    actors: counter([{ c: 'man', pos: [-0.5, 0, -10.6], pose: 'stand', look: 1, faces: [[0, 'dot raised line']] }]) });
  S({ id: 's03 handcuffed', t: F(LS, 0, 0.75), set: 'hall', trans: 'flash',
    cam: { from: [-1.2, 1.3, -7.3], to: [-1.1, 1.3, -7.7], look: [-0.9, 1.1, -10.4], fov: 50 },
    actors: counter([{ c: 'man', pos: [-0.5, 0, -10.6], pose: 'shock', look: -1, faces: [[0, 'wide worried o sweat']] },
      { c: 'cop', pos: [-1.3, 0, -10.0], pose: 'pointUp', look: 1, faces: [[0, 'squint angry line']] }]) });
  S({ id: 's04 board: the bill was real', t: LS(1), set: 'hall', cam: BOARD(-0.2) });
  S({ id: 's05 board: printed 2025', t: LS(2), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's06 Pip squints at a $2 bill', t: LS(3), set: 'street2', trans: 'whip',
    cam: { from: [-0.2, 1.15, 1.6], to: [-0.25, 1.12, 1.35], look: [-0.4, 1.05, -0.5], fov: 44 },
    actors: [{ c: 'pip', pos: [-0.4, 0, -0.5], pose: 'hold', prop: 'bill2', look: 1, faces: [[0, 'squint raised line'], [F(LS, 3, 0.55), 'wide raised o']] }] });
  S({ id: 's07 board: the loop', t: LS(4), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's08 stasher with a jar', t: LS(5), set: 'office',
    cam: { from: [0.6, 1.2, 1.5], to: [0.55, 1.2, 1.25], look: [0.45, 1.0, -0.4], fov: 46 },
    actors: [{ c: 'st1', pos: [0.45, 0, -0.4], pose: 'jar', prop: 'jar', look: 1, faces: [[0, 'smug raised smirk sparkle']] }] });
  S({ id: 's09 board: worth $2', t: F(LS, 5, 0.5), set: 'hall', cam: BOARD(-0.1) });
  S({ id: 's10 suspicious crowd', t: LS(6), set: 'hall', trans: 'dissolve',
    cam: { from: [1.0, 1.35, -6.2], to: [0.8, 1.35, -6.6], look: [0, 1.1, -10.2], fov: 50 },
    actors: counter([{ c: 'aud', pos: [0.9, 0, -9.6], pose: 'hip', look: -1, faces: [[0, 'squint flat line']] }, { c: 'st1', pos: [-0.8, 0, -9.9], pose: 'hip', look: 1, faces: [[0, 'side worried frown']] }, { c: 'pip', pos: [0.05, 0, -8.6], pose: 'hold', prop: 'bill2', look: 0, faces: [[0, 'dot worried line']] }]) });
  S({ id: 's11 Pip: easier to trust what you see', t: LS(7), set: 'office', trans: 'dissolve',
    cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's12 street: BLOK chalkboard', t: LS(8), set: 'street2', trans: 'dissolve',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's13 office: ever held one?', t: LS(9), set: 'office', iris: true, trans: 'dissolve',
    cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
