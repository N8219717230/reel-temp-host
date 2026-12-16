// Fact 17: Pushpak Vimana, whose was it (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, ravana, vimana, lanka, crown, coins, kailash } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: flying vimana over hills, Ravana, question seal', draw(lt, d, t) {
      dayPage(1701); hills(1350, ['#8E9B66', '#6F8250'], 0.9); ground(1420, P.land);
      vimana(540, lerp(1000, 880, eio(clamp(lt / 1.5))), 1.5, t); ravana(220, 1560, 520, 1);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'उड़ने', 'उड़ने वाला विमान', 540, 400, 76, -0.03);
      tx(lt, st, 0, 'किसका', 'किसका था?', 540, 1180, 100, 0, true);
      const s = pop(lt, W_('किसका', 0, st), 0.4); if (s > 0) K.seal(900, 1250, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('उड़ने', 0, st), 'pop', 0.5], [W_('किसका', 0, st), 'thud', 0.7]]); }

  // 2 Vishwakarma made it
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: vimana glowing with sparkles, sun', draw(lt, d, t) {
      nightPage(1703, 0.9); vimana(540, 1000, 1.7, t); sparkles(540, 900, t, 12, 380 * eo(clamp(lt / 0.8)));
      tx(lt, st, 1, 'पुष्पक', 'पुष्पक विमान', 540, 260, 110, 0, true); tx(lt, st, 1, 'विश्वकर्मा', 'विश्वकर्मा ने', 540, 1300, 70, -0.03);
    } });
    cues(st, [[W_('पुष्पक', 1, st), 'thud', 0.7], [W_('विश्वकर्मा', 1, st), 'pop', 0.5]]); }

  // 3 Brahma gives to Kubera
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Kubera with gold coins and the vimana', draw(lt, d, t) {
      dayPage(1705); hills(1330, ['#8E9B66', '#6F8250'], 0.9); ground(1400, P.land);
      coins(760, 1520, 1.2); prince(330, 1560, 520, '#C9A227', 1, Math.abs(Math.sin(t * 5)) * 8);
      vimana(lerp(1000, 600, eio(clamp(lt / 1.0))), 760, 1.0, t);
      tx(lt, st, 2, 'ब्रह्मा', 'ब्रह्मा जी ने', 540, 250, 62, -0.03); tx(lt, st, 2, 'कुबेर', 'कुबेर', 540, 450, 130, 0, true);
      tx(lt, st, 2, 'दिया', 'दिया', 800, 1250, 80, 0.04);
    } });
    cues(st, [[W_('ब्रह्मा', 2, st), 'pop', 0.5], [W_('कुबेर', 2, st), 'thud', 0.7], [W_('दिया', 2, st), 'pop', 0.5]]); }

  // 4 Ravana takes it
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ravana with vimana, crimson arrow to Lanka', draw(lt, d, t) {
      dayPage(1707); hills(1350, ['#8E9B66', '#6F8250'], 0.9); ground(1420, P.land);
      lanka(800, 1420, 0.9, 0); ravana(260, 1560, 560, 1);
      const f = eio(clamp((lt - W_('छीन', 3, st) + 0.2) / 1.0)); vimana(lerp(300, 720, f), lerp(860, 800, f), 1.1, t);
      tx(lt, st, 3, 'फिर', 'फिर रावण ने', 540, 190, 62, -0.03); tx(lt, st, 3, 'कुबेर', 'कुबेर से', 300, 1250, 70, 0.03);
      tx(lt, st, 3, 'छीन', 'छीन लिया', 540, 330, 120, 0, true);
    } });
    cues(st, [[W_('फिर', 3, st), 'pop', 0.5], [W_('कुबेर', 3, st), 'pop', 0.5], [W_('छीन', 3, st), 'thud', 0.7]]); }

  // 5 Rama returns it
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Rama and Kubera, vimana returning', draw(lt, d, t) {
      nightPage(1709, 0.9); ground(1450, '#3B4660');
      prince(260, 1560, 520, '#3A5A8A', 1, 0); prince(820, 1560, 500, '#C9A227', -1, 0);
      const f = eio(clamp((lt - W_('लौटा', 4, st) + 0.3) / 1.0)); vimana(lerp(260, 820, f), lerp(900, 800, f), 1.0, t);
      tx(lt, st, 4, 'कहा', 'कहा जाता है', 540, 230, 58, -0.03); tx(lt, st, 4, 'राम', 'राम ने', 300, 420, 100, 0, true);
      tx(lt, st, 4, 'कुबेर', 'कुबेर को', 800, 560, 70, 0.04); tx(lt, st, 4, 'लौटा', 'लौटा दिया', 540, 1230, 80, 0, false);
    } });
    cues(st, [[W_('कहा', 4, st), 'pop', 0.5], [W_('राम', 4, st), 'thud', 0.7], [W_('कुबेर', 4, st), 'pop', 0.5], [W_('लौटा', 4, st), 'pop', 0.5]]); }

  // 6 subscribe
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १७, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(1711, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१७');
      K.ribbon('तथ्य १७', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 5, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 5, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 5, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 5, st), 'pop', 0.5], [W_('सब्सक्राइब', 5, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
