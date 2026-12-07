import { baseApi } from "./baseApi";
import type {
  PaymentLinkApiResponse,
  PaymentLinkDetails,
} from "@/types/paymentLink";
import type {
  StartedPayment,
  StartPaymentApiResponse,
  StartPaymentInput,
} from "@/types/buyer";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const transactionsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPaymentLink: build.query<PaymentLinkDetails, string>({
      query: (reference) =>
        `/transactions/links?ref=${encodeURIComponent(reference)}`,
      transformResponse: (res: PaymentLinkApiResponse): PaymentLinkDetails => {
        const { data } = res;
        return {
          reference: data.reference,
          status: "active",
          itemName: data.item.name,
          description: data.item.description,
          quantity: data.item.quantity,
          unitPrice: data.item.unit_price,
          pictures: data.item.pictures.map((p) => p.url),
          vendorName: data.businessName,
          vendorVerified: false,
          expiresAt: new Date(
            Date.now() + data.expiresInSeconds * 1000,
          ).toISOString(),
        };
      },
    }),

    // Public: called by buyers, who are not logged in.
    startPayment: build.mutation<StartedPayment, StartPaymentInput>({
      query: ({ reference, name, email }) => ({
        url: `/transactions/links/pay?ref=${encodeURIComponent(reference)}`,
        method: "POST",
        body: { name, email },
      }),
      transformResponse: (res: StartPaymentApiResponse): StartedPayment => ({
        transactionReference: res.data.reference,
        checkoutUrl: res.data.checkout_url,
        paymentStatus: res.data.paymentStatus,
      }),
    }),
  }),
});

export const { useGetPaymentLinkQuery, useStartPaymentMutation } =
  transactionsApi;
