// Fact 13: why Ghatotkacha is called Ghatotkacha (pot-like bald head) (tradition) (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, cradle, ghada, bigHead, bhimaFig, hidimbiFig, ghatFig } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1250, ['#8E9B66', '#6F8250'], 0.8); ground(1360, P.land); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: big warrior with bald head, slips', draw(lt, d, t) {
      scene(9001); tree(130, 1380, 1.6); tree(950, 1380, 1.5); ghatFig(540, 1500, 560, 1, Math.sin(t * 2) * 2);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'घटोत्कच', 'घटोत्कच का', 540, 410, 96, -0.03);
      tx(lt, st, 0, 'नाम', 'नाम', 280, 600, 90, 0.03); tx(lt, st, 0, 'कैसे', 'कैसे पड़ा?', 640, 780, 90, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('घटोत्कच', 0, st), 'thud', 0.6], [W_('नाम', 0, st), 'pop', 0.5], [W_('कैसे', 0, st), 'thud', 0.6]]); }

  // 2 · parents
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Bhima and Hidimbi in forest, slips', draw(lt, d, t) {
      scene(9003); tree(100, 1380, 1.8); tree(980, 1380, 1.7); bhimaFig(340, 1500, 520, 1); hidimbiFig(740, 1500, 500, -1);
      tx(lt, st, 1, 'भीम', 'वे भीम और', 540, 230, 66); tx(lt, st, 1, 'हिडिम्बा', 'हिडिम्बा के', 540, 420, 80, -0.03); tx(lt, st, 1, 'पुत्र', 'पुत्र थे', 540, 620, 84, 0, true);
    } });
    cues(st, [[W_('भीम', 1, st), 'pop', 0.5], [W_('हिडिम्बा', 1, st), 'pop', 0.5], [W_('पुत्र', 1, st), 'thud', 0.6]]); }

  // 3 · born without hair
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: cradle with bald baby, sparkles, slips', draw(lt, d, t) {
      scene(9005); bigHead(540, 1330, 0.8 * pop(lt, 0.2, 0.5), 0.4); cradle(540, 1500, 1.5, t, 0); sparkles(540, 1250, t, 8, 260);
      tx(lt, st, 2, 'कहा', 'कहा जाता है', 540, 230, 58); tx(lt, st, 2, 'बिना', 'बिना बालों के', 540, 420, 84, -0.03); tx(lt, st, 2, 'पैदा', 'पैदा हुए थे', 540, 640, 84, 0, true);
    } });
    cues(st, [[W_('कहा', 2, st), 'pop', 0.5], [W_('बिना', 2, st), 'pop', 0.5], [W_('पैदा', 2, st), 'thud', 0.6]]); }

  // 4 · ghata = pot
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big clay pot, slips', draw(lt, d, t) {
      scene(9007); ghada(540, 1480, 2.0 * (0.9 + 0.1 * eob(clamp(lt / 0.5))), 0.5);
      tx(lt, st, 3, 'संस्कृत', 'संस्कृत में', 300, 230, 70, -0.04); tx(lt, st, 3, 'घट', 'घट', 760, 420, 120, 0.03); tx(lt, st, 3, 'घड़ा', 'यानी घड़ा', 540, 640, 96, 0, true);
    } });
    cues(st, [[W_('संस्कृत', 3, st), 'pop', 0.5], [W_('घट', 3, st), 'thud', 0.7], [W_('घड़ा', 3, st), 'thud', 0.6]]); }

  // 5 · utkacha = hairless head
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big bald head, slips', draw(lt, d, t) {
      scene(9009); bigHead(540, 1440, 2.0, 0.5); sparkles(540, 1050, t, 8, 340);
      tx(lt, st, 4, 'उत्कच', 'उत्कच', 300, 230, 100, -0.04); tx(lt, st, 4, 'बाल', 'यानी बाल रहित', 700, 420, 72, 0.03); tx(lt, st, 4, 'सिर', 'सिर', 540, 640, 110, 0, true);
    } });
    cues(st, [[W_('उत्कच', 4, st), 'thud', 0.7], [W_('बाल', 4, st), 'pop', 0.5], [W_('सिर', 4, st), 'thud', 0.6]]); }

  // 6 · head like a pot -> the name
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: pot beside bald head, gold sparkles, slips', draw(lt, d, t) {
      scene(9011); ghada(250, 1480, 1.0, 0.3); bigHead(770, 1440, 1.2, 0.3); sparkles(540, 1000, t, 8, 360);
      tx(lt, st, 5, 'घड़े', 'घड़े जैसा सिर', 540, 230, 76, -0.03); tx(lt, st, 5, 'कारण', 'इसी कारण', 300, 440, 66, 0.03); tx(lt, st, 5, 'घटोत्कच', 'नाम घटोत्कच पड़ा', 540, 660, 80, 0, true);
    } });
    cues(st, [[W_('घड़े', 5, st), 'pop', 0.5], [W_('कारण', 5, st), 'pop', 0.5], [W_('घटोत्कच', 5, st), 'sparkle']]); }

  // 7 · subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १३, slip, subscribe button + bell', draw(lt, d, t) {
      nightPage(9013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१३');
      K.ribbon('तथ्य १३', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
