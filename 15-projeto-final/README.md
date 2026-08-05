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

## 🏗️ Arquitetura do Projeto Final

```
src/
├── app/                  <-- Rotas (Next.js App Router / React Router)
├── components/           <-- Componentes de Visão (UI atomic / Reutilizáveis)
├── hooks/                <-- Custom Hooks para regras de negócio (useDebounce, useTelemetria)
├── services/             <-- Cliente HTTP de API com Interceptadores de Auth
├── stores/               <-- Estado Global leve com Zustand (Tema, Filtros)
├── types/                <-- Interfaces e Types estritos em TypeScript
└── utils/                <-- Utilitários (Formatadores de Moeda, Data, Debounce)
```

---

## 📋 Requisitos do Projeto Final

- [ ] Tela de Login com autenticação JWT e tratamento de erros.
- [ ] Dashboard com Mapa Interativo mostrando a localização GPS atualizada dos caminhões em viagem.
- [ ] Grade de Métricas em CSS Grid com efeito Glassmorphism e Dark Mode responsivo.
- [ ] Tabela de Motoristas com Busca Debounced, Filtro de Status, Paginação e Modal Acessível.
- [ ] Gráfico de Custos de Frete e Consumo de Combustível com Recharts.
- [ ] Suíte de Testes Automatizados cobrindo os fluxos principais com Vitest e React Testing Library.
