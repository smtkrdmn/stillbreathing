# V1 voiceover (Stage 6)

- Engine: Kokoro-82M via kokoro-onnx (model-files-v1.0, Apache-2.0), voice **am_michael**, speed 0.93 (owner 2026-12-01: 7% slower), lang en-us. Owner decision 2026-12-01 (replaces ElevenLabs Russ).
- Generated per beat (`beats/V1_vo_B01..B12.wav`, 48 kHz), one TTS call per scene line, silence-trimmed.
- Gaps: 0.30 s between lines, 0.75 s after the 7 decision questions, 1.5 s at each beat end (owner 2026-12-01).
- Loudness chain (`aresample=48000,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=80,volume=13.2dB,alimiter=limit=0.78:level=false:attack=2:release=40`): full file -14.2 LUFS integrated, -1.4 dBTP. Final mix with music/SFX is mastered again in Stage 7.
- Timing: Kokoro gives no word timestamps; timing is exact per line (each line is generated separately). `scenes/v002_scenes_timed.json` holds real scene durations and audio offsets; `V1_narration.srt` is one cue per line. Word-level caption chunks are spread by character count inside each line.
- Result: 18.67 min, 450 scenes, avg 2.49 s, max 4.96 s, min 0.88 s. b01_s003 re-voiced 2026-12-01 ("One lap around a high school track, in the dark.").
- Rebuild: `python3 vo.py` then `python3 post.py` (paths inside).
