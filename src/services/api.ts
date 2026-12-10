import axios, { AxiosError, type AxiosInstance } from 'axios';

export interface ApiErrorPayload {
  message: string;
  status?: number;
}

/**
 * Dedicated Axios instance with base configuration and global error normalization.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api/v1',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const normalized: ApiErrorPayload = {
      message: error.response?.data?.message || error.message || 'Request failed',
      status: error.response?.status,
    };
    return Promise.reject(normalized);
  },
);
