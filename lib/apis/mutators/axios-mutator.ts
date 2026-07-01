import type { AxiosRequestConfig, AxiosResponse } from "axios";

import { axiosInstance } from "../client";

export const customInstance = async <T>(
  config: AxiosRequestConfig,
): Promise<T> => {
  const response: AxiosResponse<T> = await axiosInstance.request<T>(config);

  return response.data;
};

export type ErrorType<Error> = Error;
