import { getOverview } from "@/mocks/overview";
import { baseApi } from "./baseApi";
import { OverviewData } from "@/types/overview";

export const overviewApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOverview: build.query<OverviewData, void>({
      async queryFn() {
        return { data: await getOverview() };
      },
      providesTags: ["Order", "Payout"],
    }),
  }),
});

export const { useGetOverviewQuery } = overviewApi;
