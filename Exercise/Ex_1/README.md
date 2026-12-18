# Exercise 1 — Backend and media

Express 5 + Mongoose 8 API for Firebase token verification, short-lived S3-compatible upload signatures, post metadata, and Pusher deltas.

## Run locally

```sh
npm install
Copy-Item .env.example .env
npm run dev
```

Set Firebase Admin, MongoDB, R2/S3, and optional Pusher values in `.env`. Never commit the filled file. Use `npm run typecheck` and `npm run build` before submitting.

## Storage flow

The API signs `PUT` requests for objects scoped to the authenticated user's post prefix. The browser uploads directly to R2/S3. Before saving a post, the API checks object size and Content-Type with `HeadObject`. The signing URL is limited to 300 seconds. Avatar proxying uses in-memory Multer with a 5 MB cap and checks image magic bytes.
