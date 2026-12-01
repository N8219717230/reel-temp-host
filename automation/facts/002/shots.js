// Fact 2: Ganesha wrote the Mahabharata as Vyasa dictated (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, hut, sadhu, ganesha, leaf, kalam, cutAt, pop, subButton, bell } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1330, ['#8E9B66', '#6F8250'], 0.8); tree(110, 1400, 1.1); tree(980, 1400, 1.0); ground(1400, P.land); };

  // 1 · hook: Ganesha big, ribbon महाभारत, crimson question
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: Ganesha centre, ribbon महाभारत, slip क्या आप जानते हैं', draw(lt, d, t) {
      scene(601);
      const g = eob(clamp(lt / 0.6)); ganesha(540, lerp(1700, 1500, g), 900, 1, 0);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'महाभारत', 'महाभारत', 540, 400, 120, 0, true);
      tx(lt, st, 0, 'गणेश', 'गणेश जी', 800, 760, 70, 0.04);
      const s = pop(lt, W_('गणेश', 0, st) - 0.1, 0.4); if (s > 0) K.seal(230, 900, 1.0 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('महाभारत', 0, st), 'thud', 0.6], [W_('गणेश', 0, st), 'thud', 0.7]]); }

  // 2 · Vyasa wants to dictate
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Vyasa by a hut, speech slip, palm leaf', draw(lt, d, t) {
      scene(603); hut(800, 1420, 1.0);
      sadhu(330, 1560, 760, 1, 20 + Math.sin(t * 4) * 8);
      const l = pop(lt, W_('बोलकर', 1, st), 0.4); if (l > 0) leaf(700, 1000, 0.9 * l, 0);
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 540, 300, 58); tx(lt, st, 1, 'महर्षि', 'महर्षि वेदव्यास', 380, 520, 62, -0.02);
      tx(lt, st, 1, 'बोलकर', 'बोलकर', 760, 760, 100, 0, true);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('महर्षि', 1, st), 'pop', 0.5], [W_('बोलकर', 1, st), 'thud', 0.6]]); }

  // 3 · chooses Ganesha
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Vyasa and Ganesha face each other, gold seal', draw(lt, d, t) {
      scene(605);
      sadhu(240, 1560, 700, 1, 10); ganesha(820, 1560, 760, -1, 0);
      tx(lt, st, 2, 'इसके', 'इसके लिए', 540, 300, 58); tx(lt, st, 2, 'गणेश', 'गणेश जी', 690, 560, 100, 0, true);
      const s = pop(lt, W_('चुना', 2, st), 0.4); if (s > 0) sparkles(820, 900, t, 10, 260 * s);
      tx(lt, st, 2, 'चुना', 'चुना', 360, 520, 64, 0.03);
    } });
    cues(st, [[W_('इसके', 2, st), 'pop', 0.5], [W_('गणेश', 2, st), 'thud', 0.6], [W_('चुना', 2, st), 'sparkle']]); }

  // 4 · condition: pen must not stop
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ganesha writing on leaf, pen, crimson word नहीं', draw(lt, d, t) {
      scene(607);
      ganesha(380, 1560, 800, 1, 0); leaf(760, 1260, 1.0, clamp(lt / 3));
      kalam(660 + Math.sin(t * 6) * 18, 1270, 0.9, 0);
      tx(lt, st, 3, 'गणेश', 'गणेश जी की', 540, 300, 58); tx(lt, st, 3, 'शर्त', 'शर्त', 540, 520, 120, 0, true);
      tx(lt, st, 3, 'कलम', 'कलम बीच में', 760, 760, 60, 0.02); tx(lt, st, 3, 'नहीं', 'नहीं रुकेगी', 760, 900, 66, -0.02);
    } });
    cues(st, [[W_('गणेश', 3, st), 'pop', 0.5], [W_('शर्त', 3, st), 'thud', 0.7], [W_('कलम', 3, st), 'pop', 0.5], [W_('नहीं', 3, st), 'thud', 0.5]]); }

  // 5 · Vyasa's counter-condition
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Vyasa speaking, Ganesha listening, slip श्लोक', draw(lt, d, t) {
      scene(609);
      sadhu(260, 1560, 760, 1, 24 + Math.sin(t * 5) * 8); ganesha(820, 1560, 760, -1, 0);
      tx(lt, st, 4, 'व्यास', 'व्यास जी बोले', 540, 300, 58); tx(lt, st, 4, 'श्लोक', 'हर श्लोक', 540, 520, 110, 0, true);
      tx(lt, st, 4, 'समझकर', 'समझकर ही', 540, 760, 64, 0.02);
      const s = pop(lt, W_('समझकर', 4, st), 0.4); if (s > 0) sparkles(820, 950, t, 8, 200 * s);
    } });
    cues(st, [[W_('व्यास', 4, st), 'pop', 0.5], [W_('श्लोक', 4, st), 'thud', 0.6], [W_('समझकर', 4, st), 'sparkle']]); }

  // 6 · Vyasa recites hard verses to gain time
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Vyasa speaking, Ganesha thinking with leaf, ribbon कठिन', draw(lt, d, t) {
      scene(611);
      sadhu(250, 1560, 740, 1, 28 + Math.sin(t * 5) * 10); ganesha(830, 1560, 740, -1, 0); leaf(540, 1130, 0.8, clamp(lt / 3) * 0.6);
      tx(lt, st, 5, 'जब', 'जब व्यास जी को', 540, 300, 56); tx(lt, st, 5, 'समय', 'समय चाहिए', 540, 480, 62, 0.02);
      tx(lt, st, 5, 'कठिन', 'कठिन श्लोक', 540, 700, 110, 0, true);
    } });
    cues(st, [[W_('जब', 5, st), 'pop', 0.5], [W_('समय', 5, st), 'pop', 0.5], [W_('कठिन', 5, st), 'thud', 0.7]]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य २, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(613, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '२');
      K.ribbon('तथ्य २', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
