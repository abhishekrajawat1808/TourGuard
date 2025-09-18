import { NextResponse } from "next/server";
import { publicId } from "@/controllers/user";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try { return NextResponse.json(await publicId(params.id)); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 404 }); }
}


