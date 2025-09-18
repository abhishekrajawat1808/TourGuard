import { NextResponse } from "next/server";
import { triggerSOS } from "@/controllers/incidents";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    if (!rateLimit(`sos:${req.headers.get('x-forwarded-for') || 'ip'}`, 3, 60000)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    const body = await req.json();
    return NextResponse.json(await triggerSOS(body));
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}


