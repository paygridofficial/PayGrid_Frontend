import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { createRequestOpen: false },
  reducers: {
    openCreateRequest(state) {
      state.createRequestOpen = true;
    },
    closeCreateRequest(state) {
      state.createRequestOpen = false;
    },
  },
});

export const { openCreateRequest, closeCreateRequest } = uiSlice.actions;
export default uiSlice.reducer;
