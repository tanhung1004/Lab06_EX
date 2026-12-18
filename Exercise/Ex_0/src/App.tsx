import { useState } from 'react';
import { SignInDialog } from './auth/SignInDialog';
import { useAuth } from './auth/useAuth';
import { pusherConfig } from './env';
import { PostStream } from './feed/PostStream';
import { StoriesStrip } from './feed/StoriesStrip';
import { useFeed } from './feed/useFeed';
import { EvidenceUploadForm } from './upload/EvidenceUploadForm';

export function App() {
  const { user, loading, configured, authClient } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const feed = useFeed();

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
          <div className="hero-card-bottom"><span>Open stories</span><strong>{feed.posts.length} bài đăng trong feed</strong></div>
        </div>
      </section>

      <section className="notice" aria-label="Trạng thái dịch vụ">
        <span className="notice-icon" aria-hidden="true">i</span>
        <p>
          {!configured
            ? 'Thêm cấu hình Firebase trong .env.local để bật đăng nhập.'
            : !pusherConfig
              ? 'Firebase đã sẵn sàng; thêm Pusher env để bật feed realtime.'
              : 'Firebase Authentication và Pusher đã được cấu hình.'}
        </p>
      </section>

      <section className="feed-section" id="feed" aria-labelledby="feed-title">
        <div className="section-heading">
          <div><p className="eyebrow">THE COMMUNITY</p><h2 id="feed-title">Bảng tin cộng đồng</h2></div>
          <span className="feed-count">{feed.posts.length} bài đăng</span>
        </div>
        <div className="feed-layout">
          <div className="feed-main">
            <StoriesStrip posts={feed.posts} currentUserName={user?.displayName} />
            <EvidenceUploadForm onCreated={feed.insertPost} />
            <PostStream posts={feed.posts} loading={feed.loading} error={feed.error} onRetry={() => void feed.reload()} />
          </div>
          <aside className="feed-sidebar" aria-label="Giới thiệu bảng tin">
            <div className="sidebar-card">
              <p className="eyebrow">ABOUT THIS FEED</p>
              <h3>Thông tin có ích bắt đầu từ sự rõ ràng.</h3>
              <p>Chia sẻ nguồn, ngữ cảnh và hình ảnh bạn có quyền đăng. Cộng đồng có thể cùng xem xét từng cập nhật.</p>
              <div className="sidebar-rule"><span>01</span><span>Read with context</span></div>
              <div className="sidebar-rule"><span>02</span><span>Verify before sharing</span></div>
            </div>
            <div className="sidebar-note"><span className="notice-icon" aria-hidden="true">i</span><p>Feed hiển thị dữ liệu do API cung cấp. Delta Pusher cập nhật từng bài, không tải lại toàn bộ danh sách.</p></div>
          </aside>
        </div>
      </section>

      <footer className="footer"><span>LAB06_EX</span><span>React 19 · TypeScript · Firebase</span></footer>
      <SignInDialog open={authOpen} onClose={() => setAuthOpen(false)} />
    </main>
  );
}
