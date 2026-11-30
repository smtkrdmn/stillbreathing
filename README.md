# Still Breathing

Production repo for **Still Breathing**, a long-form YouTube channel of 2D-animated, second-person survival stories.

> Impossible situations. Real science. One way out.

## Layout

| Path | What it holds |
| --- | --- |
| `docs/CHANNEL_BIBLE.md` | Name, positioning, voice, palette, fonts, HUD, packaging rules, cadence |
| `docs/VISUAL_BIBLE.md` | Character sheet, palette, fonts, caption and HUD specs, asset index |
| `docs/REFERENCE_NOTES.md` | Reference teardowns, for craft study only |
| `docs/PROJECT_INSTRUCTIONS.md` | Standing production rules (story engine, narration, scene rules, pipeline) |
| `assets/channel-page/` | Avatar, banner, channel page kit and image-model prompts |
| `assets/thumbnails/` | Thumbnail samples and their image-model prompts |
| `assets/hero/` | Protagonist concept and model sheets (code-drawn SVG/HTML) |
| `references/images/` | Study images only. **Never** used as, or traced into, production assets |

Planned as the pipeline grows: `docs/VIDEO_LOG.md`, `docs/TOPIC_BACKLOG.md`, `docs/EXPERIMENTS.md`, `videos/<id>/` (script, scene JSON, fact log) and a Remotion project whose renders run in GitHub Actions.

## Secrets

Never commit API keys. The ElevenLabs key (voice only) goes in a repository secret, `ELEVENLABS_API_KEY`, and in a local `.env` that git ignores.
