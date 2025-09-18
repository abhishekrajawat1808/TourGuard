import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { userid: string } }) {
  const { userid } = params;
  // Mock public profile for QR scan
  const data = { id: userid, name: "Aarav Mehta", phone: "+91-90000-11111" };
  return NextResponse.json(data, { headers: { "Cache-Control": "public, max-age=60" } });
}


