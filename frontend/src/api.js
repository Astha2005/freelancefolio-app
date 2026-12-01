import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const apiBaseUrl = configuredApiUrl
  ? `${configuredApiUrl}${configuredApiUrl.endsWith("/api") ? "" : "/api"}`
  : "/api";

const api = axios.create({
  baseURL: apiBaseUrl
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("freelancefolio_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
