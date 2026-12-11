import { mockTrackedOrder, rememberTrackingId } from "./trackedOrder";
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

  "POST /auth/forget": () => ({
    status: true,
    message: "A verification code has been sent to your email.",
  }),

  "POST /auth/verify": (req) => {
    const body = req.body as { otp?: string } | undefined;
    if (body?.otp !== "123456") {
      throw { status: 400, data: { message: "Invalid or expired code." } };
    }
    return { status: true, message: "Email verified successfully." };
  },

  "POST /auth/resend-otp": () => ({
    status: true,
    message: "A new code has been sent to your email.",
  }),

  "POST /auth/reset": () => ({
    status: true,
    message: "Password reset successful.",
  }),

  "POST /transactions/track": (req) => {
    const body = req.body as { trackingId?: string } | undefined;
    if (body?.trackingId) rememberTrackingId(body.trackingId);
    return {
      status: true,
      message: "A verification code has been sent to the email used for this purchase.",
    };
  },

  "POST /transactions/verify": (req) => {
    const body = req.body as { otp?: string } | undefined;
    if (body?.otp !== "123456") {
      throw { status: 400, data: { message: "Invalid or expired code." } };
    }
    return mockTrackedOrder();
  },

  "POST /disputes": (req) => {
    const body = req.body as FormData;
    const now = new Date();
    const respondBy = new Date(now.getTime() + 48 * 60 * 60 * 1000);
    return {
      status: true,
      message:
        "Dispute raised successfully. We have emailed you and the vendor.",
      data: {
        id: "6c2f4a10cdd2556aeb7381a9",
        reference: String(body.get("reference") ?? ""),
        status: "awaiting_vendor",
        reason: String(body.get("reason") ?? "other"),
        description: String(body.get("description") ?? ""),
        evidence: [],
        respondBy: respondBy.toISOString(),
        createdAt: now.toISOString(),
      },
    };
  },

  "POST /delivery/confirm": (req) => {
    const body = req.body as { reference?: string; delivery_code?: string };
    if (body?.delivery_code !== "086141") {
      throw { status: 400, data: { message: "Invalid delivery code." } };
    }
    return {
      status: true,
      message: "Delivery confirmed. Payment has been released to the vendor.",
      data: {
        reference: body.reference ?? "",
        transactionStatus: "released",
        amount: 85500,
      },
    };
  },

  "PATCH /auth/password": (req) => {
    const body = req.body as { currentPassword?: string } | undefined;
    if (body?.currentPassword === "wrongpass") {
      throw { status: 400, data: { message: "Current password is incorrect." } };
    }
    return { status: true, message: "Password changed successfully." };
  },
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

  try {
    return { data: handler(request) };
  } catch (e) {
    return { error: e as FetchBaseQueryError };
  }
}