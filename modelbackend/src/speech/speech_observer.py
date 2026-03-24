import whisper
import librosa

# load once (global)
model = whisper.load_model("base")


def transcribe_audio(audio_path: str):
    """
    Returns transcription and word timestamps
    """
    result = model.transcribe(audio_path, word_timestamps=True)
    return result

def detect_long_pauses(segments, threshold=0.8):
    pauses = 0

    for i in range(1, len(segments)):
        gap = segments[i]["start"] - segments[i-1]["end"]
        if gap > threshold:
            pauses += 1

    return pauses

def count_repetitions(text: str):
    words = text.lower().split()

    repetitions = 0
    for i in range(1, len(words)):
        if words[i] == words[i-1]:
            repetitions += 1

    return repetitions


def reading_speed(text, duration):
    words = len(text.split())
    wpm = words / (duration / 60)
    return wpm

def extract_speech_features(audio_path: str):
    result = transcribe_audio(audio_path)

    text = result["text"]
    segments = result["segments"]

    if len(segments) == 0:
        return None

    duration = segments[-1]["end"]

    pauses = detect_long_pauses(segments)
    repetitions = count_repetitions(text)
    wpm = reading_speed(text, duration)

    features = {
        "speech_pauses": pauses,
        "speech_repetitions": repetitions,
        "speech_wpm": wpm,
        "speech_word_count": len(text.split())
    }

    return features, text

def speech_observations(audio_path: str):
    try:
        result = transcribe_audio(audio_path)

        text = result.get("text", "")
        segments = result.get("segments", [])

        # safety check
        if not segments:
            return ["no speech detected"], text, 0

        duration = segments[-1]["end"]

        pauses = detect_long_pauses(segments)
        repetitions = count_repetitions(text)
        wpm = reading_speed(text, duration)

        observations = []

        if pauses > 5:
            observations.append("frequent pauses while reading")

        if repetitions > 2:
            observations.append("repeated words during reading")

        if wpm < 80:
            observations.append("slow reading pace")

        if pauses > 5 and repetitions > 2:
            observations.append("possible phonological decoding difficulty")

        if not observations:
            observations.append("no significant speech deviations detected")

        return observations, text, wpm

    except Exception as e:
        print("Speech error:", e)
        return ["speech processing failed"], "", 0