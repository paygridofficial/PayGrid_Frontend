import { baseApi } from "./baseApi";
import {
  toConfirmDeliveryResult,
  toDisputeResult,
  toTrackedOrder,
} from "@/mappers/order";
import type { ApiMessageResponse } from "@/types/auth";
import type {
  ConfirmDeliveryApiResponse,
  ConfirmDeliveryInput,
  ConfirmDeliveryResult,
  CreateDisputeInput,
  CreateDisputeResult,
  DisputeApiResponse,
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

    // Public route. multipart/form-data, so the browser sets the Content-Type
    // (with its boundary) itself: do not set it by hand.
    // Safe to repeat: a second submit returns the existing dispute.
    createDispute: build.mutation<CreateDisputeResult, CreateDisputeInput>({
      query: ({ photos, ...fields }) => {
        const body = new FormData();
        body.append("reference", fields.reference);
        body.append("email", fields.email);
        body.append("phone", fields.phone);
        body.append("reason", fields.reason);
        body.append("description", fields.description);
        photos.forEach((photo) => body.append("photos", photo));
        return { url: "/disputes", method: "POST", body };
      },
      transformResponse: (res: DisputeApiResponse) => toDisputeResult(res),
    }),

    // Public route. Irreversible: moves the payment to the vendor.
    // 5 wrong codes on one order block further tries for 1 hour.
    confirmDelivery: build.mutation<ConfirmDeliveryResult, ConfirmDeliveryInput>({
      query: (body) => ({ url: "/delivery/confirm", method: "POST", body }),
      transformResponse: (res: ConfirmDeliveryApiResponse) =>
        toConfirmDeliveryResult(res),
    }),
  }),
});

export const {
  useRequestTrackingCodeMutation,
  useVerifyTrackedOrderMutation,
  useCreateDisputeMutation,
  useConfirmDeliveryMutation,
} = ordersApi;