// Fact 1: Ram Setu built in five days (Paper Atlas). Shared shapes live in ./shapes.js.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, river, hills, sparkles, prince, lanka, setu, vanara, vanaraRow, boulder, cutAt, pop, subButton, bell, runeStone } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 · hook: sea, Lanka far away, big gold seal 5, crimson question
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: sea, Lanka on far shore, ribbon राम सेतु, seal ५', draw(lt, d, t) {
      dayPage(401); river(t, 1200); lanka(850, 1160, 0.45, 0); ground(1440, P.land);
      const s = pop(lt, W_('पाँच', 0, st) - 0.1, 0.4); if (s > 0) K.seal(540, 900, 1.6 * s, '५');
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 300, 58); tx(lt, st, 0, 'राम', 'राम सेतु', 540, 540, 120, 0, true);
      tx(lt, st, 0, 'पाँच', 'पाँच दिन', 540, 1230, 70, 0.02);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('राम', 0, st), 'thud', 0.5], [W_('पाँच', 0, st), 'thud', 0.7]]); }

  // 2 · Rama at shore, must cross the sea to Lanka
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Rama on shore, sea, Lanka; crimson route over the sea', draw(lt, d, t) {
      dayPage(403); river(t, 1200); lanka(840, 1160, 0.45, 0); ground(1420, P.land);
      prince(220, 1560, 520, P.royal, 1, 0);
      K.dashedRoute([[360, 1130], [500, 1090], [640, 1100], [740, 1130]], clamp((lt - W_('लंका', 1, st) + 0.4) / 1.2));
      tx(lt, st, 1, 'वाल्मीकि', 'वाल्मीकि रामायण', 540, 330, 56); tx(lt, st, 1, 'राम', 'राम', 270, 520, 62);
      tx(lt, st, 1, 'समुद्र', 'समुद्र पार', 800, 520, 60, 0.03); tx(lt, st, 1, 'लंका', 'लंका', 780, 760, 100, 0, true);
    } });
    cues(st, [[W_('वाल्मीकि', 1, st), 'pop', 0.5], [W_('राम', 1, st), 'pop', 0.4], [W_('समुद्र', 1, st), 'pop', 0.4], [W_('लंका', 1, st), 'thud', 0.6]]); }

  // 3 · vanara army and Nala bring stones
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: vanaras walking in with boulders, slip नल', draw(lt, d, t) {
      dayPage(405); ground(1360, P.land); hills(1330, ['#8E9B66', '#6F8250'], 0.8);
      tree(120, 1380, 1.1); tree(960, 1380, 1.0); boulder(540, 1400, 0.5); boulder(800, 1400, 0.35);
      const w = eio(clamp(lt / 1.6)); vanaraRow(lerp(-80, 120, w), 1580, 3, 300, 380, 1, t);
      tx(lt, st, 2, 'वानर', 'वानर सेना', 540, 330, 62); tx(lt, st, 2, 'नल', 'नल', 800, 560, 110, 0, true); tx(lt, st, 2, 'पत्थर', 'पत्थर', 270, 560, 62);
    } });
    cues(st, [[W_('वानर', 2, st), 'pop', 0.5], [W_('नल', 2, st), 'thud', 0.6], [W_('पत्थर', 2, st), 'pop', 0.5]]); }

  // 4 · bridge grows day by day; seal 14 yojan then day markers
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: bridge grows from shore; slip पहला दिन, seal १४', draw(lt, d, t) {
      dayPage(407); river(t, 1200); lanka(870, 1160, 0.4, 0); ground(1420, P.land);
      vanara(170, 1560, 460, '#5E8A4B', 1, false, 30); vanara(380, 1560, 460, '#8A6A3F', 1, false, 30);
      setu(500, 1100, 1250, clamp((lt - W_('चौदह', 3, st)) / 2.2) * 0.9);
      tx(lt, st, 3, 'पहले', 'पहला दिन', 540, 330, 66);
      const s = pop(lt, W_('चौदह', 3, st) - 0.1, 0.4); if (s > 0) K.seal(540, 760, 1.3 * s, '१४');
      tx(lt, st, 3, 'चौदह', 'चौदह योजन', 540, 1000, 60, 0.02);
      tx(lt, st, 3, 'आगे', 'हर दिन आगे', 540, 1130, 56, -0.02);
    } });
    cues(st, [[W_('पहले', 3, st), 'pop', 0.5], [W_('चौदह', 3, st), 'thud', 0.7], [W_('आगे', 3, st), 'slide', 0.5]]); }

  // 5 · complete bridge, 100 yojan
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: complete stone bridge to Lanka, ribbon १०० योजन', draw(lt, d, t) {
      dayPage(409); river(t, 1200); lanka(870, 1150, 0.45, 0); ground(1440, P.land);
      setu(40, 760, 1240, clamp((lt - 0.1) / 1.6));
      tx(lt, st, 4, 'पाँचवें', 'पाँचवाँ दिन', 540, 330, 62); tx(lt, st, 4, 'सौ', 'सौ योजन', 540, 540, 130, 0, true);
      tx(lt, st, 4, 'पुल', 'पुल तैयार', 540, 760, 60, 0.02);
    } });
    cues(st, [[W_('पाँचवें', 4, st), 'pop', 0.5], [W_('सौ', 4, st), 'thud', 0.7], [W_('पुल', 4, st), 'sparkle']]); }

  // 6 · stones with Ram written (tradition)
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: bridge detail, stones with राम written, sparkles', draw(lt, d, t) {
      dayPage(411); river(t, 1260); ground(1500, P.land);
      setu(-60, 1140, 1330, 1);
      const a = pop(lt, W_('पत्थरों', 5, st), 0.4), b = pop(lt, W_('राम', 5, st) - 0.1, 0.4);
      if (a > 0) { runeStone(250, 1190, 1.0 * a, 'राम'); runeStone(540, 1160, 1.2 * a, 'राम'); runeStone(830, 1190, 1.0 * a, 'राम'); }
      if (b > 0) sparkles(540, 1000, t, 10, 300 * b);
      tx(lt, st, 5, 'कहा', 'कहा जाता है', 540, 330, 60); tx(lt, st, 5, 'पत्थरों', 'पत्थरों पर', 540, 520, 60, 0.02); tx(lt, st, 5, 'राम', 'राम नाम', 540, 700, 110, 0, true);
    } });
    cues(st, [[W_('कहा', 5, st), 'pop', 0.5], [W_('पत्थरों', 5, st), 'thud', 0.5], [W_('राम', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(413, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१');
      K.ribbon('तथ्य १', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
