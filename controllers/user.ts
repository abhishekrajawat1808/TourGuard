import { z } from 'zod';
import { verifyAuth } from '@/lib/middleware/auth';
import { connectDB } from '@/lib/db';
import { User } from '@/models/User';

export async function me(req: Request) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  await connectDB();
  const user = await User.findById(auth.userId).lean();
  if (!user) throw new Error('Not found');
  return { id: user._id, name: user.name, email: user.email, phone: user.phone, passport: user.passport, bloodGroup: user.bloodGroup, emergencyContacts: user.emergencyContacts, verified: user.verified };
}

const updateSchema = z.object({ phone: z.string().optional(), allergies: z.string().optional(), emergencyContacts: z.array(z.object({ name: z.string(), phone: z.string() })).max(3).optional() });
export async function update(req: Request) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  const body = await req.json();
  const data = updateSchema.parse(body);
  await connectDB();
  const user = await User.findByIdAndUpdate(auth.userId, data, { new: true }).lean();
  return { ok: true, user };
}

export async function publicId(userId: string) {
  await connectDB();
  const user = await User.findById(userId).lean();
  if (!user) throw new Error('Not found');
  return { id: user._id, name: user.name || '', phone: user.phone || '' };
}


