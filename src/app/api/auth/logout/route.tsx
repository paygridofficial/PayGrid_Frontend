import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const REFRESH_COOKIE = "refreshToken"; // same name as in the refresh handler

export async function POST() {
  (await cookies()).delete(REFRESH_COOKIE);
  return NextResponse.json({ success: true });
}
