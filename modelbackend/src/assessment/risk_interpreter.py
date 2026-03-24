"""
Risk Interpreter
Converts model probability into clinical risk level
"""

LOW_THRESHOLD = 0.35
HIGH_THRESHOLD = 0.65


def get_risk_level(probability: float) -> str:
    """
    Convert dyslexia probability into risk category

    Parameters
    ----------
    probability : float
        Model predicted probability for dyslexia (0–1)

    Returns
    -------
    str : Risk level
        'Low Risk', 'Moderate Risk', 'High Risk'
    """

    if probability < LOW_THRESHOLD:
        return "Low Risk"

    elif probability < HIGH_THRESHOLD:
        return "Moderate Risk"

    else:
        return "High Risk"
    

def predict_risk(model, sample_features):
    """
    Predict probability and risk together

    Parameters
    ----------
    model : trained sklearn classifier
    sample_features : array-like (1 sample)

    Returns
    -------
    prob : float
    risk : str
    """

    prob = model.predict_proba(sample_features)[0][1]
    risk = get_risk_level(prob)

    return prob, risk
