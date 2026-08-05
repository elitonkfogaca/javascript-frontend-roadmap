// GABARITO DE REFERÊNCIA - Módulo 09
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FiltrosFrota {
  busca: string;
  apenasAtivos: boolean;
}

interface FrotaStoreState {
  tema: "light" | "dark";
  filtros: FiltrosFrota;
  alternarTema: () => void;
  setFiltros: (novosFiltros: Partial<FiltrosFrota>) => void;
}

export const useFrotaStore = create<FrotaStoreState>()(
  persist(
    (set) => ({
      tema: "dark",
      filtros: { busca: "", apenasAtivos: true },
      alternarTema: () => set((s) => ({ tema: s.tema === "light" ? "dark" : "light" })),
      setFiltros: (novos) => set((s) => ({ filtros: { ...s.filtros, ...novos } })),
    }),
    { name: "frota-preferences" }
  )
);
