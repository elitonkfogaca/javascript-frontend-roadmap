# 📚 Módulo 15 — Projeto Final: Painel de Gestão de Transportes & Frotas em Tempo Real

> **Tempo estimado:** 20 a 30 horas  
> **Objetivo:** Integrar TODOS os conhecimentos adquiridos nos 15 módulos anteriores para construir uma aplicação web profissional em **React 19**, **TypeScript**, **Next.js / Vite**, **TanStack Query v5**, **Zustand**, **Leaflet Maps**, **Recharts** e **Vitest**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você terá construído com suas próprias mãos um **Painel de Gestão de Transportes de Produção**, aplicando:
1. Arquitetura limpa em camadas no Frontend (Components, Services, Stores, Hooks, Utils).
2. Telemetria GPS em tempo real de caminhões em mapa interativo (Leaflet / Mapbox).
3. Gerenciamento de Server State resiliente com TanStack Query (Polling, Cache, Optimistic Updates).
4. Gerenciamento de Estado Global de preferências e tema Dark Mode com Zustand.
5. Autenticação JWT com renovação automática de token via Interceptor.
6. Acessibilidade 100% (WCAG 2.1), SEO, Core Web Vitals > 90 e suíte de testes automatizados com Vitest e RTL.

---

## 🏗️ 1. Arquitetura do Sistema & Separação de Camadas

```
src/
├── app/                  <-- Rotas (Next.js App Router / React Router)
├── components/           <-- Componentes de Visão (UI Atomic / Reutilizáveis)
├── hooks/                <-- Custom Hooks para regras de negócio (useDebounce, useTelemetria)
├── services/             <-- Cliente HTTP de API com Interceptadores de Auth
├── stores/               <-- Estado Global leve com Zustand (Tema, Filtros)
├── types/                <-- Interfaces e Types estritos em TypeScript
└── utils/                <-- Utilitários (Formatadores de Moeda, Data, Debounce)
```

| Camada | Tecnologia | Responsabilidade Principal |
| :--- | :--- | :--- |
| **Visão / UI** | React 19 + Tailwind/CSS | Renderização declarativa, layout responsivo e acessibilidade (a11y) |
| **Server State** | TanStack Query v5 | Data fetching, cache cliente, polling de telemetria e optimistic updates |
| **Client State** | Zustand | Estado global de preferências (Tema Dark/Light, Filtros de pesquisa) |
| **Rede / Auth** | Axios / Fetch Wrapper | Injeção de Bearer Token e renovação automática via Refresh Token Interceptor |
| **Testes** | Vitest + RTL + Playwright | Garantia de regressão zero em testes de componentes e fluxo E2E de ponta a ponta |

---

## 💻 2. Checklist de Validação para Produção

### 1. Qualidade de Código & Tipagem
- [ ] Compilação estática do TypeScript sem erros: `tsc -b`.
- [ ] Linter sem nenhum aviso de alerta: `pnpm lint`.
- [ ] NENHUM uso de `any` ou `console.log` esquecido no código de produção.

### 2. Performance & Web Vitals
- [ ] Pontuação no Google Lighthouse > 90 em Performance, Acessibilidade e SEO.
- [ ] Code Splitting ativado em todas as rotas com `React.lazy` e `<Suspense>`.
- [ ] Imagens com formato WebP/AVIF e dimensões `width`/`height` explícitas (Zero CLS).

### 3. Segurança & Autenticação
- [ ] Refresh token interceptor tratando resposta 401 sem loop infinito.
- [ ] Formulários livres de vulnerabilidades XSS (sem `innerHTML` desprotegido).

---

## 📋 3. Requisitos do Projeto Final

- [ ] Tela de Login com autenticação JWT e tratamento de erros.
- [ ] Dashboard com Mapa Interativo mostrando a localização GPS atualizada dos caminhões em viagem.
- [ ] Grade de Métricas em CSS Grid com efeito Glassmorphism e Dark Mode responsivo.
- [ ] Tabela de Motoristas com Busca Debounced, Filtro de Status, Paginação e Modal Acessível.
- [ ] Gráfico de Custos de Frete e Consumo de Combustível com Recharts.
- [ ] Suíte de Testes Automatizados cobrindo os fluxos principais com Vitest e React Testing Library.
