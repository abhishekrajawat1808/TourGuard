import { NextResponse } from "next/server";
import { createUnit, listUnits } from "@/controllers/units";

export async function GET() { try { return NextResponse.json(await listUnits()); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); } }
export async function POST(req: Request) { try { return NextResponse.json(await createUnit(req)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); } }


