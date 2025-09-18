import { NextResponse } from "next/server";
import { listIncidents } from "@/controllers/incidents";

export async function GET(req: Request) {
  try { return NextResponse.json(await listIncidents(req)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 401 }); }
}


