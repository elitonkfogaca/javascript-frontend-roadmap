# 📚 Módulo 12 — Autenticação & Segurança no Frontend: JWT, HTTP-Only Cookies & Refresh Token Interceptors

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Implementar fluxos de autenticação seguros no client-side, gerenciamento de tokens JWT (Access Token + Refresh Token), proteção contra vulnerabilidades **XSS** e **CSRF**, interceptadores de requisição e guardas de rotas privadas.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Entender a vulnerabilidade de armazenar tokens JWT em `localStorage` (suscetíveis a scripts XSS) vs a alternativa de **HTTP-Only Cookies** (imunes a leitura via JS).
2. Criar um **Interceptador de Requisições (Axios / Fetch Wrapper)** que anexe o cabeçalho `Authorization: Bearer <token>` em todas as chamadas privadas.
3. Implementar a renovação transparente de Access Token via **Refresh Token Interceptor** com prevenção de loops infinitos em respostas `401 Unauthorized`.
4. Criar componentes de **Guarda de Rotas Protegidas** (redirecionando usuários não autenticados para a tela de Login).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Comparativo de Armazenamento de Tokens no Client

| Mecanismo | Acessível por JS? | Vulnerável a XSS? | Vulnerável a CSRF? | Uso Recomendado |
| :--- | :---: | :---: | :---: | :--- |
| **`localStorage`** | ✅ Sim | 🔴 **SIM** (Leitura direta por scripts maliciosos) | 🟢 Não | Apenas para protótipos ou dados não sensíveis |
| **`sessionStorage`** | ✅ Sim | 🔴 **SIM** | 🟢 Não | Dados temporários da aba atual |
| **`HTTP-Only Cookie`** | ❌ **NÃO** | 🟢 **NÃO** (Inacessível por `document.cookie`) | 🟡 Protegido com `SameSite=Strict` | 💎 **Padrão Ouro da Indústria** |

---

## 🔬 2. Bastidores & Sob o Capô: Renovação Transparente de Token (401 Interceptor)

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

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Interceptador de Renovação de Token no Axios com Fila de Espera (Queue)

#### ❌ Como a IA normalmente faz (Inicia um loop infinito de refresh em falhas):
```typescript
// Cuidado: Se o refresh token estiver expirado, a IA tenta dar refresh sem parar e trava o navegador!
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

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Never Store Secrets in Client Code":** Chaves de API privadas ou segredos de assinaturas de JWT nunca devem ser embutidos no código bundle JS.
2. **"Strict CSP Headers":** Defina cabeçalhos HTTP **Content-Security-Policy (CSP)** impedindo que scripts externos não autorizados sejam injetados na sua aplicação.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é um ataque XSS (Cross-Site Scripting) e por que ele compromete dados salvos em `localStorage`?**  
   *Resposta esperada:* Ocorre quando um atacante consegue injetar um script malicioso JavaScript na sua página. Como o `localStorage` é globalmente acessível via JS (`window.localStorage`), o script injetado pode ler todos os tokens de autenticação salvos e enviá-los para um servidor do atacante.

2. **Como o atributo `SameSite=Strict` em um Cookie de autenticação previne ataques CSRF?**  
   *Resposta esperada:* O atributo `SameSite=Strict` instrui o navegador a NUNCA enviar o cookie em requisições iniciadas por domínios externos de terceiros, neutralizando o ataque CSRF no qual um site malicioso tenta forçar requisições em nome do usuário logado.

---

## 📋 6. Checklist de Revisão

- [ ] Entendo os riscos de salvar tokens no `localStorage` x Cookies `HTTP-Only`.
- [ ] Interceptador de chamadas anexa o token `Bearer` automaticamente nas requisições privadas.
- [ ] Interceptador de resposta captura status 401 e renova o token transparentemente.
- [ ] Rotas privadas redirecionam usuários não autenticados para a tela de login.
