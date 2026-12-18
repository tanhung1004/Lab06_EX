import type { NextFunction, Request, Response } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { firebaseAuth } from './firebase.js';
import { HttpError } from './errors.js';

declare global {
  namespace Express {
    interface Request {
      authUser?: DecodedIdToken;
    }
  }
}

export async function requireAuth(request: Request, _response: Response, next: NextFunction) {
  const authorization = request.header('authorization');
  const match = authorization?.match(/^Bearer\s+(.+)$/i);
  if (!match?.[1]) return next(new HttpError(401, 'A valid Firebase ID token is required.', 'AUTH_REQUIRED'));

  try {
    request.authUser = await firebaseAuth.verifyIdToken(match[1]);
    next();
  } catch {
    next(new HttpError(401, 'The Firebase ID token is invalid or expired.', 'INVALID_TOKEN'));
  }
}
