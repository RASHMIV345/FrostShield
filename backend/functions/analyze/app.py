
import re
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="FrostShield Security Analyzer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    message: str = Field(min_length=1, max_length=5000)


PATTERNS = [
    (
    r"\b(send|share|provide|tell me|give me)\b.{0,40}\b(otp|verification code|security code)\b",
    "Requests disclosure of a verification or security code.",
    3
    ),
    (
        r"\b(otp|verification code|one.time password|security code)\b",
        "Mentions a verification or security code.",
        3
    ),
    (
        r"\b(password|login credentials|passcode)\b",
        "Mentions sensitive login credentials.",
        3
    ),
    (
        r"\b(account(?:\s+\w+){0,3}\s+(?:is\s+)?(?:suspended|blocked|locked)|verify your account|account access restricted)\b",
        "Uses suspicious account verification language.",
        2
    ),
    (
        r"\b(urgent|immediately|act now|limited time|within \d+ hours)\b",
        "Uses urgency or pressure.",
        1
    ),
    (
        r"\b(prize|winner|free gift|claim reward|congratulations.*won|cashback reward)\b",
        "Contains an unexpected prize or reward claim.",
        2
    ),
    (
        r"\b(pay now|payment required|delivery fee|send money|processing fee|transfer funds)\b",
        "Requests a payment or money transfer.",
        2
    ),
    (
        r"\b(bank details|credit card|personal information|debit card|cvv)\b",
        "Mentions sensitive personal or financial information.",
        3
    ),
    (
        r"\b(click here|open this link|confirm now|update your details)\b",
        "Encourages an action that should be independently verified.",
        1
    ),
    (
        r"\b(refund pending|tax refund|lottery|inheritance)\b",
        "Mentions an unexpected financial benefit.",
        1
    ),
]


def analyze_message(message: str):
    text = message.lower()
    indicators = []
    score = 0

    protective_warning = re.search(
       r"\b(never|don't|do not|dont|should not|must not)\b"
       r".{0,50}\b(share|send|provide|tell|give)\b"
       r".{0,50}\b(otp|verification code|security code)\b",
       text
    )

    for pattern, description, points in PATTERNS:
        if (
            protective_warning
            and "verification or security code" in description
        ):
            continue

        if re.search(pattern, text):
            indicators.append(description)
            score += points

    if re.search(r"https?://|www\.", text):
        indicators.append(
            "Contains a link that needs independent verification."
        )
        score += 2

    if score >= 5:
        risk = "high"
        category = "phishing"
        summary = (
            "Multiple warning signs suggest a potentially dangerous message."
        )
        recommendation = (
            "Do not share sensitive information or follow the message's "
            "requests. Verify through an official channel."
        )

    elif score >= 2:
        risk = "medium"
        category = "suspicious"
        summary = (
            "The message contains suspicious indicators that need verification."
        )
        recommendation = (
            "Avoid clicking links or paying fees until you verify "
            "the sender independently."
        )

    else:
        risk = "low"
        category = "likely_legitimate"
        summary = (
            "No strong warning patterns were detected. "
            "This does not guarantee that the message is safe."
        )
        recommendation = (
            "Stay cautious and independently verify the sender and links."
        )

    if not indicators:
        indicators.append("No matching warning patterns were detected.")

    return {
        "risk_level": risk,
        "category": category,
        "summary": summary,
        "indicators": indicators,
        "recommendation": recommendation,
        "analysis_mode": "local_rule_based"
    }


@app.get("/")
def home():
    return {"message": "FrostShield API is running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty."
        )

    return analyze_message(message)
