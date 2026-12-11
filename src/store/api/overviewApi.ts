import { baseApi } from "./baseApi";
import type { OverviewResponse } from "@/types/overview";

export const overviewApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOverview: build.query<OverviewResponse, void>({
      query: () => "/overview",
      providesTags: ["Order", "Payout"],
    }),
  }),
});

export const { useGetOverviewQuery } = overviewApi;
