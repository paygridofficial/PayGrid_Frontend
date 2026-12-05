import { CreatePaymentRequestInput } from "@/types/paymentRequest";
import { baseApi } from "./baseApi";

export const paymentRequestApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPaymentRequest: build.mutation<unknown, CreatePaymentRequestInput>({
      query: (input) => {
        const body = new FormData();
        body.append("name", input.name);
        if (input.description) body.append("description", input.description);
        body.append("quantity", String(input.quantity));
        body.append("unit_price", String(input.unit_price));
        input.pictures.forEach((file) => body.append("pictures", file));

        return { url: "/payment-request", method: "POST", body };
      },
      invalidatesTags: ["PaymentRequest"],
    }),
  }),
});
