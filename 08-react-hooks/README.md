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

### 1. O Ciclo de Vida do `useEffect`

Diferente dos métodos de ciclo de vida do antigo React baseado em classes (`componentDidMount`, `componentDidUpdate`), o `useEffect` trata de **Sincronização com Sistemas Externos**.

```tsx
useEffect(() => {
  // 1. Efeito: Executado após a renderização da tela
  const conexao = conectarServidorTelemetria(idCaminhao);

  // 2. Cleanup Function: Executada ANTES da próxima re-execução do efeito ou quando o componente for desmontado!
  return () => {
    conexao.desconectar();
  };
}, [idCaminhao]); // Matriz de Dependências
```

---

## 🔬 2. Bastidores & Sob o Capô: Re-renders, Memoização & Referências

### 1. Por que componentes re-renderizam?

Um componente React re-renderiza por APENAS 3 motivos:
1. Seu estado interno (`useState`) mudou.
2. Seu componente pai re-renderizou.
3. Uma prop recebida mudou de referência.

### 2. A regra da igualdade referencial (`useCallback` e `useMemo`)

Toda vez que um componente renderiza, todas as funções e objetos criados dentro dele recebem **novos endereços na memória RAM**. Se você passar essa função como prop para um filho, o filho re-renderiza mesmo usando `React.memo`. O `useCallback` congela e mantém o mesmo endereço de memória da função!

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Polling de Telemetria com Timer em `useEffect`

#### ❌ Como a IA normalmente faz (Vazamento grave de memória sem Cleanup):
```tsx
// Cuidado: Sem a função de retorno no useEffect, a cada re-render um NOVO setInterval é criado na memória RAM!
useEffect(() => {
  setInterval(() => {
    carregarTelemetria();
  }, 5000);
}, []); // Acumula dezenas de timers invisíveis rodando em segundo plano!
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Com Cleanup e Custom Hook):
```tsx
import { useEffect, useState } from "react";

export function useTelemetria(idVeiculo: string, intervaloMs = 5000) {
  const [telemetria, setTelemetria] = useState<Telemetria | null>(null);

  useEffect(() => {
    let ativo = true;

    async function buscar() {
      const dados = await api.obterTelemetria(idVeiculo);
      if (ativo) setTelemetria(dados);
    }

    buscar();
    const intervalId = setInterval(buscar, intervaloMs);

    // CLEANUP FUNCTION OBRIGATÓRIA: Cancela o timer e desativa a flag!
    return () => {
      ativo = false;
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

2. **Qual é a diferença entre `useRef` e `useState`?**  
   *Resposta esperada:* Alterar um valor no `useState` aciona uma nova renderização do componente na tela. Alterar a propriedade `.current` de um `useRef` guarda o novo valor de forma síncrona **sem causar re-renderização** do componente.

---

## 📋 6. Checklist de Revisão

- [ ] Todo `useEffect` com `setInterval`, `addEventListener` ou conexões possui Cleanup Function.
- [ ] Todas as variáveis utilizadas dentro do `useEffect` estão declaradas na matriz de dependências.
- [ ] Lógicas de negócio reutilizáveis foram abstraídas em Custom Hooks.
- [ ] `useRef` utilizado para referências nativas de DOM ou valores mutáveis sem re-render.
