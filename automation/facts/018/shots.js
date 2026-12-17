// Fact 18: Abhimanyu and the chakravyuha (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, lying, chakra, womb, zzz } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 900], zoom: 0.1, note: 'day: big chakravyuha, question seal', draw(lt, d, t) {
      dayPage(1801); ground(1500, P.land);
      chakra(540, 880, 1.45, t * 0.12 * 0 + lt * 0.25, 1);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'चक्रव्यूह', 'चक्रव्यूह', 540, 1330, 110, 0, true);
      tx(lt, st, 0, 'गर्भ', 'माँ के गर्भ में', 280, 1470, 52, -0.04);
      const s = pop(lt, W_('सुना', 0, st), 0.4); if (s > 0) K.seal(930, 330, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('चक्रव्यूह', 0, st), 'thud', 0.7], [W_('गर्भ', 0, st), 'pop', 0.5], [W_('सुना', 0, st), 'thud', 0.7]]); }

  // 2 Arjuna tells Subhadra
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Arjuna and Subhadra, small chakra between', draw(lt, d, t) {
      nightPage(1803, 0.9); ground(1450, '#3B4660');
      prince(250, 1560, 540, '#3A5A8A', 1, 0); prince(830, 1560, 500, '#B0476A', -1, 0);
      chakra(540, 900, 0.7, -lt * 0.3, 0.95);
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 540, 200, 58, -0.03); tx(lt, st, 1, 'अर्जुन', 'अर्जुन', 250, 1000, 80, 0, true);
      tx(lt, st, 1, 'सुभद्रा', 'सुभद्रा को', 840, 1100, 66, 0.04); tx(lt, st, 1, 'रहस्य', 'रहस्य', 540, 1330, 100, 0, true);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('अर्जुन', 1, st), 'thud', 0.7], [W_('सुभद्रा', 1, st), 'pop', 0.5], [W_('रहस्य', 1, st), 'thud', 0.6]]); }

  // 3 unborn Abhimanyu listens
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Subhadra with glowing womb orb, sparkles', draw(lt, d, t) {
      nightPage(1805, 0.9); ground(1450, '#3B4660');
      prince(540, 1560, 640, '#B0476A', 1, 0);
      const f = eo(clamp(lt / 0.6)); womb(540, 1390, 0.9 * (0.6 + 0.4 * f), t); sparkles(540, 1390, t, 10, 280 * f);
      tx(lt, st, 2, 'गर्भ', 'गर्भ में', 540, 240, 90, 0, true); tx(lt, st, 2, 'अभिमन्यु', 'अभिमन्यु ने', 540, 420, 64, -0.03);
      tx(lt, st, 2, 'सुन', 'सुन लिया', 820, 1330, 76, 0.04);
    } });
    cues(st, [[W_('गर्भ', 2, st), 'thud', 0.7], [W_('अभिमन्यु', 2, st), 'pop', 0.5], [W_('सुन', 2, st), 'pop', 0.5]]); }

  // 4 Subhadra falls asleep
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Subhadra asleep, Arjuna beside, zzz', draw(lt, d, t) {
      nightPage(1807, 0.92); ground(1450, '#3B4660');
      prince(220, 1560, 520, '#3A5A8A', 1, 0);
      const f = eio(clamp((lt - W_('सो', 3, st) + 0.3) / 0.9)); lying(lerp(780, 700, f), 1500, 430, '#B0476A', lerp(0, -Math.PI / 2, f));
      if (f > 0.7) zzz(760, 1100, t);
      tx(lt, st, 3, 'लेकिन', 'लेकिन', 540, 220, 90, 0, true); tx(lt, st, 3, 'सुभद्रा', 'सुभद्रा', 540, 1280, 66, -0.03); tx(lt, st, 3, 'सो', 'सो गईं', 540, 420, 76, 0.03);
    } });
    cues(st, [[W_('लेकिन', 3, st), 'thud', 0.6], [W_('सुभद्रा', 3, st), 'pop', 0.5], [W_('सो', 3, st), 'pop', 0.5]]); }

  // 5 knows entry, not exit
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.08, note: 'day: chakra, crimson arrow in, closed ring', draw(lt, d, t) {
      dayPage(1809); ground(1500, P.land);
      chakra(540, 860, 1.3, 0, 1);
      const a = W_('अंदर', 4, st), p = eio(clamp((lt - a) / 0.8));
      if (p > 0) { ctx.save(); ctx.strokeStyle = P.crimson; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, 860); ctx.lineTo(lerp(60, 520, p), 860); ctx.stroke(); if (p > 0.95) { ctx.fillStyle = P.crimson; ctx.beginPath(); ctx.moveTo(540, 860); ctx.lineTo(490, 825); ctx.lineTo(490, 895); ctx.fill(); } ctx.restore(); }
      prince(160, 1560, 420, '#C9A227', 1, 0);
      tx(lt, st, 4, 'इसलिए', 'इसलिए अभिमन्यु', 540, 200, 58, -0.03); tx(lt, st, 4, 'अंदर', 'अंदर जाना सीख गए', 540, 1290, 66, 0);
      tx(lt, st, 4, 'बाहर', 'बाहर निकलना नहीं', 540, 1420, 80, 0.02, false);
    } });
    cues(st, [[W_('इसलिए', 4, st), 'pop', 0.5], [W_('अंदर', 4, st), 'thud', 0.7], [W_('बाहर', 4, st), 'pop', 0.5], [W_('नहीं', 4, st), 'thud', 0.7]]); }

  // 6 subscribe
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १८, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(1811, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१८');
      K.ribbon('तथ्य १८', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 5, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 5, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 5, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 5, st), 'pop', 0.5], [W_('सब्सक्राइब', 5, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
