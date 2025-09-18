import { NextResponse } from "next/server";
import { update } from "@/controllers/user";

export async function PUT(req: Request) {
  try { return NextResponse.json(await update(req)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); }
}


