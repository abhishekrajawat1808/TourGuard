import { NextResponse } from "next/server";
import { register } from "@/controllers/auth";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    if (!rateLimit(`reg:${req.headers.get('x-forwarded-for') || 'ip'}`, 5, 60000)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    const body = await req.json();
    const data = await register(body);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error' }, { status: 400 });
  }
}


