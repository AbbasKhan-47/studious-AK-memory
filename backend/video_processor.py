import os
import subprocess
from pathlib import Path
from typing import Optional
import whisper
from gtts import gTTS
from deep_translator import GoogleTranslator
import json

class VideoDubbingProcessor:
    def __init__(self, job_id: str, video_path: str, target_language: str):
        self.job_id = job_id
        self.video_path = video_path
        self.target_language = target_language
        self.temp_dir = Path("./temp") / job_id
        self.temp_dir.mkdir(exist_ok=True, parents=True)
        self.output_dir = Path("./outputs")
        self.output_dir.mkdir(exist_ok=True)
        
    def extract_audio(self) -> str:
        audio_path = self.temp_dir / "original_audio.wav"
        
        command = [
            "ffmpeg",
            "-i", self.video_path,
            "-vn",
            "-acodec", "pcm_s16le",
            "-ar", "16000",
            "-ac", "1",
            "-y",
            str(audio_path)
        ]
        
        try:
            subprocess.run(command, check=True, capture_output=True)
            return str(audio_path)
        except subprocess.CalledProcessError as e:
            raise Exception(f"Audio extraction failed: {e.stderr.decode()}")
    
    def transcribe_audio(self, audio_path: str) -> str:
        try:
            model = whisper.load_model("base")
            result = model.transcribe(audio_path)
            
            transcript_path = self.temp_dir / "transcript.json"
            with open(transcript_path, "w", encoding="utf-8") as f:
                json.dump(result, f, ensure_ascii=False, indent=2)
            
            return result["text"]
        except Exception as e:
            raise Exception(f"Transcription failed: {str(e)}")
    
    def translate_text(self, text: str, target_language: str) -> str:
        try:
            lang_code = "hi" if target_language == "hindi" else "ur"
            
            max_chunk_size = 4500
            chunks = [text[i:i+max_chunk_size] for i in range(0, len(text), max_chunk_size)]
            
            translated_chunks = []
            for chunk in chunks:
                translator = GoogleTranslator(source='auto', target=lang_code)
                translation = translator.translate(chunk)
                translated_chunks.append(translation)
            
            translated_text = " ".join(translated_chunks)
            
            translation_path = self.temp_dir / "translation.txt"
            with open(translation_path, "w", encoding="utf-8") as f:
                f.write(translated_text)
            
            return translated_text
        except Exception as e:
            raise Exception(f"Translation failed: {str(e)}")
    
    def generate_speech(self, text: str, target_language: str) -> str:
        try:
            lang_code = "hi" if target_language == "hindi" else "ur"
            
            tts = gTTS(text=text, lang=lang_code, slow=False)
            
            audio_path = self.temp_dir / "dubbed_audio.mp3"
            tts.save(str(audio_path))
            
            wav_path = self.temp_dir / "dubbed_audio.wav"
            command = [
                "ffmpeg",
                "-i", str(audio_path),
                "-acodec", "pcm_s16le",
                "-ar", "44100",
                "-ac", "2",
                "-y",
                str(wav_path)
            ]
            subprocess.run(command, check=True, capture_output=True)
            
            return str(wav_path)
        except Exception as e:
            raise Exception(f"Speech generation failed: {str(e)}")
    
    def merge_audio_video(self, dubbed_audio_path: str) -> str:
        try:
            output_path = self.output_dir / f"{self.job_id}_dubbed.mp4"
            
            command = [
                "ffmpeg",
                "-i", self.video_path,
                "-i", dubbed_audio_path,
                "-c:v", "copy",
                "-map", "0:v:0",
                "-map", "1:a:0",
                "-shortest",
                "-y",
                str(output_path)
            ]
            
            subprocess.run(command, check=True, capture_output=True)
            
            return str(output_path)
        except subprocess.CalledProcessError as e:
            raise Exception(f"Audio-video merge failed: {e.stderr.decode()}")
    
    def cleanup(self):
        import shutil
        if self.temp_dir.exists():
            shutil.rmtree(self.temp_dir)
