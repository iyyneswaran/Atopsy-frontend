import api from "./api";

export const authService = {
  login: async (credentials: any) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data?.data?.accessToken) {
      localStorage.setItem("accessToken", response.data.data.accessToken);
    }
    return response.data;
  },
  signup: async (data: any) => {
    const response = await api.post("/auth/signup", data);
    if (response.data?.data?.accessToken) {
      localStorage.setItem("accessToken", response.data.data.accessToken);
    }
    return response.data;
  },
  logout: async () => {
    await api.post("/auth/logout");
    localStorage.removeItem("accessToken");
  },
  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};
