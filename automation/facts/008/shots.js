// Fact 8: Kumbhakarna's long sleep (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, sparkles, cutAt, pop, subButton, bell, lotus, bigSun, prince, hills, lying, ravana, sadhu, tree, tenCrown, torch } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const zs = (x, y, t, n = 3) => { for (let i = 0; i < n; i++) { const k = ((t * 0.5 + i / n) % 1); ctx.save(); ctx.globalAlpha = 1 - k; K.slip('Z', x + k * 120 + i * 20, y - k * 260, 1, -0.1, 70 - i * 8); ctx.restore(); } };
  const sleeper = (lt, t, x, y, h) => { lying(x, y + Math.sin(t * 1.6) * 4, h, '#5A3A52'); };

  // 1 · hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'night: giant sleeping, Z slips, slips + ribbon', draw(lt, d, t) {
      nightPage(3001, 0.88); ground(1470, GROUND);
      sleeper(lt, t, 930, 1440, 760); zs(300, 1300, t);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 250, 58); tx(lt, st, 0, 'कुंभकर्ण', 'कुंभकर्ण', 540, 470, 100, -0.03);
      tx(lt, st, 0, 'महीने', 'कितने महीने?', 540, 740, 110, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('कुंभकर्ण', 0, st), 'thud', 0.6], [W_('महीने', 0, st), 'pop', 0.5], [W_('सोता', 0, st), 'sparkle']]); }

  // 2 · Ravana's younger brother
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ravana and bigger Kumbhakarna side by side, slips', draw(lt, d, t) {
      dayPage(3003); ground(1470, '#B79A6A');
      const q = pop(lt, 0.2, 0.5);
      ctx.save(); ctx.globalAlpha = clamp(q); ravana(330, 1450, 560, 1); prince(750, 1450, 640, '#5A3A52', -1, Math.sin(t * 2) * 2); ctx.restore();
      tx(lt, st, 1, 'कुंभकर्ण', 'कुंभकर्ण', 700, 250, 70, 0.02); tx(lt, st, 1, 'रावण', 'रावण', 300, 480, 76, -0.04); tx(lt, st, 1, 'छोटा', 'छोटा भाई', 540, 720, 100, 0, true);
    } });
    cues(st, [[W_('कुंभकर्ण', 1, st), 'pop', 0.5], [W_('रावण', 1, st), 'pop', 0.5], [W_('छोटा', 1, st), 'thud', 0.6]]); }

  // 3 · Brahma's boon, voice changed
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: sage figure, big lotus, sparkles, slips ब्रह्मा जी / वरदान / वाणी', draw(lt, d, t) {
      dayPage(3005); ground(1470, '#B79A6A');
      lotus(540, 1000, 2.4 * pop(lt, 0.1, 0.5));
      sadhu(540, 1450, 560, 1, 0);
      const g = pop(lt, W_('वरदान', 2, st), 0.5); if (g > 0) sparkles(540, 800, t, 12, 330 * g);
      tx(lt, st, 2, 'कहा', 'कहा जाता है', 540, 230, 60, -0.03); tx(lt, st, 2, 'ब्रह्मा', 'ब्रह्मा जी', 300, 470, 80, -0.04); tx(lt, st, 2, 'वरदान', 'वरदान', 790, 470, 80, 0.04);
      tx(lt, st, 2, 'वाणी', 'वाणी बदल गई', 540, 1200, 90, 0, true);
    } });
    cues(st, [[W_('कहा', 2, st), 'pop', 0.5], [W_('ब्रह्मा', 2, st), 'pop', 0.5], [W_('वरदान', 2, st), 'sparkle'], [W_('वाणी', 2, st), 'thud', 0.6]]); }

  // 4 · six months asleep, one day awake
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'night sleeper, ribbon ६ महीने; sun + slip १ दिन at "एक दिन"', draw(lt, d, t) {
      nightPage(3007, 0.88); ground(1470, GROUND);
      sleeper(lt, t, 930, 1440, 700); zs(300, 1320, t);
      const sn = pop(lt, W_('एक', 3, st), 0.5); if (sn > 0) bigSun(850, 520, 100 * sn, t);
      tx(lt, st, 3, 'छह', '६ महीने', 540, 260, 130, 0, true); tx(lt, st, 3, 'सोता', 'सोता', 300, 520, 76, -0.04);
      tx(lt, st, 3, 'एक', '१ दिन जागता', 540, 760, 90, 0.02);
    } });
    cues(st, [[W_('छह', 3, st), 'thud', 0.7], [W_('सोता', 3, st), 'pop', 0.5], [W_('एक', 3, st), 'sparkle'], [W_('जागता', 3, st), 'pop', 0.5]]); }

  // 5 · war, had to wake him
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ravana with torches, Kumbhakarna standing up, slips युद्ध / जगाना', draw(lt, d, t) {
      dayPage(3009); ground(1470, '#B79A6A');
      torch(110, 1470, 1.1, t, 1); torch(970, 1470, 1.1, t, 3);
      const q = pop(lt, W_('जगाना', 4, st) - 0.2, 0.6);
      ctx.save(); ctx.globalAlpha = clamp(q); prince(540, 1450, 700 * (0.7 + 0.3 * q), '#5A3A52', 1, Math.sin(t * 3) * 3); ctx.restore();
      tx(lt, st, 4, 'युद्ध', 'युद्ध छिड़ा', 540, 250, 76, -0.03); tx(lt, st, 4, 'जगाना', 'जगाना पड़ा', 540, 520, 110, 0, true);
    } });
    cues(st, [[W_('युद्ध', 4, st), 'thud', 0.7], [W_('जगाना', 4, st), 'pop', 0.5], [W_('पड़ा', 4, st), 'sparkle']]); }

  // 6 · very hard to wake
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'night sleeper again, slips लेकिन / कठिन', draw(lt, d, t) {
      nightPage(3011, 0.88); ground(1470, GROUND);
      sleeper(lt, t, 930, 1440, 760); zs(300, 1300, t);
      tx(lt, st, 5, 'लेकिन', 'लेकिन', 300, 250, 70, -0.04); tx(lt, st, 5, 'जगाना', 'उसे जगाना', 700, 450, 80, 0.03);
      tx(lt, st, 5, 'कठिन', 'बहुत कठिन', 540, 720, 130, 0, true);
    } });
    cues(st, [[W_('लेकिन', 5, st), 'pop', 0.5], [W_('जगाना', 5, st), 'pop', 0.5], [W_('कठिन', 5, st), 'thud', 0.7]]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ८, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(3013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '८');
      K.ribbon('तथ्य ८', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
