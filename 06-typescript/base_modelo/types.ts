// GABARITO DE REFERÊNCIA - Módulo 06
// Tipagem Estrita do Domínio de Transportes e Generics Reutilizáveis

export type StatusViagem = "EM_ANDAMENTO" | "CONCLUIDA" | "CANCELADA";

export interface Motorista {
  id: string;
  nome: string;
  cpf: string;
  cnh: string;
  ativo: boolean;
  cadastradoEm: string;
}

export interface Viagem {
  id: string;
  motoristaId: string;
  origem: string;
  destino: string;
  status: StatusViagem;
  valorFrete: number;
}

// Interface Genérica para Respostas Paginadas de API
export interface Paginacao<T> {
  items: T[];
  total: number;
  pagina: number;
  porPagina: number;
}

// Utility Types para DTOs de Criação e Atualização
export type MotoristaCreateDTO = Omit<Motorista, "id" | "cadastradoEm">;
export type MotoristaUpdateDTO = Pick<Motorista, "id"> & Partial<Omit<Motorista, "id">>;

// Função Genérica para Mapeamento de Arrays (<TIn, TOut>)
export function mapearResposta<TIn, TOut>(items: TIn[], mapper: (item: TIn) => TOut): TOut[] {
  return items.map(mapper);
}

// Exemplo de uso do gabarito:
const motoristasMock: Motorista[] = [
  { id: "1", nome: "Carlos", cpf: "111", cnh: "999", ativo: true, cadastradoEm: "2026-01-01" },
];

const resResumida = mapearResposta(motoristasMock, (m) => ({
  id: m.id,
  nome: m.nome,
}));

console.log("📌 Gabarito TS Tipado:", resResumida);
