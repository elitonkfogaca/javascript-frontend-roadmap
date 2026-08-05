# 🏆 Desafios do Módulo 09

### Mini-Projeto: Store Global de Preferências da Frota com Zustand

Crie a store Zustand em `projeto/src/stores/useFrotaStore.ts`.

#### Requisitos:
1. `tema`: "light" | "dark" com ação `alternarTema()`.
2. `filtros`: `{ busca: string, apenasAtivos: boolean }` com ação `setFiltros()`.
3. Middleware `persist` ativado para salvar a preferência no `localStorage`.
