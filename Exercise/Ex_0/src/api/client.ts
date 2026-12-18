import { z } from 'zod';
import { CreatePostSchema, PostListSchema, PostSchema, SignResponseSchema, type CreatePostInput, type ImageMime, type Post } from '@lab6/contracts';
import { env } from '../env';

const AvatarResponseSchema = z.object({ avatarUrl: z.url() });

function apiUrl(path: string): string {
  return new URL(path, `${env.VITE_API_BASE_URL.replace(/\/$/, '')}/`).toString();
}

async function responseError(response: Response): Promise<Error> {
  const payload = await response.json().catch(() => null) as { message?: unknown } | null;
  const message = typeof payload?.message === 'string' ? payload.message : `Request failed (${response.status}).`;
  return new Error(message);
}

export async function fetchPosts(signal?: AbortSignal): Promise<Post[]> {
  const response = await fetch(apiUrl('/api/v2/posts'), { signal });
  if (!response.ok) throw await responseError(response);

  const parsed = PostListSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('The feed API returned an invalid post list.');
  return parsed.data;
}

export async function uploadAvatar(file: File, accessToken: string, signal?: AbortSignal): Promise<string> {
  const formData = new FormData();
  formData.append('avatar', file, file.name);

  const response = await fetch(apiUrl('/api/v2/avatar'), {
    method: 'POST',
    body: formData,
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });
  if (!response.ok) throw await responseError(response);

  const parsed = AvatarResponseSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('The avatar API returned an invalid response.');
  return parsed.data.avatarUrl;
}

async function requestUpload(file: File, accessToken: string, signal?: AbortSignal) {
  const response = await fetch(apiUrl('/api/v2/media/sign'), {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ mimeType: file.type, size: file.size }),
    signal,
  });
  if (!response.ok) throw await responseError(response);
  const parsed = SignResponseSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('The signing API returned an invalid upload request.');
  return parsed.data;
}

function putFile(file: File, uploadUrl: string, mimeType: ImageMime, onProgress?: (percent: number) => void, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('PUT', uploadUrl);
    request.setRequestHeader('Content-Type', mimeType);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    request.onerror = () => reject(new Error('Could not upload the image to storage. Check the storage CORS settings.'));
    request.onabort = () => reject(new DOMException('Upload cancelled.', 'AbortError'));
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) resolve();
      else reject(new Error(`Storage upload failed (${request.status}).`));
    };
    if (signal) {
      if (signal.aborted) return request.abort();
      signal.addEventListener('abort', () => request.abort(), { once: true });
    }
    request.send(file);
  });
}

export async function createPost(caption: string, file: File | null, accessToken: string, onProgress?: (percent: number) => void, signal?: AbortSignal): Promise<Post> {
  const validated = CreatePostSchema.parse({ caption });
  let media: CreatePostInput['media'];
  if (file) {
    const signed = await requestUpload(file, accessToken, signal);
    await putFile(file, signed.uploadUrl, file.type as ImageMime, onProgress, signal);
    media = { storageKey: signed.storageKey, mimeType: file.type as ImageMime, size: file.size };
  }

  const response = await fetch(apiUrl('/api/v2/posts'), {
    method: 'POST',
    body: JSON.stringify({ caption: validated.caption, ...(media ? { media } : {}) }),
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    signal,
  });
  if (!response.ok) throw await responseError(response);

  const parsed = PostSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('The post API returned an invalid post.');
  return parsed.data;
}
