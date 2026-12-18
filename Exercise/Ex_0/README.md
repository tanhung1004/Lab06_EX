# Exercise 0 — React client

React 19 + TypeScript strict + Vite frontend for Firebase auth, accessible forms, multipart FormData, and a Pusher-backed social feed.

## Local setup

```sh
npm install
Copy-Item .env.example .env.local
npm run dev
```

Fill the public Firebase and Pusher values in `.env.local` when those services are available. `VITE_*` values are bundled into browser code and must never contain server secrets.

The feed expects the API routes documented in `src/api/client.ts`; the backend is implemented in Exercise 1. Without Firebase/Pusher config, the app stays usable as a UI preview and shows a clear service status.
