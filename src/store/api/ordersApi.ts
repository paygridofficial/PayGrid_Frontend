import { baseApi } from "./baseApi";
import { toTrackedOrder } from "@/mappers/order";
import type { ApiMessageResponse } from "@/types/auth";
import type {
  TrackedOrder,
  TrackedOrderApiResponse,
  TrackOrderInput,
  VerifyTrackedOrderInput,
} from "@/types/order";

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Step 1: emails a one-time code (valid 10 minutes) to the email used at payment.
    requestTrackingCode: build.mutation<{ message: string }, TrackOrderInput>({
      query: (body) => ({ url: "/transactions/track", method: "POST", body }),
      transformResponse: (res: ApiMessageResponse) => ({ message: res.message }),
    }),

    // Step 2: returns the order. The code is used up once it succeeds.
    verifyTrackedOrder: build.mutation<TrackedOrder, VerifyTrackedOrderInput>({
      query: (body) => ({ url: "/transactions/verify", method: "POST", body }),
      transformResponse: (res: TrackedOrderApiResponse) => toTrackedOrder(res),
    }),
  }),
});

export const { useRequestTrackingCodeMutation, useVerifyTrackedOrderMutation } =
  ordersApi;