# Milestone 2 — Manual test cases

Use fictional data only. Do not test with real patient documents or personal identifiers.

| # | Area | Test | Expected result |
|---|---|---|---|
| 1 | Registration | Register a patient with name, mobile and password | Demo OTP step appears; invalid fields are rejected |
| 2 | Login | Verify using demo OTP `123456` | Patient session is saved and patient dashboard opens |
| 3 | Context API | Sign in, then use the header sign-out button | Shared user state clears and protected pages redirect to login |
| 4 | Profile | Save patient health profile | Profile is stored and QR token is available |
| 5 | Create | Upload a fictional PDF/JPG/PNG medical report | Record appears in the records list |
| 6 | Read | Open the medical records page and refresh | Existing records are fetched from the REST API |
| 7 | Update | Edit profile fields and save | Updated values are shown after reload |
| 8 | Delete | Delete a sample uploaded record | Record and stored file are removed |
| 9 | Doctor consent | Doctor scans patient QR and sends a category request | Patient sees a pending request; doctor cannot see records yet |
| 10 | Approval | Patient approves for 15 minutes | Doctor can view only approved categories until expiry/revocation |
| 11 | AI validation | Submit empty/short report text | Helpful validation message appears |
| 12 | AI configuration | Run AI without `GEMINI_API_KEY` | Setup message appears; other app features still work |
| 13 | AI success | Add key, upload fictional report, remove identifiers, tick consent and generate | Plain-language summary appears with non-diagnostic disclaimer |
| 14 | Responsive UI | Test at desktop and mobile widths | Navigation and content remain usable without horizontal overflow |
| 15 | API error handling | Stop backend and reload a protected page | Error/empty state appears rather than a broken screen |

## Before submission
- Run `npm run build` in `frontend`.
- Run backend and frontend locally and complete the end-to-end patient/doctor flow.
- Capture screenshots of home, patient dashboard, records, AI summary, QR/consent and doctor view.
- Keep `.env`, SQLite database and uploaded reports out of GitHub.
