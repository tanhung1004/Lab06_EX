import { z } from 'zod';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const ImageMimeSchema = z.enum(IMAGE_MIME_TYPES);

export const SignRequestSchema = z.object({
  mimeType: ImageMimeSchema,
  size: z.number().int().positive().max(MAX_UPLOAD_BYTES),
});

export const SignResponseSchema = z.object({
  uploadUrl: z.url(),
  mediaUrl: z.url(),
  storageKey: z.string().min(1),
  expiresIn: z.number().int().positive().max(300),
  headers: z.object({ 'Content-Type': ImageMimeSchema }),
});

export const UploadedMediaSchema = z.object({
  storageKey: z.string().min(1),
  mimeType: ImageMimeSchema,
  size: z.number().int().positive().max(MAX_UPLOAD_BYTES),
});

export function sniffImageType(bytes: Uint8Array): (typeof IMAGE_MIME_TYPES)[number] | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length >= pngSignature.length && pngSignature.every((value, index) => bytes[index] === value)) {
    return 'image/png';
  }

  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  ) {
    return 'image/webp';
  }

  return null;
}

export type ImageMime = z.infer<typeof ImageMimeSchema>;
export type SignRequest = z.infer<typeof SignRequestSchema>;
export type SignResponse = z.infer<typeof SignResponseSchema>;
