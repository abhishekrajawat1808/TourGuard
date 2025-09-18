import { NextResponse } from "next/server";

export async function GET() {
  // Mocked profile
  const data = {
    id: "P-1",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    phone: "+91-90000-11111",
    passport: "X12345678",
    bloodGroup: "B+",
    allergies: "Peanuts",
    emergencyContacts: [
      { name: "Parent", phone: "+91-90000-22222" },
      { name: "Friend", phone: "+91-90000-33333" }
    ],
    verified: true,
    lastCheckin: Date.now() - 1000 * 60 * 12
  };
  return NextResponse.json(data);
}


