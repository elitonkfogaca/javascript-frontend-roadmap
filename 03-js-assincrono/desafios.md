# 🏆 Desafios do Módulo 03

### Mini-Projeto: Dashboard Fetcher de Telemetria com Tratamento Resiliente

Crie um módulo em `projeto/api_client.js`.

#### Requisitos:
1. `carregarDashboardParalelo()`: Usa `Promise.allSettled` para buscar dados de motoristas e frotas de APIs públicas ou mocks.
2. `buscarComTimeout(url, timeoutMs)`: Cancela a requisição com `AbortController` se o tempo exceder o limite.
