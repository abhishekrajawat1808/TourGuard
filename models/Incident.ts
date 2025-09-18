import { Schema, model, models } from 'mongoose';

const IncidentSchema = new Schema({
  type: { type: String, enum: ['SOS','Fence','Crowd'], index: true },
  status: { type: String, enum: ['NEW','ASSIGNED','DISPATCHING','RESOLVED'], default: 'NEW' },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  lat: Number,
  lng: Number,
  priority: { type: Number, default: 2 },
  ts: { type: Date, default: Date.now },
  zone: String,
  summary: String
}, { timestamps: true });

export const Incident = models.Incident || model('Incident', IncidentSchema);
