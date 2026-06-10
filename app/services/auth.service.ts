import api from "@config/axios";
import type { LoginFormType, RegisterFormType, AuthResponse } from "~/types/auth.type";

const authService = {
  registerUser: async (formData: RegisterFormType) => {
    const { fullName, email, password } = formData;

    const response = await api.post<AuthResponse>("/auth/local/register", {
      username: fullName,
      email,
      password,
    });

    return response.data;
  },

  loginUser: async (formData: LoginFormType) => {
    const { email, password } = formData;

    const response = await api.post<AuthResponse>("/auth/local", {
      identifier: email,
      password,
    });

    return response.data;
  },
};

export default authService;
