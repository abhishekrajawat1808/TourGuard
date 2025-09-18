import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { HelpService } from "@/models/HelpService";
export async function GET() {
  await connectDB();
  const count = await HelpService.countDocuments();
  if (count === 0) {
    await HelpService.create([
      { type: 'Police', name: 'Police Helpdesk', phone: '+91112', lat: 18.52, lng: 73.86 },
      { type: 'Hospital', name: 'City Hospital', phone: '+91222', lat: 18.51, lng: 73.87 }
    ]);
  }
  const items = await HelpService.find().lean();
  return NextResponse.json(items);
}


