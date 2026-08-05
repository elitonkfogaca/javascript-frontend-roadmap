# 🏆 Desafios do Módulo 08

### Mini-Projeto: Custom Hook `useDebounce` e Busca de Motoristas

Crie o Custom Hook em `projeto/src/hooks/useDebounce.ts`.

#### Requisitos:
1. `useDebounce<T>(value: T, delayMs: number): T`: Retorna o valor atualizado apenas após `delayMs` sem digitação.
2. Utilizar `useEffect` e `setTimeout` com a devida Cleanup Function `clearTimeout`.
3. Aplicar no input de pesquisa de motoristas para evitar chamadas excessivas a cada tecla digitada.
