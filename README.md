# PhishX – AI based phishing detection

BTech Computer Science project (Dyann Prasad Global University, 2026-27) by Riddhit Bhutra.
Rebuilt from the project report PDF.

| Folder | What | Port |
|---|---|---|
| `client/` | React + Vite + Tailwind frontend | 5173 |
| `server/` | Node + Express + MongoDB API (auth, OTP mail, scan, history, breach/password check) | 4000 |
| `ml-service/` | Flask + XGBoost URL classifier (`/predict`) | 5000 |

## IMPORTANT – what is original and what is reconstructed
The report prints only part of the source. Code copied from the report: all pages
(except Profile), `AppContext`, `Navbar/Footer/BreachChecker/PasswordField`, `authcontroller`,
`authRoutes`, `breachRoutes`, `safeBrowsing` (check-url), `server/index.js`, `App.py`.

Reconstructed (marked `RECONSTRUCTED` in the file): `Profile.jsx`, `ui/input|card`, `lib/utils`,
`index.css`, Vite config, server `models/`, `middleware/userAuth.js`, `config/*`, the routes
`hibp`, `reportRoutes`, `supportRoutes`, `userRoutes`, `ScanRoutes`, `ipqsRoutes`,
`ML/features.py` and the training scripts. Small edits to original files: `/profile/edit` route
in `App.jsx`, `DELETE /clear-history` in `safeBrowsing.js`.
**The trained model files are not in the report** – see step 1 (a demo model is generated).
For the real project, ask Vivek for his repo.

## Requirements
Node 18+, Python 3.10+, MongoDB (local `mongodb://127.0.0.1:27017` or a free MongoDB Atlas URI).

## Run (first time)
### 1. ML service
```
cd ml-service
pip install -r requirements.txt
python ML/make_demo_model.py      # creates the 3 .pkl files (DEMO model, synthetic data)
python App.py                     # http://127.0.0.1:5000
```
Better accuracy: download Kaggle "Malicious URLs dataset" (`malicious_phish.csv`) and run
`python ML/train_model.py path/to/malicious_phish.csv`.

### 2. Server
```
cd server
npm install
# edit .env  -> MONGODB_URI and JWT_SECRET (other keys optional)
npm start                         # http://localhost:4000
```
Without SMTP settings, emails (OTP / welcome) are printed in this terminal – copy the OTP from here.

### 3. Client
```
cd client
npm install
npm run dev                       # http://localhost:5173
```
Open **http://localhost:5173** (use `localhost`, not `127.0.0.1` – CORS/cookies).

Afterwards, `start-all.bat` (Windows) or `./start-all.sh` starts all three.

## Optional API keys (`server/.env`)
`GOOGLE_API_KEY` (Safe Browsing), `IPQS_KEY` / `IPQS_LEAKED_KEY` (Email Breach Checker),
`SMTP_*` (real emails). The URL scanner works without them via the ML model.

## Try it
Sign up -> log in -> Scan, e.g. `http://paypal-secure-login.xk39.tk/login/index.php?id=4821` (phishing)
vs `https://github.com` (safe).

## Known quirks of the original code
`AppContext` calls `/sendverifyotp` & `/verifyemail`, but the server routes are `/send-verify-otp` &
`/verify-account` (the Profile and VerifyEmail pages use the right ones).
