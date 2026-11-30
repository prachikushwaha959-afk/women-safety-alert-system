# SafeCircle — Women’s Safety Website (Demo)

SafeCircle is a beginner-friendly Flask website for safety planning. The homepage is arranged as a complete responsive site with clear navigation, an illustrated welcome section, “how it works” cards, safety tools, India helpline information, trusted contacts, and a safety guide.

> **Safety note:** This is a learning demo, not an emergency service. The SOS flow never places a call or sends a text. Location is displayed only after you start a session and approve your browser’s prompt. Nothing is transmitted to SafeCircle or saved. If you are in immediate danger, contact local emergency services or someone you trust.

## What is included

- **Responsive website** with a full-width navigation, readable homepage, clear section structure, helpful illustrations, and accessible dialogs.
- **SOS simulation** with a configurable 5, 10, 15, or 20 second countdown and a cancel button. Completing the countdown only changes the on-screen demo status.
- **Emergency contacts list** with add, edit, and remove actions. Contact details are stored in your browser’s `localStorage` on this device. The app does not contact these people.
- **India help numbers** for emergency response (112), women’s support (181), and child support (1098), with official information links and copy-number controls. Copying a number does not make a call.
- **Private live location session.** Coordinates are requested only after you press **“Start private location session”** and approve your browser’s prompt. While the session runs, the latest coordinates and up to five recent updates are shown in this tab. Press **“Stop and clear session”** to stop location updates and clear the session display.
- **Privacy details** explaining the local demo behavior.

## India help numbers

The dashboard displays three numbers for India:

- **112 — Emergency Response:** nationwide emergency response for police, fire, ambulance, and other emergencies. [Ministry of Home Affairs — ERSS](https://www.mha.gov.in/emergency-response-support-system-erss)
- **181 — Women Helpline:** toll-free support and referrals. Availability can vary by State or Union Territory; check the [Ministry of Women and Child Development’s current details](https://www.wcd.gov.in/women/help).
- **1098 — Child Helpline:** 24-hour child support, integrated with 112. [Ministry of Women and Child Development — Child Helpline](https://www.wcd.gov.in/child/child-helpline)

For an immediate emergency in India, use 112. If you run this project in another country, replace these entries with official local numbers before relying on the directory.

## Requirements

- Python 3.9 or newer
- pip
- A recent web browser

Only Flask is needed. The interface uses HTML, CSS, and JavaScript served by Flask.

## Run locally

1. Extract the ZIP and open a terminal in the `women-safety-alert-system` folder.
2. Create a virtual environment:

   **Windows PowerShell**

   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   **macOS / Linux**

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Install the dependency:

   ```bash
   python -m pip install -r requirements.txt
   ```

4. Start the local development server:

   ```bash
   python app.py
   ```

5. Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser. Stop the server with `Ctrl+C`.

The server binds to `127.0.0.1` for local use. The built-in Flask development server is intended for learning, not public deployment.

## Website sections

- **Home:** introduction and quick links to the help directory and SOS practice demo.
- **How it works:** three short steps for planning, finding help, and practicing.
- **Practice:** the countdown demo and private location session.
- **Helplines:** India emergency, women’s support, and child support numbers with official links.
- **My circle:** add, edit, and remove trusted contacts saved in this browser.
- **Safety guide:** simple check-in and planning suggestions.

## Project structure

```text
women-safety-alert-system/
├── app.py                  # Flask routes
├── requirements.txt        # Python dependencies
├── README.md
├── .gitignore
├── templates/
│   └── index.html          # Full website and dialogs
├── static/
│   ├── css/style.css       # Responsive visual design
│   ├── js/app.js           # Countdown, contacts, location, number-copy actions
│   └── favicon.svg         # Small SafeCircle icon
```

## Privacy and safety boundaries

- Contact details stay in the current browser profile and can be cleared by removing them in the app or clearing this site’s browser storage.
- Location updates are requested only after the user presses **Start private location session** and approves the browser prompt. The last five readings stay in page memory only, are not uploaded or written to browser storage, and can be cleared with **Stop and clear session**. The browser may require localhost or HTTPS for location access.
- The helpline directory is informational. Copying a number does not place a call, and the SOS simulation does not contact anyone.
- SOS is a local visual simulation. It has no phone, SMS, email, server alert, or emergency-service integration.
- Do not use this project as a real emergency response system. Any future real-world integrations would need careful design, testing, consent, security, and local emergency-service guidance.

## Upload to GitHub

1. Sign in to GitHub and create an empty repository named `women-safety-alert-system` (or another name you choose). Choose **Public** or **Private** to match your preference. Do not add a README, license, or `.gitignore` on GitHub because this folder already contains project files.
2. In a terminal opened in this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Create SafeCircle safety demo"
   git branch -M main
   git remote add origin <YOUR-GITHUB-REPOSITORY-URL>
   git push -u origin main
   ```

Replace `<YOUR-GITHUB-REPOSITORY-URL>` with the URL GitHub shows for your repository. If Git is not installed, install Git first or upload the extracted files through GitHub’s web interface.

## Learning ideas

- Add a unit conversion or better countdown progress indicator.
- Add automated tests for the Flask routes and contact form behavior.
- Add a clear-all-contacts control with a confirmation step.
- If experimenting with an integration, use a sandbox and explicit user consent; do not connect real emergency calling or messaging to this demo.
