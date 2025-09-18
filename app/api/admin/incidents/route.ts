import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Incident } from "@/models/Incident";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const u = getUserFromRequest(req);
    if (u.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    await connectDB();
    const items = await Incident.find().sort({ ts: -1 }).limit(100).lean();
    return NextResponse.json(items);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error' }, { status: 400 });
  }
}


