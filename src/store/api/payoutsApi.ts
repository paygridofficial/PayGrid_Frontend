import { baseApi } from "./baseApi";
import { toPayout } from "@/mappers/payout";
import type {
  ApiPayoutResponse,
  ApiPayoutsResponse,
  CreatePayoutInput,
  Payout,
  PayoutsPage,
  PayoutsQuery,
} from "@/types/payout";

export const payoutsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPayouts: build.query<PayoutsPage, PayoutsQuery>({
      query: ({ page = 1, limit = 10, status }) => ({
        url: "/payouts", // CONFIRM
        params: { page, limit, status },
      }),
      transformResponse: (res: ApiPayoutsResponse): PayoutsPage => ({
        payouts: res.data.map(toPayout),
        meta: res.meta,
      }),
      providesTags: ["Payout"],
    }),

    getPayout: build.query<Payout, string>({
      query: (id) => `/payouts/${encodeURIComponent(id)}`,
      transformResponse: (res: ApiPayoutResponse) => toPayout(res.data),
      providesTags: ["Payout"],
    }),

    createPayout: build.mutation<Payout, CreatePayoutInput>({
      query: (body) => ({ url: "/payouts", method: "POST", body }),
      transformResponse: (res: ApiPayoutResponse) => toPayout(res.data),
      invalidatesTags: ["Payout", "Order"],
    }),

    verifyPayout: build.mutation<Payout, string>({
      query: (reference) => ({
        url: "/payouts/verify",
        method: "GET",
        params: { reference },
      }),
      transformResponse: (res: ApiPayoutResponse) => toPayout(res.data),
      invalidatesTags: ["Payout", "Order"],
    }),
  }),
});

export const {
  useGetPayoutsQuery,
  useGetPayoutQuery,
  useCreatePayoutMutation,
  useVerifyPayoutMutation,
} = payoutsApi;
