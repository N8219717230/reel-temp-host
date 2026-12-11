// Fact 12: why Valmiki is called Valmiki (anthill) (tradition) (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, sadhu, anthill, forest, hut, leaf, kalam } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1250, ['#8E9B66', '#6F8250'], 0.8); ground(1360, P.land); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: hut and sage, slips', draw(lt, d, t) {
      scene(8001); tree(130, 1380, 1.6); tree(950, 1380, 1.5); hut(700, 1400, 1.1); sadhu(300, 1500, 520, 1);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'वाल्मीकि', 'वाल्मीकि जी का', 540, 410, 90, -0.03);
      tx(lt, st, 0, 'नाम', 'नाम', 300, 590, 90, 0.03); tx(lt, st, 0, 'कैसे', 'कैसे पड़ा?', 600, 780, 90, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('वाल्मीकि', 0, st), 'thud', 0.6], [W_('नाम', 0, st), 'pop', 0.5], [W_('कैसे', 0, st), 'thud', 0.6]]); }

  // 2 · long penance
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: sage in penance under tree, sparkles, slips', draw(lt, d, t) {
      scene(8003); tree(220, 1380, 1.8); tree(880, 1380, 1.6); sadhu(540, 1520, 560, 1); sparkles(540, 1050, t, 8, 240);
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 540, 230, 58); tx(lt, st, 1, 'वर्षों', 'बहुत वर्षों तक', 760, 420, 70, 0.03); tx(lt, st, 1, 'तपस्या', 'तपस्या में बैठे रहे', 540, 640, 76, 0, true);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('वर्षों', 1, st), 'pop', 0.5], [W_('तपस्या', 1, st), 'thud', 0.6]]); }

  // 3 · anthill grows around him
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: anthill rises around the sage, slips', draw(lt, d, t) {
      scene(8005); sadhu(540, 1500, 520, 1);
      anthill(540, 1520, 1.15, eio(clamp((lt - W_('दीमकों', 2, st) + 0.3) / 1.3)));
      tx(lt, st, 2, 'उनके', 'उनके चारों ओर', 540, 230, 66); tx(lt, st, 2, 'दीमकों', 'दीमकों ने', 300, 420, 80, -0.04); tx(lt, st, 2, 'बाँबी', 'बाँबी बना दी', 700, 620, 84, 0, true);
    } });
    cues(st, [[W_('उनके', 2, st), 'pop', 0.5], [W_('दीमकों', 2, st), 'pop', 0.5], [W_('बाँबी', 2, st), 'thud', 0.6]]); }

  // 4 · anthill = valmika
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big anthill, slips', draw(lt, d, t) {
      scene(8007); anthill(540, 1500, 1.5, 1);
      tx(lt, st, 3, 'बाँबी', 'बाँबी को', 300, 230, 80, -0.04); tx(lt, st, 3, 'संस्कृत', 'संस्कृत में', 780, 420, 70, 0.03); tx(lt, st, 3, 'वाल्मीक', 'वाल्मीक कहते हैं', 540, 640, 84, 0, true);
    } });
    cues(st, [[W_('बाँबी', 3, st), 'pop', 0.5], [W_('संस्कृत', 3, st), 'pop', 0.5], [W_('वाल्मीक', 3, st), 'thud', 0.7]]); }

  // 5 · the name
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: sage emerges beside anthill, gold seal, slips', draw(lt, d, t) {
      scene(8009); anthill(250, 1500, 0.9, 1); sadhu(700, 1500, 540, -1); sparkles(700, 1000, t, 8, 240);
      tx(lt, st, 4, 'इसी', 'इसी कारण', 540, 230, 66); tx(lt, st, 4, 'वाल्मीकि', 'वे वाल्मीकि', 540, 430, 96, -0.03); tx(lt, st, 4, 'कहलाए', 'कहलाए', 540, 640, 100, 0, true);
    } });
    cues(st, [[W_('इसी', 4, st), 'pop', 0.5], [W_('वाल्मीकि', 4, st), 'thud', 0.7], [W_('कहलाए', 4, st), 'sparkle']]); }

  // 6 · composed Ramayana
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: sage writing on palm leaf with kalam, slips', draw(lt, d, t) {
      nightPage(8011, 0.85); ground(1400, GROUND); sadhu(250, 1500, 520, 1); leaf(700, 1100, 1.0, clamp((lt - 0.3) / 1.8)); kalam(560, 1190, 1.0, 0); sparkles(700, 900, t, 8, 260);
      tx(lt, st, 5, 'आगे', 'आगे चलकर', 540, 230, 70); tx(lt, st, 5, 'उन्होंने', 'उन्होंने', 300, 420, 76, -0.04); tx(lt, st, 5, 'रामायण', 'रामायण की रचना की', 540, 700, 76, 0, true);
    } });
    cues(st, [[W_('आगे', 5, st), 'pop', 0.5], [W_('उन्होंने', 5, st), 'pop', 0.5], [W_('रामायण', 5, st), 'thud', 0.6]]); }

  // 7 · subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १२, slip, subscribe button + bell', draw(lt, d, t) {
      nightPage(8013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१२');
      K.ribbon('तथ्य १२', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
