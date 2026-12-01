# V1 voiceover (Stage 6)

- Engine: Kokoro-82M via kokoro-onnx (model-files-v1.0, Apache-2.0), voice **am_michael**, speed 1.0, lang en-us. Owner decision 2026-12-01 (replaces ElevenLabs Russ).
- Generated per beat (`beats/V1_vo_B01..B12.wav`, 48 kHz), one TTS call per scene line, silence-trimmed.
- Gaps: 0.30 s between lines, 0.75 s after the 7 decision questions, 0.90 s at each beat end.
- Loudness chain (`aresample=48000,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=80,volume=13.2dB,alimiter=limit=0.78:level=false:attack=2:release=40`): full file -14.3 LUFS integrated, -1.3 dBTP. Final mix with music/SFX is mastered again in Stage 7.
- Timing: Kokoro gives no word timestamps; timing is exact per line (each line is generated separately). `scenes/v002_scenes_timed.json` holds real scene durations and audio offsets; `V1_narration.srt` is one cue per line. Word-level caption chunks are spread by character count inside each line.
- Result: 17.70 min, 450 scenes (2 lines over 5.0 s split at a word boundary: b06_s022, b08_s004), avg 2.36 s, max 4.74 s, min 0.81 s.
- Rebuild: `python3 vo.py` then `python3 post.py` (paths inside).
