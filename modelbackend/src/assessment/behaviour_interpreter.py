"""
Behaviour Interpreter
Converts feature scores into human readable observations
"""

STRONG_THRESHOLD = 0.60   # only report strong indicators


def is_significant(score: float) -> bool:
    """Return True if behaviour indicates strong dyslexia evidence"""
    return score >= STRONG_THRESHOLD


FEATURE_EXPLANATIONS = {

    # handwriting
    "stroke_width_var_score": "irregular stroke thickness while writing",
    "broken_strokes_score": "frequent breaks in writing strokes",
    "baseline_dev_score": "difficulty maintaining straight writing alignment",
    "glcm_contrast_score": "uneven writing pressure",
    "glcm_energy_score": "inconsistent writing texture",
    "glcm_homogeneity_score": "lack of smooth writing flow",

    # eye tracking
    "mean_fixation_duration_score": "long pauses while reading words",
    "std_fixation_duration_score": "unstable reading rhythm",
    "fixation_count_score": "excessive stopping on words",
    "total_fixation_time_score": "slow reading speed",
    "mean_saccade_length_score": "difficulty smoothly moving between words",
    "mean_saccade_duration_score": "slow eye movement transitions",
    "backward_saccade_count_score": "frequent re-reading of words",
    "backward_saccade_ratio_score": "difficulty understanding text in one pass",
    "total_reading_time_score": "very slow overall reading",
    "fixation_to_saccade_ratio_score": "inefficient reading eye coordination"
}


def generate_behavioural_findings(sample_row: dict, speech_obs=None, wpm=None):
    """
    Convert feature scores into observation sentences
    """

    findings = []

    for feature, explanation in FEATURE_EXPLANATIONS.items():

        if feature not in sample_row:
            continue

        score = float(sample_row[feature])

        if is_significant(score):
            findings.append(f"Shows {explanation}")

    # ----------------------------
    # Speech Findings
    # ----------------------------
    if speech_obs:
        findings.extend(speech_obs)

    if wpm is not None:
        if wpm < 80:
            findings.append("reading speed is below expected level")
        elif wpm > 150:
            findings.append("reading speed is unusually fast (possible skipping)")

    return findings


