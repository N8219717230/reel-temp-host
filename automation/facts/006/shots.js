// Fact 6: Gayatri mantra hidden in the Ramayana (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, sparkles, cutAt, pop, subButton, bell, leaf, pile, lotus, bigSun } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); ground(1470, '#B79A6A'); };
  const dots = (cx, cy, n, cols, gap, lt, a0, hi) => { for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); const q = pop(lt, a0 + i * 0.05, 0.25); if (q <= 0) continue; const x = cx + (c - (cols - 1) / 2) * gap, y = cy + (r - (Math.ceil(n / cols) - 1) / 2) * gap; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); cut(P_circ(0, 0, gap * 0.38), i === hi ? P.crimson : P.gold, { shadow: 0.6, edge: 4 }); ctx.restore(); } };

  // 1 · hook: a leaf with a glowing mantra hidden
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: manuscript stack with a gold sun-glow hidden inside, slip क्या आप जानते हैं, ribbon मंत्र?', draw(lt, d, t) {
      scene(1001);
      pile(540, 1470, 20, 0.95, eio(clamp(lt / 1.6)));
      const g = pop(lt, W_('पवित्र', 0, st), 0.5); if (g > 0) { sparkles(540, 900, t, 14, 360 * g); }
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'रामायण', 'रामायण में', 300, 470, 70, -0.04); tx(lt, st, 0, 'मंत्र', 'मंत्र?', 640, 640, 140, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('रामायण', 0, st), 'pop', 0.5], [W_('पवित्र', 0, st), 'sparkle'], [W_('मंत्र', 0, st), 'thud', 0.6]]); }

  // 2 · 24,000 shlokas
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: huge stack, ribbon २४,०००, slip श्लोक, slip वाल्मीकि रामायण', draw(lt, d, t) {
      scene(1003);
      pile(540, 1470, 26, 0.95, 1);
      tx(lt, st, 1, 'वाल्मीकि', 'वाल्मीकि रामायण', 540, 250, 62, -0.03); tx(lt, st, 1, 'चौबीस', '२४,०००', 540, 470, 150, 0, true); tx(lt, st, 1, 'श्लोक', 'श्लोक', 800, 690, 70, 0.04);
    } });
    cues(st, [[W_('वाल्मीकि', 1, st), 'pop', 0.5], [W_('चौबीस', 1, st), 'thud', 0.7], [W_('श्लोक', 1, st), 'pop', 0.5]]); }

  // 3 · Gayatri mantra, 24 syllables
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun, 24 gold dots (6x4), ribbon २४ अक्षर, slip गायत्री मंत्र', draw(lt, d, t) {
      scene(1005);
      bigSun(540, 560, 140, t);
      dots(540, 1050, 24, 6, 120, lt, W_('चौबीस', 2, st), -1);
      tx(lt, st, 2, 'गायत्री', 'गायत्री मंत्र', 540, 250, 66, 0.02); tx(lt, st, 2, 'अक्षर', '२४ अक्षर', 540, 1395, 100, 0, true);
    } });
    cues(st, [[W_('गायत्री', 2, st), 'pop', 0.5], [W_('चौबीस', 2, st), 'sparkle'], [W_('अक्षर', 2, st), 'thud', 0.7]]); }

  // 4 · every 1000th verse, first syllable
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: leaf left (crimson highlight), arrow, gold dot right, slips हज़ारवाँ श्लोक, पहला अक्षर', draw(lt, d, t) {
      scene(1007);
      const a0 = W_('हज़ारवें', 3, st), a1 = W_('पहला', 3, st), a2 = W_('बनता', 3, st);
      tx(lt, st, 3, 'कहा', 'कहा जाता है', 540, 230, 56, -0.03);
      const q = pop(lt, a0, 0.4); if (q > 0) { leaf(300, 860, 0.62 * q, 1); K.slip('हज़ारवाँ श्लोक', 300, 1010, q, -0.03, 54); }
      const r = pop(lt, a1, 0.4); if (r > 0) { ctx.save(); ctx.strokeStyle = P.crimson; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(470, 860); ctx.lineTo(470 + 150 * r, 860); ctx.stroke(); ctx.restore(); K.slip('पहला अक्षर', 300, 700, r, 0.03, 54); }
      const s = pop(lt, a2, 0.4); if (s > 0) { ctx.save(); ctx.translate(800, 860); ctx.scale(s, s); cut(P_circ(0, 0, 90), P.gold, { shadow: 0.7, edge: 5 }); ctx.restore(); sparkles(800, 860, t, 10, 200 * s); K.slip('गायत्री मंत्र', 800, 1010, s, 0.03, 54); }
    } });
    cues(st, [[W_('कहा', 3, st), 'pop', 0.5], [W_('हज़ारवें', 3, st), 'pop', 0.5], [W_('पहला', 3, st), 'thud', 0.6], [W_('बनता', 3, st), 'sparkle']]); }

  // 5 · woven through the whole Ramayana
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: stack with gold sparkles through it, ribbon गायत्री मंत्र, slip पूरी रामायण', draw(lt, d, t) {
      scene(1009);
      pile(540, 1470, 24, 0.95, 1, -1);
      const g = pop(lt, W_('पिरोया', 4, st) - 0.2, 0.6); if (g > 0) { sparkles(540, 1050, t, 16, 400 * g); sparkles(540, 800, t + 1, 10, 300 * g); }
      tx(lt, st, 4, 'तरह', 'पूरी रामायण में', 540, 250, 62, -0.03); tx(lt, st, 4, 'मंत्र', 'गायत्री मंत्र', 540, 440, 120, 0, true);
    } });
    cues(st, [[W_('तरह', 4, st), 'pop', 0.5], [W_('मंत्र', 4, st), 'thud', 0.7], [W_('पिरोया', 4, st), 'sparkle']]); }

  // 6 · name: Gayatri Ramayana
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun over lotus, ribbon गायत्री रामायण', draw(lt, d, t) {
      scene(1011);
      bigSun(540, 800, 170, t); lotus(540, 1400, 2.2);
      tx(lt, st, 5, 'इसे', 'गायत्री रामायण', 540, 280, 110, 0, true);
    } });
    cues(st, [[W_('इसे', 5, st), 'thud', 0.7], [W_('कहते', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ६, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(1013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '६');
      K.ribbon('तथ्य ६', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
