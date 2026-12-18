import express, { type ErrorRequestHandler } from 'express';
import multer from 'multer';
import { CreatePostSchema, PostSchema, SignRequestSchema, sniffImageType, type ImageMime } from '@lab6/contracts';
import { requireAuth } from './auth.js';
import { env } from './config.js';
import { HttpError } from './errors.js';
import { firebaseAuth } from './firebase.js';
import { PostModel, type PostRecord } from './models.js';
import { publishPostDelta } from './realtime.js';
import { createPostStorageKey, createUploadUrl, publicMediaUrl, storeAvatar, verifyStoredImage } from './storage.js';
import { avatarUpload } from './upload.js';

const app = express();
app.disable('x-powered-by');

app.use((request, response, next) => {
  const origin = request.header('origin');
  if (origin === env.WEB_ORIGIN) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
    response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  }
  if (request.method === 'OPTIONS') return response.sendStatus(origin === env.WEB_ORIGIN ? 204 : 403);
  next();
});
app.use(express.json({ limit: '128kb' }));

function serializePost(post: PostRecord) {
  return PostSchema.parse({
    _id: post._id.toString(),
    author: post.author,
    caption: post.caption,
    mediaUrl: post.mediaUrl,
    mediaType: post.mediaType,
    createdAt: post.createdAt.toISOString(),
    likeCount: post.likeCount,
    verified: post.verified,
  });
}

app.get('/health', (_request, response) => response.json({ status: 'ok' }));

app.get('/api/v2/posts', async (_request, response) => {
  const posts = await PostModel.find().sort({ createdAt: -1, _id: -1 }).limit(50).exec();
  response.json(posts.map(serializePost));
});

app.post('/api/v2/media/sign', requireAuth, async (request, response) => {
  const parsed = SignRequestSchema.safeParse(request.body);
  if (!parsed.success) throw new HttpError(400, 'Provide an allowed image MIME type and a size up to 5 MB.', 'INVALID_UPLOAD');

  const uid = request.authUser!.uid;
  const key = createPostStorageKey(uid, parsed.data.mimeType);
  response.json(await createUploadUrl(key, parsed.data.mimeType, parsed.data.size));
});

app.post('/api/v2/posts', requireAuth, async (request, response) => {
  const parsed = CreatePostSchema.safeParse(request.body);
  if (!parsed.success) throw new HttpError(400, 'Post content is invalid.', 'INVALID_POST');

  const user = request.authUser!;
  const media = parsed.data.media;
  let mediaUrl: string | null = null;
  if (media) {
    const expectedPrefix = `users/${user.uid}/posts/`;
    if (!media.storageKey.startsWith(expectedPrefix) || media.storageKey.includes('..')) {
      throw new HttpError(403, 'The uploaded object does not belong to this account.', 'MEDIA_FORBIDDEN');
    }
    await verifyStoredImage(media.storageKey, media.mimeType as ImageMime, media.size);
    mediaUrl = publicMediaUrl(media.storageKey);
  }

  const record = await PostModel.create({
    author: {
      uid: user.uid,
      name: user.name?.trim() || user.email || 'Người dùng',
      avatarUrl: user.picture ?? null,
    },
    caption: parsed.data.caption,
    mediaUrl,
    mediaKey: media?.storageKey ?? null,
    mediaType: media?.mimeType ?? null,
    mediaSize: media?.size ?? null,
  });
  const post = serializePost(record);
  await publishPostDelta({ type: 'inserted', post });
  response.status(201).json(post);
});

app.post('/api/v2/avatar', requireAuth, avatarUpload.single('avatar'), async (request, response) => {
  const file = request.file;
  if (!file) throw new HttpError(400, 'Choose a JPEG, PNG, or WebP avatar under 5 MB.', 'AVATAR_REQUIRED');
  const detectedType = sniffImageType(file.buffer);
  if (detectedType !== file.mimetype) throw new HttpError(400, 'Avatar content does not match its file type.', 'INVALID_IMAGE_CONTENT');

  const avatarUrl = await storeAvatar(request.authUser!.uid, detectedType, file.buffer);
  await firebaseAuth.updateUser(request.authUser!.uid, { photoURL: avatarUrl });
  response.json({ avatarUrl });
});

app.use((_request, _response, next) => next(new HttpError(404, 'Route not found.', 'NOT_FOUND')));

const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (error instanceof HttpError) {
    response.status(error.status).json({ code: error.code, message: error.message });
    return;
  }
  if (error instanceof multer.MulterError) {
    const tooLarge = error.code === 'LIMIT_FILE_SIZE';
    response.status(tooLarge ? 413 : 400).json({
      code: tooLarge ? 'FILE_TOO_LARGE' : 'INVALID_MULTIPART',
      message: tooLarge ? 'Avatar exceeds the 5 MB upload limit.' : 'Avatar upload contains unsupported multipart fields.',
    });
    return;
  }
  process.stderr.write(`API request failed: ${error instanceof Error ? error.message : 'unknown error'}\n`);
  response.status(500).json({ code: 'INTERNAL_ERROR', message: 'The server could not complete this request.' });
};
app.use(errorHandler);

export { app };
