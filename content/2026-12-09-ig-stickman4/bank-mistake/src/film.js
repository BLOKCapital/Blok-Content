// R10 "The $120,000 bank mistake" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  hus: { color: '#d9342b', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.05, bodyH: 1.05, seed: 51 },
  wif: { color: '#7d4fc9', outfit: 'hoodie', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 0.98, seed: 53 },
  cop: { color: '#1d2a4d', outfit: 'uniform', hair: 'cap', hairColor: '#1d2a4d', bodyW: 1.05, bodyH: 1.1, seed: 19 },
  bnk: { color: '#f5c518', outfit: 'uniform', hair: 'tuft', hairColor: '#2b1d16', bodyW: 0.95, bodyH: 1.0, seed: 55 },
};
export const EMPH = [];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#dfe9f2', wall2: '#cbdbe8', rug: '#d9342b', chair: 0xd9342b, screen: false, noChair: true, floor: '#7a5434' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'BANK · CUSTOMER SERVICE', counterText: 'TELLER', wall: '#2f4f7a', cab: '#d8c08a', counterZ: -11.5 },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#b0784a', awning: '#2fb5a6', chalk: [['KNOW WHAT', 104], ['YOU OWN', 150, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['$120,000 APPEARED', '#ffffff', 88], ['IN THEIR ACCOUNT.', '#ffffff', 92], ["IT WASN'T THEIRS.", '#ff5a5a', 100]];
export const FOOT = [{ l0: 1, l1: 7, text: 'Pennsylvania, 2019-2020. Sources: AP, NBC, Sun-Gazette.' }, { l0: 8, l1: 9, text: 'Investing involves risk, including loss of money.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';

function phone(g, cx, cy, s, bal, col = '#1f8a3a') { g.save(); g.translate(cx, cy); g.scale(s, s); g.fillStyle = '#231a17'; g.beginPath(); g.roundRect(-170, -300, 340, 600, 40); g.fill(); g.fillStyle = '#f6f3e8'; g.fillRect(-145, -250, 290, 500);
  T(g, 'MY BANK', 0, -200, 38, '#004EBA', 900); T(g, 'BALANCE', 0, -110, 34, '#6b4a2e', 900); T(g, bal, 0, -40, 70, col, 900); g.fillStyle = '#d8d0bc'; for (let i = 0; i < 3; i++) g.fillRect(-120, 60 + i * 55, 240, 30); g.restore(); }
const BUYS = [['SUV', 0.02], ['CAMPER', 0.2], ['CAR TRAILER', 0.38], ['2 FOUR-WHEELERS', 0.55], ['A RACE CAR', 0.78]];
export const DRAW = {
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#eef3f6');
    if (t < LS(2)) { phone(g, w / 2, 470, 1.25, '$120,000'); if (t >= LS(1)) stamp(g, 'BANK ERROR', w / 2, 120, (t - LS(1)) / 0.15, '#d9342b', 84, -0.06); else T(g, 'NOT THEIRS', w / 2, 110, 70, '#d9342b', 900); return; }
    if (t < LS(5)) { T(g, 'THEY SPENT IT', w / 2, 100, 74, '#231a17', 900);
      const n = t < LS(3) ? 0 : t >= LS(4) ? 5 : BUYS.filter(([, f]) => t >= F(LS, 3, f)).length;
      BUYS.forEach(([s], i) => { if (i < n) { T(g, '✓ ' + s, 90, 220 + i * 85, 54, '#231a17', 900, 'left'); } });
      if (t >= LS(4)) { T(g, '✓ BILLS', 90, 660, 54, '#231a17', 900, 'left'); if (t >= F(LS, 4, 0.45)) T(g, '✓ $15,000 TO FRIENDS', 90, 745, 50, '#231a17', 900, 'left'); }
      if (t < LS(3)) { T(g, 'POLICE SAY THEY', w / 2, 330, 58, '#6b4a2e', 900); T(g, 'KNEW IT WASN\'T', w / 2, 400, 58, '#6b4a2e', 900); T(g, 'THEIRS', w / 2, 470, 58, '#6b4a2e', 900); T(g, '$120,000', w / 2, 620, 110, '#1f8a3a', 900); }
      return; }
    if (t < LS(6)) { phone(g, w / 2, 430, 1.1, '-$107,000', '#d9342b'); stamp(g, 'OVERDRAWN', w / 2, 830, (t - F(LS, 5, 0.5)) / 0.15, '#d9342b', 76, -0.05); return; }
    stamp(g, 'CHARGED', w / 2, 220, (t - LS(6)) / 0.15, '#d9342b', 110, -0.06); T(g, 'FELONY THEFT', w / 2, 400, 80, '#231a17', 900); if (t >= F(LS, 6, 0.45)) { T(g, 'SENTENCE:', w / 2, 580, 64, '#6b4a2e', 900); T(g, '7 YEARS', w / 2, 690, 100, '#004EBA', 900); T(g, 'PROBATION', w / 2, 800, 80, '#004EBA', 900); }
  },
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    if (t < LS(7)) { T(g, 'BALANCE', w / 2, 260, 90, '#f6f3e8', 900); T(g, '$120,000', w / 2, 420, 130, '#ffd84a', 900); T(g, '???', w / 2, 580, 110, '#ff6b6b', 900); return; }
    if (t < LS(9)) { T(g, 'IN YOUR', w / 2, 200, 90, '#f6f3e8', 900); T(g, 'ACCOUNT', w / 2, 300, 90, '#f6f3e8', 900); T(g, '≠', w / 2, 430, 140, '#ffd84a', 900); T(g, 'YOURS', w / 2, 570, 120, '#ff6b6b', 900); return; }
    T(g, 'WOULD YOU', w / 2, 170, 90, '#f6f3e8', 900); T(g, 'TELL THE', w / 2, 280, 90, '#f6f3e8', 900); T(g, 'BANK?', w / 2, 400, 120, '#ffd84a', 900);
    T(g, 'COMMENT', w / 2, 650, 80, '#7ED116', 900); T(g, 'YES OR NO', w / 2, 750, 80, '#7ED116', 900);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  const OC = { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 };
  const couple = (pose1, f1, pose2, f2, p1 = null, p2 = null) => [{ c: 'hus', pos: [1.45, 0, -0.9], pose: pose1, prop: p1, look: 1, faces: [[0, f1]] }, { c: 'wif', pos: [2.25, 0, -1.15], pose: pose2, prop: p2, look: -1, faces: [[0, f2]] }];
  S({ id: 's01 couple sees the balance', t: 0, set: 'office', cam: OC, actors: couple('hold', 'wide raised o sparkle', 'shock', 'wide raised o', 'phone') });
  S({ id: 's02 board: $120,000 not theirs', t: F(LS, 0, 0.5), set: 'hall', trans: 'whip', cam: BOARD(0) });
  S({ id: 's03 board: bank error', t: LS(1), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's04 couple grins', t: LS(2), set: 'office', trans: 'whip', cam: OC, actors: couple('fist', 'smug raised smirk sparkle', 'raise', 'happy raised grin') });
  S({ id: 's05 board: shopping list', t: F(LS, 2, 0.55), set: 'hall', cam: BOARD(-0.15) });
  S({ id: 's06 board: bills, friends', t: LS(4), set: 'hall', cam: BOARD(0.15) });
  S({ id: 's07 bank asks for it back', t: LS(5), set: 'hall', trans: 'whip', cam: { from: [-1.2, 1.35, -7.3], to: [-1.0, 1.35, -7.8], look: [0.1, 1.15, -11.4], fov: 50 },
    actors: [{ c: 'bnk', pos: [0.7, 0, -11.0], pose: 'point', look: -1, faces: [[0, 'squint angry line']] }, { c: 'hus', pos: [-0.6, 0, -10.6], pose: 'shrug', look: 1, faces: [[0, 'wide worried o sweat']] }, { c: 'wif', pos: [-1.3, 0, -10.3], pose: 'facepalm', look: 1, faces: [[0, 'squint worried frown']] }] });
  S({ id: 's09 cop', t: LS(6), trans: 'flash', set: 'hall', cam: { from: [-1.2, 1.3, -7.3], to: [-1.1, 1.3, -7.7], look: [-0.9, 1.1, -10.4], fov: 50 },
    actors: [{ c: 'hus', pos: [-0.5, 0, -10.6], pose: 'shock', look: -1, faces: [[0, 'wide worried o sweat']] }, { c: 'cop', pos: [-1.3, 0, -10.0], pose: 'pointUp', look: 1, faces: [[0, 'squint angry line']] }] });
  S({ id: 's08 board: charged + sentence', t: F(LS, 6, 0.4), set: 'hall', cam: BOARD(0) });
  S({ id: 's10 Pip: not yours', t: LS(7), set: 'office', trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'pointUp', look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's11 street: know what you own', t: LS(8), set: 'street2', trans: 'dissolve', cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's12 office: would you tell?', t: LS(9), set: 'office', iris: true, trans: 'dissolve', cam: OC, actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
