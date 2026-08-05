# 📚 Módulo 10 — Consumo de APIs & Caching no Client com TanStack Query (React Query)

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Gerenciar o "Server State" da aplicação Frontend utilizando o **TanStack Query v5**, dominando **`useQuery`**, **`useMutation`**, conceitos de **`staleTime` vs `gcTime`**, **Invalidação de Cache (`queryClient.invalidateQueries`)**, **Optimistic Updates** e **Polling de Telemetria**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a diferença entre **Client State** (estado da UI) e **Server State** (dados assíncronos da API remota com cache e invalidação).
2. Dominar a configuração de **`staleTime`** (tempo que o dado é considerado fresco sem refetch) e **`gcTime`** (tempo de permanência do cache na memória).
3. Executar mutações de dados via **`useMutation`** e disparar re-fetch automático das listas no `onSuccess`.
4. Aplicar **Optimistic Updates** (atualizar a interface do usuário instantaneamente antes da resposta do servidor, revertendo caso ocorra erro).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Client State vs Server State

* **Client State**: Propriedades locais síncronas que pertencem à interface (ex: menu aberto/fechado, aba selecionada).
* **Server State**: Dados persistidos remotamente no banco do backend. Características: assíncrono, compartilhado com outros usuários e pode ficar **desatualizado (stale)** a qualquer momento.

---

## 🔬 2. Bastidores & Sob o Capô: Lifecycle de `staleTime` vs `gcTime`

```
[Fetch Inicial] ──► [Salvo no Cache com Key: ['motoristas']] ──► (Inicia Timers)
                                 │
                                 ├───► staleTime (ex: 5 min): Dado é FRESCO. Não faz fetch no foco da janela.
                                 │     (Após 5 min: Dado fica STALE. Fará re-fetch em segundo plano no próximo foco).
                                 │
                                 └───► gcTime (ex: 30 min): Dado PERMANECE no cache RAM.
                                       Se o componente desmontar, o cache permanece por 30min antes da coleta de lixo.
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Optimistic Updates para Alterar Status do Motorista em 0ms

#### ❌ Como a IA normalmente faz (Aguarda a API responder para atualizar a tela - UI lenta):
```tsx
// Ruim: O usuário clica e a interface fica travada esperando 1 segundo a API responder!
const mutation = useMutation({
  mutationFn: atualizarStatus,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["motoristas"] })
});
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Optimistic Update com Rollback):
```tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useInativarMotoristaOptimistic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => fetch(`/api/motoristas/${id}/inativar`, { method: "PATCH" }),
    
    // 1. Executado antes da requisição sair!
    onMutate: async (idInativado) => {
      await queryClient.cancelQueries({ queryKey: ["motoristas"] });
      const estadoAnterior = queryClient.getQueryData<Motorista[]>(["motoristas"]);

      // Atualiza a tela INSTANTANEAMENTE (0ms):
      queryClient.setQueryData<Motorista[]>(["motoristas"], (antigo) =>
        antigo?.map((m) => (m.id === idInativado ? { ...m, ativo: false } : m))
      );

      return { estadoAnterior };
    },

    // 2. Se a API der erro, reverte a tela para o estado anterior:
    onError: (err, id, context) => {
      if (context?.estadoAnterior) {
        queryClient.setQueryData(["motoristas"], context.estadoAnterior);
      }
    },

    // 3. Re-sincroniza com o servidor no final:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["motoristas"] });
    },
  });
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Structured Query Keys":** Trate as `queryKeys` como rotas de API na memória: `['motoristas']`, `['motoristas', id]`, `['motoristas', { status: 'ATIVO' }]`. Isso garante granularidade na invalidação de cache.
2. **"Optimistic Updates for Instant UX":** Em ações rápidas como dar "Like" ou alternar o status de um item na lista, use `onMutate` no TanStack Query para atualizar a UI em 0ms antes mesmo do servidor responder.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Qual é a diferença entre `staleTime` e `gcTime` (antigo `cacheTime`) no TanStack Query?**  
   *Resposta esperada:* `staleTime` define por quanto tempo um dado é considerado válido. Enquanto o dado estiver dentro do `staleTime`, navegar pela app NÃO dispara novas chamadas HTTP. `gcTime` (Garbage Collection Time) define por quanto tempo os dados inativos permanecem guardados na memória após todos os componentes que usavam aquela query serem desmontados.

2. **O que faz o método `queryClient.invalidateQueries({ queryKey: [...] })`?**  
   *Resposta esperada:* Marca as queries correspondentes àquela chave como "stale" (obsoletas). Se houver algum componente ativo na tela consumindo aquela query, o TanStack Query dispara imediatamente um re-fetch em segundo plano para atualizar a UI.

---

## 📋 6. Checklist de Revisão

- [ ] Todas as chamadas de leitura de API utilizam `useQuery` com `queryKey` estruturada.
- [ ] `staleTime` configurado evitando requisições HTTP redundantes.
- [ ] Mutações (`useMutation`) utilizam `invalidateQueries` para atualizar as listas.
- [ ] Optimistic Updates implementados para ações de resposta instantânea na UI.
