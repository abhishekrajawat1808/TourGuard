import { z } from 'zod';
import { Advisory } from '@/models/Advisory';
import { connectDB } from '@/lib/db';
import { verifyAuth } from '@/lib/middleware/auth';

const advSchema = z.object({ title: z.string(), message: z.string(), audience: z.string(), ttl: z.number().min(60000), lang: z.string().optional() });
export async function createAdvisory(req: Request) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  const body = await req.json();
  const data = advSchema.parse(body);
  await connectDB();
  const expiresAt = new Date(Date.now() + data.ttl);
  const adv = await Advisory.create({ ...data, expiresAt });
  return adv;
}

export async function listAdvisories() {
  await connectDB();
  const now = new Date();
  const items = await Advisory.find({ $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] }).sort({ createdAt: -1 }).limit(50).lean();
  return items;
}


