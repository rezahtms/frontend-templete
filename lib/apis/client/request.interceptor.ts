import type { InternalAxiosRequestConfig } from "axios";

export const onRequest = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  config.headers.set("Accept", "application/json");

  return config;
};
