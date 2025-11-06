# AI Dubbing Pipeline (Hindi/Urdu)

This document outlines an automated pipeline to dub source videos in Hindi or Urdu using accessible, open-source friendly tooling. The flow is modular so individual components can be swapped based on quality, cost, or licensing needs.

## 1. Source Preparation
- **Input requirements**: Video in `.mp4`/`.mkv` (H.264/H.265) with a clear dialogue track.
- **Demux** the audio using `ffmpeg`:
  ```bash
  ffmpeg -i input.mp4 -vn -acodec copy input_audio.m4a
  ```
- **Normalize** audio levels for better speech recognition consistency:
  ```bash
  ffmpeg -i input_audio.m4a -filter:a loudnorm normalized_audio.wav
  ```

## 2. Speech Transcription
- Use OpenAI Whisper or equivalents (Faster-Whisper, Vosk) for high-quality ASR.
- Recommended command (Faster-Whisper example via Python CLI):
  ```bash
  faster-whisper normalized_audio.wav --language en --model medium --temperature 0
  ```
- Output: structured segments containing start/end timestamps and English text.

## 3. Translation to Hindi/Urdu
- Feed transcript segments into a high-quality translation model (OpenAI GPT-4o, NLLB-200, MarianMT).
- Preserve timestamps and speaker labels when translating.
- For culturally sensitive phrasing, consider human review or fine-tune translation with domain-specific glossaries.

## 4. Voice Generation
- Choose TTS/voice cloning system that supports Hindi/Urdu phonemes (e.g., Bark, Coqui XTTS, ElevenLabs, Azure Neural TTS).
- Generate speech per segment using target language text and desired voice profile.
- Export each line as `segment_<id>.wav` aligned to original timestamps.

## 5. Voice Alignment & Prosody Adjustments
- Match speech length to original clip:
  - Time-stretch audio (`ffmpeg atempo`, `librosa.effects.time_stretch`) to sync with video.
  - Adjust pauses/insert silence to keep lip-sync acceptable.
- Optionally run phoneme-level alignment (Gentle, Aeneas) to refine.

## 6. Background Mixing
- Remove or duck original dialogue track while keeping music/SFX:
  ```bash
  ffmpeg -i input.mp4 -af "pan=stereo|c0<c0|c1<c1" -vn original_audio.wav
  ```
- Use source separation (`demucs`, `spleeter`) if the original mix needs dialogue isolation.
- Mix translated voice with instrumental bed in `ffmpeg` or DAW scripts:
  ```bash
  ffmpeg -i music_fx.wav -i dubbed_dialogue.wav -filter_complex "[0:a][1:a]amix=inputs=2:weights=1 0.8" mix.wav
  ```

## 7. Final Re-Encapsulation
- Combine dubbed audio track with the original video:
  ```bash
  ffmpeg -i input.mp4 -i mix.wav -c:v copy -map 0:v:0 -map 1:a:0 -shortest dubbed_hi.mp4
  ```
- Optionally include multi-language audio tracks by adding maps for `:en` and `:hi`.

## 8. Quality Control
- Spot-check sync and pronunciation; adjust segments as needed.
- Run QA metrics (word-error rate on reverse transcription, manual review for cultural accuracy).
- Produce subtitles in both languages for accessibility.

## 9. Automation Strategy
- Orchestrate the full pipeline via a Python CLI (`scripts/dub_video.py`).
- Store intermediate artifacts under `artifacts/<project>/<stage>/` for reproducibility.
- Use job queues (Celery, AWS Batch) for batch processing long-form content.

