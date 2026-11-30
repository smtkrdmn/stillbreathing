# VISUAL_BIBLE.md

_Version 0.1 — 2026-11-30, from the [CHANNEL] thread. Channel: Still Breathing._

## 1. Style

- Flat, minimal 2D with ink outlines (#1E1B18), side and front views, 3–5 parallax layers for depth.
- Shelters, bases and vehicles in cross-section (dollhouse) view.
- Each story world adds one environment hue and one danger hue on top of the brand palette.
- Threats get their own simplified, desaturated design per world. No gore.
- All visuals are code-drawn SVG (React components in Remotion). ElevenLabs is used for voice only.

## 2. Protagonist "you" — hero G2 (APPROVED 2026-11-30)

**Source files:** `channel/hero/hero_G2_sheet.html` (turnaround + expressions), `channel/hero/hero_G2_concept.html` (first concept, animated idle).

| Part | Spec | Hex |
| --- | --- | --- |
| Head | Large blank round head, scale 1.35 (head radius 28 units × 1.35 on a 380-unit figure) | #FBFAF6 |
| Beanie | Charcoal, ribbed, lighter folded band; sits high so brows stay visible | #4A4D52 (band #53565C, ribs #37393D) |
| Hair | Small brown tufts above the ears | #5A3A26 |
| Face | Two dot eyes, short brows (#2A211C), light under-eye lines, short mouth line | #1E1B18 |
| Parka | Smooth (non-puffy) hooded parka, center zipper, two slanted pocket slits, white shirt collar point | #A63A35 |
| Parka shade | Hood on the shoulders, hem line | #7E2A27 |
| Mittens | Black | #1E1B18 |
| Legs | Slim, dark navy (far leg #212942) | #2B3550 |
| Boots | Big, dark grey | #2E3238 |
| Line | Ink, about 2.6 px at 380-unit figure height | #1E1B18 |

**Turnaround:** front, three-quarter (facing right), side (facing right), back. Shared ground line and height guides: beanie top, chin, hem, ground.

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

**Rig plan (Remotion):** separate components for head, beanie, eyes, brows, mouth, torso, hood, each arm, each mitten, each leg, each boot. Idle = breathing (torso scaleY ±1.2%), blink every ~3.4 s, slight head sway, occasional glance.

**Owner decision:** the beanie and blank round head follow the niche look on purpose. Identity comes from the brick-red parka, the large-head proportion and our HUD and devices.

## 3. Brand palette

| Role | Hex |
| --- | --- |
| Ink | #1E1B18 |
| Paper (UI panels, cards) | #EDE6D8 |
| Brand accent: brick red (hero parka, caption key word, thumbnail key word) | #A63A35 |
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

1280×720. Hero face at least a quarter of the frame height with one clear emotion, one visible danger, 2–4 words in Anton (white, ink outline, key word in brick red), readable at 160 px wide. Warm light against a cool world.

## 7. Asset library index

| ID | Asset | Status | File |
| --- | --- | --- | --- |
| CHR-001 | Hero G2: turnaround, 8 expressions | Approved concept, rig not built | channel/hero/hero_G2_sheet.html |
| BRD-001 | Channel avatar 800×800 | Draft, awaiting approval | channel/channel-page/avatar_800x800.png |
| BRD-002 | Channel banner 2560×1440 | Draft, awaiting approval | channel/channel-page/banner_2560x1440.png |
