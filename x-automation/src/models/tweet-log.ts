import mongoose, { Document, Schema } from 'mongoose';

export interface ITweetLog extends Document {
  text: string;
  tweetId?: string;
  status: 'pending' | 'posted' | 'failed' | 'generated-only';
  prompt?: string;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TweetLogSchema = new Schema<ITweetLog>({
  text: { type: String, required: true },
  tweetId: { type: String },
  status: { 
    type: String, 
    enum: ['pending', 'posted', 'failed', 'generated-only'],
    default: 'pending'
  },
  prompt: { type: String },
  error: { type: String },
}, {
  timestamps: true
});

export const TweetLog = mongoose.model<ITweetLog>('TweetLog', TweetLogSchema);