// Shared paper-cut shapes and helpers for the Ramayan series (Paper Atlas look). Import in src/shots.js:
//   import { nightPage, dayPage, ground, tree, palace, river, flame, smoke, altar, cradle, prince, coins, crown, bowl, cutAt, pop, NIGHT, GROUND } from './shapes.js';
// Add NEW reusable shapes here (export them), keep story-specific drawing inside shots.js.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

export const NIGHT = '#2F3550';
export const GROUND = '#4A3A2E';
export function nightPage(seed, a = 0.86) { K.parchment(seed); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = NIGHT; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); for (let i = 0; i < 30; i++) circle(rnd(i + seed) * W, rnd(i + 40 + seed) * 900, 3 + rnd(i) * 3, '#E9DCBC'); }
export function dayPage(seed) { K.parchment(seed); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1450); cut(P_circ(850, 330, 90), '#EFC66A', { shadow: 0.4, edge: 5 }); }
export const ground = (y, c = P.sepia) => cut(P_rr(-300, y, W + 600, 900, 0), c, { shadow: 0, edge: 0 });

/** paper tree */
export function tree(x, y, s = 1, c = P.forest) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-16, -150, 32, 150, 4), '#6E4A30', { shadow: 0.5, edge: 3 }); cut(P_poly([[-110, -120], [0, -330], [110, -120]]), c, { shadow: 0.6, edge: 4 }); cut(P_poly([[-90, -220], [0, -400], [90, -220]]), '#8E9B66', { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** the palace of Ayodhya: domes, towers, crimson flags */
export function palace(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { cut(P_rr(k * 260 - 55, -420, 110, 420, 4), P.stone); cut(P_poly([[k * 260 - 70, -420], [k * 260, -540], [k * 260 + 70, -420]]), P.gold, { shadow: 0.5, edge: 4 }); }
  cut(P_rr(-210, -330, 420, 330, 4), '#D9C9A6');
  cut(() => { ctx.beginPath(); ctx.arc(0, -330, 130, Math.PI, TAU); ctx.closePath(); }, P.gold);
  cut(P_rr(-8, -560, 16, 110, 3), P.ink, { shadow: 0.3, edge: 2 });
  cut(P_poly([[8, -560], [110, -530 + Math.sin(t * 5) * 6], [8, -500]]), P.crimson, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-70, -140); ctx.arc(0, -140, 70, Math.PI, TAU); ctx.lineTo(70, 0); ctx.closePath(); }, '#3E2C1E', { shadow: 0, edge: 3 });
  for (const k of [-1, 1]) for (const yy of [-250, -120]) { rr(k * 140 - 24, yy, 48, 70, 24); ctx.fillStyle = '#3E2C1E'; ctx.fill(); }
  ctx.restore();
}
export function river(t, y0 = 1250) { for (let i = 0; i < 3; i++) { const y = y0 + i * 130; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.012 + t * 1.5 + i) * 20); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, i % 2 ? P.seaDark : P.sea, { shadow: 0.7, edge: 5 }); } }
export function flame(x, y, s, t, seed = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + 0.08 * Math.sin(t * 9 + seed)));
  const f = (w, h, c) => cut(() => { ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * 1.1, -h * 0.5, -w * 0.2 + Math.sin(t * 6 + seed) * 8, -h); ctx.quadraticCurveTo(w * 0.2, -h * 0.55, w * 0.5, -h * 0.75 + Math.sin(t * 7 + seed) * 6); ctx.quadraticCurveTo(w * 1.1, -h * 0.4, w, 0); ctx.closePath(); }, c, { shadow: 0.4, edge: 3 });
  f(70, 190, P.crimson); f(50, 140, '#E0782E'); f(28, 90, '#F2C14E'); ctx.restore();
}
export function smoke(x, y, s, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); for (const [dx, dy, r] of [[-60, 0, 60], [0, -30, 75], [60, 0, 58], [0, 25, 60]]) { ctx.moveTo(dx + r, dy); ctx.arc(dx, dy, r, 0, TAU); } }, '#8F8578', { shadow: 0.4, edge: 4 }); ctx.restore(); }
/** the sacred fire altar (yajna kund): stepped stone base, logs, a living flame */
export function altar(x, y, s, t, fl = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-300, -70, 600, 70, 6), P.stoneDark); cut(P_rr(-230, -150, 460, 84, 6), P.stone);
  for (const k of [-1, 0, 1]) cut(P_rr(-120 + k * 60, -190 + Math.abs(k) * 20, 180, 36, 16), '#6E4A30', { shadow: 0.4, edge: 3 });
  flame(0, -180, fl * 1.5, t); flame(-110, -170, fl * 0.8, t, 2); flame(110, -170, fl * 0.8, t, 4);
  ctx.restore();
}
/** a rocking cradle; baby 0..1 fades a swaddled baby in */
export function cradle(x, y, s, t, baby = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot + Math.sin(t * 2.2) * 0.04);
  for (const k of [-1, 1]) cut(P_rr(k * 170 - 14, -250, 28, 250, 6), '#6E4A30', { shadow: 0.5, edge: 3 });
  if (baby > 0) { ctx.save(); ctx.globalAlpha = baby; cut(P_circ(-40, -130, 52), P.skin, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(40, -100, 110, 62, 0.08, 0, TAU); }, '#F3E9D2', { shadow: 0.4, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-210, -170); ctx.lineTo(210, -170); ctx.quadraticCurveTo(190, -20, 0, -10); ctx.quadraticCurveTo(-190, -20, -210, -170); ctx.closePath(); }, P.wine);
  cut(P_rr(-215, -184, 430, 24, 10), P.gold, { shadow: 0.4, edge: 3 });
  ctx.restore();
}
/** a young prince: robe in a colour, small gold crown */
export function prince(x, y, h, col, dir = 1, bob = 0) {
  const s = h / 640; ctx.save(); ctx.translate(x, y - bob); ctx.scale(s * dir, s);
  cut(P_poly([[-60, -400], [60, -400], [100, 0], [-100, 0]]), col); rr(-84, -170, 168, 20, 6); ctx.fillStyle = P.gold; ctx.fill();
  for (const k of [-1, 1]) cut(P_rr(k * 66 - 16, -390, 32, 190, 16), col, { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -470, 62), P.skin); cut(P_poly([[-50, -520], [-56, -590], [-26, -552], [0, -604], [26, -552], [56, -590], [50, -520]]), P.gold, { shadow: 0.4, edge: 4 });
  ctx.restore();
}
export function coins(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) cut(P_circ(-90 + r * 45 + c * 90, -r * 40, 46), P.gold, { shadow: 0.4, edge: 3 }); ctx.restore(); }
export function crown(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-80, 0], [-95, -110], [-45, -60], [0, -140], [45, -60], [95, -110], [80, 0]]), P.gold, { shadow: 0.5, edge: 4 }); cut(P_rr(-80, 0, 160, 26, 8), '#A87A22', { shadow: 0.4, edge: 3 }); ctx.restore(); }
export function bowl(x, y, s, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { const g = ctx.createRadialGradient(0, -30, 10, 0, -30, 150); g.addColorStop(0, `rgba(242,193,78,${0.7 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -190, 320, 320); } cut(() => { ctx.beginPath(); ctx.moveTo(-90, -30); ctx.lineTo(90, -30); ctx.quadraticCurveTo(80, 60, 0, 64); ctx.quadraticCurveTo(-80, 60, -90, -30); ctx.closePath(); }, P.gold, { shadow: 0.6, edge: 4 }); cut(P_circ(0, -48, 36), '#F3E9D2', { shadow: 0, edge: 3 }); ctx.restore(); }

// the cut-index helper: a shot starts a hair before its line
export const cutAt = (i) => (i === 0 ? 0 : L(i) - 0.08);
export const pop = (lt, a, d = 0.3) => (lt > a ? eob(seg(lt, a, a + d)) : 0);


// ---- added in Part 2 ----
export function boulder(x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-210, 0], [-190, -170], [-90, -300], [60, -330], [170, -230], [220, -80], [200, 0]]), '#8D8A84', { shadow: 0.7, edge: 5 }); cut(P_poly([[-90, -300], [60, -330], [20, -160], [-110, -150]]), '#A6A39C', { shadow: 0.3, edge: 3 }); ctx.restore(); }
export function hut(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-170, -200, 340, 200, 6), '#B58A5A', { shadow: 0.7, edge: 5 }); cut(P_poly([[-230, -190], [0, -380], [230, -190]]), '#8A6A3F', { shadow: 0.7, edge: 5 }); cut(P_rr(-40, -140, 80, 140, 40), '#4A3A2E', { shadow: 0.3, edge: 3 }); ctx.restore(); }
export function forest(t, green = 0, y = 1420) { const cols = ['#2E4A38', '#3E5F3F', '#4F6D4A', '#5E8A4B']; const c = cols[Math.min(3, Math.round(green * 3))]; for (const [x, s] of [[60, 1.5], [230, 1.1], [120, 0.9], [380, 0.8], [700, 0.8], [880, 1.2], [1010, 1.5], [800, 0.9]]) tree(x, y, s, c); }
export function sparkles(cx, cy, t, n = 10, R = 260) { for (let i = 0; i < n; i++) { const a = i / n * TAU + t * 0.6, r = R * (0.5 + 0.5 * ((t * 0.7 + i * 0.37) % 1)); circle(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 8 + 6 * rnd(i), '#F2C14E'); } }

// ── Part 3 ──
/** Shiva's great bow: a thick paper crescent with gold tips. broken 0..1 splits it into two halves. */
export function bow(x, y, s = 1, broken = 0, glow = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 420); g.addColorStop(0, `rgba(240,200,110,${0.55 * glow})`); g.addColorStop(1, 'rgba(240,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(-440, -440, 880, 880); }
  const half = (sign) => {
    const g = broken * 90;
    ctx.save(); ctx.translate(sign * g, broken * 40 * (sign > 0 ? 1 : 0.4)); ctx.rotate(sign * broken * 0.35);
    const path = () => { ctx.beginPath(); ctx.moveTo(0, -300); ctx.quadraticCurveTo(sign * 230, -150, sign * 200, 0); ctx.quadraticCurveTo(sign * 230, 150, 0, 300); ctx.quadraticCurveTo(sign * 150, 140, sign * 125, 0); ctx.quadraticCurveTo(sign * 150, -140, 0, -300); ctx.closePath(); };
    // flip so each half is a half-crescent opening toward the middle
    ctx.save(); ctx.scale(1, 1); cut(() => { ctx.beginPath(); ctx.moveTo(0, -300); ctx.bezierCurveTo(sign * 260, -250, sign * 260, -80, sign * 150, 0); ctx.lineTo(sign * 110, 0); ctx.bezierCurveTo(sign * 200, -80, sign * 200, -200, 0, -250); ctx.closePath(); }, P.ink, { shadow: 0.7, edge: 4 }); ctx.restore();
    ctx.restore();
  };
  // draw as one crescent when intact: two mirrored top/bottom halves meeting at the grip
  for (const sg of [-1, 1]) {
    ctx.save(); ctx.translate(0, sg * broken * 60); ctx.rotate(sg * broken * 0.3);
    cut(() => { ctx.beginPath(); ctx.moveTo(-60, 0); ctx.bezierCurveTo(-60, sg * 120, -20, sg * 300, 210, sg * 330); ctx.lineTo(210, sg * 290); ctx.bezierCurveTo(10, sg * 270, 20, sg * 120, 40, 0); ctx.closePath(); }, '#3B2A22', { shadow: 0.7, edge: 4 });
    cut(P_circ(210, sg * 310, 24), P.gold, { shadow: 0.4, edge: 3 });
    ctx.restore();
  }
  if (!broken) { cut(P_rr(-70, -40, 120, 80, 14), P.gold, { shadow: 0.5, edge: 4 }); line([[210, -310], [210, 310]], P.sepia, 5); }
  ctx.restore();
}
/** a low wooden stand for the bow */
export function stand(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-300, 0], [300, 0], [260, -60], [-260, -60]]), P.sepia); cut(P_rr(-240, -20, 480, 40, 6), P.stoneDark, { shadow: 0.3, edge: 3 }); ctx.restore(); }

// --- Part 5 shapes ---
export function boat(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_poly([[-260, -40], [260, -40], [200, 50], [-200, 50]]), '#8A6A3F', { shadow: 0.7, edge: 5 }); cut(P_poly([[-270, -40], [-330, -90], [-230, -40]]), '#8A6A3F', { shadow: 0.4, edge: 4 }); cut(P_poly([[270, -40], [330, -90], [230, -40]]), '#8A6A3F', { shadow: 0.4, edge: 4 }); cut(P_rr(-200, -10, 400, 14, 4), '#B58A5A', { shadow: 0, edge: 3 }); ctx.restore(); }
export function hills(y, cols = ['#8E9B66', '#6F8250'], s = 1) { cut(P_poly([[-300, y], [-100 * s + 120, y - 330 * s], [180, y - 120 * s], [420, y - 460 * s], [700, y - 150 * s], [900, y - 380 * s], [W + 300, y]]), cols[0], { shadow: 0.6, edge: 5 }); cut(P_poly([[-300, y], [60, y - 200 * s], [330, y - 60 * s], [560, y - 250 * s], [820, y - 80 * s], [W + 300, y]]), cols[1], { shadow: 0.5, edge: 5 }); }
export function paduka(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 160); g.addColorStop(0, `rgba(242,193,78,${0.7 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-170, -180, 340, 340); } for (const k of [-1, 1]) { cut(P_rr(k * 70 - 55, -22, 110, 44, 22), '#B58A5A', { shadow: 0.6, edge: 4 }); cut(P_circ(k * 70 - 18, -30, 11), P.gold, { shadow: 0.3, edge: 3 }); } ctx.restore(); }
export function throne(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-150, 0], [-150, -380], [-90, -440], [90, -440], [150, -380], [150, 0]]), P.wine, { shadow: 0.7, edge: 5 }); cut(P_rr(-190, -150, 380, 40, 8), P.gold, { shadow: 0.5, edge: 4 }); cut(P_rr(-210, -110, 420, 110, 10), '#A87A22', { shadow: 0.6, edge: 4 }); cut(P_circ(0, -330, 36), P.gold, { shadow: 0.4, edge: 3 }); ctx.restore(); }
export function fireAltar(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-110, -50, 220, 50, 8), '#8D8A84', { shadow: 0.6, edge: 4 }); cut(P_rr(-70, -90, 140, 40, 8), '#A6A39C', { shadow: 0.4, edge: 3 }); ctx.restore(); flame(x, y - 90 * s, 0.9 * s, t, 5); }
export function lotus(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const a of [-0.9, 0.9, -0.45, 0.45, 0]) { ctx.save(); ctx.rotate(a); cut(P_poly([[0, 0], [-34, -70], [0, -130], [34, -70]]), a === 0 ? '#F0B6C0' : '#E48FA0', { shadow: 0.4, edge: 3 }); ctx.restore(); } ctx.restore(); }
// ── Part 7 shapes ──
/** golden deer made of cut paper (dir 1 = facing right). run = walking phase */
export function deer(x, y, s = 1, dir = 1, run = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = Math.sin(run) * 22;
  for (const [lx, k] of [[-110, 1], [-70, -1], [90, -1], [130, 1]]) cut(P_poly([[lx - 12, -140], [lx + 12, -140], [lx + 8 + k * w, 0], [lx - 8 + k * w, 0]]), '#B8861F', { shadow: 0.5, edge: 3 });
  cut(P_rr(-170, -260, 360, 140, 70), '#E3B23C', { shadow: 0.7, edge: 5 });
  cut(P_poly([[130, -230], [190, -330], [250, -350], [262, -300], [200, -250]]), '#E3B23C', { shadow: 0.5, edge: 4 });
  cut(P_circ(240, -330, 46), '#EDC25A', { shadow: 0.5, edge: 4 });
  cut(P_poly([[215, -360], [190, -470], [230, -420], [250, -500], [262, -400], [300, -460], [280, -360]]), '#A87A22', { shadow: 0.4, edge: 3 });
  for (const [px, py] of [[-110, -210], [-40, -230], [30, -200], [100, -225], [-60, -165], [50, -160]]) circle(px, py, 13, '#F6E2A0');
  circle(252, -340, 7, P.ink); ctx.restore(); }
/** paper chariot-ship in the sky (Pushpaka vimana) */
export function vimana(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 8); ctx.scale(s, s);
  cut(P_poly([[-300, -30], [300, -30], [230, 70], [-230, 70]]), P.gold, { shadow: 0.7, edge: 5 });
  cut(P_poly([[-300, -30], [-400, -110], [-330, -10]]), '#A87A22', { shadow: 0.4, edge: 4 }); cut(P_poly([[300, -30], [400, -110], [330, -10]]), '#A87A22', { shadow: 0.4, edge: 4 });
  cut(P_poly([[-120, -30], [-60, -190], [60, -190], [120, -30]]), '#F3E9D2', { shadow: 0.5, edge: 4 });
  cut(P_poly([[-60, -190], [0, -290], [60, -190]]), P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** Ravana: dark plum robe, broad gold crown with many peaks */
export function ravana(x, y, h = 560, dir = 1) { prince(x, y, h, '#3A2A38', dir, 0); const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_poly([[-120, -560], [-140, -650], [-90, -610], [-60, -690], [-25, -630], [0, -720], [25, -630], [60, -690], [90, -610], [140, -650], [120, -560]]), P.gold, { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** ascetic in saffron robe with staff and hood */
export function sadhu(x, y, h = 540, dir = 1, arm = 0) { const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_rr(150, -500, 16, 500, 6), '#6E4A30', { shadow: 0.5, edge: 3 });
  cut(P_poly([[-70, -470], [70, -470], [110, 0], [-110, 0]]), '#C97B2E'); cut(P_circ(0, -540, 66), P.skin);
  cut(() => { ctx.beginPath(); ctx.arc(0, -550, 76, Math.PI, TAU); ctx.lineTo(70, -500); ctx.lineTo(-70, -500); ctx.closePath(); }, '#9A5A1E', { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(30, -440); ctx.rotate((-(arm) - 10) * Math.PI / 180); ctx.roundRect(-20, 0, 40, 220, 20); ctx.restore(); }, '#C97B2E', { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** crimson boundary ring drawn around a spot, p = 0..1 */
export function rekha(cx, cy, rx, ry, p) { if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.strokeStyle = P.crimson; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
// ── Part 8 shapes ──
/** paper vulture Jatayu (dir 1 = facing right). hurt = 1 lowers the head and droops the wing */
export function vulture(x, y, s = 1, dir = 1, hurt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_poly([[-60, -10], [-20, -190], [200, -190], [230, -10]]), '#7A5A3A', { shadow: 0.7, edge: 5 });
  cut(P_poly([[-250, -40 + hurt * 70], [-60, -170], [60, -80], [-120, 10 + hurt * 20]]), '#9A7650', { shadow: 0.6, edge: 4 });
  cut(P_poly([[-300, -10 + hurt * 70], [-200, -60 + hurt * 70], [-120, 30 + hurt * 20]]), '#5E4429', { shadow: 0.4, edge: 3 });
  cut(P_rr(130, -250 + hurt * 40, 50, 100, 22), '#7A5A3A', { shadow: 0.5, edge: 4 });
  cut(P_circ(175, -260 + hurt * 60, 52), '#F1E3C6', { shadow: 0.6, edge: 4 });
  cut(P_poly([[210, -270 + hurt * 60], [290, -235 + hurt * 60], [212, -225 + hurt * 60]]), P.gold, { shadow: 0.4, edge: 3 });
  circle(188, -272 + hurt * 60, 7, P.ink);
  for (const lx of [40, 110]) cut(P_rr(lx, -20, 16, 40, 6), '#5E4429', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** gentle cut-paper kabandha: plum mound with long arms; free (0..1) turns it gold with a glow */
export function kabandha(x, y, s = 1, free = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = free > 0.5 ? '#D9A93A' : '#5A4660', arm = free > 0.5 ? '#E8C262' : '#6E5878';
  if (free > 0) { const g = ctx.createRadialGradient(0, -200, 20, 0, -200, 320); g.addColorStop(0, `rgba(242,193,78,${0.6 * free})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -520, 680, 680); }
  cut(P_poly([[-300, -300 + free * 120], [-170, -230], [-170, -150], [-310, -160 + free * 100]]), arm, { shadow: 0.6, edge: 4 });
  cut(P_poly([[300, -300 + free * 120], [170, -230], [170, -150], [310, -160 + free * 100]]), arm, { shadow: 0.6, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -190, 190, 190, 0, 0, TAU); }, body, { shadow: 0.7, edge: 5 });
  cut(P_circ(-60, -230, 20), '#F1E3C6', { shadow: 0, edge: 2 }); cut(P_circ(60, -230, 20), '#F1E3C6', { shadow: 0, edge: 2 });
  circle(-60, -230, 9, P.ink); circle(60, -230, 9, P.ink); ctx.restore(); }
/** woven basket piled with berries (wine-red) */
export function berries(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [bx, by] of [[-60, -90], [-10, -110], [45, -92], [-30, -60], [30, -58], [0, -140], [-80, -50], [80, -52]]) cut(P_circ(bx, by, 30), '#8C2F4A', { shadow: 0.5, edge: 3 });
  cut(P_poly([[-130, -70], [130, -70], [100, 20], [-100, 20]]), '#B58A5A', { shadow: 0.7, edge: 5 });
  for (const k of [-60, 0, 60]) { ctx.save(); ctx.strokeStyle = '#8A6A3F'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(k, -66); ctx.lineTo(k * 0.8, 16); ctx.stroke(); ctx.restore(); } ctx.restore(); }
/** still lake with lotus and a cut-paper shoreline */
export function pampa(t, y = 1150) { cut(() => { ctx.beginPath(); ctx.ellipse(540, y + 200, 640, 250, 0, 0, TAU); }, P.sea, { shadow: 0.7, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(540, y + 240, 480, 170, 0, 0, TAU); }, P.seaDark, { shadow: 0.4, edge: 4 });
  for (const [lx, ly, ls] of [[250, y + 200, 0.6], [560, y + 270, 0.75], [820, y + 190, 0.55]]) lotus(lx, ly + Math.sin(t * 1.5 + lx) * 5, ls); }
/** vanara (monkey-folk) figure: robe colour, optional crown, tail curl. Hanuman = orange robe, Sugriva = deep gold + crown. */
export function vanara(x, y, h = 540, robe = '#E07A1F', dir = 1, crownOn = false, arm = 0) { const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-90, -120); ctx.bezierCurveTo(-210, -150, -230, -330, -140, -380); ctx.lineWidth = 0; ctx.lineTo(-120, -350); ctx.bezierCurveTo(-180, -300, -170, -190, -70, -160); ctx.closePath(); }, '#B07A45', { shadow: 0.5, edge: 4 });
  cut(P_poly([[-66, -420], [66, -420], [105, 0], [-105, 0]]), robe);
  cut(P_rr(-88, -170, 176, 20, 6), P.gold, { shadow: 0.3, edge: 3 });
  for (const k of [-1, 1]) cut(P_rr(k * 68 - 17, -410 + (k === 1 ? -arm * 2 : 0), 34, 190, 17), '#B07A45', { shadow: 0.4, edge: 4 });
  for (const k of [-1, 1]) cut(P_circ(k * 68, -470, 28), '#B07A45', { shadow: 0.3, edge: 3 });
  cut(P_circ(0, -490, 66), '#B07A45'); cut(P_circ(-58, -498, 24), '#D9A777', { shadow: 0, edge: 3 }); cut(P_circ(58, -498, 24), '#D9A777', { shadow: 0, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -468, 40, 34, 0, 0, TAU); }, '#E7C79A', { shadow: 0, edge: 3 });
  if (crownOn) cut(P_poly([[-50, -540], [-56, -612], [-26, -574], [0, -626], [26, -574], [56, -612], [50, -540]]), P.gold, { shadow: 0.4, edge: 4 });
  ctx.restore(); }
/** the little bundle of dropped jewels (necklace, bangles) on a cloth */
export function gahne(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, -30, 10, 0, -30, 170); g.addColorStop(0, `rgba(242,193,78,${0.6 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-180, -210, 360, 360); }
  cut(P_poly([[-150, 0], [150, 0], [120, -60], [-120, -60]]), P.crimson, { shadow: 0.6, edge: 4 });
  for (const [bx, by] of [[-60, -80], [0, -96], [60, -80]]) { cut(() => { ctx.beginPath(); ctx.ellipse(bx, by, 40, 40, 0, 0, TAU); ctx.moveTo(bx + 24, by); ctx.ellipse(bx, by, 24, 24, 0, 0, TAU, true); }, P.gold, { shadow: 0.4, edge: 3 }); }
  for (let i = 0; i < 7; i++) cut(P_circ(-90 + i * 30, -30 + Math.abs(i - 3) * -6, 12), '#F3E9D2', { shadow: 0.2, edge: 2 }); ctx.restore(); }
/** Kishkindha: a hill-city with a cave gate, little flags and windows */
export function kishkindha(x, y, s = 1, flags = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-320, 0], [-250, -230], [-120, -330], [0, -420], [130, -340], [260, -240], [330, 0]]), '#8D8A84', { shadow: 0.7, edge: 5 });
  cut(P_poly([[-120, -330], [0, -420], [130, -340], [20, -250]]), '#A6A39C', { shadow: 0.3, edge: 3 });
  cut(P_rr(-70, -190, 140, 190, 70), '#4A3A2E', { shadow: 0.3, edge: 4 });
  for (const [wx, wy] of [[-190, -120], [190, -120], [-110, -250], [110, -250]]) cut(P_rr(wx - 22, wy - 34, 44, 68, 22), '#4A3A2E', { shadow: 0.2, edge: 3 });
  if (flags > 0) for (const fx of [-260, 0, 250]) { const fy = fx === 0 ? -420 : -230; ctx.save(); ctx.globalAlpha = Math.min(1, flags); cut(P_rr(fx - 3, fy - 130, 6, 130, 2), '#6E4A30', { shadow: 0.3, edge: 2 }); cut(P_poly([[fx + 3, fy - 130], [fx + 70, fy - 105], [fx + 3, fy - 80]]), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }
  ctx.restore(); }
/** paper rain cloud with falling drops */
export function rain(t, y = 300, a = 1) { ctx.save(); ctx.globalAlpha = a;
  for (const [cx, cy, r] of [[200, y, 130], [420, y - 40, 170], [680, y - 10, 150], [900, y + 20, 130]]) cut(P_circ(cx, cy, r), '#7C8796', { shadow: 0.6, edge: 5 });
  for (let i = 0; i < 38; i++) { const x = 60 + (i * 97) % 960, yy = y + 140 + ((t * 520 + i * 173) % 880); ctx.strokeStyle = '#4F6D8A'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x - 10, yy + 34); ctx.stroke(); }
  ctx.restore(); }
/** gold signet ring */
export function ring(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 170); g.addColorStop(0, `rgba(242,193,78,${0.7 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-180, -180, 360, 360); }
  cut(() => { ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.moveTo(56, 0); ctx.arc(0, 0, 56, 0, TAU, true); }, P.gold, { shadow: 0.5, edge: 4 });
  cut(P_poly([[0, -122], [34, -92], [0, -62], [-34, -92]]), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }
// ── Part 11 shapes ──
/** Lanka: golden island city with towers and domes */
export function lanka(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 420, 70, 0, 0, TAU); }, '#8A6A3F', { shadow: 0.6, edge: 5 });
  for (const [tx, tw, th] of [[-250, 90, 200], [-120, 110, 300], [0, 130, 420], [130, 110, 300], [260, 90, 200]]) { cut(P_rr(tx - tw / 2, -th, tw, th, 6), P.gold, { shadow: 0.6, edge: 4 }); cut(P_poly([[tx - tw / 2 - 8, -th], [tx, -th - tw * 0.8], [tx + tw / 2 + 8, -th]]), '#A87A22', { shadow: 0.5, edge: 4 }); cut(P_rr(tx - 14, -th * 0.55, 28, 50, 14), '#4A3A2E', { shadow: 0.2, edge: 3 }); }
  if (glow) { ctx.globalAlpha = glow; for (const [fx, fy, fs] of [[-250, -210, 0.55], [0, -440, 0.7], [260, -210, 0.55]]) flame(fx, fy, fs, performance.now() / 1000, fx); }
  ctx.restore(); }
/** blossoming ashoka tree */
export function ashoka(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-20, -260, 40, 260, 6), '#6E4A30', { shadow: 0.5, edge: 3 });
  for (const [cx, cy, r] of [[-110, -300, 110], [110, -310, 115], [0, -400, 130]]) cut(P_circ(cx, cy, r), '#5E8A4B', { shadow: 0.6, edge: 4 });
  for (const [bx, by] of [[-120, -320], [-30, -440], [90, -340], [150, -280], [-60, -270], [30, -370], [-170, -270]]) cut(P_circ(bx, by, 22), '#E8704A', { shadow: 0.3, edge: 3 });
  ctx.restore(); }
/** chudamani: gold hair jewel with a crimson stone and glow */
export function chudamani(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 190); g.addColorStop(0, `rgba(242,193,78,${0.75 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 400, 400); }
  cut(P_poly([[0, -110], [80, -30], [50, 80], [-50, 80], [-80, -30]]), P.gold, { shadow: 0.6, edge: 4 });
  cut(P_poly([[0, -60], [40, -20], [0, 40], [-40, -20]]), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }

// Part 12 shapes
export function setu(x0, x1, y, p, t = 0) { // stone bridge laid from x0 toward x1 up to progress p (0..1)
  const n = 14, w = (x1 - x0) / n; const k = Math.floor(clamp(p) * n + 0.0001);
  for (let i = 0; i < k; i++) { const dy = Math.sin(i * 1.7) * 4; cut(P_rr(x0 + i * w, y + dy - 22, w + 6, 44, 10), i % 2 ? '#A6A39C' : '#8D8A84', { shadow: 0.6, edge: 4 }); }
}
export function vanaraRow(x, y, n, gap, h, dir = 1, t = 0, robe = '#E07A1F') { for (let i = 0; i < n; i++) vanara(x + i * gap * dir, y + Math.sin(t * 6 + i) * 4, h, i % 2 ? '#C9772B' : robe, dir, false, 0); }
// ── Part 13 shapes ──
/** hand-held torch of paper flame */
export function torch(x, y, s = 1, t = 0, seed = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-12, -240, 24, 240, 6), '#6E4A30', { shadow: 0.5, edge: 3 }); ctx.restore(); flame(x, y - 240 * s, 0.55 * s, t, seed); }
/** the Sanjeevani mountain: green peaks with glowing golden herbs */
export function sanjeevani(x, y, s = 1, glow = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, -200, 20, 0, -200, 360); g.addColorStop(0, `rgba(242,193,78,${0.6 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-380, -560, 760, 760); }
  cut(P_poly([[-300, 0], [-170, -230], [-60, -150], [60, -380], [190, -190], [300, 0]]), '#5E8A4B', { shadow: 0.7, edge: 5 });
  cut(P_poly([[60, -380], [190, -190], [110, -210], [20, -240]]), '#F3E9D2', { shadow: 0.3, edge: 3 });
  cut(P_poly([[-300, 0], [-120, -110], [20, -40], [150, -100], [300, 0]]), '#3E5F3F', { shadow: 0.5, edge: 4 });
  for (const [hx, hy] of [[-150, -180], [-40, -110], [90, -250], [160, -120], [-90, -50]]) circle(hx, hy - 6 * Math.sin(t * 4 + hx), 14, '#F2C14E');
  ctx.restore(); }
/** a figure lying down, wounded (rotated prince) */
export function lying(x, y, h, col, rot = -Math.PI / 2) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); prince(0, 0, h, col, 1, 0); ctx.restore(); }
// ── Part 14 shapes ──
/** Ravana's great crown with ten peaks (paper, gold), rot tilts it as it falls */
export function tenCrown(x, y, s = 1, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const pts = [[-330, 0], [-330, -120]]; for (let i = 0; i < 10; i++) { const px = -330 + i * 73 + 36; pts.push([px - 36, -120], [px, -240 - (i % 2 ? 0 : 40)]); } pts.push([330, -120], [330, 0]);
  cut(P_poly(pts), P.gold, { shadow: 0.6, edge: 5 }); cut(P_rr(-340, -30, 680, 50, 10), '#A87A22', { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 5; i++) cut(P_circ(-240 + i * 120, -6, 18), P.crimson, { shadow: 0.2, edge: 2 }); ctx.restore(); }

/** diya: small clay lamp with a paper flame (Part 15) */
export function diya(x, y, s = 1, t = 0, seed = 0, lit = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, -34); ctx.lineTo(60, -34); ctx.quadraticCurveTo(52, 22, 0, 26); ctx.quadraticCurveTo(-52, 22, -60, -34); ctx.closePath(); }, '#C97B3E', { shadow: 0.6, edge: 4 });
  cut(P_poly([[56, -30], [96, -44], [66, -14]]), '#C97B3E', { shadow: 0.4, edge: 3 });
  ctx.restore(); if (lit > 0) { ctx.save(); ctx.globalAlpha = clamp(lit); flame(x + 10 * s, y - 34 * s, 0.28 * s, t, seed); ctx.restore(); } }
export function diyaRow(x0, x1, y, n, s, t, lit = 1) { for (let i = 0; i < n; i++) diya(lerp(x0, x1, n === 1 ? 0.5 : i / (n - 1)), y, s, t, i, clamp(lit * n - i)); }
// ── Fact shapes ──
/** subscribe button: crimson paper pill with a white triangle and a gold bell */
export function subButton(x, y, s = 1, press = 0) { ctx.save(); ctx.translate(x, y + press * 8); ctx.scale(s, s);
  cut(P_rr(-230, -70, 460, 140, 70), P.crimson, { shadow: 0.7, edge: 5 });
  cut(P_poly([[-120, -36], [-120, 36], [-62, 0]]), '#F3E9D2', { shadow: 0.3, edge: 3 });
  cut(P_rr(-30, -22, 220, 44, 22), '#F3E9D2', { shadow: 0.2, edge: 3 });
  ctx.restore(); }
export function bell(x, y, s = 1, swing = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-90, 60); ctx.quadraticCurveTo(-80, -10, -50, -60); ctx.quadraticCurveTo(0, -110, 50, -60); ctx.quadraticCurveTo(80, -10, 90, 60); ctx.closePath(); }, P.gold, { shadow: 0.6, edge: 4 });
  cut(P_circ(0, 82, 22), '#A87A22', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a stone with a word written on it */
export function runeStone(x, y, s = 1, text = 'राम', a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-150, 0], [-130, -110], [-40, -170], [80, -160], [150, -80], [140, 0]]), '#8D8A84', { shadow: 0.7, edge: 5 });
  ctx.font = `700 90px "Noto Serif Devanagari", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = P.crimson; ctx.fillText(text, 0, -75); ctx.restore(); }
/** Ganesha: elephant-headed figure in saffron, gold crown, one tusk */
export function ganesha(x, y, h = 560, dir = 1, arm = 0) { const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_poly([[-80, -420], [80, -420], [130, 0], [-130, 0]]), '#D9772B'); cut(P_circ(0, -250, 95), '#E9A04A', { shadow: 0.4, edge: 4 });
  rr(-110, -170, 220, 20, 6); ctx.fillStyle = P.gold; ctx.fill();
  cut(P_rr(70, -400 + arm * 0.2, 36, 200, 18), '#D9772B', { shadow: 0.5, edge: 4 }); cut(P_rr(-106, -400, 36, 200, 18), '#D9772B', { shadow: 0.5, edge: 4 });
  for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(k * 105, -505, 62, 84, k * 0.2, 0, TAU); }, '#B7ADA0', { shadow: 0.5, edge: 4 });
  cut(P_circ(0, -500, 84), '#A9A096', { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-30, -470); ctx.quadraticCurveTo(-34, -360, 20, -340); ctx.quadraticCurveTo(70, -330, 56, -380); ctx.lineTo(34, -372); ctx.quadraticCurveTo(38, -392, 24, -396); ctx.quadraticCurveTo(30, -440, 30, -470); ctx.closePath(); }, '#A9A096', { shadow: 0.5, edge: 4 });
  cut(P_poly([[44, -445], [78, -380], [52, -408]]), '#F7EFDC', { shadow: 0.3, edge: 3 });
  for (const k of [-1, 1]) circle(k * 34, -520, 7, P.ink);
  cut(P_poly([[-62, -570], [-70, -650], [-30, -610], [0, -668], [30, -610], [70, -650], [62, -570]]), P.gold, { shadow: 0.4, edge: 4 });
  ctx.restore(); }
/** palm-leaf manuscript; p = 0..1 how many lines are written */
export function leaf(x, y, s = 1, p = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -90, 520, 180, 14), '#E6D7A0', { shadow: 0.8, edge: 5 });
  const n = 6; for (let i = 0; i < n; i++) { const q = clamp(p * n - i); if (q > 0) { ctx.fillStyle = P.ink; ctx.fillRect(-225, -60 + i * 26, 450 * q, 7); } }
  ctx.restore(); }
/** a reed pen (kalam) pointing down-left, tip at (x, y) */
export function kalam(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[0, 0], [-14, -60], [200, -300], [222, -276], [18, -50]]), P.gold, { shadow: 0.6, edge: 4 }); cut(P_poly([[0, 0], [-14, -60], [18, -50]]), P.ink, { shadow: 0.2, edge: 2 });
  ctx.restore(); }
/** big paper sun with glow rays (the "fruit" in the Hanuman story) */
export function bigSun(x, y, r = 170, t = 0) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.2; ctx.save(); ctx.translate(x, y); ctx.rotate(a); cut(P_poly([[-26, -r - 14], [0, -r - 90], [26, -r - 14]]), '#F2C14E', { shadow: 0.3, edge: 3 }); ctx.restore(); }
  cut(P_circ(x, y, r), '#EFA93A', { shadow: 0.6, edge: 5 }); cut(P_circ(x, y, r * 0.72), '#F6CF73', { shadow: 0.2, edge: 3 }); }
/** Indra's vajra: gold double-pronged thunderbolt, centred on (x,y), pointing along rot */
export function vajra(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-26, -90, 52, 180, 20), '#A87A22', { shadow: 0.6, edge: 4 });
  for (const k of [-1, 1]) { cut(P_poly([[-34, k * 80], [34, k * 80], [60, k * 150], [0, k * 230], [-60, k * 150]]), P.gold, { shadow: 0.6, edge: 4 }); cut(P_poly([[-14, k * 100], [14, k * 100], [0, k * 200]]), '#F6DFA0', { shadow: 0.2, edge: 2 }); }
  ctx.restore(); }
/** Fact 4 shapes: Mount Mandara (churning rod), Vasuki serpent, Kurma tortoise, milk-ocean waves, amrit kalash */
export function mandara(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-230, 0], [-120, -330], [-40, -520], [0, -640], [50, -520], [130, -330], [230, 0]]), '#8D7A62', { shadow: 0.8, edge: 5 });
  cut(P_poly([[-120, -330], [-40, -520], [0, -640], [50, -520], [130, -330], [60, -350], [10, -300], [-50, -360]]), '#C9BBA3', { shadow: 0.3, edge: 3 });
  cut(P_poly([[-230, 0], [-150, -200], [-60, -120], [20, -230], [120, -100], [230, 0]]), '#6F5E49', { shadow: 0.4, edge: 3 });
  ctx.restore(); }
export function vasuki(x, y, w = 800, t = 0, amp = 50, hood = 1) { // serpent laid horizontally, head at right end
  const n = 26, r0 = 44; for (let i = 0; i < n; i++) { const u = i / (n - 1), px = x - w / 2 + u * w, py = y + Math.sin(u * 9 + t * 3) * amp; cut(P_circ(px, py, r0 * (0.75 + 0.25 * u)), i % 2 ? '#2F5E57' : '#3E7A6C', { shadow: 0.3, edge: 3 }); }
  if (hood) { const hx = x + w / 2 + 20, hy = y + Math.sin(9 + t * 3) * amp - 30; cut(P_poly([[hx - 40, hy + 60], [hx - 20, hy - 70], [hx + 50, hy - 100], [hx + 110, hy - 70], [hx + 130, hy + 60]]), '#2F5E57', { shadow: 0.6, edge: 4 }); cut(P_circ(hx + 50, hy - 20, 14), '#F4EBD2', { shadow: 0, edge: 0 }); cut(P_circ(hx + 54, hy - 20, 6), '#3E2C1E', { shadow: 0, edge: 0 }); } }
export function kurma(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = Math.sin(t * 2) * 4;
  for (const dx of [-170, 130]) cut(P_rr(dx, -30, 70, 60, 26), '#6C8F4E', { shadow: 0.5, edge: 3 });
  cut(P_circ(250, -30 + b, 62), '#6C8F4E', { shadow: 0.6, edge: 4 }); cut(P_circ(268, -42 + b, 11), '#F4EBD2', { shadow: 0, edge: 0 }); cut(P_circ(272, -42 + b, 5), '#3E2C1E', { shadow: 0, edge: 0 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -10, 240, 170, 0, Math.PI, 0); ctx.closePath(); }, '#4F6D4A', { shadow: 0.8, edge: 5 });
  for (const [px, py] of [[-110, -80], [0, -110], [110, -80], [-50, -40], [60, -40]]) cut(P_poly([[px - 40, py], [px - 18, py - 38], [px + 18, py - 38], [px + 40, py], [px + 18, py + 30], [px - 18, py + 30]]), '#7F9E5C', { shadow: 0.2, edge: 2 });
  ctx.restore(); }
export function milkSea(t, y = 1250, h = 600) { cut(P_rr(-300, y, W + 600, h + 600, 0), '#E9EEF0', { shadow: 0, edge: 0 }); for (let i = 0; i < 3; i++) { const yy = y + i * 110; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, yy); for (let X = -300; X <= W + 300; X += 40) ctx.lineTo(X, yy + Math.sin(X / 90 + t * 1.5 + i * 2) * 18); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, ['#F3F6F6', '#DCE6E8', '#C6D6DA'][i], { shadow: 0.4, edge: 3 }); } }

/** a stack of palm-leaf manuscripts: n leaves rise from base (x,y); p 0..1 reveals them bottom-up; hi = index to tint crimson (-1 none) */
export function pile(x, y, n = 10, s = 1, p = 1, hi = -1, wid = 420) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const q = clamp(p * n - i); if (q <= 0) continue; const off = (i % 2 ? 14 : -14) + Math.sin(i * 2.3) * 8; ctx.save(); ctx.globalAlpha = Math.min(1, q * 1.5);
    cut(P_rr(-wid / 2 + off, -(i + 1) * 46 * q, wid, 40, 8), i === hi ? P.crimson : (i % 3 === 0 ? '#E6D7A0' : i % 3 === 1 ? '#D9C58A' : '#EADFB4'), { shadow: 0.6, edge: 4 });
    ctx.fillStyle = P.ink; ctx.globalAlpha *= 0.5; ctx.fillRect(-wid / 2 + 30 + off, -(i + 1) * 46 * q + 17, wid - 60, 5); ctx.restore(); }
  ctx.restore();
}
/** a row of n equal blocks, one highlighted crimson (fraction picture) */
export function fifths(x, y, n = 5, hi = 0, s = 1, p = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const q = clamp(p * n - i); if (q <= 0) continue; ctx.save(); ctx.globalAlpha = q; cut(P_rr(-n * 90 + i * 180 + 6, -120, 168, 240, 12), i === hi ? P.crimson : '#E6D7A0', { shadow: 0.7, edge: 5 }); ctx.restore(); }
  ctx.restore();
}

// Fact 9: Karna's divine armour (kavach) and earrings (kundal), cut paper in gold.
export function kavach(x, y, s = 1, glow = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 260); g.addColorStop(0, `rgba(242,193,78,${0.75 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-280, -280, 560, 560); }
  cut(P_poly([[-150, -150], [-70, -170], [0, -140], [70, -170], [150, -150], [120, 40], [60, 150], [0, 180], [-60, 150], [-120, 40]]), P.gold, { shadow: 0.6, edge: 5 });
  cut(P_poly([[-90, -100], [0, -80], [90, -100], [70, 20], [0, 110], [-70, 20]]), '#E2A93B', { shadow: 0.3, edge: 3 });
  cut(P_circ(0, -10, 34), '#F7E3A1', { shadow: 0.3, edge: 3 });
  ctx.restore(); }
export function kundal(x, y, s = 1, glow = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 5, 0, 0, 120); g.addColorStop(0, `rgba(242,193,78,${0.7 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-130, -130, 260, 260); }
  cut(P_circ(0, 0, 44), P.gold, { shadow: 0.5, edge: 4 }); cut(P_circ(0, 0, 22), '#F7E3A1', { shadow: 0.2, edge: 3 }); cut(P_poly([[-14, 40], [14, 40], [0, 110]]), '#E2A93B', { shadow: 0.4, edge: 3 });
  ctx.restore(); }
export function arrowFly(x, y, s = 1, dir = 1, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_rr(-150, -5, 280, 10, 4), '#6E4A30', { shadow: 0.4, edge: 2 }); cut(P_poly([[130, -20], [185, 0], [130, 20]]), '#8D8A84', { shadow: 0.4, edge: 3 }); cut(P_poly([[-150, 0], [-185, -22], [-120, 0], [-185, 22]]), '#C9772B', { shadow: 0.3, edge: 2 });
  ctx.restore(); }

/** Mount Kailash: snow-capped paper peak */
export function kailash(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-420, 0], [-120, -420], [0, -640], [120, -430], [430, 0]]), '#8D8A84', { shadow: 0.7, edge: 5 });
  cut(P_poly([[-120, -420], [0, -640], [120, -430], [60, -380], [0, -440], [-50, -370]]), '#F3E9D2', { shadow: 0.3, edge: 4 });
  cut(P_poly([[-420, 0], [-200, -250], [-60, 0]]), '#A6A39C', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** Shiva: blue-grey robe, crescent moon, trident */
export function shiva(x, y, h = 520, dir = 1) { prince(x, y, h, '#6E87A8', dir, 0); const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_rr(150, -560, 14, 560, 6), '#6E4A30', { shadow: 0.4, edge: 3 }); for (const k of [-1, 0, 1]) cut(P_poly([[157 + k * 34 - 9, -560], [157 + k * 34 + 9, -560], [157 + k * 34, -660 - (k === 0 ? 40 : 0)]]), P.gold, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.arc(0, -620, 44, 0.5, TAU - 0.5); ctx.arc(14, -620, 34, TAU - 0.7, 0.7, true); ctx.closePath(); }, '#F3E9D2', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** veena: long neck, two gourds, strings; rot in radians */
export function veena(x, y, s = 1, rot = -0.35) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -14, 460, 28, 10), '#6E4A30', { shadow: 0.5, edge: 3 });
  cut(P_circ(-250, 0, 70), '#B58A5A', { shadow: 0.6, edge: 4 }); cut(P_circ(250, 0, 55), '#B58A5A', { shadow: 0.6, edge: 4 });
  ctx.strokeStyle = P.gold; ctx.lineWidth = 3; for (const o of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(-230, o); ctx.lineTo(250, o); ctx.stroke(); } ctx.restore(); }

/** termite mound (valmika), p = growth 0..1 */
export function anthill(x, y, s = 1, p = 1) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (0.25 + 0.75 * p));
  cut(P_poly([[-330, 0], [-250, -200], [-150, -330], [-70, -470], [0, -520], [70, -470], [150, -330], [250, -200], [330, 0]]), '#9C6B45', { shadow: 0.7, edge: 5 });
  cut(P_poly([[-200, 0], [-140, -170], [-60, -330], [0, -420], [60, -330], [140, -170], [200, 0]]), '#B9855A', { shadow: 0.3, edge: 3 });
  for (const [hx, hy] of [[-150, -90], [110, -140], [-30, -260], [170, -50]]) cut(P_circ(hx, hy, 22), '#4A3326', { shadow: 0, edge: 2 });
  ctx.restore(); }
export function ghada(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, -170, 20, 0, -170, 330); g.addColorStop(0, 'rgba(255,224,140,' + (0.55 * glow) + ')'); g.addColorStop(1, 'rgba(255,224,140,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -520, 680, 680); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-70, -330); ctx.lineTo(70, -330); ctx.lineTo(80, -285); ctx.bezierCurveTo(230, -250, 250, -40, 150, -10); ctx.lineTo(-150, -10); ctx.bezierCurveTo(-250, -40, -230, -250, -80, -285); ctx.closePath(); }, '#B8643A', { shadow: 0.7, edge: 5 });
  cut(P_rr(-96, -352, 192, 34, 14), '#9C4F2C', { shadow: 0.4, edge: 4 });
  cut(P_rr(-190, -205, 380, 26, 10), '#E8C06A', { shadow: 0.3, edge: 3 });
  for (const k of [-1, 0, 1]) cut(P_circ(k * 90, -120, 18), '#E8C06A', { shadow: 0.2, edge: 2 });
  ctx.restore(); }
export function bigHead(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, -150, 20, 0, -150, 340); g.addColorStop(0, 'rgba(255,224,140,' + (0.5 * glow) + ')'); g.addColorStop(1, 'rgba(255,224,140,0)'); ctx.fillStyle = g; ctx.fillRect(-360, -500, 720, 700); }
  cut(P_rr(-70, -40, 140, 130, 30), P.skin, { shadow: 0.5, edge: 4 });
  for (const k of [-1, 1]) cut(P_circ(k * 190, -150, 36), P.skin, { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -170, 190, 210, 0, 0, TAU); }, P.skin, { shadow: 0.7, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-70, -250, 50, 80, -0.5, 0, TAU); }, '#F6DDB6', { shadow: 0, edge: 0 });
  for (const k of [-1, 1]) { cut(P_circ(k * 72, -150, 17), '#2A1E1A', { shadow: 0, edge: 2 }); cut(P_rr(k * 72 - 38, -196, 76, 12, 5), '#2A1E1A', { shadow: 0, edge: 0 }); }
  cut(P_rr(-40, -70, 80, 12, 6), '#9A4B3A', { shadow: 0, edge: 0 });
  ctx.restore(); }
export function bhimaFig(x, y, h, dir = 1) { prince(x, y, h, '#8A4A32', dir, 0); }
export function hidimbiFig(x, y, h, dir = 1) { prince(x, y, h, '#3F6B52', dir, 0); }
export function ghatFig(x, y, h, dir = 1, bob = 0) { const s = h / 640; ctx.save(); ctx.translate(x, y - bob); ctx.scale(s * dir, s);
  cut(P_poly([[-70, -400], [70, -400], [120, 0], [-120, 0]]), '#4B4A6E'); rr(-100, -170, 200, 20, 6); ctx.fillStyle = P.gold; ctx.fill();
  for (const k of [-1, 1]) cut(P_rr(k * 80 - 18, -390, 36, 200, 16), '#4B4A6E', { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -470, 70), P.skin);
  ctx.restore(); }

/** Halahala: dark green-black poison cloud, centred (x,y) */
export function halahala(x, y, s = 1, t = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  const bl = [[-120, 20, 90], [0, -40, 120], [130, 10, 95], [-40, 70, 80], [70, 70, 75], [-170, -50, 55], [180, -40, 55]];
  bl.forEach(([dx, dy, r], i) => cut(P_circ(dx + Math.sin(t * 2 + i) * 8, dy + Math.cos(t * 2.3 + i) * 8, r), i % 2 ? '#2E4A3A' : '#1F3B30', { shadow: 0.6, edge: 4 }));
  ctx.restore(); }
/** crescent moon, gold */
export function crescent(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.arc(0, 0, 40, 0.5, TAU - 0.5); ctx.arc(14, 0, 32, TAU - 0.9, 0.9, true); ctx.closePath(); }, '#F2C14E', { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** trident (trishul) */
export function trishul(x, y, h = 600, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-8, -h, 16, h, 5), '#6E4A30', { shadow: 0.5, edge: 3 });
  cut(P_poly([[-50, -h + 10], [-50, -h - 90], [-36, -h - 40], [-8, -h - 40], [-8, -h + 10]]), '#C9A24B', { shadow: 0.4, edge: 3 }); cut(P_poly([[8, -h + 10], [8, -h - 40], [36, -h - 40], [50, -h - 90], [50, -h + 10]]), '#C9A24B', { shadow: 0.4, edge: 3 });
  cut(P_poly([[-12, -h - 30], [0, -h - 140], [12, -h - 30]]), '#C9A24B', { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** Shiva: pale ash body, dark matted hair with gold crescent, throat patch blue by `blue` (0..1) */
export function shivaNeel(x, y, h = 540, dir = 1, blue = 0, a = 1) { const s = h / 640; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * dir, s);
  cut(P_poly([[-70, -470], [70, -470], [110, 0], [-110, 0]]), '#E4E6EE'); cut(P_rr(-110, -120, 220, 70, 8), '#B9895A', { shadow: 0.3, edge: 3 });
  for (const k of [-1, 1]) cut(P_rr(k * 80 - 16, -450, 32, 200, 16), '#E4E6EE', { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -540, 66), P.skin); cut(P_rr(-24, -498, 48, 44, 12), blue > 0 ? '#3A64B4' : P.skin, { shadow: 0, edge: 0 });
  if (blue > 0) { ctx.save(); ctx.globalAlpha = blue; cut(P_rr(-28, -500, 56, 50, 14), '#2F56AA', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.arc(0, -552, 78, Math.PI, TAU); ctx.lineTo(74, -470); ctx.lineTo(-74, -470); ctx.closePath(); }, '#2A2A36', { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -540, 62), P.skin); cut(P_rr(-24, -498, 48, 44, 12), P.skin, { shadow: 0, edge: 0 });
  if (blue > 0) { ctx.save(); ctx.globalAlpha = blue; cut(P_rr(-26, -496, 52, 40, 14), '#2F56AA', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.arc(0, -560, 76, Math.PI, TAU); ctx.closePath(); }, '#2A2A36', { shadow: 0.3, edge: 3 });
  crescent(-4, -640, 1.0); ctx.restore(); }

// Fact 18: chakravyuha (concentric paper rings with offset gates), womb glow, zzz
export function chakra(x, y, s = 1, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const cols = ['#6E4A30', '#8A6A3F', '#B58A5A', '#C9A227', '#8A6A3F', '#B58A5A'];
  for (let i = 0; i < 6; i++) { const r = 330 - i * 52; cut(() => { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); }, cols[i], { shadow: 0.6, edge: 4 }); }
  for (let i = 0; i < 6; i++) { const r = 330 - i * 52, g = i * 1.1; ctx.save(); ctx.rotate(g); cut(P_rr(-24, -r - 4, 48, 56, 4), '#EFE3C4', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(P_circ(0, 0, 40), P.gold, { shadow: 0.5, edge: 4 }); ctx.restore(); }
export function womb(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, 'rgba(242,193,78,0.8)'); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -160, 320, 320);
  cut(P_circ(0, 0, 70), '#F3E9D2', { shadow: 0.5, edge: 4 }); cut(P_circ(0, -14, 22), '#C98F68', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 22, 24, 30, 0, 0, TAU); }, '#E07A1F', { shadow: 0.3, edge: 3 }); ctx.restore(); }
export function zzz(x, y, t, s = 1) { for (let i = 0; i < 3; i++) { const p = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); ctx.fillStyle = '#F3E9D2'; ctx.font = `bold ${(46 + i * 14) * s}px sans-serif`; ctx.fillText('Z', x + i * 50 * s + p * 30, y - p * 160 * s); ctx.restore(); } }

// Fact 19: plough (hal), furrow line, field rows, ox-less hand plough
export function plough(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-260, -20], [-230, -50], [120, -10], [150, 40], [90, 50]]), '#6E4A30', { shadow: 0.6, edge: 4 });
  cut(P_poly([[-30, -10], [20, -10], [60, 150], [10, 170]]), '#8A6A3F', { shadow: 0.6, edge: 4 });
  cut(P_poly([[10, 150], [90, 150], [60, 200], [0, 190]]), '#9AA3AB', { shadow: 0.5, edge: 4 });
  cut(P_poly([[-260, -20], [-300, -230], [-270, -236], [-215, -50]]), '#6E4A30', { shadow: 0.5, edge: 4 });
  ctx.restore(); }
export function furrow(x0, x1, y, p = 1, glow = 0) { if (p <= 0) return; const xe = x0 + (x1 - x0) * p; ctx.save();
  ctx.lineCap = 'round'; ctx.strokeStyle = '#3A2A1C'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe, y); ctx.stroke();
  ctx.strokeStyle = '#6E4A30'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x0, y - 4); ctx.lineTo(xe, y - 4); ctx.stroke();
  if (glow > 0) { ctx.globalAlpha = glow; ctx.strokeStyle = P.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y - 4); ctx.lineTo(xe, y - 4); ctx.stroke(); }
  ctx.restore(); }
export function fieldRows(y0, n = 5, gap = 90) { for (let i = 0; i < n; i++) cut(P_rr(-300, y0 + i * gap, W + 600, 46, 20), i % 2 ? '#7A5A3A' : '#8A6A47', { shadow: 0.3, edge: 3 }); }
export function sitaBaby(x, y, s = 1, t = 0, glow = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 220); g.addColorStop(0, `rgba(242,193,78,${0.75 * glow})`); g.addColorStop(1, 'rgba(242,193,78,0)'); ctx.fillStyle = g; ctx.fillRect(-230, -230, 460, 460);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 20, 120, 60, 0, 0, TAU); }, '#E07A1F', { shadow: 0.5, edge: 4 });
  cut(P_circ(-50, -20, 52), P.skin, { shadow: 0.4, edge: 3 }); cut(P_circ(-50, -64, 30), '#2A1E1A', { shadow: 0.2, edge: 3 });
  ctx.restore(); }

// ── Fact 20 ──
/** falling paper flower petals (pink/gold/white) over the whole page; p = 0..1 fade-in */
export function petals(t, n = 26, p = 1) { const cols = ['#E48FA0', '#F0B6C0', '#F2C14E', '#F3E9D2']; for (let i = 0; i < n; i++) { const x = (rnd(i + 7) * 1160 - 40) + Math.sin(t * 0.9 + i) * 40, y = ((t * (110 + rnd(i + 3) * 120) + rnd(i + 21) * 1700) % 1800) - 100; if (y > 1500) continue; ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.rotate(t * (0.6 + rnd(i)) + i); const s = 0.7 + rnd(i + 5) * 0.8; ctx.scale(s, s); cut(P_poly([[0, 0], [-22, -34], [0, -64], [22, -34]]), cols[i % 4], { shadow: 0.3, edge: 2 }); ctx.restore(); } }
