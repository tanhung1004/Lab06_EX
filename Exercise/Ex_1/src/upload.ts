import multer from 'multer';
import { IMAGE_MIME_TYPES, MAX_UPLOAD_BYTES } from '@lab6/contracts';

const acceptedTypes = new Set<string>(IMAGE_MIME_TYPES);

export const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 1,
    fields: 0,
    parts: 1,
    fieldArrayIndexLimit: 10,
  },
  // Keep this callback synchronous: async fileFilter can race the file-size limit.
  fileFilter(_request, file, callback) {
    callback(null, acceptedTypes.has(file.mimetype));
  },
});
