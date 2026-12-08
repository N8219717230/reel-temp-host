// Fact 9: Karna's kavach and kundal (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, sparkles, cutAt, pop, subButton, bell, bigSun, prince, sadhu, kavach, kundal, arrowFly } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const karna = (x, y, h, armour, t, glow = 0) => { prince(x, y, h, '#5A3A52', 1, Math.sin(t * 2) * 2); if (armour) { const k = h / 640; kavach(x, y - 300 * k, 0.9 * k * 1.1, glow); for (const d of [-1, 1]) kundal(x + d * 68 * k, y - 455 * k, 0.6 * k * 1.1, glow); } };

  // 1 · hook: armour + earrings
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 950], zoom: 0.1, note: 'day: big glowing kavach with two kundal, slips', draw(lt, d, t) {
      dayPage(4001); ground(1470, '#B79A6A');
      const q = pop(lt, 0.2, 0.5);
      kavach(540, 960, 1.9 * q, 0.8); kundal(190, 1140, 1.2 * q, 0.6); kundal(890, 1140, 1.2 * q, 0.6);
      sparkles(540, 960, t, 10, 380 * q);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'कर्ण', 'कर्ण', 540, 420, 100, -0.03);
      tx(lt, st, 0, 'कवच', 'कवच और कुंडल?', 540, 1330, 90, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('कर्ण', 0, st), 'thud', 0.6], [W_('कवच', 0, st), 'sparkle'], [W_('कुंडल', 0, st), 'pop', 0.5]]); }

  // 2 · son of Surya
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: big sun, Karna standing, slips', draw(lt, d, t) {
      dayPage(4003); ground(1470, '#B79A6A');
      const sn = pop(lt, W_('सूर्य', 1, st), 0.5); bigSun(540, 640, 150 * Math.max(0.01, sn), t);
      prince(540, 1450, 700, '#5A3A52', 1, Math.sin(t * 2) * 2);
      tx(lt, st, 1, 'कर्ण', 'कर्ण', 300, 250, 90, -0.04); tx(lt, st, 1, 'सूर्य', 'सूर्य देव', 760, 250, 84, 0.03); tx(lt, st, 1, 'पुत्र', 'के पुत्र', 540, 1230, 80, 0, true);
    } });
    cues(st, [[W_('कर्ण', 1, st), 'pop', 0.5], [W_('सूर्य', 1, st), 'sparkle'], [W_('पुत्र', 1, st), 'thud', 0.6]]); }

  // 3 · born with divine kavach + kundal
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Karna wearing glowing kavach and kundal, slips', draw(lt, d, t) {
      dayPage(4005); ground(1470, '#B79A6A');
      const g = pop(lt, W_('दिव्य', 2, st), 0.5);
      karna(540, 1450, 700, true, t, g);
      if (g > 0) sparkles(540, 1000, t, 12, 330 * g);
      tx(lt, st, 2, 'कहा', 'कहा जाता है', 540, 230, 60, -0.03); tx(lt, st, 2, 'जन्म', 'जन्म से ही', 300, 470, 80, -0.04); tx(lt, st, 2, 'दिव्य', 'दिव्य कवच', 780, 470, 84, 0.04);
    } });
    cues(st, [[W_('कहा', 2, st), 'pop', 0.5], [W_('जन्म', 2, st), 'pop', 0.5], [W_('दिव्य', 2, st), 'sparkle'], [W_('कुंडल', 2, st), 'pop', 0.5]]); }

  // 4 · no blow could pierce it
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: arrows fly at armoured Karna and fall away, slips', draw(lt, d, t) {
      dayPage(4007); ground(1470, '#B79A6A');
      karna(700, 1450, 700, true, t, 0.5);
      const hit = W_('भेद', 3, st);
      for (let i = 0; i < 3; i++) { const t0 = 0.3 + i * 0.45, p = clamp((lt - t0) / 0.35); const y = 1150 + i * 40 - 60;
        if (lt < t0) continue; if (p < 1) arrowFly(lerp(-100, 590, eo(p)), y, 1.4, 1); else { const f = clamp((lt - t0 - 0.35) / 0.5); arrowFly(590 - f * 80, y + f * 300, 1.4, 1, 1 - f); sparkles(590, y, t, 5, 70 * (1 - f)); } }
      tx(lt, st, 3, 'उनसे', 'कोई भी वार', 300, 260, 80, -0.04); tx(lt, st, 3, 'भेद', 'भेद नहीं पाता', 540, 500, 100, 0, true);
    } });
    cues(st, [[0.3, 'pop', 0.4], [0.75, 'pop', 0.4], [1.2, 'pop', 0.4], [W_('भेद', 3, st), 'thud', 0.6]]); }

  // 5 · Indra comes as a Brahmin and asks
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Brahmin (Indra) facing armoured Karna, slips', draw(lt, d, t) {
      dayPage(4009); ground(1470, '#B79A6A');
      karna(800, 1450, 700, true, t, 0.4);
      const q = pop(lt, W_('इंद्र', 4, st) - 0.1, 0.5);
      ctx.save(); ctx.globalAlpha = clamp(q); sadhu(260, 1450, 600 * (0.8 + 0.2 * q), 1, 20 * Math.sin(t * 3)); ctx.restore();
      tx(lt, st, 4, 'एक', 'एक दिन', 540, 230, 70, -0.03); tx(lt, st, 4, 'इंद्र', 'इंद्र', 270, 500, 90, -0.04); tx(lt, st, 4, 'ब्राह्मण', 'ब्राह्मण बनकर', 640, 700, 76, 0.03);
      tx(lt, st, 4, 'दान', 'दान में कवच', 540, 1230, 80, 0, true);
    } });
    cues(st, [[W_('एक', 4, st), 'pop', 0.5], [W_('इंद्र', 4, st), 'sparkle'], [W_('ब्राह्मण', 4, st), 'pop', 0.5], [W_('दान', 4, st), 'thud', 0.6]]); }

  // 6 · Karna gives them away
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Karna hands kavach+kundal over to Brahmin, slips', draw(lt, d, t) {
      dayPage(4011); ground(1470, '#B79A6A');
      const p = eio(clamp((W_('दान', 5, st) - 0.2 + 0.0 - lt) * -1 / 0.9));
      prince(260, 1450, 700, '#5A3A52', 1, Math.sin(t * 2) * 2);
      sadhu(860, 1450, 600, -1, 0);
      const x = lerp(300, 600, p), y = lerp(1150, 1200, p);
      kavach(x, y, 1.0 - 0.1 * p, 0.7); kundal(x - 90, y - 200 - 20 * p, 0.7, 0.6); kundal(x + 90, y - 200 - 20 * p, 0.7, 0.6);
      if (p > 0.05) sparkles(x, y, t, 8, 220);
      tx(lt, st, 5, 'कर्ण', 'कर्ण ने', 300, 230, 80, -0.04); tx(lt, st, 5, 'बिना', 'बिना झिझके', 760, 350, 80, 0.03); tx(lt, st, 5, 'दान', 'दान कर दिए', 540, 600, 100, 0, true);
    } });
    cues(st, [[W_('कर्ण', 5, st), 'pop', 0.5], [W_('बिना', 5, st), 'pop', 0.5], [W_('दान', 5, st), 'thud', 0.7], [W_('दिए', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ९, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(4013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '९');
      K.ribbon('तथ्य ९', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
