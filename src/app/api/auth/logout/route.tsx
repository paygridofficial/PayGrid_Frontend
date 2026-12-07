import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const REFRESH_COOKIE = "refreshToken";

export async function POST() {
  (await cookies()).delete(REFRESH_COOKIE);
  return NextResponse.json({ success: true });
}
