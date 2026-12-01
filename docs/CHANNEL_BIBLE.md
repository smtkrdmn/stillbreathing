# CHANNEL_BIBLE.md

_Version 1.3 — 2026-12-01 (narrator changed to Kokoro am_michael); v1.2 — 2026-12-01 (Interactive Shorts added, recap badge); v1.0 locked 2026-11-30 in the [CHANNEL] thread. Change only by a new decision recorded here._

## 1. Identity — DECIDED 2026-11-30

- **Channel name:** Still Breathing
- **Handle:** @StillBreathing (fallbacks in order: @StillBreathingTV, @StillBreathingStories). Confirm in YouTube Studio at channel creation.
- **Format:** Long-form second-person ("you") survival stories in 2D animation, one narrator voice, 20–30 minutes, plus one **Interactive Shorts** series at a time (section 8). No other Shorts. (Owner decisions 2026-11-30 and 2026-12-01.)
- **Primary audience:** US viewers, likely male, 18–44 (to verify in [ANALYTICS]).
- **Positioning line:** Impossible situations. Real science. One way out.
- **Signature sign-off:** every video's final narrated line is a variation of "And you're still breathing." The meaning shifts with each ending (relief, cost, irony). It is our bookend and our name, said once, never as a subscribe call.

**Naming notes:** the channel name avoids "What If", "Survives" and "Odds" patterns (titles may use "What If", see 2.7).

## 2. Brand — DECIDED 2026-11-30

### 2.1 Narrator voice

Test sample: 30-second submarine cold open (same text for all three), model eleven_v4.

| Candidate | Voice ID | Character |
| --- | --- | --- |
| A. Russ — Deep American Documentary Narrator | t0eCaS57KWbQQc1wRkah | Calm, grounded, restrained. Closest to our deadpan brief. |
| B. Alex — Deep, warm audiobook narrator | qkEGWkCMgKgN6hNFFX4p | Warmer, friendlier, slightly slower (34 s vs 31 s). |
| C. Adrian — Cinematic History Storyteller | eQ3CIG9xw3bKocVQVkg2 | Deeper, more cinematic gravitas and tension. |

**Narrator (DECIDED 2026-12-01, replaces Russ): Kokoro-82M, preset voice `am_michael`** (American English male). Chosen by the owner after a cold-open test against Russ, Kokoro am_onyx/am_fenrir and Chatterbox (files in `voice_tests/free_tts_vs_russ/`).

- Engine: Kokoro-82M, Apache-2.0 code and weights, free for commercial use. Run locally or in the cloud via `kokoro-onnx` (model files `kokoro-v1.0.onnx` + `voices-v1.0.bin` from the kokoro-onnx GitHub releases) or the `kokoro` pip package. CPU is enough: about 7 s of compute per 25 s of audio on 4 cores.
- Settings: `lang="en-us"`, `voice="am_michael"`, **`speed=0.93`** (owner 2026-12-01, V1: 7% slower sounded better). Gaps: 0.30 s between lines, 0.75 s after a decision question, **1.5 s at each beat end** (owner 2026-12-01). Originally tested at `speed=1.0`. Measured pace: 167 wpm on the V1 cold open with 0.35 s gaps between lines (25.9 s for 72 words). Fine-tune toward 170 wpm with `speed` (1.00–1.03), not with a time-stretch.
- Generate line by line (one script line per call) and join with short silences (default 0.35 s); this also gives clean per-scene audio for retiming.
- Caption sync: Kokoro gives no word timestamps out of the box. Get them with forced alignment (e.g. WhisperX or aeneas) on each beat's audio, then retime scenes as in the pipeline.
- No expressive audio tags; delivery is controlled by punctuation and line breaks only.
- Pronunciation: fix hard words with respelling in `tts_text` (or Kokoro's inline phoneme syntax) and keep the list in the pronunciation dictionary.
- **Render (DECIDED 2026-12-01):** previews (cold-open 60 s, test scenes) render in the Claude cloud session (headless Chromium + ffmpeg); the **main full-video render runs on GitHub Actions** in smtkrdmn/stillbreathing, beats in parallel, MP4 downloaded from the run.
- **Tool rule (DECIDED 2026-11-30):** ElevenLabs is used for voice only. No image, video or design generation there. Visuals are code-drawn (SVG/Remotion).
- Previous narrator Russ (ElevenLabs eleven_v4, voice ID t0eCaS57KWbQQc1wRkah) and backup Alex (qkEGWkCMgKgN6hNFFX4p) are archived; they may come back only by a new owner decision.
- The casting sample (submarine, flooding to equalize pressure) is close to the reference's underwater-station premise. It was for casting only and must not become a video premise.

**Budget note (historical, ElevenLabs only):** Kokoro costs no credits. eleven_v4 costs about 1 credit per character. A 25-minute script (about 4,000 words) is about 22,000 characters, so one video needs about 22,000–25,000 credits including retakes. Weekly videos need roughly 100,000 credits per month.

### 2.2 Protagonist ("you") — hero G3

Owner decision: a minimal style close to the niche look (beanie, blank round head) is accepted on purpose. Identity comes from the brick-red parka, proportions and details. Approved sheet: `channel/hero/hero_G3_sheet.html`. Full visual spec lives in VISUAL_BIBLE.md.

- Large blank round head (slightly wide), no ears, soft face shading, two dot eyes, thick rounded brown brows, tired under-eyes, short mouth line.
- Charcoal beanie with a highlight and a ribbed cuff; brown hair tufts at the sides.
- Brick-red (#A63A35) smooth parka with a puffy dark-red hood around the neck, V-collar, white shirt point, zipper, black mittens, slim navy legs, big dark boots.
- Eight base expressions: calm, worried, determined, shock, small smile, squint, exhausted, focused.

### 2.3 Palette (brand constants; each story world adds its own environment and danger hues)

| Role | Hex |
| --- | --- |
| Ink (outlines, text) | #1E1B18 |
| Paper (UI panels, cards) | #EDE6D8 |
| Brand accent: brick red (hero jacket, caption key word) | #A63A35 |
| Air / breath (HUD air meter, positive changes) | #4FB3BF |
| Danger: hazard yellow, used with ink stripes (alarms, losses on the HUD) | #F2C230 |
| Night base | #2C3A47 |

### 2.4 Fonts (all free for commercial use under the SIL Open Font License or Apache 2.0)

| Use | Font |
| --- | --- |
| Captions | Barlow Condensed ExtraBold, all caps, ink stroke |
| HUD counters | IBM Plex Mono SemiBold |
| Titles, thumbnails | Anton |
| Day stamps, fact-card source labels | Special Elite (typewriter "survival log" feel) |

### 2.5 Captions

Lower third, 1–3 words at a time, synced word by word. White text with a 6 px ink stroke; the key word in brick red (#A63A35). Numbers that enter the ledger flash in air teal (#4FB3BF) for gains and hazard yellow (#F2C230) for losses. Niche thumbnails use a yellow keyword on white; we keep yellow for danger only.

### 2.6 HUD and on-screen devices

- **The Breath Ledger (signature device 1):** a top-left strip of 3–6 icons with live counters. The first slot is always the scarcest resource, drawn as a lung-shaped gauge when it is air. Every change ticks, flashes and is spoken in the narration.
- **Ghost Branch (signature device 2):** at a decision, the road not taken plays in 10 seconds or less, desaturated, with the hero drawn in pencil only. Then it snaps back to the main path in color.
- **Fact card (signature device 3):** a paper-tag card that slides in with one line and a tiny source label in Special Elite.
- **Day stamp:** a typewriter log line ("DAY 14 — 06:10") typed on screen with a key-click sound.
- **Choice card:** split screen, brick red on the left, teal on the right, two words each. Default divider: a straight ink rule with a small breath icon in the middle. Reference visuals are examples only, so other dividers are allowed as options.
- **Length badge (options, owner decision 2026-11-30):** (a) our lung icon plus the day count ("DAY 40") on a paper tag, bottom right; (b) a "FULL STORY" badge for full-length stories, drawn in our own style (paper tag, Special Elite or Anton, not a copy of any reference badge). Both may be A/B tested.

### 2.7 Packaging: titles and thumbnails

**Title formulas (adapt, never copy):**
1. Could You Survive [N] [Hours/Days] [Trapped/Alone] in [unusual place] During [disaster]? (search-friendly)
2. [Disaster label]: [N] Days [in/on] [unusual shelter] (bingeable category prefix)
3. You Have [N] [Hours/Days] of [resource] (countdown)
4. [Impossible rule] ("You Can Never Make a Sound")
5. What If You [Had / Found] [hidden or extraordinary thing] [in extreme place]? (allowed, owner decision 2026-11-30; strong wish-fulfilment plus mystery)
- Mix formulas across videos so the channel does not read as a single-formula copy of any reference.
- **Rule (DECIDED 2026-11-30):** never pair a "What If" title with a "FULL STORY" badge on the same video.
- 60 characters or fewer when possible, the hook in the first 40, nothing the video doesn't deliver.

**Thumbnail rules:**
- One idea per thumbnail: the rule, the crisis, or the number.
- Safety and danger in the same frame whenever the story has a shelter (cross-section or split with our own divider).
- Hero's face at least a quarter of the frame height, one clear emotion, readable at 160 px wide.
- 2–4 words, all caps, Anton, white with an ink outline. The text adds to the title, never repeats it.
- **Thumbnail text pattern (DECIDED 2026-11-30, from V1):** two lines. One line is plain white text with a thick ink outline. The key word sits in white (dark outline) on a solid brick-red (#A63A35) rectangular box with a thick ink border, tilted slightly (about −2°). The key word may be the first or the second line (e.g. DON'T / **EXHALE**, THEY TRACK / **THIS**, **FAKE** / BREATH). Text goes in the corner opposite the hero. Nano Banana prompts describe it as: "\"KEY\" larger, in white with a dark outline, set on a solid brick-red (#A63A35) rectangular box with a thick dark ink border, tilted slightly." Code version: `BOX()` in `videos/V1_they_hunt_your_breath/packaging/thumbnails_v1.html`.
- Threats get a distinct design per world. No default grey-green round-headed zombies.
- Warm light (fire, lamps) against a cool world is the default color contrast.
- A/B test angles, not tweaks: rule vs. crisis vs. number.

### 2.8 Number anchors: every number gets a real-world picture — DECIDED 2026-11-30 (owner, V1 thread)

Every number the viewer hears or sees (distance, height, volume, weight, temperature, time, calories, percentages) is paired with one familiar, real-world comparison a US viewer can picture instantly.

- Spoken: the number, then the picture, in the next line or the same line. "600 cubic feet of air. A small bedroom."
- On screen: the fact card or the HUD shows the comparison as a tiny icon or a one-word label next to the number.
- Pick everyday American references: football fields, baseball bases (90 ft), one lap of a high school running track (a quarter mile; owner prefers it to a drag strip, 2026-12-01), stories of a building, school buses, bathtubs, two-liter soda bottles, a bag of dog food, a cheeseburger.
- The comparison must be true within about 10–15%. It goes into the fact log with the number, and the math is shown there.
- One picture per number, not two. If a number repeats, reuse the same picture (it becomes a callback), or change it only to show the change ("now a closet").
- Thumbnails are exempt (2–4 words), but a title may use the picture instead of the number when it hits harder.
- **Formula on screen, threat in the voice (owner, 2026-11-30):** never stack more than two numbers in a row in the narration. When a beat needs a calculation (rates, percentages, volumes), the narration says what it does to you; the numbers go to the HUD, fact cards and diagrams. Teach how the formula threatens your life, not the formula.

## 3. Content pillars and rotation — DECIDED 2026-11-30

| Code | Pillar | What it covers | Example premise shape |
| --- | --- | --- | --- |
| APX | Apocalypse Worlds | Zombies, pandemics, grid-down, EMP, collapse. Closest to proven niche demand. | "You have 40 days of food and the power is gone for good." |
| EXT | Extreme Places | Polar ice, desert, caves, high altitude, space, deep ocean (not a seabed habitat: reference territory). | "The cave floods in 40 minutes. The exit is a quarter mile away." |
| RUL | Rules Changed | One law of the world changes overnight (sound, gravity, daylight, oxygen). Our highest-originality pillar. | "Every sound above 60 decibels is now fatal." |
| DIS | Natural Disasters | Supervolcano, megaflood, wildfire, mega-hurricane, quake. | "The ash will reach your town in 9 hours." |
| TRP | Trapped Inside | Confined spaces and failing machines: elevator shaft, collapsed mall, mine, stalled cable car. Not a gas station in a blizzard (reference territory). | "The water rises one inch a minute." |
| ERA | Era Survival | A fictional "you" in a real historical era (1816, the Little Ice Age, the frontier). Never real people, never a specific real tragedy as plot. | "It's 1816. Summer never comes." |

**Threat design:** APX never defaults to zombies. Each apocalypse world gets its own threat with its own rules.

### 3.1 Story formats (from REFERENCE_NOTES section 8)

| Format | Runtime for us | Engine | Pillars it fits |
| --- | --- | --- | --- |
| Decision Chain (flagship) | 22–30 min | 6–10 decision beats, each choice creates the next problem | APX, RUL, EXT |
| Haven Arc ("N Days in/on…") | 15–20 min | Build montage, the haven turns against you in 3 steps, 3 setups paid off, one key relationship, one weighty final choice | APX, EXT, DIS |
| Real-World Survival ("Could You Survive…") | 15–20 min | Realistic US disaster, clock times, false rescues, correct survival decisions as drama, a vulnerable companion | DIS, TRP, ERA |

All three keep the shared rules: a countdown number in the first 30 seconds, exact inventories, one rule or irony that goes on the thumbnail, time stamps, an emotional anchor, open loops at act breaks, a bookend, a comment-driving ending. We stay above 15 minutes because long-form watch hours are our only monetization path.

**Format rotation for the first 9 videos:** Decision Chain → Real-World → Haven Arc, repeated three times, then decide by views per day, retention and production hours.

**Rotation rule:** no pillar twice in a row. Launch order: APX → EXT → RUL → DIS → APX → TRP → ERA. After 10 videos, weight the rotation by [ANALYTICS] data (a stronger pillar may run every other slot, still never back to back).

**Standalone vs. series:** launch with standalone episodes that end on an open loop. Any video that reaches 2× the channel median views in 28 days gets a Chapter 2. Reason: browse and suggested viewers land on random videos, so every episode must work alone at first.

## 4. Channel page — DECIDED 2026-11-30

Files: `channel/channel-page/banner_2560x1440.png`, `channel/channel-page/avatar_800x800.png`, source `channel/channel-page/channel_page_kit.html`.

- **Avatar:** `channel/channel-page/avatar_final_1024.png` (code-drawn G3 avatar, replica of the owner's Nano Banana image). Upload as is; YouTube scales it to 800×800 and crops to a circle.
- **Banner (2560×1440):** inside the 1546×423 safe area: hero G3 (determined), "STILL BREATHING" in Anton, the line "Impossible situations. Real science. One way out.", "NEW SURVIVAL STORY EVERY FRIDAY" in air teal, and a Breath Ledger HUD panel (air, water, food, day). Outside the safe area (TV only): night sky and four world silhouettes (ice, sea, ash town, desert wreck).
- **About (first two lines carry the search phrases):**

  > Animated survival stories where you're the one stuck. How long would you survive at the bottom of the ocean, in a frozen cave, or after the grid goes dark?
  >
  > Every story is a chain of impossible choices, solved with real science, real numbers and real survival tricks. Every fact we use is checked and sourced in the description.
  >
  > New long-form survival story every Friday.

- **Channel keywords:** survival stories, animated survival, how long would you survive, what would you do, survival animation, survival science, apocalypse survival, ocean survival, disaster survival, survival scenarios, could you survive, survival story animated
- **Links:** none at launch (add a newsletter or Patreon only after the fan-funding milestone).
- **Channel trailer:** 60–75 seconds cut from video 1's cold open, ending on its decision question and "And you're still breathing." Made after video 1.
- **Playlists:** "Start Here" (3 strongest videos), one per pillar (Apocalypse Worlds, Extreme Places, Rules Changed, Natural Disasters, Trapped Inside, Era Survival), series playlists once a Chapter 2 exists.
- The "every Friday" lines in the banner and About are confirmed by sections 5 and 6.

## 5. Cadence — DECIDED 2026-11-30, updated 2026-12-01

- Bank 3 finished long videos before the channel goes public.
- Then 1 long video per week.
- Interactive Shorts: 2 episodes per week (section 8). No other Shorts.
- Community posts (when the feature is available to the channel): 1–2 per week, used for real polls on future choices and behind-the-scenes frames. They support the Interactive Shorts series (results, reminders) and never replace the comment vote.
- If a week slips, publish late rather than ship a weaker video.

## 6. Publishing time — DECIDED 2026-11-30 (starting hypothesis, revisit with data)

- Long videos: Friday, 1:00 PM US Eastern (21:00 Turkey time while the US is on standard time; 20:00 after US daylight saving starts on March 14, 2027). Indexed before the US evening and weekend TV peak.
- Interactive Shorts episodes: Monday and Thursday, 12:00 PM US Eastern (votes close 48 hours later).
- Community posts: Tuesday, 12:00 PM US Eastern.
- Replace with "When your viewers are on YouTube" data after about 10 videos.

## 7. Monetization roadmap — DECIDED 2026-11-30 (YPP rules verified 2026-11-30)

**Current YPP rules (until January 31, 2027):** 1,000 subscribers plus 4,000 qualified public long-form watch hours in 12 months, or 10M qualified Shorts views in 90 days. Source: https://support.google.com/youtube/answer/72851

**New rules for channels applying from February 1, 2027:** 1,000 subscribers plus 8,000 qualified public watch hours in the last 365 days, or 20M qualified Shorts views in 90 days (not a realistic route for us; Interactive Shorts are for discovery and subscribers). Fan-funding entry thresholds are unchanged. Sources: https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/ and https://www.digitaltrends.com/movies/youtube-just-doubled-the-grind-before-creators-can-start-making-ad-money/

**Fan-funding tier (US):** 500 subscribers, 3 public uploads in 90 days, plus 3,000 qualified watch hours in 12 months or 3M qualified Shorts views in 90 days. Unlocks memberships, Super Thanks, Supers. Source: https://support.google.com/youtube/answer/13429240

**Other requirements:** follow monetization policies, no active Community Guidelines strikes, 2-Step Verification, advanced features access, one linked AdSense account. Review takes about a month.

**Our plan:** assume the 2027 bar (8,000 hours), because a new channel will not reach 4,000 hours before January 31, 2027. Watch time from the Shorts feed does not count toward watch hours, so long-form (including each Interactive Shorts compilation) is our monetization path. Interactive Shorts feed subscribers and discovery.

| Milestone | Target | What it means in views (at about 8 min average view duration) |
| --- | --- | --- |
| M0 | 3 banked videos, channel live | — |
| M1 | First 10 videos published | Baseline CTR and retention for [ANALYTICS] |
| M2 | 500 subs + 3,000 hours | About 22,500 long-form views. Apply for fan funding. |
| M3 | 1,000 subs + 8,000 hours in 365 days | About 60,000 long-form views. Apply for full YPP. |

**Policy note (July 2026 wording update):** YouTube's inauthentic content guidance now names generic/repetitive, unsatisfying/off-putting, and AI personas on sensitive topics. Every video must show a distinct story and visible creative choices. Source: https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/

## 8. Interactive Shorts — DECIDED 2026-12-01

A standalone, audience-steered survival story told in Shorts. Viewers pick each next step in the comments; when the story ends, the episodes are combined into one long video.

**Story**
- One series at a time, independent of the long videos (its own world, threat and premise twist; pillar and topic chosen in a [TOPIC] thread).
- Same hero (G3), narrator (Kokoro am_michael) and story engine: each episode is one problem with two defensible options, each with a cost.
- **Length of the series is open.** We decide when to end it as episodes are produced, based on the story and the numbers. Plan the world so it can run 12+ episodes, and keep an ending ready from about episode 8 on.

**Episode structure (target 60–72 seconds, 9:16)**
1. **0:00–0:03 recap badge (visual only, no narration):** an on-screen badge with the episode number and the previous vote result, for example "EP. 4 · YOU CHOSE: THE ROOF · 64%". If the story chose (under threshold or tie), the badge says "STORY CHOSE: THE ROOF". The narration starts straight into the new problem. Episode 1 has no badge and opens with the cold open.
2. **Problem lands** with a number and a deadline, inside the first 8 seconds.
3. **Story beat** with at least one science anchor (fact-checked and logged like any script).
4. **Decision:** two options, each with its cost, then the two-word question on a choice card ("Climb or dive?") marked A and B.
5. **Call to vote (last ~3 seconds):** "Comment A or B." Nothing else.

**Voting rules (never fake a result)**
- Pinned comment on every episode restates the choice: "A = …, B = …. Vote with a reply."
- Vote window: 48 hours after publishing. Count A and B from top-level comments and replies to the pinned comment; one vote per account; ignore unclear comments.
- Minimum threshold: 20 valid votes. Below it, or on a tie, the story chooses, and the next recap badge says so honestly ("STORY CHOSE").
- Log every count (A, B, total, date) in VIDEO_LOG.md under the series. Only real results may be quoted ("Most of you chose the roof").

**Production**
- Write both branches of the next episode in advance; voice and animate only the winner, so an episode can ship within the 48-hour cycle. Unused branches can become Ghost Branch moments in the compilation.
- Render every scene in both 9:16 (episode) and 16:9 (compilation) from the same scene JSON; keep key action inside a centered safe area that works in both crops.
- Each episode links to episode 1 (related video) and sits in a series playlist. Title pattern: "[Series name] | Ep. N".
- Voice budget: none (Kokoro runs locally).

**Compilation long video**
- Combine all episodes in order, published as a long video when the series ends.
- **Remove** every episode's 3-second recap badge and closing call to vote.
- Add value so it is not a plain stitch: smooth transitions and day stamps, the real vote results on screen at each decision, Ghost Branch moments for the paths not taken, and an opening hook and bookend ending written for long form.
- Aim for 15 minutes or more (extend with new scenes if needed), standard long-video packaging, and chapters at each decision.

**Metrics to track per episode:** views, viewed vs. swiped away, valid votes and votes per 1,000 views, subscribers gained. Review in [ANALYTICS] after episode 6.
