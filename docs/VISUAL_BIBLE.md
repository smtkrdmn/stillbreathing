# VISUAL_BIBLE.md

_Version 1.0 — 2026-11-30, from the [CHANNEL] thread. Channel: Still Breathing._

## 1. Style

- Flat, minimal 2D with ink outlines (#1E1B18), side and front views, 3–5 parallax layers for depth.
- Shelters, bases and vehicles in cross-section (dollhouse) view.
- Each story world adds one environment hue and one danger hue on top of the brand palette.
- Threats get their own simplified, desaturated design per world. No gore.
- All visuals are code-drawn SVG (React components in Remotion). ElevenLabs is used for voice only.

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

## 3. Brand palette

| Role | Hex |
| --- | --- |
| Ink | #1E1B18 |
| Paper (UI panels, cards) | #EDE6D8 |
| Brand accent: brick red (hero parka, caption key word, thumbnail key-word box) | #A63A35 |
| Air / breath (HUD air, gains) | #4FB3BF |
| Danger: hazard yellow with ink stripes (alarms, losses) | #F2C230 |
| Night base | #2C3A47 |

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

## 6. Thumbnails

1280×720. Hero face at least a quarter of the frame height with one clear emotion, one visible danger, 2–4 words in Anton on two lines (white, ink outline; the key word in white on a solid brick-red box with a thick ink border, tilted about −2°; decided 2026-11-30, see CHANNEL_BIBLE 2.7), readable at 160 px wide. Warm light against a cool world.

## 7. Asset library index

| ID | Asset | Status | File |
| --- | --- | --- | --- |
| CHR-001 | Hero G3: turnaround, idle, 8 expressions | Approved, rig not built | channel/hero/hero_G3_sheet.html |
| CHR-000 | Hero G2 (superseded) | Archive | channel/hero/hero_G2_sheet.html |
| BRD-001 | Channel avatar (G3, code-drawn) | Final | channel/channel-page/avatar_final_1024.png |
| BRD-002 | Channel banner 2560×1440 (hero G3) | Final | channel/channel-page/banner_2560x1440.png |
