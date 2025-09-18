import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/middleware/auth';
import { User } from '@/models/User';
import { connectDB } from '@/lib/db';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
  passport: z.string().min(3),
  bloodGroup: z.string().optional(),
  emergencyContacts: z.array(z.object({ name: z.string(), phone: z.string() })).max(3).optional()
});

export async function register(body: unknown) {
  const data = registerSchema.parse(body);
  await connectDB();
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new Error('Email already registered');
  const hash = await bcrypt.hash(data.password, 10);
  const user = await User.create({ email: data.email, passwordHash: hash, passport: data.passport, bloodGroup: data.bloodGroup, emergencyContacts: data.emergencyContacts || [], verified: false });
  const token = signToken({ userId: user._id.toString(), role: 'user' });
  return { token, user: { id: user._id.toString(), email: user.email, role: 'user' } };
}

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(4) });

export async function login(body: unknown) {
  const { email, password } = loginSchema.parse(body);
  await connectDB();
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error('Invalid credentials');
  const token = signToken({ userId: user._id.toString(), role: user.role || 'user' });
  return { token, user: { id: user._id.toString(), email: user.email, role: (user.role || 'user') } };
}
