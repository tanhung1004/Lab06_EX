import type { Post } from './post';

interface StoriesStripProps {
  posts: Post[];
  currentUserName?: string | null;
}

export function StoriesStrip({ posts, currentUserName }: StoriesStripProps) {
  const authors = Array.from(new Map(posts.map((post) => [post.author.uid, post.author])).values());

  return (
    <section className="stories-section" aria-labelledby="stories-title">
      <div className="stories-heading">
        <h3 id="stories-title">Stories của cộng đồng</h3>
        <span>{authors.length} người chia sẻ</span>
      </div>
      <ul className="stories-list">
        <li>
          <span className="story-avatar story-add" aria-hidden="true">+</span>
          <span className="story-name">{currentUserName ? 'Bạn' : 'Câu chuyện mới'}</span>
        </li>
        {authors.map((author) => (
          <li key={author.uid}>
            <span className="story-avatar" aria-hidden="true">{author.name.slice(0, 1).toUpperCase()}</span>
            <span className="story-name">{author.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
