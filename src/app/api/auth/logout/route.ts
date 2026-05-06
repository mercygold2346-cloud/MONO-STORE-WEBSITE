import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Logout successful. Remove token client-side." });
}
