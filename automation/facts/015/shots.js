// Fact 15: the seven Chiranjivis (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, vanara, prince, sadhu, crown, lotus } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1330, ['#8E9B66', '#6F8250'], 0.9); ground(1400, P.land); };
  const fig = {
    ash: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; prince(x, y, h, '#3A4A6B', 1, 0); ctx.restore(); },
    bali: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; prince(x, y, h, '#6B3FA0', 1, 0); ctx.restore(); },
    vyasa: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; sadhu(x, y, h, 1, 0); ctx.restore(); },
    hanu: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; vanara(x, y, h, '#E07A1F', 1, false, 0); ctx.restore(); },
    vib: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; prince(x, y, h, '#2F7F7A', 1, 0); ctx.restore(); },
    kripa: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; sadhu(x, y, h, -1, 0); ctx.restore(); },
    parash: (x, y, h, p = 1) => { ctx.save(); ctx.globalAlpha = p; prince(x, y, h, '#7A3B2E', -1, 0); ctx.restore(); },
  };

  // 1 hook
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'night: big seal 7, slips', draw(lt, d, t) {
      nightPage(1501, 0.9); const s = pop(lt, W_('सात', 0, st), 0.4); if (s > 0) K.seal(540, 1050, 1.7 * s, '७');
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'हिंदू', 'हिंदू परंपरा में', 540, 420, 76, -0.03);
      tx(lt, st, 0, 'सात', 'सात', 300, 640, 100, 0.03); tx(lt, st, 0, 'चिरंजीवी', 'चिरंजीवी कौन हैं?', 540, 1330, 70, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('हिंदू', 0, st), 'pop', 0.5], [W_('सात', 0, st), 'thud', 0.7], [W_('चिरंजीवी', 0, st), 'pop', 0.5]]); }

  // 2 chiranjivi = immortal
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: lotus + sparkles, ribbon', draw(lt, d, t) {
      nightPage(1503, 0.9); sparkles(540, 900, t, 12, 330); lotus(540, 1000, 2.2);
      tx(lt, st, 1, 'चिरंजीवी', 'चिरंजीवी', 540, 280, 130, 0, true); tx(lt, st, 1, 'जो', 'जो अमर', 540, 520, 100, 0.03); tx(lt, st, 1, 'माने', 'माने जाते हैं', 540, 1300, 66, -0.03);
    } });
    cues(st, [[W_('चिरंजीवी', 1, st), 'thud', 0.7], [W_('जो', 1, st), 'pop', 0.5], [W_('माने', 1, st), 'pop', 0.5], [W_('जो', 1, st) + 0.4, 'sparkle']]); }

  // 3 Ashwatthama, Bali, Vyasa
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: three figures appear in turn', draw(lt, d, t) {
      scene(1505);
      fig.ash(190, 1560, 520, pop(lt, W_('अश्वत्थामा', 2, st), 0.4)); fig.bali(540, 1560, 520, pop(lt, W_('बलि', 2, st), 0.4)); fig.vyasa(880, 1560, 520, pop(lt, W_('महर्षि', 2, st), 0.4));
      tx(lt, st, 2, 'अश्वत्थामा', 'अश्वत्थामा', 260, 300, 74, -0.03); tx(lt, st, 2, 'बलि', 'राजा बलि', 640, 500, 72, 0.03); tx(lt, st, 2, 'महर्षि', 'महर्षि व्यास', 540, 720, 76, -0.02, true);
    } });
    cues(st, [[W_('अश्वत्थामा', 2, st), 'thud', 0.6], [W_('बलि', 2, st), 'thud', 0.6], [W_('महर्षि', 2, st), 'thud', 0.7]]); }

  // 4 Hanuman, Vibhishana, Kripa, Parashurama
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: four figures appear in turn', draw(lt, d, t) {
      scene(1507);
      fig.hanu(150, 1560, 440, pop(lt, W_('हनुमान', 3, st), 0.4)); fig.vib(400, 1560, 440, pop(lt, W_('विभीषण', 3, st), 0.4)); fig.kripa(670, 1560, 440, pop(lt, W_('कृपाचार्य', 3, st), 0.4)); fig.parash(930, 1560, 440, pop(lt, W_('परशुराम', 3, st), 0.4));
      tx(lt, st, 3, 'हनुमान', 'हनुमान', 220, 300, 70, -0.03); tx(lt, st, 3, 'विभीषण', 'विभीषण', 780, 440, 70, 0.03);
      tx(lt, st, 3, 'कृपाचार्य', 'कृपाचार्य', 280, 640, 70, -0.02); tx(lt, st, 3, 'परशुराम', 'परशुराम', 780, 820, 76, 0, true);
    } });
    cues(st, [[W_('हनुमान', 3, st), 'thud', 0.6], [W_('विभीषण', 3, st), 'thud', 0.6], [W_('कृपाचार्य', 3, st), 'thud', 0.6], [W_('परशुराम', 3, st), 'thud', 0.7]]); }

  // 5 the shloka: seven gold seals
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: scroll with seven numbered gold seals', draw(lt, d, t) {
      nightPage(1509, 0.9);
      cut(P_rr(110, 560, 860, 560, 24), '#E9DCBC', { shadow: 0.6, edge: 5 }); cut(P_rr(80, 520, 920, 60, 30), '#A87A22', { shadow: 0.5, edge: 4 }); cut(P_rr(80, 1100, 920, 60, 30), '#A87A22', { shadow: 0.5, edge: 4 });
      const n = ['१', '२', '३', '४', '५', '६', '७'];
      for (let i = 0; i < 7; i++) { const p = pop(lt, 0.5 + i * 0.28, 0.3); if (p > 0) { const x = i < 4 ? 215 + i * 217 : 330 + (i - 4) * 210, y = i < 4 ? 760 : 960; K.seal(x, y, 0.62 * p, n[i]); } }
      tx(lt, st, 4, 'श्लोक', 'एक श्लोक में', 540, 300, 80, -0.02); tx(lt, st, 4, 'सातों', 'सातों के', 300, 1260, 70, 0.03); tx(lt, st, 4, 'नाम', 'नाम आते हैं', 700, 1350, 70, 0, true);
    } });
    cues(st, [[W_('श्लोक', 4, st), 'pop', 0.5], [W_('सातों', 4, st), 'thud', 0.6], [W_('नाम', 4, st), 'pop', 0.5]]); }

  // 6 still on earth today
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: seven small figures on a hill under the sun', draw(lt, d, t) {
      scene(1511);
      const f = [fig.ash, fig.bali, fig.vyasa, fig.hanu, fig.vib, fig.kripa, fig.parash];
      for (let i = 0; i < 7; i++) f[i](110 + i * 143, 1560, 300, pop(lt, 0.2 + i * 0.15, 0.3));
      tx(lt, st, 5, 'कहा', 'कहा जाता है', 540, 280, 76, -0.03); tx(lt, st, 5, 'आज', 'कि वे आज भी', 540, 480, 70, 0.03); tx(lt, st, 5, 'धरती', 'धरती पर हैं', 540, 700, 90, 0, true);
    } });
    cues(st, [[W_('कहा', 5, st), 'pop', 0.5], [W_('आज', 5, st), 'pop', 0.5], [W_('धरती', 5, st), 'thud', 0.7]]); }

  // 7 subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १५, slip, subscribe button + bell', draw(lt, d, t) {
      nightPage(1513, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१५');
      K.ribbon('तथ्य १५', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
