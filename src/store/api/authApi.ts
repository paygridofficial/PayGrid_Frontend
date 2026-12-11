import {
  ApiMessageResponse,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginApiResponse,
  LoginPayload,
  LoginResult,
  RegisterPayload,
  ResendOtpPayload,
  ResetPasswordRequest,
  VerifyOtpPayload,
} from "@/types/auth";
import { baseApi } from "./baseApi";
import { setCredientials } from "../slices/sessionSlice";
import { toAuthUser } from "@/mappers/auth";

const toMessage = (res: ApiMessageResponse) => ({
  message: res.message,
});

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResult, LoginPayload>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),

      transformResponse: (res: LoginApiResponse): LoginResult => ({
        accessToken: res.accessToken,
        user: toAuthUser(res.data),
        wallet: res.wallet,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredientials(data));
        } catch {
          // Login failed. RTK Query exposes the error to the caller.
        }
      },
    }),

    register: build.mutation<{ message: string }, RegisterPayload>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
      transformResponse: toMessage,
    }),

    forgotPassword: build.mutation<{ message: string }, ForgotPasswordPayload>({
      query: (body) => ({
        url: "/auth/forget",
        method: "POST",
        body,
      }),
      transformResponse: toMessage,
    }),

    verifyOtp: build.mutation<{ message: string }, VerifyOtpPayload>({
      query: (body) => ({
        url: "/auth/verify",
        method: "POST",
        body,
      }),
      transformResponse: toMessage,
    }),

    resendOtp: build.mutation<{ message: string }, ResendOtpPayload>({
      query: (body) => ({
        url: "/auth/resend-otp",
        method: "POST",
        body,
      }),
      transformResponse: toMessage,
    }),

    resetPassword: build.mutation<{ message: string }, ResetPasswordRequest>({
      query: (body) => ({
        url: "/auth/reset",
        method: "POST",
        body,
      }),
      transformResponse: toMessage,
    }),

    changePassword: build.mutation<{ message: string }, ChangePasswordPayload>({
      query: (body) => ({
        url: "/auth/password",
        method: "PATCH",
        body,
      }),
      transformResponse: toMessage,
    }),

    logout: build.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi;
