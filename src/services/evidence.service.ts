import api from "./api";

export const evidenceService = {
  listByInvestigation: async (investigationId: string) => {
    const response = await api.get(
      `/evidence/investigation/${investigationId}`,
    );
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/evidence/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post("/evidence", data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/evidence/${id}`);
    return response.data;
  },
};
