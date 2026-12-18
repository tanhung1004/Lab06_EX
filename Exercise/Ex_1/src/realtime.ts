import Pusher from 'pusher';
import type { FeedDelta, Post } from '@lab6/contracts';
import { env, pusherConfigured } from './config.js';

const pusher = pusherConfigured
  ? new Pusher({
      appId: env.PUSHER_APP_ID!,
      key: env.PUSHER_KEY!,
      secret: env.PUSHER_SECRET!,
      cluster: env.PUSHER_CLUSTER!,
      useTLS: true,
    })
  : null;

export async function publishPostDelta(delta: FeedDelta): Promise<void> {
  if (!pusher) return;
  try {
    await pusher.trigger('posts', 'post-delta', delta as { type: string; post?: Post; _id?: string });
  } catch {
    process.stderr.write('Pusher publish failed; the post is saved and the feed can refresh later.\n');
  }
}
