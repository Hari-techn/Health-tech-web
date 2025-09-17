# Rural Health Assistant (PWA)

Offline-capable, multilingual clinical decision support tool for rural healthcare settings in India.

## Run locally (Windows)
1. Open this folder in a terminal.
2. Start a simple server:
   - PowerShell: `Start-Process powershell -ArgumentList '-NoProfile','-Command','cd "'+$pwd.Path+'"; python -m http.server 8000'`
     - Or: `npx http-server -p 8000 --silent`
3. Open `http://localhost:8000/rural-health-assistant/` in your browser.
4. Install the app (PWA) using the Install button for full offline use.

If you cannot or do not want a server, open `index.html` directly, but some browsers restrict `service-worker` under `file://`.

## Features
- Multilingual UI: English, Hindi, Tamil, Telugu, Bengali
- Offline-first PWA with local caching
- Symptom checker with differential diagnoses and confidence
- Vital signs input and rule-based scoring
- Immediate care advice, protocol text, referral cues
- Dosage calculator (weight-based, fixed), interactions, allergy class hints
- Knowledge base search from local protocols
- Local case save and print summary
- Optional voice input for symptoms (where supported)

## Data & Safety
- All data stays on-device by default (localStorage + cache)
- Demo data in `data/` is for illustration; replace with guideline-validated content
- Always follow the latest Indian national/state protocols

## Customize
- Edit `data/protocols.json`, `data/drugs.json`, `data/interactions.json`, `data/symptoms.json`
- Add or refine translations in `i18n/*.json`

## Disclaimer
This tool supports clinical decisions; it does not replace a licensed physician. Use clinical judgment and local regulations.
