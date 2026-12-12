import { AuthWallet, KycApiMessageResponse } from "@/types/auth";
import { baseApi } from "./baseApi";
import type {
  KycUploadPayload,
  ResolveBankAccountPayload,
  ResolveBankAccountResponse,
} from "@/types/kyc";

type KycUploadResult = {
  message: string;
  wallet: AuthWallet;
};

export const kycApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadKyc: build.mutation<KycUploadResult, KycUploadPayload>({
      query: (body) => ({
        url: "/kyc/upload",
        method: "POST",
        body,
      }),

      transformResponse: (response: KycApiMessageResponse) => ({
        message: response.message,
        wallet: response.data.wallet,
      }),
    }),
    resolveBankAccount: build.mutation<
      ResolveBankAccountResponse,
      ResolveBankAccountPayload
    >({
      query: (body) => ({
        url: "/kyc/resolve-bank-account",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useUploadKycMutation, useResolveBankAccountMutation } = kycApi;
