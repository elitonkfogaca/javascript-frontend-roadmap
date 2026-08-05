// GABARITO DE REFERÊNCIA - Módulo 15 (Ponto de Entrada da Aplicação Completa)
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos de cache
      retry: 2,
    },
  },
});

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-8">
      <header className="mb-8 border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-extrabold text-sky-400">
          🚛 Painel Completo de Gestão de Transportes & Frotas
        </h1>
        <p className="text-slate-400">
          Sistema integrado com Telemetria em Tempo Real, Autenticação JWT e React Query.
        </p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
          <h3 className="text-slate-400 font-semibold text-sm">VEÍCULOS EM VIAGEM</h3>
          <p className="text-4xl font-extrabold text-sky-400 mt-2">42</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
          <h3 className="text-slate-400 font-semibold text-sm">MOTORISTAS ATIVOS</h3>
          <p className="text-4xl font-extrabold text-emerald-400 mt-2">128</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
          <h3 className="text-slate-400 font-semibold text-sm">ALERTAS DE TELEMETRIA</h3>
          <p className="text-4xl font-extrabold text-amber-400 mt-2">3</p>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
