# 📚 Módulo 08 — React Hooks em Profundidade: `useEffect`, `useCallback`, `useMemo` & Custom Hooks

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Dominar os Hooks nativos do React 19, sincronização de efeitos colaterais com `useEffect` (Dependency Array & Cleanup Functions), memorização de funções/valores para evitar re-renders desnecessários (`useCallback`, `useMemo`), gerenciamento de referências com `useRef` e abstração de lógica em **Custom Hooks**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o ciclo de sincronização do `useEffect` e a importância vital da **função de cleanup** para evitar vazamentos de memória (cancelamento de timers, conexões WebSocket, listeners).
2. Compreender quando aplicar `useMemo` (cálculos matemáticos/filtros pesados) e `useCallback` (memorizar referências de funções).
3. Utilizar `useRef` para guardar valores mutáveis sem disparar re-renders da UI ou acessar nós nativos da DOM.
4. Construir **Custom Hooks** reutilizáveis isolando regras de negócio e consumo de dados da camada de visão.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. O Ciclo de Vida da Cleanup Function no `useEffect`

```
[ Componente Monta ] ──► [ Executa Efeito (Sincroniza) ]
                                   │
                                   ▼ (Prop/Estado muda ou Componente Desmonta)
                        [ EXECUTA CLEANUP FUNCTION (Limpa Efeito Antigo!) ]
                                   │
                                   ▼
                        [ Executa Novo Efeito com Novos Dados ]
```

---

## 🔬 2. Bastidores & Sob o Capô: Tabela de Estabilidade Referencial

| Hook | O que Guarda na Memória | Dispara Re-render se Alterado? | Quando Usar |
| :--- | :--- | :---: | :--- |
| **`useState`** | Valor do Estado da UI | ✅ **SIM** | Dados que devem atualizar a tela imediatamente. |
| **`useRef`** | Referência mutável em `.current` | ❌ **NÃO** | Guardar IDs de timers, seletores de DOM nativos. |
| **`useMemo`** | Resultado **calculado** de uma função | ❌ Não (Guarda o retorno) | Evitar re-executar filtros/cálculos pesados em re-renders. |
| **`useCallback`** | A **referência exata da função** | ❌ Não (Guarda a função) | Evitar que componentes filhos envolvidos em `React.memo` re-renderizem. |

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Custom Hook `useTelemetria` com Polling Resiliente

#### ❌ Como a IA normalmente faz (Vazamento de memória sem Cleanup e Stale Closure):
```tsx
// Cuidado: Sem a função de retorno no useEffect, a cada re-render um NOVO setInterval é criado na memória RAM!
useEffect(() => {
  setInterval(() => {
    carregarTelemetria();
  }, 5000);
}, []); // Acumula dezenas de timers invisíveis rodando em segundo plano!
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Com Cleanup e AbortController):
```tsx
import { useEffect, useState } from "react";

export function useTelemetria(idVeiculo: string, intervaloMs = 5000) {
  const [telemetria, setTelemetria] = useState<Telemetria | null>(null);

  useEffect(() => {
    let ativo = true;
    const controller = new AbortController();

    async function buscar() {
      try {
        const res = await fetch(`/api/telemetria/${idVeiculo}`, { signal: controller.signal });
        if (!res.ok) return;
        const dados = await res.json();
        if (ativo) setTelemetria(dados);
      } catch (err) {
        // Ignora erros de cancelamento normais
      }
    }

    buscar();
    const intervalId = setInterval(buscar, intervaloMs);

    // CLEANUP FUNCTION OBRIGATÓRIA: Cancela o timer e a requisição HTTP!
    return () => {
      ativo = false;
      controller.abort();
      clearInterval(intervalId);
    };
  }, [idVeiculo, intervaloMs]);

  return telemetria;
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Custom Hooks First":** Se um componente tem mais de 2 `useEffect`s ou regras de negócio complexas, isole essa lógica em um Custom Hook (`useNomeDoHook.ts`). O componente de visão deve ser o mais simples possível.
2. **"Don't Over-memoize":** `useMemo` e `useCallback` têm um custo de memória para manter a checagem das dependências. Use-os apenas para cálculos visivelmente pesados (ex: filtrar 10.000 itens) ou para garantir estabilidade referencial de props.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que o React no Strict Mode (em Desenvolvimento) executa o `useEffect` duas vezes?**  
   *Resposta esperada:* Para ajudar os desenvolvedores a encontrarem **vazamentos de memória** e falta de funções de cleanup. O React simula a montagem, desmontagem e remontagem imediata do componente para garantir que o seu efeito limpa corretamente todos os recursos alocados.

2. **O que é um Stale Closure dentro de um `useEffect`?**  
   *Resposta esperada:* Ocorre quando um efeito captura variáveis do escopo da renderização anterior porque essas variáveis não foram declaradas na matriz de dependências. Como resultado, o efeito continua usando valores antigos e desatualizados do estado.

---

## 📋 6. Checklist de Revisão

- [ ] Todo `useEffect` com `setInterval`, `addEventListener` ou conexões possui Cleanup Function.
- [ ] Todas as variáveis utilizadas dentro do `useEffect` estão declaradas na matriz de dependências.
- [ ] Lógicas de negócio reutilizáveis foram abstraídas em Custom Hooks.
- [ ] `useRef` utilizado para referências nativas de DOM ou valores mutáveis sem re-render.
