import { z } from 'zod';

export const SignInSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(128),
});

export const SignUpSchema = SignInSchema.extend({
  displayName: z.string().trim().min(1).max(80),
});

export const SessionUserSchema = z.object({
  uid: z.string().min(1),
  email: z.email().nullable(),
  displayName: z.string().nullable(),
  photoURL: z.url().nullable(),
});

export type SessionUser = z.infer<typeof SessionUserSchema>;
