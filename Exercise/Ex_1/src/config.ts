import 'dotenv/config';
import { z } from 'zod';

const optionalEnv = (schema: z.ZodType<string>) =>
  z.preprocess((value) => value === '' ? undefined : value, schema.optional());

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  WEB_ORIGIN: z.url().default('http://127.0.0.1:5173'),
  MONGODB_URI: z.string().min(1),
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.email(),
  FIREBASE_PRIVATE_KEY: z.string().min(1),
  S3_ENDPOINT: z.url(),
  S3_REGION: z.string().min(1).default('auto'),
  S3_BUCKET: z.string().min(1),
  S3_ACCESS_KEY_ID: z.string().min(1),
  S3_SECRET_ACCESS_KEY: z.string().min(1),
  CDN_BASE_URL: z.url(),
  UPLOAD_URL_TTL_SECONDS: z.coerce.number().int().min(1).max(300).default(300),
  PUSHER_APP_ID: optionalEnv(z.string().min(1)),
  PUSHER_KEY: optionalEnv(z.string().min(1)),
  PUSHER_SECRET: optionalEnv(z.string().min(1)),
  PUSHER_CLUSTER: optionalEnv(z.string().min(1)),
}).superRefine((values, context) => {
  const pusher = [values.PUSHER_APP_ID, values.PUSHER_KEY, values.PUSHER_SECRET, values.PUSHER_CLUSTER];
  if (pusher.some(Boolean) && pusher.some((value) => !value)) {
    context.addIssue({ code: 'custom', path: ['PUSHER_APP_ID'], message: 'Set every PUSHER_* value, or leave them all blank.' });
  }
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Invalid server environment configuration:\n${z.prettifyError(parsed.error)}`);
}

export const env = {
  ...parsed.data,
  FIREBASE_PRIVATE_KEY: parsed.data.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  S3_ENDPOINT: parsed.data.S3_ENDPOINT.replace(/\/$/, ''),
  CDN_BASE_URL: parsed.data.CDN_BASE_URL.replace(/\/$/, ''),
};

export const pusherConfigured = Boolean(env.PUSHER_APP_ID && env.PUSHER_KEY && env.PUSHER_SECRET && env.PUSHER_CLUSTER);
