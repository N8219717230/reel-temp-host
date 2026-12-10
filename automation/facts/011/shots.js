// Fact 11: Ravana composed the Shiva Tandava Stotram under Mount Kailash (tradition) (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, ravana, kailash, shiva, veena } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const scene = (seed) => { dayPage(seed); hills(1250, ['#8E9B66', '#6F8250'], 0.8); ground(1360, P.land); };
  const arrowUp = (x, y0, y1, p) => { if (p <= 0) return; const y = lerp(y0, y1, p); ctx.save(); ctx.strokeStyle = P.crimson; ctx.fillStyle = P.crimson; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y + (y1 < y0 ? 30 : -30)); ctx.stroke(); const d = y1 < y0 ? 1 : -1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 36, y + 50 * d); ctx.lineTo(x + 36, y + 50 * d); ctx.closePath(); ctx.fill(); ctx.restore(); };

  // 1 · hook: Kailash with slips
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: Kailash peak, slips', draw(lt, d, t) {
      scene(7001); kailash(540, 1360, 1.5);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'शिव', 'शिव तांडव', 540, 410, 100, -0.03);
      tx(lt, st, 0, 'स्तोत्र', 'स्तोत्र', 300, 590, 76, 0.03); tx(lt, st, 0, 'रावण', 'रावण ने रचा था?', 540, 770, 84, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('शिव', 0, st), 'thud', 0.6], [W_('स्तोत्र', 0, st), 'pop', 0.5], [W_('रावण', 0, st), 'thud', 0.6]]); }

  // 2 · Ravana tries to lift Kailash
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ravana at foot of Kailash, crimson up arrow, slips', draw(lt, d, t) {
      scene(7003); kailash(640, 1360, 1.3); ravana(220, 1500, 520, 1);
      arrowUp(430, 1330, 1010, eio(clamp((lt - W_('उठाने', 1, st) + 0.2) / 1.2)));
      tx(lt, st, 1, 'कहा', 'कहा जाता है', 540, 230, 58); tx(lt, st, 1, 'रावण', 'रावण ने', 260, 430, 80, -0.04);
      tx(lt, st, 1, 'कैलाश', 'कैलाश पर्वत', 760, 560, 76, 0.03); tx(lt, st, 1, 'उठाने', 'उठाने की कोशिश', 540, 800, 72, 0, true);
    } });
    cues(st, [[W_('कहा', 1, st), 'pop', 0.5], [W_('रावण', 1, st), 'pop', 0.5], [W_('कैलाश', 1, st), 'thud', 0.6], [W_('उठाने', 1, st), 'pop', 0.5]]); }

  // 3 · Shiva presses with toe
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Shiva on Kailash, crimson down arrow at the toe, slips', draw(lt, d, t) {
      scene(7005); kailash(540, 1360, 1.5); shiva(540, 930, 330, 1);
      arrowUp(540, 1000, 1180, eio(clamp((lt - W_('अंगूठे', 2, st) + 0.2) / 0.9)));
      tx(lt, st, 2, 'शिव', 'शिव जी ने', 300, 230, 80, -0.04); tx(lt, st, 2, 'पैर', 'अपने पैर के', 800, 400, 64, 0.03);
      tx(lt, st, 2, 'अंगूठे', 'अंगूठे से', 540, 560, 90, 0, true); tx(lt, st, 2, 'पर्वत', 'पर्वत को दबा दिया', 540, 1330, 60, 0.02);
    } });
    cues(st, [[W_('शिव', 2, st), 'pop', 0.5], [W_('पैर', 2, st), 'pop', 0.5], [W_('अंगूठे', 2, st), 'thud', 0.7]]); }

  // 4 · Ravana trapped under the mountain
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Ravana crouched beneath a big rock slab, slips', draw(lt, d, t) {
      scene(7007); ravana(540, 1500, 420, 1);
      const dn = eio(clamp(lt / 0.5)); const yy = lerp(-200, 0, dn);
      ctx.save(); ctx.translate(0, yy); kailash(540, 1330, 1.5); ctx.restore();
      cut(P_rr(150, 1250, 780, 120, 10), '#8D8A84', { shadow: 0.7, edge: 5 });
      tx(lt, st, 3, 'रावण', 'रावण', 300, 260, 100, -0.04); tx(lt, st, 3, 'नीचे', 'पर्वत के नीचे', 700, 460, 70, 0.03); tx(lt, st, 3, 'फँस', 'फँस गया', 540, 700, 100, 0, true);
    } });
    cues(st, [[0.1, 'thud', 0.8], [W_('रावण', 3, st), 'pop', 0.5], [W_('नीचे', 3, st), 'pop', 0.5], [W_('फँस', 3, st), 'thud', 0.6]]); }

  // 5 · night: veena and hymn
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: Ravana beside veena, notes sparkles, slips', draw(lt, d, t) {
      nightPage(7009, 0.85); ground(1400, GROUND); ravana(300, 1500, 520, 1); veena(740, 1280, 1.0, -0.35);
      sparkles(740, 1100, t, 8, 200);
      tx(lt, st, 4, 'तब', 'तब उसने', 300, 240, 76, -0.04); tx(lt, st, 4, 'वीणा', 'वीणा की धुन पर', 700, 440, 70, 0.03); tx(lt, st, 4, 'स्तुति', 'शिव जी की स्तुति', 540, 760, 80, 0, true);
    } });
    cues(st, [[W_('तब', 4, st), 'pop', 0.5], [W_('वीणा', 4, st), 'pop', 0.5], [W_('शिव', 4, st), 'pop', 0.5], [W_('स्तुति', 4, st), 'sparkle']]); }

  // 6 · night: known as the stotram
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: gold seal-like moon and Shiva, slips', draw(lt, d, t) {
      nightPage(7011, 0.85); ground(1400, GROUND); kailash(540, 1400, 1.1); shiva(540, 1050, 260, 1); sparkles(540, 900, t, 10, 300);
      tx(lt, st, 5, 'वही', 'वही स्तुति', 300, 230, 76, -0.04); tx(lt, st, 5, 'शिव', 'आज शिव तांडव', 740, 400, 68, 0.03);
      tx(lt, st, 5, 'स्तोत्र', 'स्तोत्र', 360, 520, 100, -0.03); tx(lt, st, 5, 'जानी', 'के नाम से जानी जाती है', 540, 640, 60, 0, true);
    } });
    cues(st, [[W_('वही', 5, st), 'pop', 0.5], [W_('शिव', 5, st), 'pop', 0.5], [W_('स्तोत्र', 5, st), 'thud', 0.6], [W_('जानी', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य ११, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(7013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '११');
      K.ribbon('तथ्य ११', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
