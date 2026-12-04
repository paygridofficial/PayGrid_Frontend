import { AuthUser } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SessionStatus = "unknown" | "authenticated" | "unauthenticated"

type SessionState = {
    status: SessionStatus;
    accessToken: string | null;
    user: AuthUser | null
}

const initialState: SessionState = {
    status: "unknown",
    accessToken: null,
    user: null
}

const sessionSlice = createSlice({
    name: "session",
    initialState,
    reducers: {
        setCredientials(
            state,
            action: PayloadAction<{accessToken: string; user?: AuthUser}>
        ) {
            state.accessToken = action.payload.accessToken;
            state.user = action.payload.user ?? state.user;
            state.status = "authenticated"
        },

        setUser(state, action: PayloadAction<AuthUser>) {
            state.user = action.payload
        },

        clearSession(state) {
            state.accessToken = null;
            state.user = null;
            state.status = "unauthenticated"
        }
    }
})

export const { setCredientials, setUser, clearSession} = sessionSlice.actions
export default sessionSlice.reducer