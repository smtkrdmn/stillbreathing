# V2 full video build (v01)

Master: `V2_iceberg_that_rolls_full_v01.mp4` (841.7 s, 1920×1080, 30 fps, H.264 + AAC 256k, −14.5 LUFS, peak −1.7 dBFS).
Too large for git (238 MB): it lives in the project files folder `videos/V2_iceberg_that_rolls/animation/`.

Pipeline
1. `build_timeline.py` → `timeline.json` / `timeline.js` (303 scenes from the retimed scene JSON).
2. `cams.mjs` holds every camera key; `solve_full.mjs B0x` (three.js, headless) writes `track_B0x.json` and checks turn rate ≤ 30°/s.
3. `build_page.py B0x <shot files>` concatenates rig libs (`lib_a.js`, `lib_b.js` from `../cold_open_preview`), `common.js`, `main.js`, `ui.js` and the `shots_b0x.js` files into one page.
4. `render_beat.sh B0x f0 f1` captures frames with Playwright (`cap.js`) and encodes a segment; `final.sh` concatenates segments and muxes the audio master.
5. `audio/sfx.py` and `audio/music.py` synthesize every sound effect, ambient bed and the score (no library audio, no license needed); the mix ducks beds and music under the Kokoro narration and limits to −1.5 dBTP.

Fly-throughs: F2 (helicopter leaves), F3 (orbit), F4 (flare), F5 (calving + crack), F6 (bear climbs the flank), F7 (roll begins, camera locked to the sea), F8 (bookend roll from the boat). New assets: CHR-005 polar bear rig, rescue helicopter (no winch), VEH-002 fishing boat with crew, the Crack, drained pond, food bag, radio bag.
