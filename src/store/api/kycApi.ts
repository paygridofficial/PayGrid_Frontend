import { baseApi } from "./baseApi";
import { setUser } from "../slices/sessionSlice";
import type { RootState } from "../store";
import type { ApiMessageResponse } from "@/types/auth";
import type { KycUploadPayload } from "@/types/kyc";

export const kycApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // POST /kyc/upload  (needs Bearer token)
    uploadKyc: build.mutation<{ message: string }, KycUploadPayload>({
      query: (body) => ({ url: "/kyc/upload", method: "POST", body }),
      transformResponse: (res: ApiMessageResponse) => ({
        message: res.message,
      }),
      async onQueryStarted(_arg, { dispatch, getState, queryFulfilled }) {
        try {
          await queryFulfilled;
          // On success the backend activates the account, so mirror that locally
          const user = (getState() as RootState).session.user;
          if (user) dispatch(setUser({ ...user, isKycComplete: true }));
        } catch {}
      },
    }),
  }),
});

export const { useUploadKycMutation } = kycApi;