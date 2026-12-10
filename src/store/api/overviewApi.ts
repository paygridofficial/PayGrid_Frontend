import { baseApi } from "./baseApi";
import type { OverviewData } from "@/types/overview";

export const overviewApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOverview: build.query<OverviewData, void>({
      query: () => "/overview",
      providesTags: ["Order", "Payout"],
    }),
  }),
});

export const { useGetOverviewQuery } = overviewApi;
