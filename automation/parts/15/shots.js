// Part 15: return in Pushpaka vimana, Bharata returns the sandals, Ayodhya lit with lamps, Rama's coronation, Ram Rajya.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, palace, river, flame, cutAt, pop, hills, sparkles, prince, throne, crown, paduka, vimana, lanka, diya, diyaRow } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const st_ = (i) => cutAt(i);
  const R = (x, y, h = 540, dir = 1) => prince(x, y, h, P.royal, dir, 0);
  const LK = (x, y, h = 540, dir = 1) => prince(x, y, h, P.wine, dir, 0);
  const BH = (x, y, h = 540, dir = 1) => prince(x, y, h, P.green, dir, 0);
  const Sita = (x, y, h = 520, dir = 1, arm = 0) => K.figure({ x, y, h, role: 'queen', dir, arm });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 · previous part: Lanka calm, Rama Sita Lakshmana
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Lanka at left calm, Rama Sita Lakshmana', draw(lt, d, t) {
      dayPage(301); hills(1330, ['#8E9B66', '#6F8250'], 0.8); ground(1400, P.land); lanka(250, 1280, 0.5, 0);
      R(560, 1560, 520, 1); Sita(760, 1540, 500, 1, 0); LK(930, 1560, 500, -1);
      tx(lt, st, 0, 'पिछले', 'पिछले', 270, 330, 62); tx(lt, st, 0, 'भाग', 'भाग में', 800, 330, 62, 0.03);
      tx(lt, st, 0, 'रावण', 'रावण का', 300, 520, 62); tx(lt, st, 0, 'अंत', 'अंत', 760, 700, 110, 0, true);
    } });
    cues(st, [[W_('पिछले', 0, st), 'pop', 0.5], [W_('भाग', 0, st), 'pop', 0.5], [W_('रावण', 0, st), 'pop', 0.5], [W_('अंत', 0, st), 'thud', 0.6]]); }

  // 2 · fourteen years: gold seal १४
  { const st = st_(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: forest hut, gold ribbon, seal 14', draw(lt, d, t) {
      dayPage(303); for (const [x, s] of [[110, 1.0], [980, 1.0], [260, 0.7], [830, 0.7]]) tree(x, 1380, s);
      ground(1380, P.land);
      const s = pop(lt, W_('वर्ष', 1, st) - 0.1, 0.4); if (s > 0) K.seal(540, 1000, 1.7 * s, '१४');
      tx(lt, st, 1, 'चौदह', 'चौदह', 540, 360, 130, 0, true); tx(lt, st, 1, 'वर्ष', 'वर्ष', 270, 640, 62); tx(lt, st, 1, 'पूरे', 'पूरे हुए', 800, 640, 62, 0.03);
    } });
    cues(st, [[W_('चौदह', 1, st), 'sparkle'], [W_('वर्ष', 1, st), 'thud', 0.6], [W_('पूरे', 1, st), 'pop', 0.4]]); }

  // 3 · Pushpaka vimana flies to Ayodhya
  { const st = st_(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Pushpaka vimana with Rama, Sita, Lakshmana flying toward Ayodhya palace', draw(lt, d, t) {
      dayPage(305); hills(1350, ['#8E9B66', '#6F8250'], 0.7); ground(1420, P.land); palace(850, 1420, 0.8, t);
      const w = eio(clamp(lt / 2.2)), vx = lerp(180, 520, w), vy = 850 + Math.sin(t * 2) * 8;
      for (let i = 0; i < 3; i++) circle(vx - 380 - i * 90, vy + 20 + i * 8, 26 - i * 6, 'rgba(255,255,255,0.7)');
      R(vx - 130, vy - 20, 250, 1); Sita(vx, vy - 20, 240, 1, 0); LK(vx + 130, vy - 20, 250, 1);
      vimana(vx, 850, 1.0, t);
      tx(lt, st, 2, 'राम', 'राम', 270, 330, 62); tx(lt, st, 2, 'पुष्पक', 'पुष्पक', 780, 330, 66, 0.03);
      tx(lt, st, 2, 'विमान', 'विमान से', 300, 520, 60); tx(lt, st, 2, 'अयोध्या', 'अयोध्या', 400, 1160, 90, 0, true);
    } });
    cues(st, [[W_('राम', 2, st), 'pop', 0.4], [W_('पुष्पक', 2, st), 'pop', 0.5], [W_('विमान', 2, st), 'pop', 0.4], [W_('अयोध्या', 2, st), 'sparkle']]); }

  // 4 · Bharata returns the sandals
  { const st = st_(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Bharata (green) hands the glowing sandals back to Rama', draw(lt, d, t) {
      dayPage(307); hills(1330, ['#8E9B66', '#6F8250'], 0.8); ground(1400, P.land);
      BH(240, 1560, 520, 1); R(860, 1560, 520, -1);
      const w = eio(clamp((lt - W_('पादुका', 3, st) + 0.3) / 1.2));
      paduka(lerp(420, 640, w), lerp(1250, 1230, w), 1.5, 1);
      sparkles(540, 1200, t, 8, 200);
      tx(lt, st, 3, 'भरत', 'भरत ने', 270, 330, 62); tx(lt, st, 3, 'पादुका', 'पादुकाएँ', 790, 330, 62, 0.03);
      tx(lt, st, 3, 'लौटा', 'लौटा दीं', 540, 620, 100, 0, true);
    } });
    cues(st, [[W_('भरत', 3, st), 'pop', 0.5], [W_('राम', 3, st), 'pop', 0.4], [W_('पादुका', 3, st), 'pop', 0.5], [W_('लौटा', 3, st), 'thud', 0.6]]); }

  // 5 · Ayodhya lit with lamps
  { const st = st_(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: palace city, rows of diyas light up', draw(lt, d, t) {
      nightPage(309, 0.72); ground(1400, GROUND); palace(540, 1400, 1.2, t);
      const lit = eio(clamp((lt - W_('दीपों', 4, st) + 0.2) / 1.6));
      diyaRow(80, 1000, 1480, 7, 0.8, t, lit); diyaRow(150, 930, 1330, 5, 0.6, t, lit * 0.9);
      for (const [x, y] of [[400, 1160], [680, 1160], [540, 900]]) diya(x, y, 0.55, t, x, lit);
      if (lit > 0.5) sparkles(540, 800, t, 10, 330 * lit);
      tx(lt, st, 4, 'अयोध्या', 'अयोध्या में', 330, 330, 62); tx(lt, st, 4, 'घर', 'हर घर', 800, 330, 62, 0.03);
      tx(lt, st, 4, 'दीपों', 'दीपों से', 280, 460, 62); tx(lt, st, 4, 'जगमगा', 'जगमगा उठा', 560, 620, 84, 0, true);
    } });
    cues(st, [[W_('अयोध्या', 4, st), 'pop', 0.5], [W_('घर', 4, st), 'pop', 0.4], [W_('दीपों', 4, st), 'sparkle'], [W_('जगमगा', 4, st), 'pop', 0.6]]); }

  // 6 · Diwali: big diya close-up
  { const st = st_(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: big diya, rows of small ones, gold ribbon on दीपावली', draw(lt, d, t) {
      nightPage(311, 0.85); ground(1450, GROUND);
      diya(540, 1180, 3.0, t, 3, 1); diyaRow(100, 980, 1520, 6, 0.8, t, 1); sparkles(540, 800, t, 12, 300);
      tx(lt, st, 5, 'इसी', 'इसी रात से', 540, 330, 66); tx(lt, st, 5, 'दीपावली', 'दीपावली', 540, 560, 120, 0, true); tx(lt, st, 5, 'मनाई', 'मनाई जाती है', 540, 760, 56, 0);
    } });
    cues(st, [[W_('इसी', 5, st), 'pop', 0.4], [W_('दीपावली', 5, st), 'sparkle'], [W_('मनाई', 5, st), 'pop', 0.4]]); }

  // 7 · Vasishtha crowns Rama
  { const st = st_(6);
    add({ id: 'S07', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Vasishtha (scholar) beside seated Rama on throne, gold crown descends', draw(lt, d, t) {
      K.hall(); throne(600, 1520, 1.1); R(600, 1530, 520, -1);
      K.figure({ x: 200, y: 1540, h: 600, role: 'scholar', dir: 1, arm: 40 });
      const c = pop(lt, W_('राज्याभिषेक', 6, st) - 0.2, 0.6); if (c > 0) { crown(600, 880 - (1 - c) * 220, 0.8 * c); sparkles(600, 860, t, 8, 200); }
      tx(lt, st, 6, 'गुरु', 'गुरु', 270, 330, 62); tx(lt, st, 6, 'वसिष्ठ', 'वसिष्ठ ने', 780, 330, 62, 0.03);
      tx(lt, st, 6, 'राम', 'राम का', 270, 520, 58); tx(lt, st, 6, 'राज्याभिषेक', 'राज्याभिषेक', 700, 680, 70, 0, true);
    } });
    cues(st, [[W_('गुरु', 6, st), 'pop', 0.4], [W_('वसिष्ठ', 6, st), 'pop', 0.5], [W_('राम', 6, st), 'pop', 0.4], [W_('राज्याभिषेक', 6, st), 'thud', 0.8]]); }

  // 8 · Rama king, Sita queen
  { const st = st_(7);
    add({ id: 'S08', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: throne, Rama and Sita seated together, crown above', draw(lt, d, t) {
      K.hall(); throne(540, 1520, 1.3); R(420, 1530, 540, 1); Sita(680, 1530, 520, -1, 0);
      crown(420, 890, 0.55); sparkles(540, 900, t, 10, 300);
      tx(lt, st, 7, 'राम', 'राम', 270, 330, 70); tx(lt, st, 7, 'राजा', 'राजा बने', 750, 330, 100, 0, true);
      tx(lt, st, 7, 'सीता', 'सीता', 270, 560, 62); tx(lt, st, 7, 'रानी', 'रानी', 800, 560, 62, 0.03);
    } });
    cues(st, [[W_('राम', 7, st), 'pop', 0.4], [W_('राजा', 7, st), 'thud', 0.6], [W_('सीता', 7, st), 'pop', 0.5], [W_('रानी', 7, st), 'pop', 0.5]]); }

  // 9 · Ram Rajya: happy kingdom
  { const st = st_(8);
    add({ id: 'S09', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ayodhya, trees, river, happy townsfolk, sparkles', draw(lt, d, t) {
      dayPage(315); for (const [x, s] of [[100, 0.9], [980, 0.9]]) tree(x, 1330, s);
      palace(540, 1330, 1.1, t); ground(1330, P.land); river(t, 1400);
      K.figure({ x: 220, y: 1380, h: 420, role: 'merchant', dir: 1, arm: 50 }); K.figure({ x: 860, y: 1380, h: 420, role: 'worker', dir: -1, arm: 50 });
      sparkles(540, 800, t, 12, 360);
      tx(lt, st, 8, 'रामराज्य', 'रामराज्य में', 540, 330, 62); tx(lt, st, 8, 'सब', 'सब', 270, 520, 62); tx(lt, st, 8, 'सुखी', 'सुखी थे', 640, 560, 110, 0, true);
    } });
    cues(st, [[W_('रामराज्य', 8, st), 'pop', 0.5], [W_('सब', 8, st), 'pop', 0.4], [W_('सुखी', 8, st), 'sparkle']]); }

  // 10 · closing
  { const st = st_(9), jy = Wd('जय', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 950], zoom: 0.06, note: 'closing: ribbon जय सिया राम, seal १५, slip', draw(lt, d, t) {
      nightPage(15, 0.9); sparkles(540, 800, t, 12, 380);
      K.ribbon('जय सिया राम', 540, 600, pop(lt, jy, 0.4), 120);
      const s = pop(lt, 0.3, 0.35); if (s > 0) K.seal(540, 1030, 1.3 * s, '१५');
      K.slip('रामायण संपूर्ण', 540, 1330, pop(lt, 0.7, 0.3), 0.02, 56);
    } });
    cue(st, 'whoosh'); cue(st + jy, 'sparkle'); cue(st + jy, 'pop'); cue(st + 0.3, 'thud', { gain: 0.7 }); }

  return { shots: S, cues: CUES };
}
