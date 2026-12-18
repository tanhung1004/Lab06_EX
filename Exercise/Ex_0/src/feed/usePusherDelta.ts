import { useEffect } from 'react';
import Pusher from 'pusher-js';
import { pusherConfig } from '../env';
import { FeedDeltaSchema, type FeedDelta } from './post';

const channelName = 'posts';
const eventName = 'post-delta';

export function usePusherDelta(onDelta: (delta: FeedDelta) => void) {
  useEffect(() => {
    if (!pusherConfig) return;

    const pusher = new Pusher(pusherConfig.key, { cluster: pusherConfig.cluster });
    const channel = pusher.subscribe(channelName);
    const handleDelta = (payload: unknown) => {
      const parsed = FeedDeltaSchema.safeParse(payload);
      if (parsed.success) onDelta(parsed.data);
    };

    channel.bind(eventName, handleDelta);

    return () => {
      channel.unbind(eventName, handleDelta);
      channel.unbind_all();
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [onDelta]);
}
