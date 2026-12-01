# V1 — The Flooding Cave · Stage 5: Scene plan

_2026-11-30. Built from the approved script (rev 2, 19-min runtime approved by owner). Files: `scenes/v001_scenes.json` (one object per scene, schema from project instructions §7), `scenes/build_scenes.py` (regenerates the JSON from `STAGE4_script_v1.md`; run from the `scenes/` folder)._

## Pre-render check (estimated timing, 170 wpm; real timing comes from voice timestamps in Stage 6)

| Check | Result |
| --- | --- |
| Scenes | 448 |
| Total runtime | ~19:11 (+ decision pauses included) |
| Average scene | 2.57 s (target 2.5–3.5) ✓ |
| Longest scene | 4.84 s (b05_s004) ✓ under 5.0 |
| Scenes over 5.0 s | 0 ✓ |
| Three identical shots in a row | 0 ✓ |
| Shot mix | MED 120 · WIDE 76 · CU 76 · XSEC 69 · CHOICE 53 · ECU 38 · TIMELAPSE 9 · DIAGRAM 7 |
| Ledger changes without narration | **CO2 gauge only, 10 scenes** (hour stamps). By design after the owner's note on B04 ("formula on screen, threat in the voice"): the gauge creeps silently and the narration speaks it only at the key moments (B04 the line, B08 "nearly three percent", "drops by half", B11 "nearly four percent"). Every other ledger change (food, blanket, lamps, light, sump, flood clock) has a matching line. |

Known limits of this pass (filled in Stage 7, when the rig exists): character `pose` and `expression` are `auto`, camera amounts are a default 3% push or pan. `visual_note` carries the hand-written directions from the script.

## Sets (scene counts)

| Set | Scenes | Notes |
| --- | --- | --- |
| bell_chamber | 292 | Main set. Interior + XSEC variant; waterline layer animates (stops, +2 ft crack, surge to the belt, drains) |
| the_dip | 47 | Crawl, 3-ft ceiling, fills in B03 |
| gate_exterior | 46 | Day: B02 opening, B12 ending (bookend) |
| sump_tunnel | 19 | Reuses T3 thumbnail art |
| breakdown_hall | 18 | Boulders, line tie-off |
| stream_walk | 16 | Creek clear → brown |
| cave_xsec | 10 | Cold-open full cross-section with rising waterline |

## Asset list

### Reused (exists)

| Asset | From |
| --- | --- |
| Hero G3 head, body, 8 expressions + hold/blow/shh | `channel/hero/hero_G3_sheet.html`, V1 APX thumbnails |
| Brand palette, fonts, caption style | CHANNEL_BIBLE 2.3–2.5 |
| Flooded-cave background (water gradient, wave line, stalactites) | `videos/V1_flooding_cave/packaging/thumbnails_v1.html` T1 |
| Air-bell cross-section | same, T2 |
| Sump tunnel with guideline + headlamp | same, T3 |
| Paper tag + lung icon | V1 APX package `paperTag()`, `lung()` |
| Choice-card divider with breath icon | V1 APX T3 |

### New

| ID | Asset | Type |
| --- | --- | --- |
| CHR-002 | **Pilot** the dog: rig (sit, trot, scramble, curl up, whine/point nose, shake, on-shoulders), muddy variant | SVG rig |
| CHR-003 | **Reyes** the diver: wetsuit, mask, regulator, tank, dive light, knife; blanket variant | SVG rig |
| CHR-001b | Hero poses: crawl, climb, strip/wrap in foil, swim hand-over-hand, write on clipboard (beanie stays on, wet variant) | rig poses |
| SET-001 | Cave master cross-section, 5 zones, animated waterline layer | layered SVG |
| SET-002 | Gate exterior (hillside, steel gate, clipboard on a nail, gravel, farm road), day | layered SVG |
| SET-003 | Stream Walk passage with creek (clear/brown states) | layered SVG |
| SET-004 | The Dip crawl (low ceiling, filling state) | layered SVG |
| SET-005 | Breakdown Hall (boulders, tie-off) | layered SVG |
| SET-006 | Bell chamber interior: ledge (full / door-size), dome crack, lantern spots | layered SVG |
| PRP-001 | Yellow guideline cord (laid, taut, slack, cut end) | SVG |
| PRP-002 | Headlamp ×2 (on, off, splash), emergency foil blanket, food bar + wrapper, water bottle (muddy/settled), clipboard + pen, dive knife, Reyes's wet map | SVG |
| FX-001 | Waterline rise + ripple, muddy water, bubbles, teal exhale puffs, crack hiss particles, splash | Remotion components |
| HUD-001 | Breath Ledger strip: CO2 lung gauge with 4% red zone, light hours, food bars, blanket, sump length; flood clock; hour stamps | React components |
| DGM-001 | Inverted-glass-in-sink diagram (match-cut to the Bell) | SVG anim |
| DGM-002 | Ghosted bedroom inside the dome (600 ft³) | SVG anim |
| DGM-003 | Two-liter bottles stacking time-lapse | SVG anim |
| DGM-004 | Ghost Branch: pencil-line hero in the filling Dip | style filter |
| DGM-005 | Number pictures: running track (one lap), football field, four-story building, baseball diamond (home → first / second), swimming pool thermometer | small icon set (reusable across videos) |

### Sound (licensed library, log each license)

Water roar (rising, distant, close), drips, creek, crawling on rock, boulder scrambles, foil crinkle, dog whine/bark/shake, regulator breathing, bubbles, knife on rock, air hiss, splash, underwater muffled heartbeat, surfacing gasp, birds at the gate, HUD ticks, typewriter stamp, choice-card thud.
