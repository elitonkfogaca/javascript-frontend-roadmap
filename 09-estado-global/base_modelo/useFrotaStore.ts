// GABARITO DE REFERÊNCIA - Módulo 09
// Store Global Zustand com Seletores Atômicos e Middleware Persist

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface FiltrosFrota {
  busca: string;
  apenasAtivos: boolean;
  categoria?: string;
}

export interface FrotaStoreState {
  tema: "light" | "dark";
  filtros: FiltrosFrota;
  alternarTema: () => void;
  setBusca: (termo: string) => void;
  setApenasAtivos: (somenteAtivos: boolean) => void;
  resetFiltros: () => void;
}

const FILTROS_INICIAIS: FiltrosFrota = {
  busca: "",
  apenasAtivos: true,
};

export const useFrotaStore = create<FrotaStoreState>()(
  persist(
    (set) => ({
      tema: "dark",
      filtros: FILTROS_INICIAIS,

      alternarTema: () =>
        set((state) => {
          const novoTema = state.tema === "light" ? "dark" : "light";
          document.documentElement.setAttribute("data-theme", novoTema);
          return { tema: novoTema };
        }),

      setBusca: (busca) =>
        set((state) => ({
          filtros: { ...state.filtros, busca },
        })),

      setApenasAtivos: (apenasAtivos) =>
        set((state) => ({
          filtros: { ...state.filtros, apenasAtivos },
        })),

      resetFiltros: () => set({ filtros: FILTROS_INICIAIS }),
    }),
    {
      name: "frota-preferences-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
