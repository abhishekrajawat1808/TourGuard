import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { Incident } from '@/models/Incident';
import { verifyAuth } from '@/lib/middleware/auth';

const sosSchema = z.object({ userId: z.string(), location: z.object({ lat: z.number(), lng: z.number() }), timestamp: z.number() });
export async function triggerSOS(body: unknown) {
  const { userId, location, timestamp } = sosSchema.parse(body);
  await connectDB();
  const inc = await Incident.create({ type: 'SOS', status: 'NEW', userId, lat: location.lat, lng: location.lng, priority: 1, ts: new Date(timestamp), summary: 'User SOS' });
  return { id: inc._id };
}

export async function listIncidents(req: Request) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  await connectDB();
  const items = await Incident.find().sort({ ts: -1 }).limit(100).lean();
  return items;
}

export async function resolveIncident(req: Request, id: string) {
  const auth = verifyAuth(req);
  if (!auth) throw new Error('Unauthorized');
  await connectDB();
  await Incident.findByIdAndUpdate(id, { status: 'RESOLVED' });
  return { ok: true };
}


