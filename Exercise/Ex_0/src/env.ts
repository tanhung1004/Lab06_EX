import { z } from 'zod';

const rawEnvSchema = z.object({
  VITE_FIREBASE_API_KEY: z.string().optional(),
  VITE_FIREBASE_AUTH_DOMAIN: z.string().optional(),
  VITE_FIREBASE_PROJECT_ID: z.string().optional(),
  VITE_FIREBASE_APP_ID: z.string().optional(),
  VITE_API_BASE_URL: z.string().url().default('http://127.0.0.1:3000'),
  VITE_PUSHER_KEY: z.string().optional(),
  VITE_PUSHER_CLUSTER: z.string().optional(),
});

const parsed = rawEnvSchema.safeParse(import.meta.env);

if (!parsed.success) {
  throw new Error(`Invalid client environment configuration: ${z.prettifyError(parsed.error)}`);
}

const firebaseValues = [
  parsed.data.VITE_FIREBASE_API_KEY,
  parsed.data.VITE_FIREBASE_AUTH_DOMAIN,
  parsed.data.VITE_FIREBASE_PROJECT_ID,
  parsed.data.VITE_FIREBASE_APP_ID,
];

if (firebaseValues.some(Boolean) && firebaseValues.some((value) => !value)) {
  throw new Error('Set all Firebase VITE_* values together, or leave all of them blank.');
}

if (Boolean(parsed.data.VITE_PUSHER_KEY) !== Boolean(parsed.data.VITE_PUSHER_CLUSTER)) {
  throw new Error('Set both VITE_PUSHER_KEY and VITE_PUSHER_CLUSTER, or leave both blank.');
}

export const env = parsed.data;

export const firebaseConfig = firebaseValues.every(Boolean)
  ? {
      apiKey: parsed.data.VITE_FIREBASE_API_KEY!,
      authDomain: parsed.data.VITE_FIREBASE_AUTH_DOMAIN!,
      projectId: parsed.data.VITE_FIREBASE_PROJECT_ID!,
      appId: parsed.data.VITE_FIREBASE_APP_ID!,
    }
  : null;

export const pusherConfig = parsed.data.VITE_PUSHER_KEY && parsed.data.VITE_PUSHER_CLUSTER
  ? {
      key: parsed.data.VITE_PUSHER_KEY,
      cluster: parsed.data.VITE_PUSHER_CLUSTER,
    }
  : null;
