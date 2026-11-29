# FACTS RUNBOOK: one daily "interesting fact" Short (Hindi) for the channel Ramayan 3D

Same pipeline, channel, voice, look and tools as RUNBOOK.md (read it fully first; steps 2-3 and 5-13 apply unchanged). Only these things differ:

- State file: `automation/FACTS_STATE.json` (`next_fact`, `uploaded[]`, `used_topics[]`). Never repeat a topic in `used_topics`.
- Project folder: `~/faceless-shorts/fact-NNN` (copy `automation/template`), audio branch `audio-fact-NNN`, video branch `video-fact-NNN`, files `audio/factNNN.mp3`, `renders/fact-NNN.mp4`.
- Topic (step 4): pick ONE surprising, well-sourced fact from Ramayana, Mahabharata, Puranas, Upanishads, Vedas or Indian tradition (e.g. Hanuman, Karna, Ghatotkacha, Vishnu avatars, Samudra Manthan, Lanka, Kumbhakarna's sleep, Arjuna's exile, Ashwatthama, Kurukshetra, etc.). Rotate across sources. WebSearch to confirm the fact from at least two reputable sources (Valmiki/Vyasa text translations, Britannica, hindupedia, Gita Press); if sources disagree, say "कहा जाता है" or pick another. Respectful tone, no violence on screen, no invented quotes, no medical/political claims.
- Script (~55-70 Hindi words, 7-9 lines, 25-35 s): line 1 is a HOOK QUESTION that starts with an intriguing question («क्या आप जानते हैं ...?» or similar), then the fact in 4-6 short lines, then a closing line («ऐसे ही रोचक तथ्यों के लिए चैनल को फ़ॉलो करें।»). Same `caps` rules (1-3 word chunks, one *crimson word each). `"voice":"elevenlabs","music":"bed","lead":0.4,"outro":1.2`.
- Shots (step 8): Paper Atlas look as in RUNBOOK; map or place first, then who, then the surprising detail. Reuse shapes from `src/shapes.js`; add new ones if needed. Last shot: seal with `तथ्य N` plus a slip «रोज़ एक नया तथ्य».
- Title: «<hook in 4-6 Hindi words> | रामायण महाभारत तथ्य #shorts», description: 1-2 Hindi lines + `#shorts #ramayan #mahabharat #puran #hindu #facts #hindi`. Tags [ramayan, mahabharat, puran, facts, hindi, shorts]. Everything else (public, category 27, notify false, connection id) as RUNBOOK step 11.
- Step 12: save `automation/facts/NNN/{script.json,shots.js}`, add {fact, video_id, title, topic} to FACTS_STATE.json, append topic to `used_topics`, next_fact + 1, push to `automation`.
- Do all QA (contact sheet) before upload; if unfixable do not upload and SendUserMessage what failed. Finish with a one-line SendUserMessage with the link.
