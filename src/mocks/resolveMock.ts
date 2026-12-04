import type {
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

type MockHandler = (request: FetchArgs) => unknown;

const handlers: Record<string, MockHandler> = {
  "POST /auth/login": () => ({
  status: true,
  message: "Login successful.",
  accessToken: "mock-token",
  data: {
    id: "mock_1",
    name: "Acme Ltd",
    email: "dera@example.com",
    phone_number: "+2348012345678",
    isVerified: true,
    isActivated: false,
    role: "business",
  },
}),

"POST /auth/register": () => ({
  status: true,
  message: "Registration successful. Check your email to verify your account.",
}),
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function resolveMock(
  args: string | FetchArgs
): Promise<{ data: unknown } | { error: FetchBaseQueryError }> {
  const request: FetchArgs = typeof args === "string" ? { url: args } : args;
  const key = `${(request.method ?? "GET").toUpperCase()} ${request.url}`;

  await wait(400); 

  const handler = handlers[key];
  if (!handler) {
    return { error: { status: 404, data: { message: `No mock for ${key}` } } };
  }
  return { data: handler(request) };
}