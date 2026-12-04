# F1 camera fly-through test (V2, cold open)

Silent 11-second test of the "move without cuts" direction (STAGE1 section 12), F1: photo on the Plateau → pull back and up → dive through the waterline → the Keel → fact card.

- `solve_f1.mjs` — three.js used only as math: a `CatmullRomCurve3` camera path with eased timing, a `PerspectiveCamera`, and projection of every layer card and character for each frame (30 fps). Writes `track_f1.json`: a 2D affine matrix per layer, screen position and pixel height per character. No WebGL, runs in Node: `npm i && node solve_f1.mjs`.
- `scene_f1.js` — the 2D SVG drawing (hero G3 rig from V1, Lena draft, berg, sea, fog, sky). Each card is drawn in feet and placed with the matrix from the track. Ink outlines use `vector-effect="non-scaling-stroke"` so line weight stays constant while the camera zooms.
- `f1_test.html` — self-contained page (V1 rig library + track + scene). Render: V1 `capture_frames_parallel.js`, then ffmpeg.

Measured: max camera turn 6.6°/s (limit 30°/s). Hero height on screen 457 px at the start, about 10 px at the end.

Arms use `ikA` (elbow hangs below the shoulder–hand line) so raised arms never fold upward; legs keep the outward rule. The GPS tracker is hidden in this shot (it gets its own close-up later).

Known shortcuts (test only): Lena is a recolored hero rig (draft), the sky-to-underwater background switches in one frame (hidden by bubbles), the berg is a single flat card.
