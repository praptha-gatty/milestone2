# MediVault 360 — Full-stack demo

A student-project prototype for patient-centred medical records with doctor authentication, QR-initiated access requests, patient consent, category-based sharing, time-limited permissions, revocation, inline viewing and downloads, patient-side view/download/delete, OCR-assisted upload details and consultation notes.

## Requirements
- Node.js 18+ and npm
- Windows / macOS / Linux

## Run locally
IMPORTANT: Extract this ZIP into a NEW folder and open the new `MediVault360_Milestone2_Ready` folder in VS Code. Do not continue running the previous extracted copy.

Open two terminals in VS Code.

### 1. Backend
```bash
cd backend
npm install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run seed
npm run dev
```
PowerShell creates `.env` only if it does not already exist, so existing secrets are not overwritten.
Backend: http://localhost:5000
For macOS/Linux:
```bash
cp -n .env.example .env
For macOS/Linux:
```bash
cp -n .env.example .env

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in terminal (normally http://localhost:5173).

## Demo accounts
- Doctor Medical ID: `KMC-123456`
- Password: `Doctor@123`
- Hospital: City Care Hospital

Patient demo flow: create an account using any mobile number/email and password. The simulated OTP is always `123456` (shown on screen for this local demo). Complete the profile and use the QR shown on the patient dashboard.

## Demonstration flow
1. Register and verify a patient account (OTP `123456`).
2. Complete the health profile and open the patient QR.
3. Sign in as the demo doctor. Open Scan Patient QR and scan the QR from the patient dashboard (or paste the QR token text).
4. Doctor can scan the QR or enter the patient short ID (format `MV000001`); selects record categories and sends an access request.
5. Return to the patient dashboard, open Access Requests, choose a duration and approve.
6. Return to doctor dashboard → My Access / Medical History. Open the approved request and view files in the browser or download only the shared categories.
7. Add a consultation note. It appears in patient record history.
8. Patient can view, download or delete their own uploaded files, and revoke doctor access at any time.

## Document text extraction
When a patient selects a PDF, the browser first tries PDF text extraction. If the PDF is scanned, it renders up to two pages and runs English OCR. JPG/PNG files are read using Tesseract.js. The extracted title, category, date, hospital, department and text are suggestions; the patient must review and correct them before upload. OCR is approximate and should never be treated as verified clinical data. The first OCR run may download the English language model.

## Data and safety
- SQLite database is created at `backend/data/medivault.db`.
- Uploaded files are stored in `backend/uploads`.
- QR codes contain a random opaque token, not medical details. Scanning creates a pending request and never grants access by itself.
- Every doctor record-list and download endpoint checks doctor identity, patient approval, selected categories, expiry and revocation.
- This is an educational demo with simulated OTP and sample credentials. Do not use real patient data or deploy as a real medical system without security, privacy, legal and clinical review.


## Milestone 2 additions

- React Context API: `frontend/src/AuthContext.jsx` shares authenticated user state and logout across the app.
- Tailwind CSS: configured with a `tw-` prefix and no preflight reset; the AI summary page uses Tailwind utilities.
- Reusable functional components, props, conditional rendering, controlled forms, `useState` and `useEffect` remain in the React app.
- REST API integration: existing authenticated patient/doctor endpoints and record CRUD are retained, with loading/error feedback.
- AI feature: patient-only Gemini report summarizer. It extracts text from a selected PDF/image in the browser, lets the patient review it, and sends only the text to the backend. The backend keeps the Gemini key private.

### Enable the AI feature
1. Create a Gemini API key in Google AI Studio.
2. Put it in `backend/.env` as `GEMINI_API_KEY=your_actual_key` (never commit `.env`).
3. Optionally set `GEMINI_MODEL=gemini-3.8-flash`.
4. Restart the backend. Sign in as a patient and open **AI report summary**.
5. Use fictional/sample data for coursework. Remove names, phone numbers, patient IDs and other identifiers before sending text to the AI provider.

If no Gemini key is configured, the rest of MediVault continues to work and the AI page displays a setup message.

### Tailwind and React Context
Tailwind utilities use the `tw-` prefix to coexist safely with the project's existing stylesheet. Context is mounted in `frontend/src/main.jsx`; `useAuth()` reads shared user state and logout behavior.

### Milestone 2 testing checklist
See `docs/MILESTONE2_TEST_CASES.md` for manual test cases covering auth, patient records CRUD, Context-based session updates, responsive UI, consent workflow and AI error/success paths.
