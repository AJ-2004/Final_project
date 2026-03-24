from src.assessment.risk_interpreter import get_risk_level

tests = [0.12, 0.38, 0.51, 0.72, 0.91]

for p in tests:
    print(p, "->", get_risk_level(p))
