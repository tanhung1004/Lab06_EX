import { useId, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { MAX_UPLOAD_BYTES } from '@lab6/contracts';
import { createPost } from '../api/client';
import { useAuth } from '../auth/useAuth';
import type { Post } from '../feed/post';

const evidenceSchema = z.object({
  caption: z.string().trim().min(1, 'Hãy viết mô tả cho bằng chứng.').max(2_000, 'Mô tả tối đa 2.000 ký tự.'),
  file: z.instanceof(File).nullable(),
}).superRefine(({ file }, context) => {
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    context.addIssue({ code: 'custom', path: ['file'], message: 'Chỉ nhận ảnh JPEG, PNG hoặc WebP.' });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    context.addIssue({ code: 'custom', path: ['file'], message: 'Ảnh phải nhỏ hơn hoặc bằng 5 MB.' });
  }
});

interface EvidenceUploadFormProps {
  onCreated: (post: Post) => void;
}

export function EvidenceUploadForm({ onCreated }: EvidenceUploadFormProps) {
  const { user, authClient } = useAuth();
  const captionId = useId();
  const fileId = useId();
  const hintId = useId();
  const errorId = useId();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fileValue = data.get('media');
    const file = fileValue instanceof File && fileValue.size > 0 ? fileValue : null;
    const parsed = evidenceSchema.safeParse({ caption: data.get('caption'), file });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Thông tin bài đăng chưa hợp lệ.');
      return;
    }
    if (!user || !authClient) {
      setError('Đăng nhập trước khi đăng bài.');
      return;
    }

    setBusy(true);
    setError('');
    setProgress(0);
    try {
      const accessToken = await authClient.getIdToken();
      const created = await createPost(parsed.data.caption, parsed.data.file, accessToken, setProgress);
      onCreated(created);
      form.reset();
      setProgress(0);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Không thể đăng bài lúc này.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="composer-card" onSubmit={handleSubmit}>
      <div className="composer-top">
        <span className="composer-avatar" aria-hidden="true">{user?.displayName?.slice(0, 1) ?? user?.email?.slice(0, 1) ?? '+'}</span>
        <label className="sr-only" htmlFor={captionId}>Chia sẻ câu chuyện hoặc bằng chứng</label>
        <textarea
          id={captionId}
          name="caption"
          rows={3}
          maxLength={2_000}
          placeholder={user ? `Bạn đang theo dõi điều gì, ${user.displayName ?? 'bạn'}?` : 'Đăng nhập để chia sẻ câu chuyện…'}
          aria-describedby={`${hintId}${error ? ` ${errorId}` : ''}`}
          disabled={!user || busy}
          required
        />
      </div>
      <p className="composer-hint" id={hintId}>Mô tả ngắn gọn, chỉ đăng nội dung bạn có quyền chia sẻ.</p>
      <div className="composer-bottom">
        <div className="file-picker">
          <input id={fileId} name="media" type="file" accept="image/jpeg,image/png,image/webp" disabled={!user || busy} />
          <label className="file-picker-button" htmlFor={fileId}><span aria-hidden="true">＋</span> Thêm ảnh</label>
          <span className="file-help">JPEG, PNG, WebP · tối đa 5 MB</span>
        </div>
        <button className="button button-primary" type="submit" disabled={!user || busy}>
          {busy ? 'Đang đăng…' : 'Đăng bài'} <span aria-hidden="true">↗</span>
        </button>
      </div>
      {error && <p className="form-error composer-error" id={errorId} role="alert">{error}</p>}
      {busy && progress > 0 && <progress aria-label="Tiến độ tải ảnh" max={100} value={progress}>{progress}%</progress>}
      {!user && <p className="form-hint">Đăng nhập để chia sẻ bài đăng với cộng đồng.</p>}
    </form>
  );
}
