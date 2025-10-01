import axios from "axios";
import { env } from "./env";
import { parseApiError } from "./api-error";

export const api = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: false,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((cfg) => {
  // const token = localStorage.getItem("token");
  // if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // opcional: log em dev
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn("[API ERROR]", parseApiError(err));
    }
    return Promise.reject(err);
  }
);
