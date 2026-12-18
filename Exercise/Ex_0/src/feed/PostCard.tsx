import { useState } from 'react';
import type { Post } from './post';

function timeLabel(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Vừa cập nhật';
  return new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [verified, setVerified] = useState(post.verified);
  const [shareMessage, setShareMessage] = useState('');

  async function sharePost() {
    setShareMessage('');
    const url = `${window.location.origin}/#post-${encodeURIComponent(post._id)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Social Evidence Feed', text: post.caption, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setShareMessage('Đã sao chép liên kết bài đăng.');
      } else {
        setShareMessage('Trình duyệt không hỗ trợ chia sẻ liên kết.');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareMessage('Không thể chia sẻ bài đăng lúc này.');
    }
  }

  return (
    <article className="post-card" id={`post-${post._id}`} aria-labelledby={`post-title-${post._id}`}>
      <header className="post-header">
        <span className="post-avatar" aria-hidden="true">{post.author.name.slice(0, 1).toUpperCase()}</span>
        <div className="post-byline">
          <h3 id={`post-title-${post._id}`}>{post.author.name}</h3>
          <time dateTime={post.createdAt}>{timeLabel(post.createdAt)}</time>
        </div>
        <span className="post-more" aria-hidden="true">•••</span>
      </header>
      <p className="post-caption">{post.caption}</p>
      {post.mediaUrl && (
        <img className="post-media" src={post.mediaUrl} alt={`Bằng chứng do ${post.author.name} chia sẻ`} loading="lazy" />
      )}
      <div className="post-metrics" aria-label="Thống kê bài đăng">
        <span>{post.likeCount + Number(liked)} lượt thích</span>
        <span>{verified ? 'Đã được cộng đồng xác minh' : 'Chưa xác minh'}</span>
      </div>
      <div className="post-actions">
        <button
          type="button"
          className={`post-action${liked ? ' is-active' : ''}`}
          aria-label={`${liked ? 'Bỏ thích' : 'Thích'} bài viết của ${post.author.name}`}
          aria-pressed={liked}
          onClick={() => setLiked((value) => !value)}
        >
          <span aria-hidden="true">♡</span> Thích
        </button>
        <button
          type="button"
          className={`post-action${verified ? ' is-active' : ''}`}
          aria-label={`${verified ? 'Bỏ xác minh' : 'Xác minh'} bài viết của ${post.author.name}`}
          aria-pressed={verified}
          onClick={() => setVerified((value) => !value)}
        >
          <span aria-hidden="true">✓</span> Xác minh
        </button>
        <button type="button" className="post-action" onClick={() => void sharePost()}>
          <span aria-hidden="true">↗</span> Chia sẻ
        </button>
      </div>
      {shareMessage && <p className="post-feedback" role="status">{shareMessage}</p>}
    </article>
  );
}
