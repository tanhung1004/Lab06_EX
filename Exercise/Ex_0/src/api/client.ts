import { z } from 'zod';
import { env } from '../env';
import { PostListSchema, PostSchema, type Post } from '../feed/post';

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

export async function createPost(formData: FormData, accessToken: string, signal?: AbortSignal): Promise<Post> {
  const response = await fetch(apiUrl('/api/v2/posts'), {
    method: 'POST',
    body: formData,
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });
  if (!response.ok) throw await responseError(response);

  const parsed = PostSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('The post API returned an invalid post.');
  return parsed.data;
}
