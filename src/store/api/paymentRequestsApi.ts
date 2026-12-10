import { baseApi } from "./baseApi";
import type {
  CreatedPaymentLink,
  CreatePaymentRequestApiResponse,
  CreatePaymentRequestInput,
  PaymentRequest,
} from "@/types/paymentRequest";

export const paymentRequestsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPaymentRequests: build.query<PaymentRequest[], void>({
      query: () => "/transactions",
      transformResponse: (
        response: { data?: PaymentRequest[] } | PaymentRequest[],
      ) => (Array.isArray(response) ? response : (response.data ?? [])),
      providesTags: ["PaymentRequest"],
    }),

    createPaymentRequest: build.mutation<
      CreatedPaymentLink,
      CreatePaymentRequestInput
    >({
      query: (input) => {
        const body = new FormData();
        body.append("name", input.name);
        if (input.description) body.append("description", input.description);
        body.append("quantity", String(input.quantity));
        body.append("unit_price", String(input.unit_price));
        if (input.duration) body.append("duration", String(input.duration));
        input.pictures.forEach((file) => body.append("pictures", file));

        return { url: "/transactions/links", method: "POST", body };
      },
      transformResponse: (
        res: CreatePaymentRequestApiResponse,
      ): CreatedPaymentLink => ({
        reference: res.data.reference,
        url: res.data.url,
        expiresAt: new Date(
          Date.now() + res.data.expiresInSeconds * 1000,
        ).toISOString(),
      }),
      invalidatesTags: ["PaymentRequest"],
    }),
  }),
});

export const { useGetPaymentRequestsQuery, useCreatePaymentRequestMutation } =
  paymentRequestsApi;
