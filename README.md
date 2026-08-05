# 🟨 JavaScript & Frontend Roadmap
> **Do Desenvolvedor Web ao Engenheiro Frontend Profissional em JavaScript, TypeScript & React**

Bem-vindo ao **JavaScript & Frontend Roadmap**! Este repositório é um guia completo de estudos e referência técnica em formato de livro/manual em Markdown, criado para quem deseja dominar o desenvolvimento de interfaces modernas, acessíveis e de altíssima performance com **JavaScript (ES6+)**, **TypeScript**, **React 19**, **Next.js App Router**, **TanStack Query**, **CSS Moderno / Design Systems**, **Vitest** e **Playwright**.

---

## 🎯 Filosofia de Aprendizado

- **Entender primeiro. Codificar depois. Decorar nunca.**
- **Sem exemplos fictícios superficiais:** Todo o código é baseado em cenários do mundo real (Dashboard de Gestão de Transportes, Telemetria de Frotas, Monitoramento de Veículos em Tempo Real, Mapas e Relatórios).
- **IA como Ferramenta:** Em cada capítulo você aprenderá a diferença entre *"Como a IA normalmente faz"* e *"Como um Engenheiro Frontend Sênior constrói para produção"*.

---

## 🧠 Regras de Ouro de Estudo: Digitar para Aprender (Foco & TDAH)

> [!IMPORTANT]
> **1. NUNCA USE IA PARA GERAR O CÓDIGO DO SEU PROJETO**  
> O objetivo deste roadmap é construir sua autonomia técnica. Se você pedir para a IA escrever o código do seu desafio na pasta `projeto/`, você desliga o aprendizado ativo e impede a fixação cognitiva. A IA deve ser usada apenas como tutora teórica para tirar dúvidas.

> [!TIP]
> **2. DIGITE CADA LINHA DE CÓDIGO (PROIBIDO COPIAR E COLAR)**  
> A memória muscular, o entendimento de seletores, Hooks e manipulação do Virtual DOM só ocorrem quando **seus dedos digitam o código no editor**. Mesmo ao consultar exemplos ou documentações, **digite caractere por caractere**, entenda o que cada linha faz e evite o `Ctrl+C / Ctrl+V`.

> [!NOTE]
> **3. COMO USAR A PASTA `base_modelo/` (GABARITO DE SEGURANÇA)**  
> Cada módulo possui uma pasta `base_modelo/` contendo uma implementação de referência. Ela existe como uma **rede de segurança contra a frustração**.  
> - Se você travar em um problema, abra a `base_modelo/` para entender visualmente a lógica.
> - **Depois de entender, feche o arquivo do gabarito e DIGITE a solução com suas próprias mãos na pasta `projeto/`.**

> [!NOTE]
> **4. RITMO E FOCO ADAPTADO (EXCELENTE PARA TDAH)**  
> Este material foi estruturado em micro-metas claras para evitar a sobrecarga cognitiva (*overwhelm*). Estude em blocos focados (ex: 25-30 minutos), conclua um desafio de cada vez e comemore o progresso a cada checklist marcado!

---

## 📚 Estrutura dos Módulos

| Módulo | Título | Foco Principal |
| :--- | :--- | :--- |
| [Módulo 00](file:///c:/www/javascript-frontend-roadmap/00-preparacao/README.md) | **Ambiente Frontend & Ferramental** | Node.js 22+, `pnpm`/`npm`, Vite, ESLint, Prettier, Chrome DevTools, Lighthouse |
| [Módulo 01](file:///c:/www/javascript-frontend-roadmap/01-js-fundamentos/README.md) | **JavaScript Moderno (ES6+) & Runtime** | Event Loop (Call Stack, Task Queue, Microtasks), Escopo, Closures, Mutabilidade, Destructuring |
| [Módulo 02](file:///c:/www/javascript-frontend-roadmap/02-dom-eventos/README.md) | **Manipulação de DOM & Eventos (Vanilla JS)** | DOM Tree, Event Delegation, Event Bubbling/Capturing, Custom Events, Form Validation Nativa |
| [Módulo 03](file:///c:/www/javascript-frontend-roadmap/03-js-assincrono/README.md) | **JavaScript Assíncrono Profissional** | Promises, `async/await`, `Promise.allSettled`, Fetch API, `AbortController`, Tratamento de Erros |
| [Módulo 04](file:///c:/www/javascript-frontend-roadmap/04-html-a11y-seo/README.md) | **HTML5 Semântico, Acessibilidade (a11y) & SEO** | Elementos semânticos, WCAG 2.1, WAI-ARIA (`aria-label`, `aria-live`), Meta Tags, Core Web Vitals |
| [Módulo 05](file:///c:/www/javascript-frontend-roadmap/05-css-design-system/README.md) | **CSS Moderno, Layouts & Design System** | Flexbox, CSS Grid, Variáveis CSS, HSL Tailored Colors, Glassmorphism, Micro-animações, Typography |
| [Módulo 06](file:///c:/www/javascript-frontend-roadmap/06-typescript/README.md) | **TypeScript: Tipagem Estática & Avançada** | Interfaces vs Types, Generics (`<T>`), Utility Types (`Partial`, `Pick`, `Omit`, `Record`), `as const` |
| [Módulo 07](file:///c:/www/javascript-frontend-roadmap/07-react-fundamentos/README.md) | **React 19: Componentização & JSX** | JSX/TSX, Virtual DOM, React Fiber, Props, State (`useState`), Imutabilidade no Estado |
| [Módulo 08](file:///c:/www/javascript-frontend-roadmap/08-react-hooks/README.md) | **React Hooks em Profundidade** | `useEffect` (Cleanup & Dependencies), `useCallback`, `useMemo`, `useRef`, Custom Hooks |
| [Módulo 09](file:///c:/www/javascript-frontend-roadmap/09-estado-global/README.md) | **Gerenciamento de Estado Global** | Context API + `useReducer`, **Zustand** (Estado global leve e performático), Persistência local |
| [Módulo 10](file:///c:/www/javascript-frontend-roadmap/10-api-tanstack-query/README.md) | **Consumo de APIs & Caching no Client** | **TanStack Query (React Query)**, `staleTime`, `gcTime`, Mutations, Optimistic Updates, Polling |
| [Módulo 11](file:///c:/www/javascript-frontend-roadmap/11-nextjs-roteamento/README.md) | **Roteamento & Frameworks (Next.js / React Router)** | React Router 6+, Next.js App Router (`layout.tsx`, `page.tsx`), Server Components vs Client Components |
| [Módulo 12](file:///c:/www/javascript-frontend-roadmap/12-auth-frontend/README.md) | **Autenticação & Segurança no Frontend** | JWT no Client, HTTP-only Cookies, Refresh Token Interceptors (Axios/Fetch), Proteção de Rotas Privadas |
| [Módulo 13](file:///c:/www/javascript-frontend-roadmap/13-performance-web/README.md) | **Performance & Web Vitals** | Code Splitting (`React.lazy`, `Suspense`), Image Optimization, Debounce/Throttle, Web Workers, Bundle Analyzer |
| [Módulo 14](file:///c:/www/javascript-frontend-roadmap/14-testes-frontend/README.md) | **Testes Automatizados Profissionais** | **Vitest** + **React Testing Library**, Mocks de API com **MSW (Mock Service Worker)**, Testes E2E com **Playwright** |
| [Módulo 15](file:///c:/www/javascript-frontend-roadmap/15-projeto-final/README.md) | **Projeto Final: Painel de Gestão de Frotas** | Dashboard SPA/SSR completo com Mapa Interativo (Leaflet), Gráficos (Recharts), Dark Mode e Auth |

---

## 🛠️ Ferramentas Utilizadas

- **Linguagem**: JavaScript (ES6+) & TypeScript 5+
- **Bundler & Tooling**: Vite & Node.js 22+
- **Biblioteca/Framework**: React 19 / Next.js
- **Estilização**: Vanilla CSS Moderno / Tailwind CSS / CSS Modules
- **Gerenciamento de Estado**: Zustand & Context API
- **Data Fetching & Cache**: TanStack Query (React Query v5)
- **Testes**: Vitest, React Testing Library & Playwright
- **Qualidade de Código**: ESLint & Prettier

---

## 🚀 Como Utilizar Este Repositório

1. Navegue até o módulo desejado (começando pelo [Módulo 00](file:///c:/www/javascript-frontend-roadmap/00-preparacao/README.md)).
2. Leia atentamente o `README.md` de cada módulo para absorver os conceitos teóricos e práticos.
3. Execute os exercícios em `exercicios.md` para fixar a sintaxe e a mecânica.
4. Desenvolva os desafios e mini-projetos propostos em `desafios.md` digitando seu código do zero na pasta `projeto/`.
5. Consulte `referencias.md` para aprofundar seu conhecimento na documentação oficial (MDN, React, TypeScript).

---
*roadmap mantido e construído para evolução contínua em Engenharia Frontend.*
