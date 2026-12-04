import { LoginApiResponse, LoginField, LoginPayload, LoginResult, RegisterPayload } from "@/types/auth";
import { baseApi } from "./baseApi";
import { setCredientials } from "../slices/sessionSlice";
import { toAuthUser } from "@/mappers/auth";

export const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation<LoginResult, LoginPayload>({
            query: (body) => ({url: "/auth/login", method:  "POST", body}),
            transformResponse: (res: LoginApiResponse): LoginResult => ({
                accessToken: res.accessToken,
                user: toAuthUser(res.data)
            }),
            async onQueryStarted(_arg, {dispatch, queryFulfilled}) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(setCredientials(data))
                } catch {
                    
                }
            }
        }),

        register: build.mutation<{message: string}, RegisterPayload>({
            query: (formData) => ({
                url: "/auth/register",
                method: "POST",
                body: formData
            }),
            transformResponse: (res: {status: boolean; message: string}) => ({
                message: res.message
            })
        })
    }),
})

export const { useLoginMutation, useRegisterMutation } = authApi