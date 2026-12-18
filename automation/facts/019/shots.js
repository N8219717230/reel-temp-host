// Fact 19: Sita's name means furrow; Janaka found her while ploughing (Paper Atlas).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
import { NIGHT, GROUND, nightPage, dayPage, ground, tree, hills, sparkles, cutAt, pop, subButton, bell, prince, bigSun, plough, furrow, fieldRows, sitaBaby, lotus } from './shapes.js';

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const tx = (lt, st, i, w, text, x, y, size = 58, rot = -0.03, rib = false) => { const a = Wd(w, i) - st, p = pop(lt, a, rib ? 0.4 : 0.35); if (rib) K.ribbon(text, x, y, p, size); else K.slip(text, x, y, p, rot, size); return a; };
  const cues = (st, list) => { cue(st, 'whoosh'); for (const [a, ty, g] of list) cue(st + a, ty, g ? { gain: g } : {}); };
  const W_ = (w, i, st) => Wd(w, i) - st;

  // 1 hook: question about the name
  { const st = 0;
    add({ id: 'S01', at: st, cam: [540, 900], zoom: 0.1, note: 'day: field with furrow, question seal, name ribbon', draw(lt, d, t) {
      dayPage(1901); hills(1250); ground(1380, P.land); fieldRows(1440, 3, 90);
      furrow(80, 1000, 1500, eio(clamp(lt / 1.2)), 0);
      tx(lt, st, 0, 'क्या', 'क्या आप जानते हैं', 540, 230, 58); tx(lt, st, 0, 'सीता', 'सीता', 540, 700, 150, 0, true);
      tx(lt, st, 0, 'अर्थ', 'नाम का अर्थ', 540, 920, 62, 0.03);
      const s = pop(lt, W_('होता', 0, st), 0.4); if (s > 0) K.seal(880, 1130, 0.9 * s, '?');
    } });
    cues(st, [[W_('क्या', 0, st), 'pop', 0.5], [W_('सीता', 0, st), 'thud', 0.7], [W_('अर्थ', 0, st), 'pop', 0.5], [W_('होता', 0, st), 'thud', 0.7]]); }

  // 2 sita = furrow
  { const st = cutAt(1);
    add({ id: 'S02', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: hand plough draws a furrow, gold glow', draw(lt, d, t) {
      dayPage(1903); hills(1200); ground(1330, P.land); fieldRows(1400, 4, 90);
      const p = eio(clamp((lt - 0.4) / 1.8)); furrow(100, 940, 1480, p, p > 0.9 ? 0.8 : 0);
      plough(lerp(100, 940, p) + 40, 1330, 1.0, -0.05);
      tx(lt, st, 1, 'संस्कृत', 'संस्कृत में', 540, 220, 58); tx(lt, st, 1, 'सीता', 'सीता', 300, 560, 120, 0, true);
      tx(lt, st, 1, 'अर्थ', 'अर्थ है', 740, 820, 70, 0.03); tx(lt, st, 1, 'रेखा', 'हल की रेखा', 540, 1130, 90, 0, true);
    } });
    cues(st, [[W_('संस्कृत', 1, st), 'pop', 0.5], [W_('सीता', 1, st), 'thud', 0.7], [W_('अर्थ', 1, st), 'pop', 0.5], [W_('रेखा', 1, st), 'thud', 0.7]]); }

  // 3 Janaka ploughing for the yajna
  { const st = cutAt(2);
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Janaka with plough in field, fire altar hint via sun', draw(lt, d, t) {
      dayPage(1905); bigSun(860, 420, 120, t); hills(1180); ground(1320, P.land); fieldRows(1390, 4, 90);
      const p = eio(clamp(lt / 3.5)); furrow(80, 520, 1500, p, 0);
      prince(lerp(120, 560, p), 1470, 560, '#E07A1F', 1, Math.abs(Math.sin(t * 4)) * 8); plough(lerp(120, 560, p) + 230, 1330, 0.9, -0.05);
      tx(lt, st, 2, 'वाल्मीकि', 'वाल्मीकि रामायण', 540, 210, 58, -0.03); tx(lt, st, 2, 'राजा', 'राजा जनक', 540, 400, 100, 0, true);
      tx(lt, st, 2, 'यज्ञ', 'यज्ञ के लिए', 780, 700, 60, 0.03); tx(lt, st, 2, 'खेत', 'खेत जोत रहे थे', 400, 930, 62, -0.03);
    } });
    cues(st, [[W_('वाल्मीकि', 2, st), 'pop', 0.5], [W_('राजा', 2, st), 'thud', 0.7], [W_('यज्ञ', 2, st), 'pop', 0.5], [W_('खेत', 2, st), 'pop', 0.5]]); }

  // 4 girl appears from the furrow
  { const st = cutAt(3);
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: furrow opens, glowing baby appears, sparkles', draw(lt, d, t) {
      dayPage(1907); hills(1200); ground(1330, P.land); fieldRows(1400, 4, 90);
      furrow(60, 1020, 1520, 1, 0.6);
      const f = eo(clamp((lt - W_('कन्या', 3, st) + 0.3) / 0.9));
      sitaBaby(540, lerp(1560, 1280, f), 1.0 * (0.5 + 0.5 * f), t, f); if (f > 0) sparkles(540, 1280, t, 10, 300 * f);
      tx(lt, st, 3, 'तभी', 'तभी', 540, 220, 100, 0, true); tx(lt, st, 3, 'रेखा', 'हल की रेखा से', 540, 470, 62, -0.03);
      tx(lt, st, 3, 'कन्या', 'एक कन्या', 540, 780, 100, 0, true); tx(lt, st, 3, 'प्रकट', 'प्रकट हुई', 780, 960, 60, 0.03);
    } });
    cues(st, [[W_('तभी', 3, st), 'thud', 0.6], [W_('रेखा', 3, st), 'pop', 0.5], [W_('कन्या', 3, st), 'thud', 0.7], [W_('प्रकट', 3, st), 'pop', 0.5]]); }

  // 5 Janaka adopts and names her
  { const st = cutAt(4);
    add({ id: 'S05', at: st, cam: [540, 1000], zoom: 0.08, note: 'day: Janaka beside baby, name ribbon Sita', draw(lt, d, t) {
      dayPage(1909); hills(1200); ground(1330, P.land); fieldRows(1420, 3, 90);
      prince(250, 1560, 600, '#E07A1F', 1, 0); sitaBaby(700, 1480, 0.95, t, 0.6); sparkles(700, 1450, t, 8, 220);
      tx(lt, st, 4, 'जनक', 'जनक ने', 540, 220, 70, -0.03); tx(lt, st, 4, 'बेटी', 'अपनी बेटी', 540, 420, 90, 0, true);
      tx(lt, st, 4, 'नाम', 'नाम रखा', 400, 760, 62, -0.04); tx(lt, st, 4, 'सीता', 'सीता', 740, 940, 140, 0, true);
    } });
    cues(st, [[W_('जनक', 4, st), 'pop', 0.5], [W_('बेटी', 4, st), 'thud', 0.7], [W_('नाम', 4, st), 'pop', 0.5], [W_('सीता', 4, st), 'thud', 0.8]]); }

  // 6 daughter of the earth
  { const st = cutAt(5);
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.08, note: 'day: big earth mound with lotus, baby glow, slip', draw(lt, d, t) {
      dayPage(1911); hills(1150); ground(1300, P.land); fieldRows(1380, 4, 90);
      lotus(540, 1330, 1.6); sitaBaby(540, 1250, 0.8, t, 0.8); sparkles(540, 1230, t, 10, 280);
      tx(lt, st, 5, 'इसीलिए', 'इसीलिए सीता को', 540, 220, 58, -0.03); tx(lt, st, 5, 'धरती', 'धरती की', 540, 440, 110, 0, true);
      tx(lt, st, 5, 'पुत्री', 'पुत्री', 540, 700, 130, 0, true);
    } });
    cues(st, [[W_('इसीलिए', 5, st), 'pop', 0.5], [W_('धरती', 5, st), 'thud', 0.7], [W_('पुत्री', 5, st), 'thud', 0.7]]); }

  // 7 subscribe
  { const st = cutAt(6);
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.06, note: 'night: seal तथ्य १९, slip, subscribe + bell', draw(lt, d, t) {
      nightPage(1913, 0.9);
      const s = pop(lt, 0.1, 0.35); if (s > 0) K.seal(540, 600, 1.3 * s, '१९');
      K.ribbon('तथ्य १९', 540, 880, pop(lt, 0.3, 0.4), 120);
      K.slip('रोज़ एक नया तथ्य', 540, 1080, pop(lt, W_('रोचक', 6, st), 0.3), 0.02, 62);
      const b = pop(lt, W_('सब्सक्राइब', 6, st) - 0.1, 0.4); if (b > 0) { subButton(540, 1300, 1.0 * b, Math.max(0, Math.sin((lt - W_('सब्सक्राइब', 6, st)) * 5)) * 0.5); bell(790, 1210, 0.8 * b, Math.sin(t * 9) * 0.25); }
    } });
    cues(st, [[0.1, 'thud', 0.7], [0.3, 'pop', 0.5], [W_('रोचक', 6, st), 'pop', 0.5], [W_('सब्सक्राइब', 6, st), 'thud', 0.6]]); }

  return { shots: S, cues: CUES };
}
