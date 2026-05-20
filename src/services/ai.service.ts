import api from "./api";
import axios from "axios";

// Assuming FastAPI backend runs on 8000
const fastApi = axios.create({
  baseURL: import.meta.env.VITE_FASTAPI_URL || "http://localhost:8000/api/v1",
});

fastApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const aiService = {
  uploadEvidence: async (file: File, caseId: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("case_id", caseId);

    const response = await fastApi.post("/pipeline/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  analyzeAutopsy: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fastApi.post("/autopsy/analyze", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  getEvidenceDetail: async (evidenceId: string) => {
    const response = await fastApi.get(`/pipeline/evidence/${evidenceId}`);
    return response.data;
  },

  listEvidence: async (caseId: string) => {
    const response = await fastApi.get(`/pipeline/evidence`, { params: { case_id: caseId } });
    return response.data;
  },

  getLogs: async () => {
    const response = await fastApi.get(`/pipeline/logs`);
    return response.data;
  },

  generateHypotheses: async (payload: any) => {
    const response = await fastApi.post("/analysis/hypotheses", payload);
    return response.data;
  },

  copilotChat: async (payload: { case_id: string, query: string, history: any[] }) => {
    const response = await fastApi.post("/analysis/chat", payload);
    return response.data;
  },
  getTimeline: async (caseId: string) => {
    const response = await fastApi.get(`/timeline/${caseId}`);
    return response.data;
  },
};
