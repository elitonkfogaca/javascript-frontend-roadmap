// GABARITO DE REFERÊNCIA - Módulo 10
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useMotoristasQuery() {
  return useQuery({
    queryKey: ["motoristas"],
    queryFn: async () => {
      const res = await fetch("/api/motoristas");
      if (!res.ok) throw new Error("Falha ao buscar motoristas");
      return res.json();
    },
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}
