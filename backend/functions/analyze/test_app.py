
from app import analyze_message


def test_high_risk_phishing_message():
    message = (
        "URGENT! Your bank account is suspended. "
        "Share your OTP immediately."
    )

    result = analyze_message(message)

    assert result["risk_level"] == "high"
    assert result["category"] == "phishing"


def test_medium_risk_delivery_message():
    message = (
        "Your parcel is delayed. "
        "Pay an additional delivery fee."
    )

    result = analyze_message(message)

    assert result["risk_level"] == "medium"
    assert result["category"] == "suspicious"


def test_low_risk_greeting():
    message = "Wishing you a Merry Christmas and a Happy New Year!"

    result = analyze_message(message)

    assert result["risk_level"] == "low"
    assert result["category"] == "likely_legitimate"


def test_suspicious_link():
    message = "Please verify your account at https://example.com"

    result = analyze_message(message)

    assert result["risk_level"] == "medium"
    assert len(result["indicators"]) > 0


def test_empty_warning_indicators():
    message = "Have a wonderful day!"

    result = analyze_message(message)

    assert result["indicators"] == [
        "No matching warning patterns were detected."
    ]
def test_direct_otp_request_is_high_risk():
    message = "Please send me your OTP so I can verify your identity."

    result = analyze_message(message)

    assert result["risk_level"] == "high"
    assert result["category"] == "phishing"
    assert any(
        "Requests disclosure" in indicator
        for indicator in result["indicators"]
    )
