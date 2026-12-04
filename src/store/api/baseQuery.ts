import { env } from "@/config/env";
import { resolveMock } from "@/mocks/resolveMock";
import { BaseQueryFn, FetchArgs, fetchBaseQuery, FetchBaseQueryArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";
import { refreshSession } from "./refreshSession";
import { clearSession, setCredientials } from "../slices/sessionSlice";

const rawBaseQuery = fetchBaseQuery({
    baseUrl: env.apiBaseUrl,
    prepareHeaders: (headers, {getState}) => {
        const token = (getState() as RootState).session.accessToken
        if (token) headers.set("authorization", `Bearer ${token}`)
            return headers
    }
});



export const baseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
    > = async (args, api, extraOptions) => {
    if (env.useMocks) return resolveMock(args)

    let result = await rawBaseQuery(args, api, extraOptions);

    const url = typeof args === "string" ? args : args.url;
    const isAuthCall = url.startsWith("/auth/")

    if (result.error?.status === 401 && !isAuthCall) {
        const refreshed = await refreshSession();
        result = await rawBaseQuery(args, api, extraOptions)
        if (refreshed) {
            api.dispatch(setCredientials(refreshed))
        }else {
            api.dispatch(clearSession())
        }
    }
    return result
}