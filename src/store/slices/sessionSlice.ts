import type { AuthUser, AuthWallet } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SessionStatus = "unknown" | "authenticated" | "unauthenticated";

type SessionState = {
  status: SessionStatus;
  accessToken: string | null;
  user: AuthUser | null;
  wallet: AuthWallet | null;
};

type SetCredentialsPayload = {
  accessToken: string;
  user?: AuthUser;
  wallet?: AuthWallet | null;
};

const initialState: SessionState = {
  status: "unknown",
  accessToken: null,
  user: null,
  wallet: null,
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setCredientials(state, action: PayloadAction<SetCredentialsPayload>) {
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user ?? state.user;

      if ("wallet" in action.payload) {
        state.wallet = action.payload.wallet ?? null;
      }

      state.status = "authenticated";
    },

    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },

    setWallet(state, action: PayloadAction<AuthWallet | null>) {
      state.wallet = action.payload;
    },

    clearSession(state) {
      state.accessToken = null;
      state.user = null;
      state.wallet = null;
      state.status = "unauthenticated";
    },
  },
});

export const { setCredientials, setUser, setWallet, clearSession } =
  sessionSlice.actions;

export default sessionSlice.reducer;
