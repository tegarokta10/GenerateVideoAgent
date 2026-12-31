"""Transkripsi voice over dengan faster-whisper (cap waktu per kata).

Pemakaian:
    python scripts/transkripsi.py proyek/<kategori>/<nama>/vo.mp3 [bahasa]

Hasil: vo-transkrip.json di folder yang sama dengan file audio.
Format: {"durasi": 12.3, "kata": [{"kata": "Halo", "mulai": 0.0, "selesai": 0.4}]}
"""
import json
import subprocess
import sys
from pathlib import Path


def muat_audio_ffmpeg(path: Path, sample_rate: int = 16000):
    """Dekode audio ke float32 mono 16 kHz lewat ffmpeg (menghindari bug PyAV >= 17)."""
    import numpy as np

    cmd = [
        "ffmpeg",
        "-nostdin",
        "-threads",
        "0",
        "-i",
        str(path),
        "-f",
        "s16le",
        "-ac",
        "1",
        "-acodec",
        "pcm_s16le",
        "-ar",
        str(sample_rate),
        "-",
    ]
    hasil = subprocess.run(cmd, capture_output=True, check=True)
    return np.frombuffer(hasil.stdout, np.int16).flatten().astype(np.float32) / 32768.0


def main() -> None:
    if len(sys.argv) < 2:
        print("Pemakaian: python scripts/transkripsi.py proyek/<kategori>/<nama>/vo.mp3 [bahasa]")
        sys.exit(1)

    audio = Path(sys.argv[1])
    bahasa = sys.argv[2] if len(sys.argv) > 2 else "id"
    if not audio.exists():
        print(f"File tidak ditemukan: {audio}")
        sys.exit(1)

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        print("faster-whisper belum terpasang. Jalankan: pip install faster-whisper")
        sys.exit(1)

    try:
        model = WhisperModel("small", device="cpu", compute_type="int8")
    except Exception:
        model = WhisperModel("small", device="cpu", compute_type="int8", local_files_only=True)

    sumber_audio = muat_audio_ffmpeg(audio)
    segmen, info = model.transcribe(sumber_audio, language=bahasa, word_timestamps=True)

    kata = []
    for s in segmen:
        for w in s.words or []:
            kata.append(
                {"kata": w.word.strip(), "mulai": round(w.start, 3), "selesai": round(w.end, 3)}
            )

    hasil = {"durasi": round(info.duration, 3), "kata": kata}
    keluar = audio.parent / "vo-transkrip.json"
    keluar.write_text(json.dumps(hasil, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Selesai: {keluar} ({len(kata)} kata, {hasil['durasi']} detik)")
    print("PENTING: periksa nama & istilah yang salah dengar, lalu koreksi di file tersebut.")


if __name__ == "__main__":
    main()
