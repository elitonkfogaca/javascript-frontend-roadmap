# 🏆 Desafios do Módulo 10

### Mini-Projeto: TanStack Query para Telemetria de Frota com Polling

Crie os Hooks de Query em `projeto/src/hooks/useTelemetriaQuery.ts`.

#### Requisitos:
1. `useQuery` com `refetchInterval: 3000` para atualizar a posição do caminhão a cada 3 segundos.
2. `useMutation` para cadastrar novos caminhões com invalidação automática de cache no `onSuccess`.
