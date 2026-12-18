import type { FeedDelta, Post } from './post';

export interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  pendingDeltas: FeedDelta[];
}

export type FeedAction =
  | { type: 'load-started' }
  | { type: 'load-succeeded'; posts: Post[] }
  | { type: 'load-failed'; message: string }
  | { type: 'delta'; delta: FeedDelta };

export const initialFeedState: FeedState = {
  posts: [],
  loading: true,
  error: null,
  pendingDeltas: [],
};

function sorted(posts: Post[]): Post[] {
  return [...posts].sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt));
}

function mergeDelta(posts: Post[], delta: FeedDelta): Post[] {
  if (delta.type === 'deleted') return posts.filter((post) => post._id !== delta._id);

  const existingIndex = posts.findIndex((post) => post._id === delta.post._id);
  if (existingIndex === -1) return sorted([delta.post, ...posts]);

  const next = [...posts];
  next[existingIndex] = delta.post;
  return sorted(next);
}

export function feedReducer(state: FeedState, action: FeedAction): FeedState {
  switch (action.type) {
    case 'load-started':
      return { ...state, loading: true, error: null };
    case 'load-succeeded': {
      const posts = state.pendingDeltas.reduce(mergeDelta, action.posts);
      return { posts: sorted(posts), loading: false, error: null, pendingDeltas: [] };
    }
    case 'load-failed':
      return { ...state, loading: false, error: action.message };
    case 'delta':
      return state.loading
        ? { ...state, pendingDeltas: [...state.pendingDeltas, action.delta] }
        : { ...state, posts: mergeDelta(state.posts, action.delta) };
  }
}
