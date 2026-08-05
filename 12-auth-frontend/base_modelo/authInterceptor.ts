// GABARITO DE REFERÊNCIA - Módulo 12
// Interceptador de Renovação Transparente de Token JWT com Fila de Failsafe em Axios

import axios, { InternalAxiosRequestConfig } from "axios";

export const apiClient = axios.create({
  baseURL: "/api/v1",
  headers: { "Content-Type": "application/json" },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

// 1. Interceptador de Requisição (Anexa o Access Token Bearer)
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("access_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 2. Interceptador de Resposta (Captura 401 e renova o token transparente)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((novoToken) => {
          originalRequest.headers.Authorization = `Bearer ${novoToken}`;
          return apiClient(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post("/api/v1/auth/refresh", {}, { withCredentials: true });
        const novoAccessToken = data.access_token;

        localStorage.setItem("access_token", novoAccessToken);
        apiClient.defaults.headers.common.Authorization = `Bearer ${novoAccessToken}`;

        // Libera todas as requisições que estavam aguardando na fila:
        failedQueue.forEach((prom) => prom.resolve(novoAccessToken));
        failedQueue = [];

        return apiClient(originalRequest);
      } catch (refreshError) {
        // Se o refresh token falhar (expirou), limpa o acesso e desloga o usuário:
        failedQueue.forEach((prom) => prom.reject(refreshError));
        failedQueue = [];
        localStorage.removeItem("access_token");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
