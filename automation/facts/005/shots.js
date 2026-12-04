// Fact 5: Mahabharata is the longest epic (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, sparkles, cutAt, pop, subButton, bell, leaf, pile, fifths, lotus } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); ground(1470, '#B79A6A'); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: tall stack of manuscript leaves grows, slip क्या आप जानते हैं, ribbon महाकाव्य?, seal ?', draw(lt, d, t) {
      scene(901);
      pile(540, 1470, 24, 0.95, eio(clamp(lt / 1.8)));
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'महाकाव्य', 'महाकाव्य?', 540, 420, 130, 0, true);
      tx(lt, st, 0, 'दुनिया', 'सबसे लंबा', 800, 760, 60, 0.04);
      const s = pop(lt, W_('कौन', 0, st), 0.4); if (s > 0) K.seal(190, 900, 1.0 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('महाकाव्य', 0, st), 'thud', 0.6], [W_('कौन', 0, st), 'pop', 0.5]]); }

  // 2 · Mahabharata, one lakh shlokas
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: huge stack, gold glow, ribbon महाभारत, slip एक लाख श्लोक', draw(lt, d, t) {
      scene(903);
      pile(540, 1470, 26, 0.95, 1, -1);
      const s = pop(lt, W_('लाख', 1, st), 0.4); if (s > 0) sparkles(540, 800, t, 14, 420 * s);
      tx(lt, st, 1, 'वह', 'महाभारत', 540, 260, 140, 0, true); tx(lt, st, 1, 'लगभग', 'लगभग', 250, 520, 56, -0.04); tx(lt, st, 1, 'लाख', 'एक लाख श्लोक', 540, 640, 66, 0.03);
    } });
    cues(st, [[W_('वह', 1, st), 'thud', 0.7], [W_('लगभग', 1, st), 'pop', 0.5], [W_('लाख', 1, st), 'sparkle']]); }

  // 3 · seven times bigger than Iliad + Odyssey
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: tall stack left (gold label), tiny stack right, slips इलियड + ओडिसी, ribbon सात गुना', draw(lt, d, t) {
      scene(905);
      pile(310, 1470, 21, 0.78, 1, -1, 380);
      pile(820, 1470, 3, 0.78, 1, -1, 380);
      tx(lt, st, 2, 'यह', 'इलियड + ओडिसी', 820, 1180, 50, 0.04);
      tx(lt, st, 2, 'सात', 'सात गुना', 540, 250, 130, 0, true);
      const s = pop(lt, W_('बड़ा', 2, st), 0.4); if (s > 0) K.slip('महाभारत', 310, 590, s, -0.04, 60);
    } });
    cues(st, [[W_('यह', 2, st), 'pop', 0.5], [W_('सात', 2, st), 'thud', 0.7], [W_('बड़ा', 2, st), 'pop', 0.5]]); }

  // 4 · eighteen parvas
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: 18 manuscript leaves in grid pop one by one, ribbon अठारह पर्व', draw(lt, d, t) {
      scene(907);
      const a0 = W_('अठारह', 3, st);
      for (let i = 0; i < 18; i++) { const c = i % 3, r = Math.floor(i / 3); const q = pop(lt, 0.1 + i * 0.045, 0.25); if (q <= 0) continue;
        ctx.save(); ctx.translate(230 + c * 310, 560 + r * 140); ctx.scale(q, q); cut(P_rr(-120, -50, 240, 100, 10), i === 17 ? P.gold : '#E6D7A0', { shadow: 0.7, edge: 4 }); ctx.fillStyle = P.ink; ctx.fillRect(-90, -8, 180, 6); ctx.fillRect(-90, 14, 140, 6); ctx.restore(); }
      tx(lt, st, 3, 'इसके', 'इसके', 300, 240, 56, -0.04); tx(lt, st, 3, 'अठारह', 'अठारह पर्व', 540, 400, 120, 0, true);
    } });
    cues(st, [[W_('इसके', 3, st), 'pop', 0.5], [W_('अठारह', 3, st), 'thud', 0.7]]); }

  // 5 · Gita is part of it
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: stack with one gold leaf lifting out, lotus, ribbon भगवद्गीता, slip महाभारत का हिस्सा', draw(lt, d, t) {
      scene(909);
      pile(540, 1470, 20, 0.85, 1, 9);
      const g = eob(clamp((lt - W_('भगवद्गीता', 4, st) + 0.1) / 0.7)); ctx.save(); ctx.translate(540, 780 - g * 40); ctx.rotate(-0.08); leaf(0, 0, 0.9, 1); ctx.restore();
      if (g > 0.3) sparkles(540, 760, t, 12, 300 * g);
      tx(lt, st, 4, 'भगवद्गीता', 'भगवद्गीता', 540, 260, 120, 0, true); tx(lt, st, 4, 'इसी', 'महाभारत का हिस्सा', 540, 470, 56, 0.03);
    } });
    cues(st, [[W_('भगवद्गीता', 4, st), 'thud', 0.7], [W_('इसी', 4, st), 'pop', 0.5], [W_('हिस्सा', 4, st), 'sparkle']]); }

  // 6 · main story = one fifth
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: five blocks, one crimson, ribbon पाँचवाँ भाग, slip मुख्य कथा', draw(lt, d, t) {
      scene(911);
      fifths(540, 1000, 5, 0, 1, eio(clamp(lt / 0.8)));
      tx(lt, st, 5, 'मुख्य', 'मुख्य कथा', 200, 740, 54, -0.05); tx(lt, st, 5, 'पाँचवाँ', 'पाँचवाँ भाग', 540, 330, 120, 0, true);
      tx(lt, st, 5, 'पूरे', 'पूरा ग्रंथ', 760, 1260, 52, 0.03);
    } });
    cues(st, [[W_('मुख्य', 5, st), 'pop', 0.5], [W_('पाँचवाँ', 5, st), 'thud', 0.7], [W_('पूरे', 5, st), 'pop', 0.5]]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ५, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(913, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '५');
      K.ribbon('तथ्य ५', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
