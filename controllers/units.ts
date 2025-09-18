import { z } from 'zod';
import { Unit } from '@/models/Unit';
import { connectDB } from '@/lib/db';
import { verifyAuth } from '@/lib/middleware/auth';

const createSchema = z.object({ name: z.string(), status: z.enum(['Available','Busy','Offline']).default('Available'), lat: z.number().optional(), lng: z.number().optional() });
export async function createUnit(req: Request) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  const body = await req.json();
  const data = createSchema.parse(body);
  await connectDB();
  const u = await Unit.create({ ...data, utilization: 0 });
  return u;
}

export async function listUnits() {
  await connectDB();
  const items = await Unit.find().sort({ createdAt: -1 }).lean();
  return items;
}


