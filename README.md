# ❄️ FrostShield

**A rule-based phishing and scam message detection tool.**

FrostShield analyzes suspicious messages and identifies common warning signs to help users recognize potential phishing and scam attempts.

## Features

- Detects suspicious OTP and verification-code requests.
- Identifies account security and urgency-related language.
- Flags suspicious financial requests and unexpected rewards.
- Detects links that may require independent verification.
- Assigns low, medium, or high risk levels.
- Provides indicators and safety recommendations.
- Includes automated backend tests.

## Tech Stack

- **Backend:** Python, FastAPI
- **Frontend:** React, Vite
- **Detection:** Python regex and weighted rule-based scoring
- **Testing:** Pytest

## Project Structure

```text
FrostShield/
├── backend/
│   └── functions/
│       └── analyze/
│           ├── app.py
│           └── test_app.py
├── frontend/
├── .gitignore
└── README.md
```

## Running Locally

### 1. Start the backend

```bash
cd backend/functions/analyze
pip install fastapi uvicorn
uvicorn app:app --reload
```

### 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure `VITE_API_URL` in your local frontend environment file to point to the backend.

## Run Tests

```bash
cd backend/functions/analyze
python -m pytest -v
```

## Detection Disclaimer

FrostShield uses rule-based detection. It is an educational security project and is not a replacement for professional security tools. Results may not identify every scam or phishing attempt.

## Author

Developed as a cybersecurity portfolio project.# FrostShield
