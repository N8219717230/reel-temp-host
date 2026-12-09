// Fact 10: Lakshman Rekha is not in Valmiki's Ramayana (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hut, forest, sparkles, cutAt, pop, subButton, bell, prince, sadhu, ravana, rekha, lotus } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;
  const Sita = (x, y, h = 500, dir = 1, arm = 0) => K.figure({ x, y, h, role: 'queen', dir, arm });
  const Lk = (x, y, h = 520, dir = 1) => prince(x, y, h, P.wine, dir, 0);
  const scene = (seed) => { dayPage(seed); ground(1360, P.land); tree(1000, 1360, 1.0); };

  // 1 · hook: hut with a crimson ring that is crossed out
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 1000], zoom: 0.1, note: 'day: hut, crimson ring draws itself, slips', draw(lt, d, t) {
      scene(5001); hut(540, 1300, 1.0);
      rekha(540, 1370, 430, 95, eio(clamp((lt - W_('रेखा', 0, st) + 0.1) / 1.4)));
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'लक्ष्मण', 'लक्ष्मण रेखा', 540, 410, 100, -0.03);
      tx(lt, st, 0, 'वाल्मीकि', 'वाल्मीकि रामायण', 540, 590, 70, 0.03); tx(lt, st, 0, 'ही', 'में है ही नहीं?', 540, 760, 84, 0, true);
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('लक्ष्मण', 0, st), 'thud', 0.6], [W_('वाल्मीकि', 0, st), 'pop', 0.5], [W_('ही', 0, st), 'thud', 0.6]]); }

  // 2 · Sita asks Lakshmana to go
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Sita at hut sends Lakshmana, crimson arrow toward Rama, slips', draw(lt, d, t) {
      scene(5003); hut(300, 1340, 0.8); Sita(470, 1500, 470, 1, 20); Lk(700, 1500, 520, 1);
      const p = eio(clamp((lt - W_('खोज', 1, st) + 0.2) / 1.2));
      if (p > 0) K.dashedRoute([[800, 1380], [900, 1330], [1020, 1290]], p);
      tx(lt, st, 1, 'वाल्मीकि', 'वाल्मीकि के अनुसार', 540, 230, 58); tx(lt, st, 1, 'सीता', 'सीता जी ने खुद', 300, 460, 76, -0.04);
      tx(lt, st, 1, 'लक्ष्मण', 'लक्ष्मण को', 790, 640, 70, 0.03); tx(lt, st, 1, 'खोज', 'राम की खोज में', 540, 860, 80, 0, true);
    } });
    cues(st, [[W_('वाल्मीकि', 1, st), 'pop', 0.5], [W_('सीता', 1, st), 'pop', 0.5], [W_('लक्ष्मण', 1, st), 'pop', 0.5], [W_('खोज', 1, st), 'thud', 0.6]]); }

  // 3 · Lakshmana hesitates, then leaves
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Lakshmana walks away from hut, Sita watches, slips', draw(lt, d, t) {
      scene(5005); hut(300, 1340, 0.8); Sita(300, 1500, 470, 1);
      const go = eio(clamp((lt - W_('आखिर', 2, st)) / 1.6));
      Lk(lerp(560, 1000, go), 1500, 520, 1);
      tx(lt, st, 2, 'लक्ष्मण', 'लक्ष्मण झिझके', 560, 260, 74, -0.03); tx(lt, st, 2, 'आखिर', 'पर आखिर', 760, 520, 68, 0.03); tx(lt, st, 2, 'चले', 'चले गए', 540, 860, 100, 0, true);
    } });
    cues(st, [[W_('लक्ष्मण', 2, st), 'pop', 0.5], [W_('आखिर', 2, st), 'pop', 0.5], [W_('चले', 2, st), 'thud', 0.6]]); }

  // 4 · there was no line (empty ground, no ring)
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: hut and Sita, bare ground with NO ring, slips', draw(lt, d, t) {
      scene(5007); hut(540, 1300, 1.0);
      const rv = pop(lt, W_('रेखा', 3, st), 0.5); if (rv > 0) { ctx.save(); ctx.globalAlpha = 0.9 * rv; ctx.setLineDash([22, 18]); ctx.beginPath(); ctx.ellipse(540, 1370, 430, 95, 0, 0, TAU); ctx.strokeStyle = P.crimson; ctx.lineWidth = 10; ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 1430); ctx.lineTo(780, 1310); ctx.moveTo(780, 1430); ctx.lineTo(300, 1310); ctx.stroke(); ctx.restore(); }
      tx(lt, st, 3, 'वहाँ', 'वहाँ कोई', 300, 260, 80, -0.04); tx(lt, st, 3, 'रेखा', 'रेखा', 760, 480, 120, 0.03); tx(lt, st, 3, 'नहीं', 'नहीं खिंची थी', 540, 800, 80, 0, true);
    } });
    cues(st, [[W_('वहाँ', 3, st), 'pop', 0.5], [W_('रेखा', 3, st), 'thud', 0.6], [W_('नहीं', 3, st), 'pop', 0.6]]); }

  // 5 · Ravana as ascetic arrives
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Sita at hut, sadhu (Ravana in disguise) arrives, slips', draw(lt, d, t) {
      scene(5009); hut(300, 1340, 0.85); Sita(300, 1500, 470, 1);
      sadhu(lerp(1150, 760, eio(clamp(lt / 2.0))), 1500, 540, -1, 25);
      tx(lt, st, 4, 'तभी', 'तभी', 300, 260, 80, -0.04); tx(lt, st, 4, 'साधु', 'साधु के वेश में', 780, 440, 66, 0.03); tx(lt, st, 4, 'रावण', 'रावण', 540, 720, 110, 0, true);
    } });
    cues(st, [[W_('तभी', 4, st), 'pop', 0.5], [W_('साधु', 4, st), 'pop', 0.5], [W_('रावण', 4, st), 'thud', 0.7]]); }

  // 6 · later retellings and Ram Lila made it famous
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.08, note: 'night: gold ribbon, hut with crimson ring appearing, slips', draw(lt, d, t) {
      nightPage(5011, 0.8); ground(1400, '#4A3A2E'); hut(540, 1260, 0.95);
      rekha(540, 1330, 400, 95, eio(clamp((lt - W_('रेखा', 5, st) + 0.1) / 1.4)));
      tx(lt, st, 5, 'कहा', 'कहा जाता है', 540, 220, 62, -0.03); tx(lt, st, 5, 'रेखा', 'रेखा की कथा', 300, 380, 76, -0.04);
      tx(lt, st, 5, 'बाद', 'बाद की रामकथाओं', 740, 530, 64, 0.03); tx(lt, st, 5, 'रामलीला', 'रामलीला से', 340, 680, 76, -0.03); tx(lt, st, 5, 'प्रसिद्ध', 'प्रसिद्ध हुई', 540, 810, 90, 0, true);
    } });
    cues(st, [[W_('कहा', 5, st), 'pop', 0.5], [W_('रेखा', 5, st), 'thud', 0.5], [W_('बाद', 5, st), 'pop', 0.5], [W_('रामलीला', 5, st), 'pop', 0.5], [W_('प्रसिद्ध', 5, st), 'sparkle']]); }

  // 7 · subscribe + fact seal
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १०, slip, crimson subscribe button + bell', draw(lt, d, t) {
      nightPage(5013, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१०');
      K.ribbon('तथ्य १०', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
