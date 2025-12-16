import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
});

export const createTrade = (data: FormData) =>
  api.post("/trade", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const fetchTrades = (pair?: string) =>
  api.get("/trades", { params: pair ? { pair } : undefined });

export const fetchReport = (pair: string, period: string) =>
  api.get("/report", { params: { pair, period } });

export default api;

