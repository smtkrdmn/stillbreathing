# VISUAL_BIBLE.md

_Version 1.4 — 2026-12-12 (long-form refresh: hero body G4.1, hand-painted fill, world palettes, loud thumbnails); v1.3 — 2026-12-01 (Shorts cover added); v1.2 — 2026-11-30, from the [CHANNEL] thread. Channel: Still Breathing._

## 1. Style

- Flat, minimal 2D with ink outlines (#1E1B18), side and front views, 3–5 parallax layers for depth.
- Shelters, bases and vehicles in cross-section (dollhouse) view.
- Each story world adds one environment hue and one danger hue on top of the brand palette.
- Threats get their own simplified, desaturated design per world. No gore.
- Characters, props and HUD are code-drawn SVG. Long-form backgrounds may be AI-generated (Nano Banana) and graded to the world palette (section 3b); 3–5 layers, textured.

## 2. Protagonist "you" — hero G3 (APPROVED 2026-11-30)

**Source files:** `channel/hero/hero_G3_sheet.html` (turnaround, idle animation, 8 expressions). Head art is drawn in a 1024-unit avatar space (head center 515,505) and placed on the 200×380 body at scale 0.165. Matching avatar: `channel/channel-page/avatar_v2_code.html`.

| Part | Spec | Hex |
| --- | --- | --- |
| Head | Blank round head, ellipse 470×410 avatar units, no ears, soft shading lower right | #F5F3EE (shade #E4E0D8) |
| Beanie | Smooth dome with a small highlight, ribbed cuff (rounded band, vertical ribs) | dome #4D5058, cuff #5A5D66, ribs #3C3F46, highlight #9EA1A8 |
| Hair | Brown tufts under the cuff at both sides; back view shows a hair band under the cuff | #8A5232 |
| Brows | Thick rounded bars with ink outline; angle carries the emotion | #7A4A30 |
| Eyes | Black dots; under-eye bags in light grey | #1E1B18, bags #D9D5CD |
| Mouth | Short straight line; small chin shadow | #1E1B18, shadow #DAD6CE |
| Hood | Puffy roll around the neck, highlight on the left lump | #7E2A27 (highlight #93352F) |
| Collar | V lapels, white shirt point | lapels #8E302C, shirt #EFECE5 |
| Parka | Smooth, non-puffy, zipper, shoulder highlight, two fold lines | #A63A35 (highlight #B8483F) |
| Mittens | Black | #1E1B18 |
| Legs | Slim, dark navy (far leg #212942) | #2B3550 |
| Boots | Big, dark grey | #2E3238 |
| Line | Ink; about 2.6 px on the body, 16 avatar units on the head | #1E1B18 |

**Turnaround:** front, three-quarter (facing right), side (facing right), back, on one ground line with guides (beanie top, chin, hem, ground).

**Expressions (8):**

| Key | Use |
| --- | --- |
| calm | Default narration state |
| worried | Problem lands, countdown starts |
| determined | Decision made, plan in motion |
| shock | Reveal, cold open, thumbnails |
| smile | Light moment, companion beats |
| squint | Heat, glare, wind, suspicion |
| exhausted | Late day stamps |
| focused | Working, building, aiming (eyes look right) |

**Rig plan (Remotion):** separate components for head, beanie, brows, eyes, under-eyes, mouth, hood, collar, torso, each arm, each mitten, each leg, each boot. Idle = breathing (torso scaleY ±1.2%), blink every ~3.6 s, slight head sway.

**Owner decision:** the beanie and blank round head follow the niche look on purpose.

## 2b. Long-form hero body G4.1 (APPROVED 2026-12-12, owner)

Applies to **long-form videos** from the next video on. Interactive Shorts keep G3 and their current look (owner, 2026-12-12).

- **Same identity:** head features, beanie, face, expressions and parka colors are unchanged from G3.
- **Head:** slimmer and slightly taller (scale 0.205 wide × 0.232 tall on the 200-unit body, was 0.165 round), so the cheeks don't read as puffy. Head about 40% of total height.
- **Body:** shorter, boxy parka (shoulders y 150 → hem y 240), thin parallel navy legs (hips at x 89 / 111, legs 106 units), bigger boots.
- **Straight limbs:** arms and legs are straight lines at rest. Two-segment IK bends them only when the pose needs it (walk, reach, climb); a bend is a sharp joint, never a curve. Limb lengths equal the rest distance, so standing never bows the knees or elbows (the G3 "curved limbs" fix).
- **Hand-painted fill (filter `hp`):** slightly wobbly ink, vertical marker streaks inside the fills (darken only, never lighten), light paper grain, hatch shading on the shadow side (parka right, back leg; light from upper left), saturation +8%. Parka stays close to #A63A35.
- **Source:** `assets/hero/g4_body/g4.js` (`heroG4`, `heroG4P`, `PAINT_DEFS`, `walkP4`). Test sheets: `hero_G4.1_hand_painted_test_v2.png`, `hero_G4.1_hand_painted_closeup_v2.png`.
- **To build next:** side view, walk cycle, climb and swim poses on the G4.1 body.
- **Differentiation guard:** this body type is close to the genre norm and to a competitor's cast. Our identifiers stay mandatory: brick-red parka, cross-section cutaways, Breath Ledger HUD. Never copy a competitor character's hat, glasses or outfit.

## 3. Brand palette

| Role | Hex |
| --- | --- |
| Ink | #1E1B18 |
| Paper (UI panels, cards) | #EDE6D8 |
| Brand accent: brick red (hero parka, caption key word, thumbnail key-word box) | #A63A35 |
| Air / breath (HUD air, gains) | #4FB3BF |
| Danger: hazard yellow with ink stripes (alarms, losses) | #F2C230 |
| Night base | #2C3A47 |

## 3b. In-video world palettes (long-form, 2026-12-12)

Thumbnails are loud; the video is calm. World colors are muted (saturation ≤ 40%), but lighter and layered: no crushed blacks (darkest world color about 8% brightness; only ink is true dark), three value bands per frame, hero on the light band. Saturated color only for the parka, hazard yellow, the world's one danger hue, the HUD teal and the caption key word. Ramps per world (Cave, Ice, new worlds) and the grade tool for AI and code-drawn backgrounds: `assets/palette/WORLD_PALETTES.md`, `assets/palette/world_grade.py`. Characters and HUD are never graded.

## 4. Fonts (free for commercial use)

| Use | Font |
| --- | --- |
| Captions | Barlow Condensed ExtraBold, all caps, ink stroke |
| HUD counters | IBM Plex Mono SemiBold |
| Titles, thumbnails | Anton |
| Day stamps, fact-card source labels | Special Elite |

## 5. On-screen devices

- **Captions:** lower third, 1–3 words, word-synced, white with 6 px ink stroke, key word in brick red. Ledger numbers flash teal for gains, hazard yellow for losses.
- **Breath Ledger HUD:** top-left strip of 3–6 icons with live counters; first slot is the scarcest resource (lung gauge when it is air). Every change ticks, flashes and is spoken.
- **Ghost Branch:** the road not taken in 10 s or less, desaturated, hero in pencil line only, then snap back to color.
- **Fact card:** paper tag sliding in, one line, tiny source label in Special Elite.
- **Day stamp:** typewriter log line ("DAY 14 — 06:10") with key clicks.
- **Choice card:** split screen, brick red left, teal right, two words each.
- **Length badge options:** lung icon + DAY count tag, or our own "FULL STORY" tag. Never a "What If" title together with a "FULL STORY" badge.

## 5b. Interactive Shorts layout (added 2026-12-01)

- 1080×1920 episodes rendered from the same scene JSON as the 16:9 compilation; key action inside a centered 1080×1080 safe square.
- **Recap badge (first 3 seconds, no narration):** a paper tag at the top center in Special Elite: "EP. 4", then the previous result, "YOU CHOSE: THE ROOF", with a small chip in the winning option's color (first option brick red, second teal) and the vote share ("64%"). Variant when under threshold or tied: "STORY CHOSE: THE ROOF", no percentage. It slides in, holds, then shrinks to a small "EP. 4" tag in the corner for the rest of the episode.
- Bottom third free for YouTube's Shorts UI; captions sit just above it.
- Choice card: stacked vertically, first option (brick red) on top, second (teal) below, an "OR" disc on the divider, no A/B letters; the closing card adds "MAKE YOUR CHOICE" on top and "COMMENT HIDE OR RUN" (the two words) at the bottom.

**Shorts cover (decided 2026-12-01, owner; layout adapted from a reference grid, drawn in our brand):**
- 1080×1920, background is a real frame from that episode's animation (the key moment), darkened at the top for the title.
- Top: series title in Anton, all caps, white with an ink outline, 2–3 lines; the key word in white on the brick-red box (thumbnail pattern, tilted about −2°). Same title on every episode so the grid reads as one series.
- Under the title: a paper tag in Special Elite with the previous real vote result, e.g. "64% OF YOU CHOSE TO RUN". "STORY CHOSE: …" when under threshold or tied. Episode 1 has no result tag (never invent a number).
- Bottom: "EP. N" in Anton, white on a brick-red box with a thick ink border, tilted about −2°, in the lower fifth of the frame (about 85–90% height), may overlap the art but never a face.
- Hero G3 visible in the frame whenever the moment allows; one clear danger.

## 6. Thumbnails

1280×720. Hero face at least a quarter of the frame height with one clear emotion, one visible danger, 2–4 words in Anton on two lines (white, ink outline; the key word in white on a solid brick-red box with a thick ink border, tilted about −2°; decided 2026-11-30, see CHANNEL_BIBLE 2.7), readable at 160 px wide. Warm light against a cool world.

**Long-form look (2026-12-12):** Thumbnails are loud (bright, warm, saturated, big face + one prop + a number); the video is calm (section 3b). Hero face 45–60% of frame height. Thumbnail art may be painted with Nano Banana from the code-drawn layout, hero on model; fix any misspelled text in Canva (Anton). First refresh: `analytics/LONGFORM_refresh_package_2026-12-12.md`.

## 7. Asset library index

| ID | Asset | Status | File |
| --- | --- | --- | --- |
| CHR-001 | Hero G3: turnaround, idle, 8 expressions | Approved, rig not built | channel/hero/hero_G3_sheet.html |
| CHR-000 | Hero G2 (superseded) | Archive | channel/hero/hero_G2_sheet.html |
| BRD-001 | Channel avatar (G3, code-drawn) | Final | channel/channel-page/avatar_final_1024.png |
| BRD-002 | Channel banner 2560×1440 (hero G3) | Final | channel/channel-page/banner_2560x1440.png |
| CHR-002 | Hero G4.1 long-form body: straight limbs, slimmer head, hand-painted fill | Approved 2026-12-12, side view and walk cycle to build | assets/hero/g4_body/g4.js |
| PAL-001 | World palettes + grade tool (long-form) | v1 | channel/palette/ |
