import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// GET /api/team  ->  { success, count, data: [...] }
export const fetchTeam = async (signal) => {
  const { data } = await api.get("/api/team", { signal });
  return Array.isArray(data?.data) ? data.data : [];
};