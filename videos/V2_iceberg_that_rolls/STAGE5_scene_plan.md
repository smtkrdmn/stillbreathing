# V2: The Iceberg That Rolls · Stage 5: Scene plan

_2026-12-04. Built from the approved script v1 (owner 2026-12-04: keep ~16 min). Files: `scenes/v002_scenes.json` (one object per scene, project schema §7 plus `flythrough`), `scenes/build_scenes.py` (regenerates the JSON from `STAGE4_script_v1.md`; run from `scenes/`). Real timings come from the voice in Stage 6 (`scenes/v002_scenes_timed.json`)._

## Pre-render check (estimate at 167 wpm, before voice)

| Check | Result |
| --- | --- |
| Scenes | 302 |
| Runtime (speech estimate) | ~15:00, plus beat-end gaps ≈ 16 min |
| Average scene | 2.98 s (target 2.5–3.5) ✓ |
| Longest scene | 4.92 s (b02_s013) ✓ |
| Scenes over 5.0 s | 0 ✓ |
| Three identical shots in a row | 0 ✓ |
| Shot mix | MED 77 · WIDE 69 · CU 69 · XSEC 35 · ECU 34 · TIMELAPSE 9 · CHOICE 7 · DIAGRAM 2 (+ fact-card overlays) |
| Decision questions (0.75 s pause + choice card) | 7: Be seen, or be safe · Send or warm · Fire or wait · Stove or pond · Stay or cross · Hold or run · Wait or edge |
| Ledger changes without narration | **Tip gauge only, 4 scenes** (b07_s006 amber, b09_s006 red edge, b10_s004 red, b11 off), by the "formula on screen" rule. Each one sits on a line that names the cause ("narrower", "leaning", "a slow lean", "the berg finishes"). Fuel, food, messenger and flares all change on a spoken line ✓ |
| Fly-throughs | 9 moves: F1 B01 · F2 B02 · F3 B05 (day 2) · F4 B05 (flare) · F5 B07 · F6 B08 · F3 B09 (day 3) · F7 B10 · F8 B11. None on a CHOICE or fact-card scene ✓ |

## Sets (scene counts)

| Set | Scenes | Notes |
| --- | --- | --- |
| plateau_top | 65 | The top: tracker, Pond, Crack, trench in the distance. Three.js blocking scene shared with trench and shelf |
| shelf_edge | 65 | Low Shelf on the north side, the Notch, waves; boat bow in B11 |
| berg_xsec | 54 | The master cutaway (F1 test card, upgraded): tilt + waterline + Keel; the roll in B10–B11 |
| trench | 38 | Snow-block trench, stove, pads, Lena splinted |
| open_sea_fog | 30 | Fog layers, horizon, helicopter, trawler lights, flare |
| pond | 24 | Blue meltwater hollow, pot, ice chip |
| dock | 12 | Coast epilogue: laptop with tracker data, photo |
| boat_deck | 8 | Crew silhouettes, blanket, last flare |
| underwater_berg | 6 | Cold-water moment: bubbles, light rays, the blue wall |

## Asset list

### Reused (exists)

| Asset | From |
| --- | --- |
| Hero G3 rig (IK, expressions), arm fix `ikA` | V1 render lib + `animation/camera_test_f1/rig_lib_a.js` |
| Berg cross-section card, sky/sea/fog cards, waterline, bubbles | `animation/camera_test_f1/scene_f1.js` (F1 test) |
| three.js camera solver (`camera_track.json` per move) | `animation/camera_test_f1/solve_f1.mjs` |
| Paper tag / fact card, choice-card divider, HUD frame | V1 toolkit (`tag`, `hud.js`), V1 APX package |
| Thumbnail art (berg underside, arrows, TOO TALL diagram) | `packaging/thumbnails_v2.html` |

### New

| ID | Asset | Type |
| --- | --- | --- |
| CHR-004 | **Lena**: own design (green parka, cream pom-pom beanie, braid), splinted ankle, tent-pole crutch, carried piggyback, whistle | SVG rig |
| CHR-005 | **Polar bear** "the Inspector": swim, climb out (water pouring), walk, sniff, tear bag (no gore), stare, slide back | SVG rig |
| CHR-006 | Boat crew (2 silhouettes, hands reaching), radio voice (no body) | SVG |
| VEH-001 | Helicopter (side + top), rotor blur, bag on a line | SVG |
| VEH-002 | Fishing boat (bow through fog, deck, horn); trawler as two smeared lights only | SVG |
| SET-010 | Berg master: 3D blocking proxy + 2.5D cards (Plateau, Shelf, Notch, Crack states ×3, Keel), animated tilt 0° → roll | three.js + SVG |
| SET-011 | Trench (snow blocks, stove, pads), Pond (full / draining) | SVG |
| SET-012 | Open sea + fog layers ×3 depths, low midnight sun | SVG |
| SET-013 | Dock (night-less evening), laptop screen with track line | SVG |
| PRP-010 | GPS tracker (blinking), messenger (battery states), stove + pot + lid, flares (lit/spent), whistle, food bag (whole/torn), radio, blanket, phone (selfie) | SVG |
| HUD-002 | **Tip gauge** (berg-shaped dial, green/amber/red, red line at ¾) as Breath Ledger slot 1 | SVG |

## Fly-through build order

F1 exists (test v02). Next: F7 (the roll, highest risk: berg rotation solved in 3D with characters riding it), then F5, F8, F2, F4, F6, F3.
