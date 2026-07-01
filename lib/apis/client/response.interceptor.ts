import type { AxiosError, AxiosResponse } from "axios";

export const onResponse = <T>(response: AxiosResponse<T>): AxiosResponse<T> => {
  return response;
};

export const onResponseError = (error: AxiosError) => {
  return Promise.reject(error);
};
