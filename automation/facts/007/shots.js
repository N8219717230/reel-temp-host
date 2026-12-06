// Fact 7: number 18 in the Mahabharata (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, sparkles, cutAt, pop, subButton, bell, leaf, pile, lotus, bigSun, prince, hills } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); ground(1470, '#B79A6A'); };
  const dots = (cx, cy, n, cols, gap, lt, a0, hi) => { for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); const q = pop(lt, a0 + i * 0.05, 0.25); if (q <= 0) continue; const x = cx + (c - (cols - 1) / 2) * gap, y = cy + (r - (Math.ceil(n / cols) - 1) / 2) * gap; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); cut(P_circ(0, 0, gap * 0.38), i === hi ? P.crimson : P.gold, { shadow: 0.6, edge: 4 }); ctx.restore(); } };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: manuscript stack, slips, ribbon १८?', draw(lt, d, t) {
      scene(2001);
      pile(540, 1470, 20, 0.95, eio(clamp(lt / 1.6)));
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'महाभारत', 'महाभारत में', 300, 470, 70, -0.04);
      const g = pop(lt, W_('अठारह', 0, st), 0.5); if (g > 0) sparkles(540, 900, t, 12, 330 * g);
      tx(lt, st, 0, 'अठारह', 'अठारह?', 540, 680, 130, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('महाभारत', 0, st), 'pop', 0.5], [W_('अठारह', 0, st), 'thud', 0.7], [W_('रहस्य', 0, st), 'sparkle']]); }

  // 2 · 18 parvas
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: stack of 18 books, ribbon १८ पर्व, slip महाभारत', draw(lt, d, t) {
      scene(2003);
      pile(540, 1470, 18, 0.95, 1);
      tx(lt, st, 1, 'महाभारत', 'महाभारत', 540, 250, 66, -0.03); tx(lt, st, 1, 'अठारह', '१८', 540, 470, 170, 0, true); tx(lt, st, 1, 'पर्व', 'पर्व', 800, 700, 80, 0.04);
    } });
    cues(st, [[W_('महाभारत', 1, st), 'pop', 0.5], [W_('अठारह', 1, st), 'thud', 0.7], [W_('पर्व', 1, st), 'pop', 0.5]]); }

  // 3 · 18 days war
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun, 18 dots (6x3) for days, slip कुरुक्षेत्र, ribbon १८ दिन', draw(lt, d, t) {
      scene(2005);
      bigSun(540, 560, 140, t);
      dots(540, 1050, 18, 6, 120, lt, W_('अठारह', 2, st), -1);
      tx(lt, st, 2, 'कुरुक्षेत्र', 'कुरुक्षेत्र', 540, 250, 70, 0.02); tx(lt, st, 2, 'अठारह', '१८ दिन', 540, 1330, 100, 0, true);
    } });
    cues(st, [[W_('कुरुक्षेत्र', 2, st), 'pop', 0.5], [W_('अठारह', 2, st), 'sparkle'], [W_('दिन', 2, st), 'thud', 0.7]]); }

  // 4 · two armies, 18 akshauhini
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: two lines of figures facing, ribbon १८ अक्षौहिणी, slip सेनाएँ', draw(lt, d, t) {
      scene(2007);
      const q = pop(lt, 0.2, 0.5);
      for (let i = 0; i < 3; i++) { const a = q * 1; ctx.save(); ctx.globalAlpha = clamp(a); prince(190 + i * 120, 1450, 360 - i * 30, '#3E5F8A', 1, Math.sin(t * 3 + i) * 3); prince(890 - i * 120, 1450, 360 - i * 30, '#A8452F', -1, Math.sin(t * 3 + i + 1) * 3); ctx.restore(); }
      tx(lt, st, 3, 'दोनों', 'दोनों ओर की सेनाएँ', 540, 250, 60, -0.03); tx(lt, st, 3, 'अठारह', '१८', 540, 520, 170, 0, true); tx(lt, st, 3, 'अक्षौहिणी', 'अक्षौहिणी', 540, 760, 90, 0.02);
    } });
    cues(st, [[W_('दोनों', 3, st), 'pop', 0.5], [W_('अठारह', 3, st), 'thud', 0.7], [W_('अक्षौहिणी', 3, st), 'pop', 0.5]]); }

  // 5 · Gita 18 chapters
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: sun over leaf/book, slip गीता, ribbon १८ अध्याय', draw(lt, d, t) {
      scene(2009);
      bigSun(540, 780, 160, t); leaf(540, 1250, 0.9 * pop(lt, 0.2, 0.5), 1);
      tx(lt, st, 4, 'गीता', 'भगवद्गीता', 540, 250, 76, -0.03); tx(lt, st, 4, 'अठारह', '१८ अध्याय', 540, 1400, 100, 0, true);
    } });
    cues(st, [[W_('गीता', 4, st), 'pop', 0.5], [W_('अठारह', 4, st), 'thud', 0.7], [W_('अध्याय', 4, st), 'sparkle']]); }

  // 6 · special number
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun, lotus, huge ribbon १८', draw(lt, d, t) {
      scene(2011);
      bigSun(540, 800, 170, t); lotus(540, 1400, 2.2);
      tx(lt, st, 5, 'इसीलिए', 'इसीलिए', 540, 230, 60, -0.03); tx(lt, st, 5, 'अठारह', '१८', 540, 500, 220, 0, true); tx(lt, st, 5, 'खास', 'बहुत खास', 540, 1100, 70, 0.03);
    } });
    cues(st, [[W_('इसीलिए', 5, st), 'pop', 0.5], [W_('अठारह', 5, st), 'thud', 0.7], [W_('खास', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ७, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(2013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '७');
      K.ribbon('तथ्य ७', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
