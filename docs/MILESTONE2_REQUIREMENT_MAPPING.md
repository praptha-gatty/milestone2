# Milestone 2 — Requirement mapping

| Milestone requirement | Where it is demonstrated |
|---|---|
| React functional components and JSX | `frontend/src/App.jsx` (Home, Auth, PatientHome, Records, Scanner, DoctorHome, AISummary and others) |
| Component architecture and props | Shared `Shell`, `PageHead`, `RecordRow`, `Empty`, `Status`, `PatientLayout`, `DoctorLayout`; child data is passed through props |
| Routing and navigation | React Router routes in `frontend/src/App.jsx` |
| `useState` and `useEffect` | Controlled forms, record lists, loading state, API fetches and QR scanner lifecycle in `App.jsx` |
| Objects, arrays, conditional and dynamic rendering | Form state objects, record/request arrays, conditional status and map rendering in `App.jsx` |
| Context API (`createContext`, Provider, `useContext`) | `frontend/src/AuthContext.jsx`, mounted in `frontend/src/main.jsx`, consumed through `useAuth()` |
| Tailwind CSS | `frontend/tailwind.config.js`, `postcss.config.js`, `src/tailwind.css`; the `AISummary` page uses `tw-` utility classes |
| REST API / Fetch | `frontend/src/api.js`; Express endpoints in `backend/src/server.js` |
| Loading and error handling | Auth forms, record upload/extraction, AI summary and API helper response handling |
| CRUD | Patient record upload (create), list/view/download (read), profile update (update), record deletion (delete) |
| Meaningful AI feature | Patient-only Gemini-powered medical report summarizer at `/ai-summary`, API endpoint `/api/ai/summarize` |
| Environment variable protection | `backend/.env.example`; actual key belongs in untracked `backend/.env` |

## Notes for the demonstration

- Sign in as a patient to demonstrate upload, document extraction, CRUD, Context API session state and AI summary.
- Sign in as the demo doctor to demonstrate QR scanning, access requests and consent-controlled viewing.
- The AI feature explains document wording only. It is not a diagnostic or treatment tool.
- Use synthetic/fictional report text. Remove identifying details before sending text to Gemini.
