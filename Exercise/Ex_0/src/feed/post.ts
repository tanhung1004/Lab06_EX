import { z } from 'zod';

export const PostSchema = z.object({
  _id: z.string().min(1),
  author: z.object({
    uid: z.string().min(1),
    name: z.string().min(1),
    avatarUrl: z.url().nullable().optional(),
  }),
  caption: z.string().min(1).max(2_000),
  mediaUrl: z.url().nullable().optional(),
  mediaType: z.string().optional(),
  createdAt: z.string().min(1),
  likeCount: z.number().int().nonnegative().default(0),
  verified: z.boolean().default(false),
});

export const PostListSchema = z.array(PostSchema);

export const FeedDeltaSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('inserted'), post: PostSchema }),
  z.object({ type: z.literal('updated'), post: PostSchema }),
  z.object({ type: z.literal('deleted'), _id: z.string().min(1) }),
]);

export type Post = z.infer<typeof PostSchema>;
export type FeedDelta = z.infer<typeof FeedDeltaSchema>;
