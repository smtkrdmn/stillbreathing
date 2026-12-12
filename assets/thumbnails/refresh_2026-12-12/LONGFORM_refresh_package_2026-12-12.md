# Long-form refresh · Step 1: new titles + thumbnails for V1 Cave and V2 Iceberg

_2026-12-12. Swap in YouTube Studio only (Details → Title / Thumbnail). No re-upload. Brief: `LONGFORM_style_refresh_brief_2026-12-12.md`._

Feed check at real size (160 px), before vs. new vs. the competitor neighbor: `LONGFORM_thumbs_feed_compare_2026-12-12.png`.

## How to run the test

- **One swap per video, no Test & Compare yet.** V1 has 195 impressions in 8 days; split three ways, the built-in test can't reach a result. Stop the running A/B test on V1, put combo R1 live on both videos, and read CTR over the next 500+ impressions against today's baseline (V1 1.0%, V2 2.1%).
- If CTR is still under 2% after 500 impressions, swap to combo R2.
- Don't watch the videos from the channel account or the TV for the first 48 hours after the swap (it pollutes the data).

## V1 · The Flooding Cave

| Combo | Title | Chars | Thumbnail | True in the video? |
| --- | --- | --- | --- | --- |
| **R1 (live now)** | **Surviving 28 Hours in a Flooding Cave** | 37 | `V1_flooding_cave/packaging/refresh_2026-12-12/V1_thumb_R1_floods_in_40_min_1280x720.png` "FLOODS IN / 40 MIN" | Yes: 40-minute flood clock; "Hour twenty-eight" is the dive. Pilot really climbs onto your shoulders. |
| R2 (backup) | Trapped 28 Hours in a Cave Flood With a Stray Dog | 49 | `…/V1_thumb_R2_one_breath_90_feet_1280x720.png` "ONE BREATH / 90 FEET" | Yes: the 90-foot breath-hold swim; the guideline snaps. |

New first line for the description (keeps the search phrase in the first 150 characters):

```
Could you survive 28 hours trapped in a flooding cave? The water climbs one story every ten minutes, and the only way out just went under.
```

## V2 · The Iceberg That Rolls

| Combo | Title | Chars | Thumbnail | True in the video? |
| --- | --- | --- | --- | --- |
| **R1 (live now)** | **Surviving 3 Days on a Melting Iceberg** | 37 | `V2_iceberg_that_rolls/packaging/refresh_2026-12-12/V2_thumb_R1_about_to_flip_1280x720.png` "ABOUT TO / FLIP" | Yes: about 56 hours across three days; the berg rolls in B10–B11; you fire the flares. |
| R2 (backup) | Stranded 3 Days on an Iceberg That's About to Flip | 50 | `…/V2_thumb_R2_dont_run_1280x720.png` "DON'T / RUN" | Yes: the bear hauls out on the low shelf; the choice is hold or run, and you hold, banging the pot. |

The description already opens with "Could you survive on a melting iceberg…", so it can stay.

## What changed in the thumbnails

- Bright, warm, saturated: amber lamp-lit rock and turquoise water in the cave; blue sky, gold sun and bright sea on the iceberg.
- Hero G3 face at 45–60% of the frame height, one emotion (shock or held breath), on model (brick-red parka, charcoal beanie).
- One prop each (headlamp + Pilot, the snapped guideline, the red flare, the pot) and one danger (rising water, the tunnel, the roll, the bear).
- A big number where the story has one (40 MIN, 90 FEET); the title carries the other number.
- Text style unchanged: Anton, white with ink outline, key word on the brick-red box at −2°.
- Not adopted from the competitor: day-of-365 counter, "DAY 1 TO DAY 365" tag, shelter levels.

These are code-drawn (source: `analytics/refresh_src_2026-12-12/`, run `node render.js cA cB iA iB`). The painted versions below are optional upgrades.

## Optional: painted versions with Nano Banana

Attach `channel/channel-page/avatar_final_1024.png` as the character reference and the matching code-drawn thumbnail above as the layout reference, then paste one prompt. Generate **without text**, then add the text in Canva in Anton exactly as in the code-drawn version (AI text comes out misspelled).

### V1 R1 · FLOODS IN 40 MIN

```
Use the first attached image as the character reference and the second as the layout reference. YouTube thumbnail, 16:9, 1280x720. Polished 2D cartoon illustration, thick dark ink outlines, soft painterly shading, subtle paper texture, bright and saturated, high contrast, readable at small size.

Inside a limestone cave lit by a warm headlamp: glowing amber and orange rock walls, stalactites, the far right wall in deep maroon shadow. Bright turquoise floodwater fills the lower third of the image, with bubbles and light ripples.

Left of center, very large in frame: the character from the reference, a cartoon man with a big round off-white head with no ears, thick dark outline, two wide round white eyes with small black pupils, thick brown eyebrows raised in shock, small open "o" mouth, brown hair tufts, a charcoal ribbed beanie with a black headlamp strap and a glowing headlamp. The water reaches his chin; his brick-red parka is visible under the water. A sweat drop on his cheek.

Peeking over his left shoulder: a scruffy tan farm dog with floppy darker ears and a worried look.

Two bold hazard-yellow upward arrows in the water show it rising. Leave the upper right third empty for text. No text, no logo, no watermark.
```

### V1 R2 · ONE BREATH / 90 FEET

```
Use the first attached image as the character reference and the second as the layout reference. YouTube thumbnail, 16:9, 1280x720. Polished 2D cartoon illustration, thick dark ink outlines, soft painterly shading, bright and saturated, high contrast.

A flooded cave tunnel, seen from the side, completely underwater: bright turquoise water, rusty brown rock ceiling and floor with ink outlines. At the far right end of the tunnel, a warm white-gold glow of daylight with soft light rays reaching back through the water.

Left half, large in frame: the character from the reference swimming toward the light, body stretched out behind him, a cartoon man with a big round off-white head with no ears, cheeks puffed out holding his breath, pink cheeks, wide eyes, worried brown eyebrows, a charcoal ribbed beanie, a brick-red parka. A yellow cave-diving guideline runs along the floor and is snapped in the middle, its frayed ends floating. A few small bubbles.

Leave the upper right third empty for text. No text, no logo, no watermark.
```

### V2 R1 · ABOUT TO FLIP

```
Use the first attached image as the character reference and the second as the layout reference. YouTube thumbnail, 16:9, 1280x720. Polished 2D cartoon illustration, thick dark ink outlines, soft painterly shading, bright and saturated, high contrast.

A bright Arctic day: deep blue sky fading to warm gold at the horizon, a low golden sun on the left, a few white clouds. A big white iceberg tilts about 8 degrees to the right; a crack runs across its top. The waterline cutaway shows its huge glowing turquoise underside in a bright blue sea.

Left of center, very large in frame, leaning with the tilt: the character from the reference, a cartoon man with a big round off-white head with no ears, wide round white eyes, thick brown eyebrows raised in shock, small open "o" mouth, a charcoal ribbed beanie, a brick-red parka, black mittens. One arm raised high, holding a burning red signal flare with a bright red glow and a thin smoke trail.

On the right, a thick hazard-yellow curved arrow with a dark outline sweeps down into the sea, showing the roll. Leave the upper right third empty for text. No text, no logo, no watermark.
```

### V2 R2 · DON'T RUN

```
Use the first attached image as the character reference and the second as the layout reference. YouTube thumbnail, 16:9, 1280x720. Polished 2D cartoon illustration, thick dark ink outlines, soft painterly shading, bright and saturated, high contrast.

Golden evening light in the Arctic: blue sky fading to warm orange near the sea, the sun low on the right. The bright white top of an iceberg slopes down to the right into a deep blue sea.

Left, very large in frame: the character from the reference, a cartoon man with a big round off-white head with no ears, wide round white eyes, thick brown eyebrows raised, small open "o" mouth, a sweat drop, a charcoal ribbed beanie, a brick-red parka, holding a dented metal cooking pot out in one mitten, with three short ink motion lines showing he is banging it.

Center right, on the low edge of the iceberg: a young polar bear hauling itself out of the water, front paws on the ice, water pouring off its fur, looking straight at him with a stern, curious face. Not attacking, no teeth, no blood.

Leave the upper right third empty for text. No text, no logo, no watermark.
```

## Visual Bible text to paste

`FILE: channel/VISUAL_BIBLE.md — APPEND to section 6 (Thumbnails)`

```
**Long-form look (2026-12-12):** Thumbnails are loud (bright, warm, saturated, big face + one prop + a number); the video is calm (desaturated world palette, saturated accents only for danger and the hero's parka). Backgrounds are layered and textured, and may be AI-generated and graded to the world palette; characters stay code-drawn SVG. Thumbnail art may be painted with Nano Banana from the code-drawn layout, hero on model, text added afterward in Anton. Hero face 45–60% of frame height. Interactive Shorts keep their current style (owner, 2026-12-12).
```
