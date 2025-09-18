import { NextResponse } from "next/server";
import { login } from "@/controllers/auth";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    if (!rateLimit(`login:${req.headers.get('x-forwarded-for') || 'ip'}`, 10, 60000)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    const body = await req.json();
    const data = await login(body);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error' }, { status: 400 });
  }
}


