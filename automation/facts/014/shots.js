// Fact 14: Hanuman lifts the whole mountain (Valmiki Yuddha Kanda 74: herbs vanished) (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, vanara, prince, sanjeevani, lying, kailash } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const R = (x, y, h = 540, dir = 1) => prince(x, y, h, P.royal, dir, 0);
  const LK = (x, y, h = 540, dir = 1) => prince(x, y, h, P.wine, dir, 0);
  const Hn = (x, y, h = 520, dir = 1, arm = 0) => vanara(x, y, h, '#E07A1F', dir, false, arm);
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1330, ['#8E9B66', '#6F8250'], 0.9); ground(1400, P.land); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: Hanuman beside a big green mountain, slips', draw(lt, d, t) {
      scene(1401); sanjeevani(700, 1420, 1.1, 0.5, t); Hn(210, 1540, 560, 1, 20);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'हनुमान', 'हनुमान पूरा', 540, 410, 84, -0.03);
      tx(lt, st, 0, 'पर्वत', 'पर्वत', 780, 600, 100, 0.03); tx(lt, st, 0, 'क्यों', 'क्यों उठा लाए?', 540, 790, 80, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('हनुमान', 0, st), 'thud', 0.6], [W_('पर्वत', 0, st), 'thud', 0.7], [W_('क्यों', 0, st), 'pop', 0.5]]); }

  // 2 · Lakshmana wounded
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Lakshmana lying, Rama beside', draw(lt, d, t) {
      scene(1403); R(220, 1560, 520, 1); lying(720, 1560, 520, P.wine, -Math.PI / 2);
      tx(lt, st, 1, 'युद्ध', 'युद्ध में', 540, 230, 70); tx(lt, st, 1, 'लक्ष्मण', 'लक्ष्मण', 540, 420, 100, -0.03); tx(lt, st, 1, 'घायल', 'घायल', 540, 640, 96, 0, true);
    } });
    cues(st, [[W_('युद्ध', 1, st), 'pop', 0.5], [W_('लक्ष्मण', 1, st), 'thud', 0.6], [W_('घायल', 1, st), 'thud', 0.7]]); }

  // 3 · Jambavan sends Hanuman to the Himalayas
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Hanuman, Himalaya peak, crimson route', draw(lt, d, t) {
      scene(1405); kailash(760, 1400, 0.9); Hn(210, 1540, 520, 1, 30);
      K.dashedRoute([[330, 1200], [440, 1050], [560, 900], [650, 780]], clamp((lt - W_('हिमालय', 2, st) + 0.2) / 1.0));
      tx(lt, st, 2, 'जांबवान', 'जांबवान ने', 340, 230, 62); tx(lt, st, 2, 'हनुमान', 'हनुमान को', 780, 330, 62, 0.03);
      tx(lt, st, 2, 'हिमालय', 'हिमालय', 540, 520, 110, 0, true);
    } });
    cues(st, [[W_('जांबवान', 2, st), 'pop', 0.5], [W_('हनुमान', 2, st), 'pop', 0.5], [W_('हिमालय', 2, st), 'thud', 0.7]]); }

  // 4 · herbs vanished
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Hanuman before mountain whose herbs fade away', draw(lt, d, t) {
      scene(1407); const v = clamp((lt - W_('अदृश्य', 3, st)) / 0.9);
      ctx.save(); ctx.globalAlpha = lerp(1, 0.35, v); sanjeevani(740, 1420, 1.2, 1 - v, t); ctx.restore(); Hn(190, 1540, 520, 1, 10);
      tx(lt, st, 3, 'वाल्मीकि', 'वाल्मीकि रामायण', 540, 230, 66); tx(lt, st, 3, 'पहुँचते', 'हनुमान पहुँचे', 300, 420, 64, 0.03);
      tx(lt, st, 3, 'औषधियाँ', 'औषधियाँ', 760, 600, 90, -0.03); tx(lt, st, 3, 'अदृश्य', 'अदृश्य!', 540, 800, 110, 0, true);
    } });
    cues(st, [[W_('वाल्मीकि', 3, st), 'pop', 0.5], [W_('पहुँचते', 3, st), 'pop', 0.4], [W_('औषधियाँ', 3, st), 'pop', 0.5], [W_('अदृश्य', 3, st), 'thud', 0.7]]); }

  // 5 · lifts the whole peak
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Hanuman flying with the mountain overhead', draw(lt, d, t) {
      scene(1409); const w = eio(clamp((lt - W_('उखाड़', 4, st) + 0.6) / 1.6)); const ys = lerp(1480, 1080, w);
      sanjeevani(740, ys - 480, 0.9, clamp(w * 1.2), t); Hn(740, ys + 50, 520, 1, 120);
      tx(lt, st, 4, 'तब', 'तब उन्होंने', 280, 330, 62); tx(lt, st, 4, 'पूरा', 'पूरा पर्वत', 300, 560, 90, 0.03); tx(lt, st, 4, 'उखाड़', 'उखाड़ लिया', 300, 800, 80, 0, true);
    } });
    cues(st, [[W_('तब', 4, st), 'pop', 0.5], [W_('पूरा', 4, st), 'thud', 0.6], [W_('उखाड़', 4, st), 'thud', 0.7]]); }

  // 6 · fragrance heals
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Lakshmana rises, Rama beside, glowing mountain, sparkles', draw(lt, d, t) {
      scene(1411); sanjeevani(880, 1420, 0.55, 1, t); sparkles(540, 1050, t, 8, 240);
      const u = eio(clamp((lt - W_('स्वस्थ', 5, st) + 0.8) / 0.8)); R(170, 1560, 520, 1);
      if (u < 1) lying(700, 1560, 520, P.wine, lerp(-Math.PI / 2, 0, u)); else LK(700, 1560, 520, 1);
      tx(lt, st, 5, 'सुगंध', 'सुगंध से', 340, 330, 70); tx(lt, st, 5, 'लक्ष्मण', 'लक्ष्मण', 800, 330, 62, 0.03);
      tx(lt, st, 5, 'वानर', 'और वानर', 300, 520, 62); tx(lt, st, 5, 'स्वस्थ', 'स्वस्थ', 640, 700, 110, 0, true);
    } });
    cues(st, [[W_('सुगंध', 5, st), 'sparkle'], [W_('लक्ष्मण', 5, st), 'pop', 0.5], [W_('वानर', 5, st), 'pop', 0.4], [W_('स्वस्थ', 5, st), 'thud', 0.7]]); }

  // 7 · subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १४, slip, subscribe button + bell', draw(lt, d, t) {
      nightPage(1413, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१४');
      K.ribbon('तथ्य १४', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
