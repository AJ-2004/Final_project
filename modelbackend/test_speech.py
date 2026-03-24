from src.speech.speech_observer import speech_observations

obs, text, wpm = speech_observations("sample.wav")

print("Transcription:")
print(text)

if not obs:
    print("No significant speech deviations detected")
else:
    for o in obs:
        print("-", o)

print("\nReading speed:", round(wpm,1), "WPM")
