# 📚 Módulo 03 — JavaScript Assíncrono Profissional

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Dominar requisições HTTP assíncronas com **`async/await`**, **Fetch API**, tratamento resiliente de erros, concorrência paralela com **`Promise.all` vs `Promise.allSettled`** e cancelamento de requisições pendentes com **`AbortController`**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o ciclo de vida completo de uma Promise (**Pending, Fulfilled, Rejected**).
2. Dominar os 4 métodos estáticos de concorrência: **`Promise.all`**, **`Promise.allSettled`**, **`Promise.race`** e **`Promise.any`**.
3. Utilizar o **`AbortController`** para cancelar requisições de autocomplete ou trocas de aba pendentes.
4. Entender que a Fetch API nativa NÃO rejeita a Promise em status HTTP 4xx ou 5xx e como tratar erros de rede com resiliência.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Estados da Promise & Fluxo de Resolução

```
                         ┌──────────────┐
                         │   PENDING    │ (Estado Inicial)
                         └──────┬───────┘
                                │
               ┌────────────────┴────────────────┐
               ▼                                 ▼
      ┌─────────────────┐               ┌─────────────────┐
      │    FULFILLED    │               │    REJECTED     │
      │  (resolve(val)) │               │  (reject(err))  │
      └─────────────────┘               └─────────────────┘
```

---

## 🔬 2. Bastidores & Sob o Capô: Tabela Comparativa de Concorrência

| Método | Comportamento de Erro | Quando Usar |
| :--- | :--- | :--- |
| **`Promise.all([p1, p2])`** | 🔴 **Cancela tudo** na primeira rejeição (*Short-circuit*) | Quando TODAS as chamadas dependem uma da outra e não podem falhar. |
| **`Promise.allSettled([p1, p2])`** | 🟢 **Resiliente**: Retorna o estado (`fulfilled`/`rejected`) de cada uma | **Ideal para Dashboards!** Exibe os widgets que deram certo sem travar a tela. |
| **`Promise.race([p1, p2])`** | ⚡ Retorna o resultado da **primeira** Promise a resolver OU rejeitar | Criar Timeouts manuais de requisições de rede. |
| **`Promise.any([p1, p2])`** | ⚡ Retorna o resultado da **primeira** Promise bem-sucedida (ignora falhas) | Redundância de servidores CDN/API (pega o servidor mais rápido). |

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Cliente HTTP Resiliente com Timeout e AbortController

#### ❌ Como a IA normalmente faz (Esquece `response.ok` e deixa a requisição pendente sem timeout):
```javascript
// Ruim: Não trata status 404/500 como erro e se a API travar, o código fica pendente para sempre!
async function buscarMotoristas() {
  const res = await fetch("/api/motoristas");
  const data = await res.json(); // Lança erro de sintaxe se a resposta for um HTML de erro 500!
  return data;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Timeout + AbortController + Error Handling):
```javascript
async function fetchComTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const idTimeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(idTimeout);

    // Tratamento estrito de erros HTTP:
    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      throw new Error(`[HTTP ${response.status}] ${response.statusText}: ${errorBody}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(idTimeout);

    if (error.name === "AbortError") {
      throw new Error(`⏱️ Requisição para '${url}' cancelada por exceder ${timeoutMs}ms.`);
    }
    throw error;
  }
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Never Block Independent Operations":** Em uma dashboard de frotas, busque dados de Motoristas, Veículos e Custos em paralelo com `Promise.allSettled()`. Nunca encadeie `await` sequencial para chamadas que não dependem entre si.
2. **"Handle Race Conditions at Source":** Sempre que o usuário puder disparar eventos rápidos (ex: filtrar por texto a cada tecla), cancele a chamada anterior com `AbortController` para que respostas lentas e antigas não sobrescrevam o estado atual da UI.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que acontece sob o capô quando você usa a palavra-chave `async/await` em uma função?**  
   *Resposta esperada:* O compilador transpila funções `async` em combinações de **Generators (`function*` / `yield`)** e **Promises**. A execução da função é pausada no `await` e a thread do JS fica livre até que a Promise resolva e coloque a continuação da função na Microtask Queue.

2. **Por que a Fetch API nativa não rejeita a Promise quando a API responde com um status HTTP 500 (Internal Server Error)?**  
   *Resposta esperada:* Porque para a Fetch API uma resposta HTTP 500 é uma resposta com sucesso na comunicação de rede (o servidor HTTP respondeu aos cabeçalhos). A Promise do `fetch()` só é rejeitada em falhas de nível de transporte (sem conexão com a internet, falha de DNS ou bloqueio de CORS).

---

## 📋 6. Checklist de Revisão

- [ ] Sei que a `fetch()` exige a verificação de `response.ok`.
- [ ] Sei a diferença e uso de `Promise.all`, `Promise.allSettled`, `Promise.race` e `Promise.any`.
- [ ] Sei utilizar `AbortController` para implementar timeouts e cancelamento de requisições.
- [ ] Sei estruturar blocos `try/catch/finally` em funções `async/await`.
