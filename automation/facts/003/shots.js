// Fact 3: how Hanuman got his name (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, smoke, vanara, prince, rekha, bigSun, vajra, cutAt, pop, subButton, bell } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1330, ['#8E9B66', '#6F8250'], 0.8); tree(110, 1400, 1.1); tree(980, 1400, 1.0); ground(1400, P.land); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: Hanuman centre, ribbon हनुमान जी, slip क्या आप जानते हैं, seal ?', draw(lt, d, t) {
      scene(701);
      const g = eob(clamp(lt / 0.6)); vanara(540, lerp(1750, 1520, g), 900, '#E07A1F', 1, false, 0);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'हनुमान', 'हनुमान जी', 540, 400, 120, 0, true);
      tx(lt, st, 0, 'नाम', 'नाम?', 820, 760, 80, 0.04);
      const s = pop(lt, W_('मिला', 0, st) - 0.1, 0.4); if (s > 0) K.seal(230, 900, 1.0 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('हनुमान', 0, st), 'thud', 0.6], [W_('नाम', 0, st), 'pop', 0.6]]); }

  // 2 · child mistakes the sun for a fruit
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun top, small Hanuman below looking up, ribbon सूर्य, slip मीठा फल', draw(lt, d, t) {
      scene(703);
      const g = eob(clamp(lt / 0.6)); bigSun(540, lerp(250, 620, g), 170, t);
      vanara(540, 1560, 560, '#E07A1F', 1, false, 20 + Math.sin(t * 4) * 8);
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 250, 300, 54, -0.04); tx(lt, st, 1, 'सूर्य', 'सूर्य', 540, 930, 120, 0, true);
      tx(lt, st, 1, 'मीठा', 'मीठा फल', 820, 1000, 64, 0.03);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('सूर्य', 1, st), 'thud', 0.6], [W_('मीठा', 1, st), 'pop', 0.5]]); }

  // 3 · leaps into the sky
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Hanuman leaps up towards the sun, crimson arrow-less, ribbon आकाश', draw(lt, d, t) {
      scene(705);
      bigSun(540, 380, 150, t);
      const j = eio(clamp((lt - 0.2) / 1.6)); vanara(540, lerp(1560, 1000, j), 520, '#E07A1F', 1, false, -40 + Math.sin(t * 8) * 10);
      tx(lt, st, 2, 'वे', 'वे उसे पकड़ने', 270, 700, 56, -0.04); tx(lt, st, 2, 'आकाश', 'आकाश में', 540, 1250, 110, 0, true);
      tx(lt, st, 2, 'उछल', 'उछल पड़े', 810, 900, 62, 0.04);
    } });
    cues(st, [[W_('वे', 2, st), 'pop', 0.5], [W_('आकाश', 2, st), 'thud', 0.6], [W_('उछल', 2, st), 'pop', 0.5]]); }

  // 4 · Indra strikes with the vajra
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Indra on cloud (left, blue), vajra flying to Hanuman (right), ribbon वज्र', draw(lt, d, t) {
      scene(707);
      smoke(250, 1000, 1.6, 1); prince(250, 980, 560, '#3A5A8A', 1, Math.sin(t * 3) * 6);
      const f = eio(clamp((lt - W_('वज्र', 3, st) + 0.1) / 0.6)); vajra(lerp(300, 700, f), lerp(800, 1000, f), 0.75, 1.1);
      vanara(830, 1560, 560, '#E07A1F', -1, false, -10);
      tx(lt, st, 3, 'तब', 'देवराज इंद्र', 330, 330, 62, -0.03); tx(lt, st, 3, 'वज्र', 'वज्र', 700, 540, 130, 0, true);
      tx(lt, st, 3, 'प्रहार', 'प्रहार', 760, 960, 64, 0.04);
    } });
    cues(st, [[W_('तब', 3, st), 'pop', 0.5], [W_('वज्र', 3, st), 'thud', 0.7], [W_('प्रहार', 3, st), 'thud', 0.8]]); }

  // 5 · vajra hits the chin
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: close Hanuman, vajra at his chin, crimson ring on chin, ribbon ठुड्डी', draw(lt, d, t) {
      scene(709);
      vanara(540, 1620, 1000, '#E07A1F', 1, false, 0);
      const f = eio(clamp(lt / 0.5)); vajra(lerp(150, 380, f), lerp(780, 990, f), 0.55, 1.0);
      const r = clamp((lt - W_('ठुड्डी', 4, st)) / 0.6); rekha(540, 945, 95, 70, r);
      tx(lt, st, 4, 'वज्र', 'वज्र उनकी', 540, 300, 58); tx(lt, st, 4, 'ठुड्डी', 'ठुड्डी', 540, 480, 130, 0, true);
      const s = pop(lt, W_('लगा', 4, st), 0.3); if (s > 0) sparkles(540, 940, t, 10, 220 * s);
    } });
    cues(st, [[W_('वज्र', 4, st), 'pop', 0.5], [W_('ठुड्डी', 4, st), 'thud', 0.7], [W_('लगा', 4, st), 'sparkle']]); }

  // 6 · hanu = chin => Hanuman
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Hanuman, slips संस्कृत, हनु = ठुड्डी, ribbon हनुमान, gold sparkles', draw(lt, d, t) {
      scene(711);
      vanara(540, 1560, 640, '#E07A1F', 1, false, 0);
      tx(lt, st, 5, 'संस्कृत', 'संस्कृत में', 540, 280, 58); tx(lt, st, 5, 'हनु', 'हनु = ठुड्डी', 540, 450, 80, 0.02);
      tx(lt, st, 5, 'हनुमान', 'हनुमान', 540, 760, 130, 0, true);
      const s = pop(lt, W_('हनुमान', 5, st), 0.4); if (s > 0) sparkles(540, 1150, t, 12, 300 * s);
    } });
    cues(st, [[W_('संस्कृत', 5, st), 'pop', 0.5], [W_('हनु', 5, st), 'thud', 0.6], [W_('हनुमान', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ३, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(713, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '३');
      K.ribbon('तथ्य ३', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
