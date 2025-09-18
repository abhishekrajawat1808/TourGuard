import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ts: Date.now() - 1000 * 60 * 7 });
}


