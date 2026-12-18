import { randomUUID } from 'node:crypto';
import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { IMAGE_MIME_TYPES, MAX_UPLOAD_BYTES, sniffImageType, type ImageMime } from '@lab6/contracts';
import { env } from './config.js';
import { HttpError } from './errors.js';

export const storage = new S3Client({
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  forcePathStyle: true,
  requestChecksumCalculation: 'WHEN_REQUIRED',
  credentials: {
    accessKeyId: env.S3_ACCESS_KEY_ID,
    secretAccessKey: env.S3_SECRET_ACCESS_KEY,
  },
});

const extensions: Record<ImageMime, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export function createPostStorageKey(uid: string, mimeType: ImageMime): string {
  return `users/${uid}/posts/${randomUUID()}.${extensions[mimeType]}`;
}

export function createAvatarStorageKey(uid: string, mimeType: ImageMime): string {
  return `users/${uid}/avatars/${randomUUID()}.${extensions[mimeType]}`;
}

export function publicMediaUrl(key: string): string {
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');
  return `${env.CDN_BASE_URL}/${encodedKey}`;
}

export async function createUploadUrl(key: string, mimeType: ImageMime, size: number) {
  if (size > MAX_UPLOAD_BYTES) throw new HttpError(400, 'Image exceeds the 5 MB upload limit.', 'FILE_TOO_LARGE');

  const command = new PutObjectCommand({
    Bucket: env.S3_BUCKET,
    Key: key,
    ContentType: mimeType,
    ContentLength: size,
  });
  const uploadUrl = await getSignedUrl(storage, command, {
    expiresIn: env.UPLOAD_URL_TTL_SECONDS,
    signableHeaders: new Set(['content-type', 'content-length']),
  });

  return {
    uploadUrl,
    mediaUrl: publicMediaUrl(key),
    storageKey: key,
    expiresIn: env.UPLOAD_URL_TTL_SECONDS,
    headers: { 'Content-Type': mimeType },
  };
}

export async function verifyStoredImage(key: string, mimeType: ImageMime, size: number): Promise<void> {
  let object;
  try {
    object = await storage.send(new HeadObjectCommand({ Bucket: env.S3_BUCKET, Key: key }));
  } catch {
    throw new HttpError(400, 'Uploaded media was not found in storage.', 'MEDIA_NOT_FOUND');
  }

  if (object.ContentLength !== size || object.ContentType?.split(';')[0]?.trim() !== mimeType) {
    throw new HttpError(400, 'Uploaded media metadata does not match the signed request.', 'MEDIA_MISMATCH');
  }
}

export async function storeAvatar(uid: string, mimeType: ImageMime, bytes: Buffer): Promise<string> {
  const detectedType = sniffImageType(bytes);
  if (detectedType !== mimeType || !IMAGE_MIME_TYPES.includes(detectedType)) {
    throw new HttpError(400, 'Avatar content does not match an allowed image format.', 'INVALID_IMAGE_CONTENT');
  }

  const key = createAvatarStorageKey(uid, mimeType);
  await storage.send(new PutObjectCommand({
    Bucket: env.S3_BUCKET,
    Key: key,
    Body: bytes,
    ContentType: mimeType,
    ContentLength: bytes.byteLength,
  }));
  return publicMediaUrl(key);
}
