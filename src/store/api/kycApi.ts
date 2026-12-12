import { KycApiMessageResponse } from "@/types/auth";
import { baseApi } from "./baseApi";
import type { KycUploadPayload } from "@/types/kyc";

export const kycApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadKyc: build.mutation<KycApiMessageResponse, KycUploadPayload>({
      query: (body) => ({
        url: "/kyc/upload",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useUploadKycMutation } = kycApi;
