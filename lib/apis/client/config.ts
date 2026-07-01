import type { AxiosRequestConfig } from "axios";

export const axiosConfig: AxiosRequestConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,

  timeout: 30_000,

  withCredentials: false,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
};
