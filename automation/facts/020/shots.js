// Fact 20: Devavrata becomes Bhishma (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, palace, throne, crown, petals } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const BLUE = '#3A5A8A', KING = '#B0476A';

  // 1 hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 950], zoom: 0.1, note: 'day: prince figure, question seal, name ribbon', draw(lt, d, t) {
      dayPage(2001); hills(1250); ground(1400, P.land);
      prince(540, 1500, 640, BLUE, 1, 0);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'भीष्म', 'भीष्म', 540, 520, 140, 0, true);
      tx(lt, st, 0, 'असली', 'का असली नाम', 540, 720, 62, 0.03);
      const s = pop(lt, W_('था', 0, st), 0.4); if (s > 0) K.seal(870, 1000, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('भीष्म', 0, st), 'thud', 0.7], [W_('असली', 0, st), 'pop', 0.5], [W_('था', 0, st), 'thud', 0.7]]); }

  // 2 Devavrata
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: prince with name ribbon Devavrata', draw(lt, d, t) {
      dayPage(2003); hills(1250); ground(1400, P.land);
      prince(540, 1500, 640, BLUE, 1, Math.abs(Math.sin(t * 3)) * 5);
      tx(lt, st, 1, 'उनका', 'उनका असली', 540, 220, 60, -0.03); tx(lt, st, 1, 'नाम', 'नाम था', 540, 400, 66, 0.03);
      tx(lt, st, 1, 'देवव्रत', 'देवव्रत', 540, 640, 150, 0, true);
    } });
    cues(st, [[W_('उनका', 1, st), 'pop', 0.5], [W_('नाम', 1, st), 'pop', 0.5], [W_('देवव्रत', 1, st), 'thud', 0.8]]); }

  // 3 son of King Shantanu
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: palace, king with crown, young prince beside', draw(lt, d, t) {
      dayPage(2005); hills(1200); ground(1380, P.land); palace(540, 1380, 1.0, t);
      prince(300, 1560, 600, KING, 1, 0); crown(300, 960, 0.7); prince(790, 1560, 460, BLUE, -1, 0);
      tx(lt, st, 2, 'राजा', 'राजा', 540, 210, 100, 0, true); tx(lt, st, 2, 'शांतनु', 'शांतनु के', 540, 400, 70, -0.03);
      tx(lt, st, 2, 'पुत्र', 'पुत्र', 800, 820, 90, 0, true);
    } });
    cues(st, [[W_('राजा', 2, st), 'thud', 0.7], [W_('शांतनु', 2, st), 'pop', 0.5], [W_('पुत्र', 2, st), 'thud', 0.7]]); }

  // 4 gives up the throne
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: throne, crown slides away, prince steps aside', draw(lt, d, t) {
      dayPage(2007); hills(1250); ground(1400, P.land);
      throne(540, 1500, 1.5);
      const f = eio(clamp((lt - W_('छोड़', 3, st) + 0.2) / 0.9));
      crown(lerp(540, 900, f), lerp(900, 1000, f), 1.3 * (1 - 0.3 * f));
      prince(lerp(250, 150, f), 1560, 520, BLUE, 1, 0);
      tx(lt, st, 3, 'पिता', 'पिता का विवाह', 540, 210, 62, -0.03); tx(lt, st, 3, 'राजगद्दी', 'राजगद्दी', 540, 420, 110, 0, true);
      tx(lt, st, 3, 'छोड़', 'छोड़ दी', 540, 650, 80, 0.03);
    } });
    cues(st, [[W_('पिता', 3, st), 'pop', 0.5], [W_('उन्होंने', 3, st), 'pop', 0.5], [W_('राजगद्दी', 3, st), 'thud', 0.7], [W_('छोड़', 3, st), 'pop', 0.5]]); }

  // 5 lifelong vow
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.08, note: 'night: prince, glowing vow seal', draw(lt, d, t) {
      nightPage(2009, 0.9); ground(1450, '#3B4660');
      prince(540, 1560, 620, BLUE, 1, 0); sparkles(540, 1100, t, 10, 320);
      tx(lt, st, 4, 'जीवन', 'जीवन भर', 540, 200, 70, -0.03); tx(lt, st, 4, 'ब्रह्मचारी', 'ब्रह्मचारी', 540, 420, 100, 0, true);
      const s = pop(lt, W_('प्रतिज्ञा', 4, st), 0.4); if (s > 0) K.seal(540, 800, 1.2 * s, 'व्रत');
      tx(lt, st, 4, 'प्रतिज्ञा', 'प्रतिज्ञा', 540, 580, 80, 0.03);
    } });
    cues(st, [[W_('जीवन', 4, st), 'pop', 0.5], [W_('ब्रह्मचारी', 4, st), 'thud', 0.7], [W_('प्रतिज्ञा', 4, st), 'thud', 0.8]]); }

  // 6 gods shower flowers
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.08, note: 'day: prince, falling petals, sparkles', draw(lt, d, t) {
      dayPage(2011); hills(1250); ground(1400, P.land);
      prince(540, 1500, 600, BLUE, 1, 0); sparkles(540, 1000, t, 10, 300);
      petals(t, 26, eo(clamp((lt - W_('फूल', 5, st) + 0.6) / 0.6)));
      tx(lt, st, 5, 'भीषण', 'भीषण', 540, 220, 110, 0, true); tx(lt, st, 5, 'प्रतिज्ञा', 'प्रतिज्ञा देखकर', 540, 430, 62, -0.03);
      tx(lt, st, 5, 'देवताओं', 'देवताओं ने', 540, 640, 66, 0.03); tx(lt, st, 5, 'फूल', 'फूल बरसाए', 540, 830, 100, 0, true);
    } });
    cues(st, [[W_('भीषण', 5, st), 'thud', 0.7], [W_('प्रतिज्ञा', 5, st), 'pop', 0.5], [W_('देवताओं', 5, st), 'pop', 0.5], [W_('फूल', 5, st), 'thud', 0.7]]); }

  // 7 name
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.08, note: 'day: prince, gold seal and big name ribbon', draw(lt, d, t) {
      dayPage(2013); hills(1250); ground(1400, P.land);
      prince(540, 1500, 500, BLUE, 1, 0); petals(t, 12, 0.8);
      tx(lt, st, 6, 'तभी', 'तभी से वे', 540, 210, 62, -0.03);
      const s = pop(lt, W_('भीष्म', 6, st), 0.4); if (s > 0) K.seal(540, 480, 1.1 * s, 'भीष्म');
      tx(lt, st, 6, 'भीष्म', 'भीष्म', 540, 720, 150, 0, true); tx(lt, st, 6, 'भीषण', 'भीषण प्रतिज्ञा वाले', 540, 920, 62, 0.03);
    } });
    cues(st, [[W_('तभी', 6, st), 'pop', 0.5], [W_('भीष्म', 6, st), 'thud', 0.9], [W_('भीषण', 6, st), 'pop', 0.5]]); }

  // 8 subscribe
  { const st = cutAt(7);
    add({ id: 'S08', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य 20, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(2015, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '२०');
      K.ribbon('तथ्य २०', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 7, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 7, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 7, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 7, st), 'pop', 0.5], [W_('सब्सक्राइब', 7, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
