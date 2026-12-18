import mongoose, { Schema, Types } from 'mongoose';

export interface PostRecord {
  _id: Types.ObjectId;
  author: { uid: string; name: string; avatarUrl: string | null };
  caption: string;
  mediaUrl: string | null;
  mediaKey: string | null;
  mediaType: string | null;
  mediaSize: number | null;
  likeCount: number;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const postSchema = new Schema<PostRecord>({
  author: {
    uid: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    avatarUrl: { type: String, default: null },
  },
  caption: { type: String, required: true, trim: true, maxlength: 2_000 },
  mediaUrl: { type: String, default: null },
  mediaKey: { type: String, default: null },
  mediaType: { type: String, default: null },
  mediaSize: { type: Number, default: null },
  likeCount: { type: Number, required: true, default: 0, min: 0 },
  verified: { type: Boolean, required: true, default: false },
}, {
  timestamps: true,
  strict: 'throw',
  versionKey: false,
});

postSchema.index({ createdAt: -1, _id: -1 });

export const PostModel = mongoose.models.Post as mongoose.Model<PostRecord> | undefined
  ?? mongoose.model<PostRecord>('Post', postSchema);
