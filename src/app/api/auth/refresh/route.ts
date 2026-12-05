import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const REFRESH_COOKIE = "refreshToken"; // use the real cookie name

export async function GET() {
  console.log("refresh handler hit");
  const target = process.env.API_PROXY_TARGET;
  if (!target) {
    return NextResponse.json(
      { message: "API_PROXY_TARGET is not set" },
      { status: 500 },
    );
  }

  const refreshToken = (await cookies()).get(REFRESH_COOKIE)?.value;
  if (!refreshToken) {
    return NextResponse.json({ message: "No refresh token" }, { status: 401 });
  }

  const upstream = await fetch(`${target}/auth/refresh`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
      Cookie: `${REFRESH_COOKIE}=${refreshToken}`,
    },
    cache: "no-store",
  });

  const res = new NextResponse(await upstream.text(), {
    status: upstream.status,
    headers: {
      "content-type":
        upstream.headers.get("content-type") ?? "application/json",
    },
  });

  // If his endpoint rotates the token with Set-Cookie, pass it to the browser.
  upstream.headers
    .getSetCookie()
    .forEach((cookie) => res.headers.append("set-cookie", cookie));

  return res;
}
