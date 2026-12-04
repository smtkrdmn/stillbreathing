# V2 cold-open preview (0:00–1:00.8)

B01 (cold open) and the first half of B02 (the drop), with the real mastered narration.

- `solve_pv.mjs`: three.js camera solver (Node, no WebGL). Shot list with keyed paths (centripetal Catmull-Rom + monotone time warp). Writes `track_pv.json`: one view-projection matrix per frame. B01 is one unbroken move (fly-through F1, retimed to the narration).
- `scene_pv.js`: the 2D SVG renderer. Projects world points with the track matrix: cards (sea, bergs, fog, the berg), the plateau polygon (near-plane clipped), characters (feet + height in feet), the helicopter.
- `caps.js`: caption chunks with global start times from `scenes/v002_scenes_timed.json`.
- `rig_lib_a.js`, `rig_lib_b.js`: hero G3 rig (with the `ikA` elbow fix) and shared filters.
- New assets in this preview: CHR-004 Lena (`lenaIK`: pom-pom hat with ear flaps, braid, green parka with fur hood, tent-pole splint), VEH-001 helicopter (`heli`), HUD-002 Tip gauge (`tipGauge`), day stamp, map of NW Greenland, kit board, ankle close-up.

Build: concatenate `rig_lib_a.js`, `rig_lib_b.js`, `caps.js`, `const TRACK=<track_pv.json>;`, `scene_pv.js` into a page with a `#st` div and the Google fonts (Anton, Barlow Condensed 800, IBM Plex Mono 600, Special Elite). Capture with `node cap.js page.html outdir start end`, then ffmpeg at 30 fps with the narration cut to 60.81 s.
