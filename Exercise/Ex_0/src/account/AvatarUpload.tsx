import { useId, useState, type FormEvent } from 'react';
import { uploadAvatar } from '../api/client';
import { useAuth } from '../auth/useAuth';

export function AvatarUpload({ onUploaded }: { onUploaded: (url: string) => void }) {
  const { authClient } = useAuth();
  const inputId = useId();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('avatar');
    if (!(file instanceof File) || file.size === 0) {
      setMessage('Chọn một ảnh đại diện trước khi tải lên.');
      return;
    }

    setBusy(true);
    setMessage('');
    try {
      if (!authClient) throw new Error('Firebase chưa được cấu hình.');
      const accessToken = await authClient.getIdToken();
      onUploaded(await uploadAvatar(file, accessToken));
      setMessage('Ảnh đại diện đã được cập nhật.');
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Không thể tải ảnh lên.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="avatar-upload" onSubmit={handleSubmit}>
      <label htmlFor={inputId}>Ảnh đại diện</label>
      <input id={inputId} name="avatar" type="file" accept="image/*" />
      <button className="button button-outline" type="submit" disabled={busy}>
        {busy ? 'Đang tải…' : 'Tải ảnh lên'}
      </button>
      {message && <p className="form-hint" role="status">{message}</p>}
    </form>
  );
}
