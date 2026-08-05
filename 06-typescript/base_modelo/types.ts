// GABARITO DE REFERÊNCIA - Módulo 06
export type StatusViagem = "EM_ANDAMENTO" | "CONCLUIDA" | "CANCELADA";

export interface Paginacao<T> {
  items: T[];
  total: number;
  pagina: number;
  porPagina: number;
}

export function mapearResposta<TIn, TOut>(items: TIn[], mapper: (item: TIn) => TOut): TOut[] {
  return items.map(mapper);
}
