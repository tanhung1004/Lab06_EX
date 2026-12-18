import { describe, expect, it } from 'vitest';
import { MAX_UPLOAD_BYTES, SignRequestSchema, sniffImageType } from './media.js';

describe('image upload contract', () => {
  it('rejects files above 5 MB and unknown MIME types', () => {
    expect(SignRequestSchema.safeParse({ mimeType: 'image/png', size: MAX_UPLOAD_BYTES + 1 }).success).toBe(false);
    expect(SignRequestSchema.safeParse({ mimeType: 'application/pdf', size: 10 }).success).toBe(false);
  });

  it('identifies image signatures independently of extension', () => {
    expect(sniffImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe('image/png');
    expect(sniffImageType(new Uint8Array([0x50, 0x4b, 0x03, 0x04]))).toBeNull();
  });
});
