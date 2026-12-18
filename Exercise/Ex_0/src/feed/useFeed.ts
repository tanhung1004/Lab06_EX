import { useCallback, useEffect, useReducer } from 'react';
import { fetchPosts } from '../api/client';
import { feedReducer, initialFeedState } from './feedReducer';
import type { FeedDelta, Post } from './post';
import { usePusherDelta } from './usePusherDelta';

export function useFeed() {
  const [state, dispatch] = useReducer(feedReducer, initialFeedState);
  const handleDelta = useCallback((delta: FeedDelta) => {
    dispatch({ type: 'delta', delta });
  }, []);

  usePusherDelta(handleDelta);

  const reload = useCallback((signal?: AbortSignal) => {
    dispatch({ type: 'load-started' });
    return fetchPosts(signal).then(
      (posts) => dispatch({ type: 'load-succeeded', posts }),
      (error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const message = error instanceof Error ? error.message : 'Unable to load the feed.';
        dispatch({ type: 'load-failed', message });
      },
    );
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void reload(controller.signal);
    return () => controller.abort();
  }, [reload]);

  const insertPost = useCallback((post: Post) => {
    dispatch({ type: 'delta', delta: { type: 'inserted', post } });
  }, []);

  return { ...state, reload, insertPost };
}
