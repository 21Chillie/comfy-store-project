import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import type { AuthResponse } from "~/types/auth.type";

const initialState: Partial<AuthResponse> = {
  user: undefined,
  jwt: undefined,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    getUserData: (state) => {
      if (typeof window === "undefined") return;

      const localUser = localStorage.getItem("user");
      if (!localUser) return initialState;

      const { user, jwt } = JSON.parse(localUser) as AuthResponse;
      state.user = user;
      state.jwt = jwt;
    },

    loginUser: (state, action: PayloadAction<AuthResponse>) => {
      state.user = action.payload.user;
      state.jwt = action.payload.jwt;

      localStorage.setItem("user", JSON.stringify(action.payload));

      toast.success("Logged in successfully!");
    },

    logoutUser: (state) => {
      state.user = undefined;
      localStorage.removeItem("user");
      toast.success("Logged out successfully");
    },
  },
});

export const { loginUser, logoutUser, getUserData } = userSlice.actions;
export default userSlice.reducer;
