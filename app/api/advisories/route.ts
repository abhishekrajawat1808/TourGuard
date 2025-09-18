import { NextResponse } from "next/server";
import { createAdvisory, listAdvisories } from "@/controllers/advisories";

export async function GET() { try { return NextResponse.json(await listAdvisories()); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); } }
export async function POST(req: Request) { try { return NextResponse.json(await createAdvisory(req)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); } }


