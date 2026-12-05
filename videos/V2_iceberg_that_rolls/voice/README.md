# V2 voiceover (Stage 6)

- Engine: Kokoro-82M via kokoro-onnx (model-files-v1.0, Apache-2.0), voice **am_michael**, speed 0.93, lang en-us (CHANNEL_BIBLE 2.1).
- One TTS call per scene line, silence-trimmed, joined per beat. Gaps: 0.30 s between lines, 0.75 s after the 7 decision questions, 1.5 s at each beat end.
- Mastered full file (`V2_narration_full.mp3`, from the 48 kHz master): **−14.2 LUFS integrated, −1.2 dBFS peak**, same chain as V1. `beats/*.mp3` are the unmastered per-beat takes for re-recording single beats.
- Timing: exact per line (each line generated separately). `../scenes/v002_scenes_timed.json` has real scene durations and audio offsets; `V2_narration.srt` is one cue per line.
- Result: **14:02**, 303 scenes, avg 2.78 s, max 4.90 s, min 0.96 s. No scene over 5.0 s.
- Rebuild: put `kokoro-v1.0.onnx` + `voices-v1.0.bin` in the scratch path inside `vo.py`, then `python3 vo.py && python3 post.py`.
