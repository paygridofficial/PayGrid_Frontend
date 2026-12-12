import {
  MarkShippedInput,
  OrderApiResponse,
  OrdersApiResponse,
  OrdersPage,
  VendorOrder,
} from "@/types/vendorOrder";
import { baseApi } from "./baseApi";
import { toVendorOrder } from "@/mappers/order";

export type OrdersQuery = { page?: number; limit?: number; status?: string };

export const vendorOrderApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<OrdersPage, OrdersQuery | void>({
      query: (arg) => ({
        url: "/transactions",
        params: {
          page: arg?.page ?? 1,
          limit: arg?.limit ?? 50,
          status: arg?.status,
        },
      }),
      transformResponse: (res: OrdersApiResponse): OrdersPage => ({
        orders: res.data.map(toVendorOrder),
        meta: res.meta,
      }),
      providesTags: ["Order"],
    }),

    getOrder: build.query<VendorOrder, string>({
      query: (id) => `transactions/${encodeURIComponent(id)}`,
      transformResponse: (res: OrderApiResponse) => toVendorOrder(res.data),
      providesTags: ["Order"],
    }),
        markShipped: build.mutation<unknown, MarkShippedInput>({
      query: ({ id, courrier_name, courrier_phone }) => ({
        url: `transactions/ship/${encodeURIComponent(id)}`,
        method: "PATCH",
        body: { courrier_name, courrier_phone },
      }),
      invalidatesTags: ["Order", "Payout"],
    }),
  }),
});

export const { useGetOrdersQuery, useGetOrderQuery, useMarkShippedMutation } =
  vendorOrderApi;
