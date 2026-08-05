# 🟨 JavaScript & Frontend Roadmap — Do Desenvolvedor Web ao Engenheiro Frontend Profissional

> **Conversa Inicial, Diagnóstico Técnico & Planejamento do Livro/Roadmap**

---

## 📋 Diagnóstico Inicial Técnico (Quiz Frontend)

Abaixo está o teste de nivelamento técnico para avaliar os pontos fortes e as lacunas conceituais no desenvolvimento Web moderno.

### Parte 1 — Fundamentos do JavaScript & V8 Engine
1. Qual a diferença prática entre `var`, `let` e `const` no que tange a escopo e hoisting?
2. O que este código imprime e por quê?
   ```javascript
   console.log(a);
   var a = 10;
   console.log(b);
   let b = 20;
   ```
3. Explique a diferença de saída e execução:
   ```javascript
   console.log(1);
   setTimeout(() => console.log(2), 0);
   Promise.resolve().then(() => console.log(3));
   console.log(4);
   ```
4. Explique a diferença entre `==` e `===` e o que é coerção de tipo (*Type Coercion*).

### Parte 2 — Estruturas, Escopo & Closures
5. O que é uma **Closure** em JavaScript? Dê um exemplo prático de uso.
6. Qual o resultado?
   ```javascript
   const obj1 = { a: 1, b: { c: 2 } };
   const obj2 = { ...obj1 };
   obj2.b.c = 99;
   console.log(obj1.b.c);
   ```
7. Qual a diferença entre `map()`, `forEach()`, `filter()` e `reduce()`?

### Parte 3 — DOM, Eventos & HTML/CSS Moderno
8. O que é o padrão **Event Delegation** e por que ele é crucial para performance em listas dinâmicas?
9. Explique a diferença entre **Event Bubbling** e **Event Capturing**.
10. Explique a diferença entre `display: flex` e `display: grid` e quando escolher cada um.
11. O que são Variáveis CSS (Custom Properties) e qual a vantagem em relação a variáveis de pré-processadores como SASS?

### Parte 4 — TypeScript
12. Qual a diferença entre `interface` e `type` em TypeScript?
13. O que são **Generics (`<T>`)** e para que servem no consumo de APIs?
14. Explique a função dos Utility Types: `Partial<T>`, `Pick<T, K>`, `Omit<T, K>` e `Record<K, T>`.

### Parte 5 — React 19 & Arquitetura Frontend
15. O que é a **Virtual DOM** e como o algoritmo de reconciliação do React funciona?
16. Por que NUNCA devemos mutar o estado do React diretamente (`estado.push(item)`)?
17. Qual a diferença entre `useEffect`, `useCallback` e `useMemo`?
18. Por que `key={index}` em listas `.map()` é um anti-pattern perigoso?
19. Para que serve o retorno (cleanup function) dentro do `useEffect`?

### Parte 6 — Estado Global, APIs & Performance
20. Qual o problema do **Prop Drilling** e como o **Zustand** ou a Context API resolvem isso?
21. Por que o **TanStack Query (React Query)** é preferível ao `useEffect` para busca de dados da API?
22. Explique a diferença entre `staleTime` e `gcTime` no TanStack Query.
23. O que são os indicadores **Core Web Vitals** (LCP, INP, CLS) e como otimizar a performance Web?
24. Explique o conceito de **Code Splitting** com `React.lazy` e `Suspense`.

---

## 🟢 Avaliação & Nível do Desenvolvedor

* **Nível Atual Esperado:** **🟠 Pleno na Prática / Júnior Forte em Conceitos de Runtime (V8/Event Loop)**.
* **Diagnóstico:** Você consegue entregar telas, manipular estados e consumir APIs. Porém, em entrevistas ou sistemas complexos de grande escala, pontos como **Event Loop (Microtasks vs Macrotasks)**, **Re-renders do React**, **Imutabilidade em profundidade** e **Acessibilidade (a11y)** precisam ser consolidados.

---

## 📚 Estrutura do Livro / Roadmap de 16 Módulos

O repositório está organizado em 16 módulos sequenciais acumulativos:

```
python-backend-roadmap/ (em analogia ao Backend)
javascript-frontend-roadmap/
│
├── README.md                   <-- Índice Mestre e Regras de Estudo
├── conversa_inicial.md         <-- Este documento de alinhamento
│
├── 00-preparacao/              <-- Vite, Node 22+, ESLint, Chrome DevTools
├── 01-js-fundamentos/          <-- ES6+, Event Loop, Closures, Mutabilidade
├── 02-dom-eventos/             <-- DOM Native, Event Delegation, Bubbling
├── 03-js-assincrono/           <-- Promises, async/await, AbortController
├── 04-html-a11y-seo/           <-- Semântica, WCAG 2.1, ARIA, Core Web Vitals
├── 05-css-design-system/       <-- Flexbox, Grid, HSL, Dark Mode, Glassmorphism
├── 06-typescript/              <-- Interfaces, Generics <T>, Utility Types
├── 07-react-fundamentos/       <-- JSX/TSX, Virtual DOM, Fiber, State Imutável
├── 08-react-hooks/             <-- useEffect Cleanup, useCallback, useMemo, useRef
├── 09-estado-global/           <-- Zustand, Stores, Seletores Atômicos, Persist
├── 10-api-tanstack-query/      <-- TanStack Query v5, Cache, Polling, Mutations
├── 11-nextjs-roteamento/       <-- Next.js App Router, RSC vs Client Components
├── 12-auth-frontend/           <-- JWT, Refresh Interceptors, Protected Routes
├── 13-performance-web/         <-- Code Splitting, Suspense, Web Workers, Lighthouse
├── 14-testes-frontend/         <-- Vitest, React Testing Library, Playwright
└── 15-projeto-final/           <-- Dashboard Completo de Gestão de Transportes
```

 Cada pasta de módulo contém:
- `README.md`: Capítulo completo do livro contendo:
  1. Teoria & Conceitos Avançados
  2. Bastidores & Sob o Capô (V8 Engine, Event Loop, Virtual DOM, Fiber, Hydration)
  3. Código em Ação ("Como a IA faz vs Como o Sênior faz")
  4. Perguntas de Entrevista Técnica
  5. Checklist de Revisão
- `exercicios.md`: Perguntas conceituais e fixação.
- `desafios.md`: Especificação do mini-projeto do módulo no domínio de Transportes.
- `referencias.md`: Links para documentação oficial MDN, React, TS.
- `base_modelo/`: Código de referência / gabarito completo para consulta visual.
- `projeto/`: Pasta **limpa** para o aluno escrever o código do zero.

---

## 🎯 Regra de Ouro de Aprendizado

> **Entender primeiro. Codificar depois. Decorar nunca.**
> - DIGITAR 100% DO CÓDIGO POR CONTA PRÓPRIA (SEM COPY/PASTE E SEM GERAR VIA IA NO PROJETO).
> - USAR A PASTA `base_modelo/` APENAS COMO GABARITO VISUAL SE TRAVAR.
