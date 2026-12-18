import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { useAuth } from './useAuth';

const credentialsSchema = z.object({
  email: z.email('Nhập địa chỉ email hợp lệ.'),
  password: z.string().min(8, 'Mật khẩu cần ít nhất 8 ký tự.'),
});

interface SignInDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SignInDialog({ open, onClose }: SignInDialogProps) {
  const { authClient, configured } = useAuth();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const emailId = useId();
  const passwordId = useId();
  const errorId = useId();
  const [mode, setMode] = useState<'sign-in' | 'register'>('sign-in');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const formData = new FormData(event.currentTarget);
    const parsed = credentialsSchema.safeParse({
      email: formData.get('email'),
      password: formData.get('password'),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Thông tin đăng nhập chưa hợp lệ.');
      return;
    }
    if (!authClient) {
      setError('Firebase chưa được cấu hình. Hãy điền các giá trị VITE_FIREBASE_* trong .env.local.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'register') {
        await authClient.register(parsed.data.email, parsed.data.password);
      } else {
        await authClient.signIn(parsed.data.email, parsed.data.password);
      }
      onClose();
    } catch {
      setError(mode === 'register' ? 'Không thể tạo tài khoản với thông tin này.' : 'Email hoặc mật khẩu không đúng.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="auth-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
    >
      <div className="dialog-heading">
        <div>
          <p className="eyebrow">Tài khoản Lab06_EX</p>
          <h2 id={titleId}>{mode === 'sign-in' ? 'Đăng nhập' : 'Tạo tài khoản'}</h2>
        </div>
        <button className="icon-button" type="button" aria-label="Đóng hộp thoại" onClick={onClose}>
          ×
        </button>
      </div>
      <p id={descriptionId} className="muted">
        Dùng Firebase Authentication để lưu phiên đăng nhập an toàn.
      </p>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor={emailId}>Email</label>
          <input id={emailId} name="email" type="email" autoComplete="email" aria-describedby={error ? errorId : undefined} required />
        </div>
        <div className="field">
          <label htmlFor={passwordId}>Mật khẩu</label>
          <input
            id={passwordId}
            name="password"
            type="password"
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            aria-describedby={error ? errorId : undefined}
            minLength={8}
            required
          />
        </div>
        {error && <p id={errorId} className="form-error" role="alert">{error}</p>}
        {!configured && <p className="form-hint">Firebase chưa cấu hình; form sẽ hoạt động sau khi thêm env.</p>}
        <button className="button button-primary button-full" type="submit" disabled={busy}>
          {busy ? 'Đang xử lý…' : mode === 'sign-in' ? 'Đăng nhập' : 'Tạo tài khoản'}
        </button>
      </form>
      <button
        className="text-button"
        type="button"
        onClick={() => {
          setError('');
          setMode((current) => current === 'sign-in' ? 'register' : 'sign-in');
        }}
      >
        {mode === 'sign-in' ? 'Chưa có tài khoản? Đăng ký' : 'Đã có tài khoản? Đăng nhập'}
      </button>
    </dialog>
  );
}
