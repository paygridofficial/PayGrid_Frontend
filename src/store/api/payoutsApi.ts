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

// The query parameters (page, limit, status) and the list and detail response
// shapes come from the backend. CONFIRM THE PATHS in Swagger: they are guesses.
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

    // Takes the payout's id.
    getPayout: build.query<Payout, string>({
      query: (id) => `/payouts/${encodeURIComponent(id)}`, // CONFIRM
      transformResponse: (res: ApiPayoutResponse) => toPayout(res.data),
      providesTags: ["Payout"],
    }),

    // Takes only the amount: the bank account comes from the vendor's verification.
    createPayout: build.mutation<Payout, CreatePayoutInput>({
      query: (body) => ({ url: "/payouts", method: "POST", body }), // CONFIRM
      // CONFIRM: assumes the response has the same shape as get-one.
      transformResponse: (res: ApiPayoutResponse) => toPayout(res.data),
      // Refreshes the balance on the overview as well, if that endpoint provides these tags.
      invalidatesTags: ["Payout", "Order"],
    }),
  }),
});

export const {
  useGetPayoutsQuery,
  useGetPayoutQuery,
  useCreatePayoutMutation,
} = payoutsApi;
