import { useState } from 'react';
import { SignInDialog } from './auth/SignInDialog';
import { useAuth } from './auth/useAuth';

export function App() {
  const { user, loading, configured, authClient } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Lab06_EX, về đầu trang">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>Lab06<span className="brand-accent">_EX</span></span>
        </a>
        <div className="topbar-actions">
          {loading ? <span className="muted">Đang kiểm tra phiên…</span> : user ? (
            <>
              <span className="user-chip">{user.displayName ?? user.email}</span>
              <button className="button button-quiet" type="button" onClick={() => void authClient?.signOut()}>
                Đăng xuất
              </button>
            </>
          ) : (
            <button className="button button-primary" type="button" onClick={() => setAuthOpen(true)}>
              Đăng nhập
            </button>
          )}
        </div>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> COMMUNITY EVIDENCE FEED</p>
          <h1 id="hero-title">Chia sẻ câu chuyện.<br /><span>Giữ lại bằng chứng.</span></h1>
          <p className="hero-description">Một không gian gọn gàng để cộng đồng đăng tải, kiểm chứng và theo dõi những câu chuyện đang diễn ra.</p>
          <div className="hero-actions">
            <button className="button button-primary button-large" type="button" onClick={() => setAuthOpen(true)}>
              Bắt đầu tham gia <span aria-hidden="true">↗</span>
            </button>
            <a className="button button-outline button-large" href="#feed">Khám phá bảng tin</a>
          </div>
        </div>
        <div className="hero-card" aria-label="Tổng quan bảng tin">
          <div className="hero-card-top"><span>LIVE COMMUNITY</span><span className="live-indicator">● LIVE</span></div>
          <div className="hero-card-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="orbit-core">L<span>+</span></div>
            <span className="orbit-node node-one">01</span><span className="orbit-node node-two">02</span><span className="orbit-node node-three">03</span>
          </div>
          <div className="hero-card-bottom"><span>Open stories</span><strong>Feed đang khởi tạo</strong></div>
        </div>
      </section>

      <section className="notice" aria-label="Trạng thái dịch vụ">
        <span className="notice-icon" aria-hidden="true">i</span>
        <p>
          {configured
            ? 'Firebase Authentication đã sẵn sàng.'
            : 'Đang ở chế độ xem trước. Thêm cấu hình Firebase trong .env.local để bật đăng nhập.'}
        </p>
      </section>

      <section className="feed-placeholder" id="feed" aria-labelledby="feed-title">
        <div className="section-heading">
          <div><p className="eyebrow">THE COMMUNITY</p><h2 id="feed-title">Bảng tin cộng đồng</h2></div>
          <span className="feed-count">Exercise 0 · React 19</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">✳</div>
          <h3>Feed sẵn sàng để kết nối</h3>
          <p>Bài đăng và cập nhật realtime sẽ xuất hiện sau khi kết nối API và Pusher trong Exercise 1.</p>
          <button className="button button-outline" type="button" onClick={() => setAuthOpen(true)}>Đăng nhập để tiếp tục</button>
        </div>
      </section>

      <footer className="footer"><span>LAB06_EX</span><span>React 19 · TypeScript · Firebase</span></footer>
      <SignInDialog open={authOpen} onClose={() => setAuthOpen(false)} />
    </main>
  );
}
