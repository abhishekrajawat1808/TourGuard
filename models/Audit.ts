import { Schema, model, models } from 'mongoose';

const AuditSchema = new Schema({
  who: String,
  what: String,
  when: { type: Date, default: Date.now },
  where: String,
  meta: Schema.Types.Mixed
}, { timestamps: true });

export const Audit = models.Audit || model('Audit', AuditSchema);
