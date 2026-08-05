// GABARITO DE REFERÊNCIA - Módulo 10
// Server State Management com TanStack Query v5 (Cache, Invalidação & Optimistic Updates)

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface Motorista {
  id: string;
  nome: string;
  cnh: string;
  ativo: boolean;
}

// 1. Query com StaleTime e Caching Otimizado
export function useMotoristasQuery() {
  return useQuery({
    queryKey: ["motoristas"],
    queryFn: async (): Promise<Motorista[]> => {
      const res = await fetch("/api/v1/motoristas");
      if (!res.ok) throw new Error("Falha ao carregar motoristas");
      return res.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutos sem requisições desnecessárias
  });
}

// 2. Query de Polling em Tempo Real para Telemetria
export function useTelemetriaPollingQuery(placa: string) {
  return useQuery({
    queryKey: ["telemetria", placa],
    queryFn: async () => {
      const res = await fetch(`/api/v1/telemetria/${placa}`);
      if (!res.ok) throw new Error("Erro no servidor de telemetria");
      return res.json();
    },
    refetchInterval: 3000, // Re-fetch automático a cada 3 segundos!
    enabled: Boolean(placa),
  });
}

// 3. Mutation de Inativação com Optimistic Update (Resposta em 0ms)
export function useInativarMotoristaMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/v1/motoristas/${id}/inativar`, { method: "PATCH" });
      if (!res.ok) throw new Error("Erro ao inativar motorista");
      return res.json();
    },

    onMutate: async (idInativado) => {
      await queryClient.cancelQueries({ queryKey: ["motoristas"] });
      const estadoAnterior = queryClient.getQueryData<Motorista[]>(["motoristas"]);

      // Atualiza a tela em 0ms:
      queryClient.setQueryData<Motorista[]>(["motoristas"], (antigos) =>
        antigos?.map((m) => (m.id === idInativado ? { ...m, ativo: false } : m))
      );

      return { estadoAnterior };
    },

    onError: (err, id, context) => {
      if (context?.estadoAnterior) {
        queryClient.setQueryData(["motoristas"], context.estadoAnterior);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["motoristas"] });
    },
  });
}
