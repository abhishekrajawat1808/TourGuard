import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ db: "ok" });
  } catch (e: any) {
    return NextResponse.json({ db: "error", message: e?.message || "DB error" }, { status: 500 });
  }
}


