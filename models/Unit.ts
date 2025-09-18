import { Schema, model, models } from 'mongoose';

const UnitSchema = new Schema({
  name: String,
  status: { type: String, enum: ['Available','Busy','Offline'], default: 'Available' },
  lat: Number,
  lng: Number,
  utilization: { type: Number, default: 0 }
}, { timestamps: true });

export const Unit = models.Unit || model('Unit', UnitSchema);
