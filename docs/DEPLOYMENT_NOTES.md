# Deployment notes (after local testing)

This repository contains a React/Vite frontend and an Express backend. Deploy them as two services.

## Backend service

1. Push the project to GitHub without `.env`, database files or uploaded documents.
2. Create a Node web service from the repository and set its root directory to `backend`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Configure environment variables: `PORT` (provided by host), `JWT_SECRET` (long random secret), `CLIENT_ORIGIN` (the deployed frontend origin), `GEMINI_API_KEY` (optional, for AI), and `GEMINI_MODEL=gemini-3.8-flash`.
6. If using SQLite for a persistent demonstration, attach a persistent disk and configure a writable database path in the database module before deployment. The default local SQLite file is not suitable for ephemeral hosting.
7. Uploaded files also need persistent storage in a hosted deployment. Do not treat a temporary service filesystem as permanent medical-record storage.

## Frontend service

1. Create a static site from the same repository with root directory `frontend`.
2. Build command: `npm install && npm run build`.
3. Publish directory: `dist`.
4. Add `VITE_API_URL=https://YOUR-BACKEND-HOST/api` as a build environment variable.
5. Add SPA rewrite/fallback to `/index.html` so React Router paths work after refresh.

## Important

The current app is an educational prototype. Do not deploy real patient data or use it for clinical care. A public deployment requires a security, privacy, data-retention, storage, access-control and compliance review before any real medical information is used.
