// Fact 21: Draupadi born from fire (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, palace, throne, crown, petals, altar, flame, womb } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const BLUE = '#3A5A8A', KING = '#B0476A', ROSE = '#C45A7A';

  // 1 hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 950], zoom: 0.1, note: 'day: altar with flame, question seal, name ribbon', draw(lt, d, t) {
      dayPage(3001); hills(1250); ground(1400, P.land);
      altar(540, 1520, 1.3, t, 1);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'द्रौपदी', 'द्रौपदी', 540, 520, 140, 0, true);
      tx(lt, st, 0, 'जन्म', 'का जन्म', 540, 720, 62, 0.03);
      const s = pop(lt, W_('हुआ', 0, st), 0.4); if (s > 0) K.seal(880, 1000, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('द्रौपदी', 0, st), 'thud', 0.7], [W_('जन्म', 0, st), 'pop', 0.5], [W_('हुआ', 0, st), 'thud', 0.7]]); }

  // 2 not from a womb
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: womb symbol faint, ribbon, slips', draw(lt, d, t) {
      dayPage(3003); hills(1250); ground(1400, P.land);
      womb(540, 1050, 1.1, t);
      tx(lt, st, 1, 'महाभारत', 'महाभारत के अनुसार', 540, 210, 64, -0.03);
      tx(lt, st, 1, 'किसी', 'किसी माँ के', 540, 400, 66, 0.03);
      tx(lt, st, 1, 'गर्भ', 'गर्भ से नहीं', 540, 1380, 100, 0, true);
    } });
    cues(st, [[W_('महाभारत', 1, st), 'pop', 0.5], [W_('किसी', 1, st), 'pop', 0.5], [W_('गर्भ', 1, st), 'thud', 0.8]]); }

  // 3 King Drupada's yajna
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: palace, king, sacrificial altar', draw(lt, d, t) {
      dayPage(3005); hills(1200); ground(1380, P.land); palace(540, 1380, 0.9, t);
      prince(250, 1560, 600, KING, 1, 0); crown(250, 960, 0.7); altar(760, 1560, 0.9, t, 1);
      tx(lt, st, 2, 'राजा', 'राजा द्रुपद ने', 540, 210, 76, -0.03);
      tx(lt, st, 2, 'यज्ञ', 'यज्ञ', 540, 420, 120, 0, true);
    } });
    cues(st, [[W_('राजा', 2, st), 'thud', 0.7], [W_('बड़ा', 2, st), 'pop', 0.5], [W_('यज्ञ', 2, st), 'thud', 0.8]]); }

  // 4 brother emerges from the fire
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: altar fire, young prince rising', draw(lt, d, t) {
      nightPage(3007, 0.9); ground(1450, '#3B4660');
      altar(540, 1540, 1.5, t, 1);
      const f = eio(clamp((lt - W_('भाई', 3, st) + 0.5) / 1.0));
      prince(540, lerp(1560, 1200, f), 520, BLUE, 1, 0);
      sparkles(540, 1000, t, 10, 300);
      tx(lt, st, 3, 'पहले', 'पहले यज्ञ की अग्नि से', 540, 210, 58, -0.03);
      tx(lt, st, 3, 'भाई', 'उनके भाई', 540, 400, 66, 0.03);
      tx(lt, st, 3, 'धृष्टद्युम्न', 'धृष्टद्युम्न', 540, 600, 100, 0, true);
    } });
    cues(st, [[W_('पहले', 3, st), 'pop', 0.5], [W_('भाई', 3, st), 'pop', 0.5], [W_('धृष्टद्युम्न', 3, st), 'thud', 0.8]]); }

  // 5 Draupadi appears from the altar
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.08, note: 'night: altar, Draupadi rising, sparkles, petals', draw(lt, d, t) {
      nightPage(3009, 0.9); ground(1450, '#3B4660');
      altar(540, 1540, 1.5, t, 1);
      const f = eio(clamp((lt - W_('द्रौपदी', 4, st) + 0.5) / 1.0));
      prince(540, lerp(1560, 1200, f), 560, ROSE, 1, 0);
      sparkles(540, 1000, t, 12, 320); petals(t, 14, f);
      tx(lt, st, 4, 'फिर', 'फिर वेदी से', 540, 210, 66, -0.03);
      tx(lt, st, 4, 'द्रौपदी', 'द्रौपदी', 540, 420, 130, 0, true);
    } });
    cues(st, [[W_('फिर', 4, st), 'pop', 0.5], [W_('द्रौपदी', 4, st), 'thud', 0.8], [W_('प्रकट', 4, st), 'pop', 0.5]]); }

  // 6 name Yajnaseni
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.08, note: 'day: Draupadi, seal and name ribbon', draw(lt, d, t) {
      dayPage(3011); hills(1250); ground(1400, P.land);
      prince(540, 1500, 520, ROSE, 1, 0); petals(t, 12, 0.8);
      tx(lt, st, 5, 'इसीलिए', 'इसीलिए उन्हें', 540, 210, 62, -0.03);
      const s = pop(lt, W_('याज्ञसेनी', 5, st), 0.4); if (s > 0) K.seal(540, 480, 1.1 * s, 'यज्ञ');
      tx(lt, st, 5, 'याज्ञसेनी', 'याज्ञसेनी', 540, 720, 130, 0, true); tx(lt, st, 5, 'कहा', 'भी कहा जाता है', 540, 920, 62, 0.03);
    } });
    cues(st, [[W_('इसीलिए', 5, st), 'pop', 0.5], [W_('याज्ञसेनी', 5, st), 'thud', 0.9], [W_('कहा', 5, st), 'pop', 0.5]]); }

  // 7 subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य 21, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(3013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '२१');
      K.ribbon('तथ्य २१', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
