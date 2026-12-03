// Fact 4: Samudra Manthan churning rod (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, smoke, vanara, prince, rekha, bigSun, vajra, cutAt, pop, subButton, bell, mandara, vasuki, kurma, milkSea, bowl, lotus, crown } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed, t = 0) => { dayPage(seed); milkSea(t, 1250); };


  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: Mandara mountain rises from milk sea, slip क्या आप जानते हैं, ribbon मथानी, seal ?', draw(lt, d, t) {
      scene(801, t);
      const g = eob(clamp(lt / 0.7)); mandara(540, lerp(1700, 1330, g), 1.15, 0);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'मथानी', 'मथानी?', 540, 420, 130, 0, true);
      tx(lt, st, 0, 'समुद्र', 'समुद्र मंथन', 800, 1080, 56, 0.04);
      const s = pop(lt, W_('बनाया', 0, st), 0.4); if (s > 0) K.seal(200, 900, 1.0 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('मथानी', 0, st), 'thud', 0.6], [W_('समुद्र', 0, st), 'pop', 0.5]]); }

  // 2 · devas and asuras with Mandara
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Mandara centre, devas (blue) left, asuras (dark) right, ribbon मंदराचल', draw(lt, d, t) {
      scene(803, t);
      mandara(540, 1290, 1.2, 0);
      prince(170, 1500, 500, '#3A5A8A', 1, Math.sin(t * 3) * 5); prince(910, 1500, 500, '#7A3A3A', -1, Math.sin(t * 3 + 1) * 5);
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 300, 260, 54, -0.04); tx(lt, st, 1, 'मंदराचल', 'मंदराचल', 540, 470, 120, 0, true);
      tx(lt, st, 1, 'देवताओं', 'देवता', 170, 940, 56, -0.04); tx(lt, st, 1, 'असुरों', 'असुर', 910, 940, 56, 0.04);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('मंदराचल', 1, st), 'thud', 0.6], [W_('असुरों', 1, st), 'pop', 0.5]]); }

  // 3 · Vasuki as rope
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Mandara with Vasuki coiled across, ribbon वासुकि, slip रस्सी', draw(lt, d, t) {
      scene(805, t);
      mandara(540, 1290, 1.2, Math.sin(t * 2) * 0.03);
      const g = eio(clamp(lt / 0.8)); vasuki(540, 1000, 1000 * g, t, 45);
      tx(lt, st, 2, 'रस्सी', 'रस्सी बने', 540, 300, 62); tx(lt, st, 2, 'वासुकि', 'वासुकि', 540, 520, 130, 0, true);
    } });
    cues(st, [[W_('रस्सी', 2, st), 'pop', 0.5], [W_('वासुकि', 2, st), 'thud', 0.7]]); }

  // 4 · mountain sinks, Vishnu as tortoise
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: mountain sinking into sea, tortoise rising below, ribbon विष्णु, slip कछुआ', draw(lt, d, t) {
      scene(807, t);
      const sink = eio(clamp(lt / 1.0)); mandara(540, lerp(1250, 1400, sink), 1.1, 0.06);
      const k = eob(clamp((lt - W_('विष्णु', 3, st) + 0.2) / 0.7)); kurma(lerp(1500, 540, k), 1560, 1.1, t);
      tx(lt, st, 3, 'पर्वत', 'पर्वत डूबने लगा', 540, 260, 56, -0.03); tx(lt, st, 3, 'विष्णु', 'विष्णु', 540, 470, 140, 0, true);
      tx(lt, st, 3, 'कछुआ', 'कछुआ', 830, 900, 70, 0.04);
    } });
    cues(st, [[W_('पर्वत', 3, st), 'pop', 0.5], [W_('विष्णु', 3, st), 'thud', 0.7], [W_('कछुआ', 3, st), 'pop', 0.5]]); }

  // 5 · mountain on his back
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: tortoise carries mountain on shell, gold glow, ribbon पीठ', draw(lt, d, t) {
      scene(809, t);
      kurma(540, 1620, 1.3, t); mandara(540, 1450 - eob(clamp(lt / 0.6)) * 20, 0.95, 0);
      const s = pop(lt, W_('थाम', 4, st), 0.4); if (s > 0) sparkles(540, 1200, t, 12, 330 * s);
      tx(lt, st, 4, 'उन्होंने', 'उन्होंने पर्वत को', 540, 260, 58); tx(lt, st, 4, 'पीठ', 'पीठ पर', 540, 440, 130, 0, true);
      tx(lt, st, 4, 'थाम', 'थाम लिया', 830, 900, 62, 0.04);
    } });
    cues(st, [[W_('उन्होंने', 4, st), 'pop', 0.5], [W_('पीठ', 4, st), 'thud', 0.7], [W_('थाम', 4, st), 'sparkle']]); }

  // 6 · amrit and Lakshmi
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: glowing amrit kalash (left), Lakshmi on lotus (right), ribbon अमृत, slip लक्ष्मी जी', draw(lt, d, t) {
      scene(811, t);
      const a = eob(clamp((lt - W_('अमृत', 5, st) + 0.3) / 0.6)); bowl(300, lerp(1500, 1200, a), 1.5, 1);
      const l = eob(clamp((lt - W_('लक्ष्मी', 5, st) + 0.3) / 0.6)); lotus(780, 1450, 1.5); prince(780, lerp(1700, 1350, l), 520, '#C2185B', 1, Math.sin(t * 3) * 4);
      tx(lt, st, 5, 'इसी', 'इसी मंथन से', 540, 260, 56, -0.03); tx(lt, st, 5, 'अमृत', 'अमृत', 300, 560, 120, 0, true);
      tx(lt, st, 5, 'लक्ष्मी', 'लक्ष्मी जी', 780, 780, 64, 0.04);
      const s = pop(lt, W_('प्रकट', 5, st), 0.4); if (s > 0) sparkles(540, 1250, t, 14, 400 * s);
    } });
    cues(st, [[W_('इसी', 5, st), 'pop', 0.5], [W_('अमृत', 5, st), 'thud', 0.6], [W_('लक्ष्मी', 5, st), 'pop', 0.5], [W_('प्रकट', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ४, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(813, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '४');
      K.ribbon('तथ्य ४', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
