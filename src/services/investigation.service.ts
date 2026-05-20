import api from "./api";

export const investigationService = {
  list: async () => {
    const response = await api.get("/investigations");
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/investigations/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post("/investigations", data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.patch(`/investigations/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/investigations/${id}`);
    return response.data;
  },
};
