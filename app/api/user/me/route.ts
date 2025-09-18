import { NextResponse } from "next/server";
import { me } from "@/controllers/user";

export async function GET(req: Request) {
  try { return NextResponse.json(await me(req)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 401 }); }
}


