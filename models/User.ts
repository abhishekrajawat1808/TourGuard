import { Schema, model, models } from 'mongoose';

const EmergencySchema = new Schema({ name: String, phone: String }, { _id: false });

const UserSchema = new Schema({
  email: { type: String, unique: true, index: true },
  passwordHash: String,
  role: { type: String, enum: ['user','admin'], default: 'user' },
  name: String,
  phone: String,
  passport: String,
  bloodGroup: String,
  allergies: String,
  emergencyContacts: [EmergencySchema],
  verified: { type: Boolean, default: false },
}, { timestamps: true });

export const User = models.User || model('User', UserSchema);
