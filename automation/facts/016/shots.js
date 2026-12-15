// Fact 16: why Shiva is Neelkantha (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, mandara, vasuki, milkSea, bowl, lotus, halahala, trishul, shivaNeel, crescent, smoke } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 hook: night, Shiva with blue throat, question seal
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'night: Shiva with trident, slips', draw(lt, d, t) {
      nightPage(1601, 0.9); trishul(840, 1450, 760); shivaNeel(470, 1480, 760, 1, pop(lt, W_('नीलकंठ', 0, st), 0.5));
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'शिव', 'शिव जी को', 540, 400, 76, -0.03);
      tx(lt, st, 0, 'नीलकंठ', 'नीलकंठ?', 540, 600, 130, 0, true);
      const s = pop(lt, W_('क्यों', 0, st), 0.4); if (s > 0) K.seal(190, 1000, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('शिव', 0, st), 'pop', 0.5], [W_('नीलकंठ', 0, st), 'thud', 0.7], [W_('क्यों', 0, st), 'pop', 0.5]]); }

  // 2 samudra manthan, halahala rises
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Mandara in milk sea, dark Halahala cloud rising', draw(lt, d, t) {
      dayPage(1603); milkSea(t, 1250); mandara(300, 1290, 0.95, 0);
      const g = eob(clamp((lt - W_('हलाहल', 1, st) + 0.3) / 0.8)); halahala(760, lerp(1450, 950, g), 1.5 * Math.max(g, 0.01), t, clamp(g * 2));
      tx(lt, st, 1, 'समुद्र', 'समुद्र मंथन में', 540, 260, 60, -0.03); tx(lt, st, 1, 'हलाहल', 'हलाहल', 560, 470, 130, 0, true); tx(lt, st, 1, 'विष', 'विष', 820, 1230, 80, 0.04);
    } });
    cues(st, [[W_('समुद्र', 1, st), 'pop', 0.5], [W_('हलाहल', 1, st), 'thud', 0.7], [W_('विष', 1, st), 'pop', 0.5]]); }

  // 3 world frightened
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: poison cloud over the land, small figures arms up', draw(lt, d, t) {
      dayPage(1605); hills(1330, ['#8E9B66', '#6F8250'], 0.9); ground(1400, P.land);
      tree(120, 1420, 1.2); tree(980, 1420, 1.3);
      for (const [x, c] of [[300, '#3A5A8A'], [540, '#7A3A3A'], [780, '#2F7F7A']]) prince(x, 1560, 330, c, 1, Math.abs(Math.sin(t * 6 + x)) * 10);
      const g = eob(clamp(lt / 0.8)); halahala(540, lerp(200, 420, g), 1.7, t, 0.95);
      tx(lt, st, 2, 'तपिश', 'उसकी तपिश से', 540, 820, 62, -0.03); tx(lt, st, 2, 'संसार', 'सारा संसार', 540, 970, 90, 0, true);
      tx(lt, st, 2, 'घबरा', 'घबरा उठा', 540, 1110, 70, 0.03);
    } });
    cues(st, [[W_('तपिश', 2, st), 'pop', 0.5], [W_('संसार', 2, st), 'thud', 0.7], [W_('घबरा', 2, st), 'pop', 0.5]]); }

  // 4 Shiva drinks
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Shiva, poison cloud flowing into a bowl/mouth, ribbon', draw(lt, d, t) {
      nightPage(1607, 0.9); shivaNeel(430, 1500, 760, 1, 0);
      const f = clamp((lt - W_('पी', 3, st) + 0.1) / 0.9); halahala(lerp(850, 480, eio(f)), lerp(1000, 800, eio(f)), 1.2 * (1 - 0.6 * f), t, 1 - 0.6 * f);
      tx(lt, st, 3, 'तब', 'तब शिव जी ने', 540, 240, 62, -0.03); tx(lt, st, 3, 'विष', 'वह विष', 800, 470, 70, 0.03); tx(lt, st, 3, 'पी', 'पी लिया', 540, 640, 120, 0, true);
    } });
    cues(st, [[W_('तब', 3, st), 'pop', 0.5], [W_('विष', 3, st), 'pop', 0.5], [W_('पी', 3, st), 'thud', 0.7]]); }

  // 5 held in throat
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.1, note: 'night: bigger Shiva, throat glows crimson ring', draw(lt, d, t) {
      nightPage(1609, 0.9); shivaNeel(540, 1620, 1000, 1, 0);
      const p = clamp((lt - W_('कंठ', 4, st) + 0.2) / 0.8); if (p > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1620 - 1000 * 0.78, 90, 62, 0, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.strokeStyle = P.crimson; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
      tx(lt, st, 4, 'कहा', 'कहा जाता है', 540, 230, 58, -0.03); tx(lt, st, 4, 'कंठ', 'कंठ में', 540, 400, 120, 0, true); tx(lt, st, 4, 'रोक', 'रोक लिया', 820, 700, 70, 0.04);
    } });
    cues(st, [[W_('कहा', 4, st), 'pop', 0.5], [W_('कंठ', 4, st), 'thud', 0.7], [W_('रोक', 4, st), 'pop', 0.5]]); }

  // 6 throat turns blue
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.1, note: 'night: Shiva throat turns blue, sparkles, ribbon नीला', draw(lt, d, t) {
      nightPage(1611, 0.9); const b = clamp((lt - W_('नीला', 5, st) + 0.2) / 0.7); shivaNeel(540, 1620, 1000, 1, b);
      if (b > 0) sparkles(540, 1000, t, 10, 300 * b);
      tx(lt, st, 5, 'इसी', 'इसी से', 300, 260, 62, -0.03); tx(lt, st, 5, 'नीला', 'नीला', 540, 460, 150, 0, true);
    } });
    cues(st, [[W_('इसी', 5, st), 'pop', 0.5], [W_('नीला', 5, st), 'thud', 0.7], [W_('नीला', 5, st) + 0.3, 'sparkle']]); }

  // 7 subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १६, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(1613, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१६');
      K.ribbon('तथ्य १६', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
