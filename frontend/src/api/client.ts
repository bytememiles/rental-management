import axios from "axios";
import { API_BASE_URL } from "../config";

export const client = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

client.interceptors.request.use((config) => {
  const latency = new URLSearchParams(window.location.search).get("latency");
  if (latency) {
    config.params = { ...config.params, latency };
  }
  return config;
});
