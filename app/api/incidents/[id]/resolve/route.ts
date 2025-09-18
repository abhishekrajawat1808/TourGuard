import { NextResponse } from "next/server";
import { resolveIncident } from "@/controllers/incidents";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try { return NextResponse.json(await resolveIncident(req, params.id)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); }
}


