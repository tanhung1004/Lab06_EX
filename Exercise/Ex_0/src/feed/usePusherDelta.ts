import { useEffect } from 'react';
import type Pusher from 'pusher-js';
import { pusherConfig } from '../env';
import { FeedDeltaSchema, type FeedDelta } from './post';

const channelName = 'posts';
const eventName = 'post-delta';

export function usePusherDelta(onDelta: (delta: FeedDelta) => void) {
  useEffect(() => {
    const config = pusherConfig;
    if (!config) return;

    let disposed = false;
    let pusher: Pusher | null = null;
    let channel: ReturnType<Pusher['subscribe']> | null = null;
    const handleDelta = (payload: unknown) => {
      const parsed = FeedDeltaSchema.safeParse(payload);
      if (parsed.success) onDelta(parsed.data);
    };

    void import('pusher-js').then(({ default: PusherClient }) => {
      if (disposed) return;
      pusher = new PusherClient(config.key, { cluster: config.cluster });
      channel = pusher.subscribe(channelName);
      channel.bind(eventName, handleDelta);
    });

    return () => {
      disposed = true;
      if (channel) {
        channel.unbind(eventName, handleDelta);
        channel.unbind_all();
      }
      if (pusher) {
        pusher.unsubscribe(channelName);
        pusher.disconnect();
      }
    };
  }, [onDelta]);
}
