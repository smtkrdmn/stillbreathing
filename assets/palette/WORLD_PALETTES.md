# In-video world palettes (long-form) · v1

_2026-12-12. Applies to long-form videos only. Interactive Shorts keep their current look (owner, 2026-12-12). Thumbnails are the loud side; see `analytics/LONGFORM_refresh_package_2026-12-12.md`._

## What we found

The published long videos are already muted, so desaturating them further was not the fix. The problem is **value**: V1's cave sits almost entirely in dark brown-grey (murky on a phone at night), and V2's fog scenes are flat grey. The refresh is **muted, but lighter and more layered**: lift the shadows, cap saturation, give every world a clear light-to-dark ramp, and keep the strong colors only for the hero and danger.

Before/after on real frames from V1 and V2 (top = published, bottom = graded): `before_after_V1_V2_graded.png`. Swatches: `world_palettes_swatches.png`.

## Rules (every long-form world)

1. **World colors are muted:** saturation at most 40% (HSV) for anything that is not an accent.
2. **No crushed blacks:** the darkest world color stays around 8% brightness or lighter. Ink outlines (#1E1B18) are the only true dark.
3. **Three value bands per frame:** a dark band (far background or shadow), a mid band (the set), and a light band (where the action is). The hero always stands on or against the light band.
4. **Saturated accents only:** hero parka #A63A35, hazard yellow #F2C230 (alarms, losses, arrows), the world's one danger hue, the teal air/gain color #4FB3BF in the HUD, and the caption key word.
5. **Split tone:** cool slate in the shadows, a warm paper tone in the highlights. Each world sets its own pair (table below).
6. **AI backgrounds** are graded with the same preset before compositing, so they sit in the world palette. Characters and HUD are never graded.

## World presets

| World | Dark → light ramp | Water / sky | Danger hue | Grade preset |
| --- | --- | --- | --- | --- |
| Cave (V1) | #2E3A46 slate · #3B342E · #5A4E43 · #7D6C5B · #A38F78 · #C9B08A lamp-lit rock | water #4E6E72 → #7C9A98 | hazard yellow #F2C230 (CO2, flood clock) | `cave` |
| Ice (V2) | #22384A deep sea · #3D5A6B · #7FA7B5 underwater ice · #BFD0D6 ice shade · #EEF2F2 ice | sky #9FB0B8 → #C9D2D4, warm horizon #E8D3B0 | flare red #D8452E | `ice` |
| Any new world | Build a 6-step ramp from one environment hue at 15–35% saturation, darkest ≈ 8% brightness, lightest ≈ 90% | | one saturated danger hue, never the parka red | `default` (tune `sh`/`hi` tints) |

## The grade tool

`world_grade.py` (Python 3, numpy + Pillow). It protects parka red and hazard yellow pixels, then on everything else: scales and caps saturation, lifts shadows and mids, and adds the world's split tone.

```
python3 -I world_grade.py cave in.png out.png        # one frame or one AI background
python3 -I world_grade.py ice frames_in/ frames_out/  # a whole frame folder before encoding
```

Use in production: grade **background layers** (AI art, code-drawn sets) when they are built, not the final frames, so captions, HUD and characters keep exact brand colors. Frame-level grading is only a fallback for re-grading an old render.

Published V1 and V2 stay as they are (re-uploading would reset them). The new palette starts with the next long video.
