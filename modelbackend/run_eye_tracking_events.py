import os
from src.eye_tracking.fixations import process_eye_events

CLEANED_DIR = "data/processed/eye_tracking/cleaned"
EVENTS_DIR = "data/processed/eye_tracking/events"

for group in ["Dyslexic", "Control"]:
    input_dir = os.path.join(CLEANED_DIR, group)
    fixation_dir = os.path.join(EVENTS_DIR, "fixations", group)
    saccade_dir = os.path.join(EVENTS_DIR, "saccades", group)

    os.makedirs(fixation_dir, exist_ok=True)
    os.makedirs(saccade_dir, exist_ok=True)

    for file in os.listdir(input_dir):
        if file.endswith("_cleaned.csv"):
            base = file.replace("_cleaned.csv", "")
            process_eye_events(
                os.path.join(input_dir, file),
                os.path.join(fixation_dir, f"{base}_fixations.csv"),
                os.path.join(saccade_dir, f"{base}_saccades.csv")
            )

print("✅ Fixation & saccade detection completed.")
