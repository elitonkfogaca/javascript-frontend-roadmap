# 📚 Módulo 12 — Autenticação & Segurança no Frontend: JWT, HTTP-Only Cookies & Refresh Token Interceptors

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Implementar fluxos de autenticação seguros no client-side, gerenciamento de tokens JWT (Access Token + Refresh Token), proteção contra vulnerabilidades **XSS** e **CSRF**, interceptadores de requisição e guardas de rotas privadas.

---

## 🎯 Objetivos de Aprendizagem

1. Entender o risco de salvar tokens JWT em `localStorage` (vulnerável a ataques XSS) vs a alternativa de **HTTP-Only Cookies** (seguros contra scripts maliciosos).
2. Criar um **Interceptador de Requisições (Axios / Fetch Wrapper)** que anexe o cabeçalho `Authorization: Bearer <token>` em todas as chamadas privadas.
3. Implementar a renovação transparente de Access Token via **Refresh Token Interceptor** no caso de erros de resposta `401 Unauthorized`.
4. Criar componentes de **Guarda de Rotas Protegidas** (redirecionando usuários não autenticados para a tela de Login).

---

## 🔬 Bastidores: Rotação Transparente de Token (401 Interceptor)

```
[Requisição API Privada com Access Token expirado]
                       │
                       ▼
             [Servidor Retorna 401 Unauthorized]
                       │
                       ▼
       [Interceptador Captura o 401]
                       │
                       ▼
       [Dispara POST /auth/refresh com Refresh Token]
                       │
                       ├──────────────────────────┐
                       ▼ Sucesso                  ▼ Falha (Refresh Expirado)
       [Recebe Novo Access Token]        [Limpa Estado e Redireciona para /login]
                       │
                       ▼
[Re-executa a Requisição Original Transparente!]
```

---

## 💻 Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Interceptador de Renovação de Token no Axios/Fetch

#### ❌ Como a IA normalmente faz (Inicia um loop infinito de refresh em falhas):
```typescript
// Se o refresh token também estiver expirado, a IA tenta dar refresh sem parar e trava o navegador!
axios.interceptors.response.use(res => res, async (err) => {
  if (err.response.status === 401) {
    await refreshToken(); // Loop infinito se o refresh falhar!
  }
});
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Fila de Failsafe & Retry Único):
```typescript
import axios from "axios";

export const api = axios.create({ baseURL: "/api/v1" });

let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (err: unknown) => void }> = [];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post("/api/v1/auth/refresh");
        const novoToken = data.access_token;
        
        api.defaults.headers.common.Authorization = `Bearer ${novoToken}`;
        failedQueue.forEach((prom) => prom.resolve(novoToken));
        failedQueue = [];
        
        return api(originalRequest);
      } catch (refreshError) {
        failedQueue.forEach((prom) => prom.reject(refreshError));
        failedQueue = [];
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
```

---

## 📋 Checklist do Módulo 12

- [ ] Entendo por que salvar tokens no `localStorage` expõe a aplicação a ataques XSS.
- [ ] Interceptador de chamadas anexa o token `Bearer` automaticamente.
- [ ] Interceptador de resposta captura status 401 e renova o token transparentemente.
- [ ] Rotas privadas redirecionam usuários não autenticados para a tela de login.
