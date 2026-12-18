# Exercise 0 — React client

React 19 + TypeScript strict + Vite frontend for Firebase auth, accessible forms, native multipart FormData, and a Pusher-backed social feed.

## Local setup

```sh
npm install
Copy-Item .env.example .env.local
npm run dev
```

Fill the public Firebase and Pusher values in `.env.local` when those services are available. `VITE_*` values are bundled into browser code and must never contain server secrets.

The app requires Node.js `20.19+` or `22.12+` for the Vite toolchain.

## Client environment

| Variable | Required for | Notes |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase auth | Public Firebase web config only. |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth | Set with the other Firebase values. |
| `VITE_FIREBASE_PROJECT_ID` | Firebase auth | Set with the other Firebase values. |
| `VITE_FIREBASE_APP_ID` | Firebase auth | Set with the other Firebase values. |
| `VITE_API_BASE_URL` | API calls | Defaults to `http://127.0.0.1:3000`. |
| `VITE_PUSHER_KEY` | Realtime feed | Public Pusher key; set together with cluster. |
| `VITE_PUSHER_CLUSTER` | Realtime feed | Public cluster name. |

## API/realtime contract for Exercise 0

- `GET /api/v2/posts` returns an array matching the shared `PostSchema`.
- `POST /api/v2/media/sign` requires `Authorization: Bearer <Firebase ID token>` and JSON `{ mimeType, size }`; it returns a short-lived storage PUT URL.
- Evidence images upload directly to the signed storage URL. `POST /api/v2/posts` then stores the caption and object metadata as JSON.
- `POST /api/v2/avatar` requires the same bearer token and multipart field `avatar`.
- Pusher channel `posts` emits event `post-delta` with `{ type: 'inserted' | 'updated', post }` or `{ type: 'deleted', _id }`.

Set the storage bucket's CORS policy to allow the web origin, `PUT`, and the `Content-Type` header. Without Firebase/Pusher config the page stays usable as a UI preview and reports the missing service. The feed requires the API to be running.
