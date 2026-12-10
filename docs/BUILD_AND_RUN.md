# Build and run checklist

1. Use Node.js 18+ and npm.
2. Open this extracted project folder (not an older copy).
3. Install backend dependencies and start the backend in terminal 1.
4. Install frontend dependencies and start Vite in terminal 2.
5. Open the exact Local URL printed by Vite, normally `http://localhost:5173/`.
6. Keep both terminals open while testing.
7. For a production frontend bundle, run `npm run build` inside `frontend`.

The frontend now uses the Vite React plugin, explicit local-module extensions, and a React error boundary. A render-time React error is shown on the page with diagnostic details rather than silently presenting a blank white screen.
