import { Schema, model, models } from 'mongoose';

const HelpSchema = new Schema({
  type: { type: String, enum: ['Police','Hospital','Consulate','TouristInfo','EmergencyVan'] },
  name: String,
  phone: String,
  lat: Number,
  lng: Number
}, { timestamps: true });

export const HelpService = models.HelpService || model('HelpService', HelpSchema);


