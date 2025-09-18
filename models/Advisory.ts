import { Schema, model, models } from 'mongoose';

const AdvisorySchema = new Schema({
  title: String,
  message: String,
  audience: String,
  ttl: Number,
  expiresAt: { type: Date, index: { expires: 0 } },
  lang: String
}, { timestamps: true });

export const Advisory = models.Advisory || model('Advisory', AdvisorySchema);
