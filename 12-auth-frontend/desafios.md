# 🏆 Desafios do Módulo 12

### Mini-Projeto: Interceptador de Renovação de Token JWT no Client

Crie o arquivo em `projeto/src/services/apiClient.ts`.

#### Requisitos:
1. Interceptador de requisição que anexe `Authorization: Bearer <token>` a partir da store de Auth.
2. Interceptador de resposta que capture status `401 Unauthorized`.
3. Tente a rotação via `POST /api/v1/auth/refresh`. Se der erro no refresh, limpe a sessão e redirecione para `/login`.
