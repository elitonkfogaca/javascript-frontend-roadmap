# 📚 Módulo 03 — JavaScript Assíncrono Profissional

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Dominar requisições HTTP assíncronas com **`async/await`**, **Fetch API**, tratamento resiliente de erros, concorrência paralela com **`Promise.all` vs `Promise.allSettled`** e cancelamento de requisições pendentes com **`AbortController`**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o ciclo de vida completo de uma Promise (**Pending, Fulfilled, Rejected**).
2. Entender por que requisições paralelas com `Promise.all` falham se UMA ÚNICA chamada rejeitar, e por que **`Promise.allSettled`** é a escolha ideal para dashboards resilientes.
3. Utilizar o **`AbortController`** para cancelar requisições de autocomplete ou trocas de aba antigas.
4. Tratar erros de rede (distinguindo falhas de conexão de status HTTP 4xx/5xx).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. A armadilha do `response.ok` na Fetch API

Diferente de bibliotecas como Axios, a `fetch()` nativa do navegador **NÃO rejeita a Promise para erros HTTP 404, 401 ou 500**. Ela só rejeita em falha física de rede (dispositivo offline, erro de DNS ou CORS).

```javascript
async function buscarMotorista(id) {
  const response = await fetch(`/api/motoristas/${id}`);
  
  // OBRIGATÓRIO: Verificar se o status está no intervalo 200-299!
  if (!response.ok) {
    throw new Error(`Erro HTTP ${response.status}: ${response.statusText}`);
  }
  
  return await response.json();
}
```

---

## 🔬 2. Bastidores & Sob o Capô: `Promise.all` vs `Promise.allSettled`

### Concorrência Paralela no Dashboard

Em um painel de frotas, você precisa carregar **3 painéis independentes**: Motoristas, Veículos e Alertas.

* **`Promise.all([p1, p2, p3])` (Short-circuit on fail):** Se a requisição de *Alertas* falhar (500), `Promise.all` cancela tudo e lança erro imediatamente, escondendo os dados de Motoristas e Veículos que tinham sido carregados com sucesso!
* **`Promise.allSettled([p1, p2, p3])` (Resiliente):** Espera todas as Promises terminarem (seja com sucesso ou falha) e retorna um array de objetos `{ status: 'fulfilled', value }` ou `{ status: 'rejected', reason }`.

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Cancelamento de Requisições de Busca (Debounce + AbortController)

#### ❌ Como a IA normalmente faz (Requisições antigas sobrescrevem os dados corretos - Race Condition):
```javascript
// Se o usuário digitar "C", "CA", "CARLOS" rapidamente, as respostas podem voltar fora de ordem!
async function buscar(termo) {
  const dados = await fetch(`/api/busca?q=${termo}`).then((r) => r.json());
  renderizarTabela(dados); // A resposta de "C" pode voltar DEPOIS de "CARLOS" e sobrescrever a tela!
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Cancelamento com AbortController):
```javascript
let controllerAtual = null;

async function buscarComCancelamento(termo) {
  // Se já houver uma busca em andamento, cancela a requisição anterior imediatamente!
  if (controllerAtual) {
    controllerAtual.abort();
  }

  controllerAtual = new AbortController();

  try {
    const response = await fetch(`/api/busca?q=${termo}`, {
      signal: controllerAtual.signal,
    });
    if (!response.ok) throw new Error("Erro na busca");
    
    const dados = await response.json();
    renderizarTabela(dados);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("⏱️ Requisição antiga cancelada com sucesso.");
    } else {
      console.error("❌ Erro na busca:", error);
    }
  }
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Always Set Timeouts":** Nunca faça chamadas `fetch()` sem limite de tempo. Se o servidor remoto travar, sua requisição ficará pendente indefinidamente. Combine o `AbortController` com `setTimeout`.
2. **"Parallelize Independent I/O":** Se duas chamadas de API não dependem do resultado uma da outra, chame-as em paralelo com `Promise.all` ou `Promise.allSettled`. Nunca use `await` em série para requisições independentes.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é uma Race Condition em requisições assíncronas no Frontend e como preveni-la?**  
   *Resposta esperada:* Ocorre quando múltiplas requisições assíncronas são disparadas e a resposta de uma requisição antiga chega após uma requisição mais recente, sobrescrevendo o estado correto na tela. Previne-se usando `AbortController` para cancelar requisições anteriores ou ignorando respostas desatualizadas.

2. **Qual é a vantagem do `async/await` em relação ao encadeamento `.then().catch()`?**  
   *Resposta esperada:* `async/await` é um *syntactic sugar* sobre Promises que permite escrever código assíncrono com aparência síncrona e estruturada, facilitando o uso de blocos `try/catch/finally` e aumentando a legibilidade do código.

---

## 📋 6. Checklist de Revisão

- [ ] Sei checar `response.ok` no tratamento de chamadas `fetch()`.
- [ ] Sei quando escolher entre `Promise.all` e `Promise.allSettled`.
- [ ] Sei implementar o cancelamento de requisições pendentes usando `AbortController`.
- [ ] Sei aplicar blocos `try/catch/finally` capturando erros de conexão.
