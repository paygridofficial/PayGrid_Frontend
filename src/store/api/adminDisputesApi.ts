import { baseApi } from "./baseApi";
import type {
  AdminDispute,
  AdminDisputesQuery,
  AdminDisputesResult,
  PageMeta,
  RawAdminDispute,
  ResolveDisputeInput,
} from "@/types/adminDispute";

/** The API sends no top-level `reference`, so use the order's. */
function normalizeDispute(raw: RawAdminDispute): AdminDispute {
  return {
    ...raw,
    id: raw.id ?? raw._id ?? "",
    reference: raw.reference ?? raw.order?.reference ?? "",
    evidence: raw.evidence ?? [],
    events: raw.events ?? [],
  };
}

const EMPTY_META: PageMeta = { page: 1, limit: 20, total: 0, totalPages: 1 };

export const adminDisputesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminDisputes: build.query<AdminDisputesResult, AdminDisputesQuery>({
      query: ({
        page = 1,
        limit = 20,
        status,
        sortBy = "createdAt",
        order = "desc",
      }) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          sortBy,
          order,
        });
        if (status && status !== "all") params.set("status", status);
        return `/admin/disputes?${params.toString()}`;
      },
      transformResponse: (res: {
        data?: RawAdminDispute[];
        meta?: PageMeta;
      }): AdminDisputesResult => ({
        items: (res.data ?? []).map(normalizeDispute),
        meta: res.meta ?? EMPTY_META,
      }),
      providesTags: (result) => [
        { type: "Dispute", id: "LIST" },
        ...(result?.items ?? []).map((d) => ({
          type: "Dispute" as const,
          id: d.id,
        })),
      ],
    }),

    getAdminDispute: build.query<AdminDispute, string>({
      query: (id) => `/admin/disputes/${encodeURIComponent(id)}`,
      transformResponse: (res: { data: RawAdminDispute }) =>
        normalizeDispute(res.data),
      providesTags: (_result, _error, id) => [{ type: "Dispute", id }],
    }),

    // PayGrid's decision is final. Both the buyer and the vendor are emailed.
    resolveDispute: build.mutation<{ message: string }, ResolveDisputeInput>({
      query: ({ id, outcome, refundAmount, reason }) => ({
        url: `/admin/disputes/${encodeURIComponent(id)}/resolve`,
        method: "PATCH",
        body: {
          outcome,
          reason,
          ...(outcome === "split" ? { refundAmount } : {}),
        },
      }),
      transformResponse: (res: { message?: string }) => ({
        message: res.message ?? "Dispute resolved.",
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Dispute", id },
        { type: "Dispute", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAdminDisputesQuery,
  useGetAdminDisputeQuery,
  useResolveDisputeMutation,
} = adminDisputesApi;