# 🏆 Desafios do Módulo 06

### Mini-Projeto: Tipagem Estrita do Domínio de Transportes em TS

Crie um arquivo TypeScript `projeto/types.ts`.

#### Requisitos:
1. Define a união discriminada `StatusViagem = "EM_ANDAMENTO" | "CONCLUIDA" | "CANCELADA"`.
2. Cria a interface genérica `Paginacao<T>` contendo `items: T[]`, `total: number`, `pagina: number`, `porPagina: number`.
3. Cria a função genérica `mapearResposta<TIn, TOut>(dados: TIn[], fn: (item: TIn) => TOut): TOut[]`.
