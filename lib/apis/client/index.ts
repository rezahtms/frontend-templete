import { axiosInstance } from "./axios";
import { onRequest } from "./request.interceptor";
import { onResponse, onResponseError } from "./response.interceptor";

axiosInstance.interceptors.request.use(onRequest);

axiosInstance.interceptors.response.use(onResponse, onResponseError);

export { axiosInstance };
