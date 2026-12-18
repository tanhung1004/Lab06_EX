import type { Post } from './post';
import { PostCard } from './PostCard';

interface PostStreamProps {
  posts: Post[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function PostStream({ posts, loading, error, onRetry }: PostStreamProps) {
  if (loading && posts.length === 0) {
    return <div className="stream-message" role="status">Đang tải bài đăng…</div>;
  }

  if (error && posts.length === 0) {
    return (
      <div className="stream-message stream-error" role="alert">
        <p>{error}</p>
        <button className="button button-outline" type="button" onClick={onRetry}>Thử tải lại</button>
      </div>
    );
  }

  if (posts.length === 0) {
    return <div className="stream-message">Chưa có bài đăng. Hãy chia sẻ câu chuyện đầu tiên.</div>;
  }

  return (
    <div className="post-stream" aria-label="Bài đăng mới nhất">
      {error && <p className="inline-warning" role="status">{error}</p>}
      {posts.map((post) => <PostCard key={post._id} post={post} />)}
    </div>
  );
}
