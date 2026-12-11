import { env } from "@/config/env";
import { resolveMock } from "@/mocks/resolveMock";
import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";
import { refreshSession } from "./refreshSession";
import { clearSession, setCredientials } from "../slices/sessionSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.apiBaseUrl,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).session.accessToken;
    if (token) headers.set("authorization", `Bearer ${token}`);
    return headers;
  },
});

const PUBLIC_AUTH_URLS = [
  "/auth/login",
  "/auth/register",
  "/auth/forget",
  "/auth/verify",
  "/auth/resend-otp",
  "/auth/reset",
  "/auth/refresh",
  "/transactions/links/pay",
  "/transactions/track",
  "/transactions/verify",
  "/disputes",
  "/delivery/confirm",
];

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  if (env.useMocks) return resolveMock(args);

  let result = await rawBaseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  const isPublicAuthCall = PUBLIC_AUTH_URLS.some((path) =>
    url.startsWith(path),
  );

  if (result.error?.status === 401 && !isPublicAuthCall) {
    const refreshed = await refreshSession();

    if (refreshed) {
      api.dispatch(setCredientials(refreshed));
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearSession());
    }
  }

  return result;
};