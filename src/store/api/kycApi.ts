import { baseApi } from "./baseApi";
import type { ApiMessageResponse } from "@/types/auth";
import type { KycUploadPayload } from "@/types/kyc";

export const kycApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadKyc: build.mutation<{ message: string }, KycUploadPayload>({
      query: (body) => ({
        url: "/kyc/upload",
        method: "POST",
        body,
      }),

      transformResponse: (res: ApiMessageResponse) => ({
        message: res.message,
      }),

      invalidatesTags: ["Vendor"],
    }),
  }),
});

export const { useUploadKycMutation } = kycApi;
