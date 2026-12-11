import { baseApi } from "./baseApi";
import type { Dispute, ReplyToDisputeInput } from "@/types/dispute";

export const disputesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getDisputes: build.query<Dispute[], void>({
      query: () => "/disputes",
      transformResponse: (res: { data: Dispute[] }) => res.data,
      providesTags: ["Dispute"],
    }),

    getDispute: build.query<Dispute, string>({
      query: (id) => `/disputes/${encodeURIComponent(id)}`,
      transformResponse: (res: { data: Dispute }) => res.data,
      providesTags: ["Dispute"],
    }),

    replyToDispute: build.mutation<unknown, ReplyToDisputeInput>({
      query: ({ id, message, evidence }) => {
        const body = new FormData();
        body.append("message", message);
        evidence.forEach((file) => body.append("evidence", file));
        return {
          url: `/disputes/${encodeURIComponent(id)}/reply`,
          method: "POST",
          body,
        };
      },
      invalidatesTags: ["Dispute", "Order", "Payout"],
    }),
  }),
});

export const {
  useGetDisputesQuery,
  useGetDisputeQuery,
  useReplyToDisputeMutation,
} = disputesApi;
