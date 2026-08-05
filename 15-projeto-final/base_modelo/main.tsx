// GABARITO DE REFERÊNCIA - Módulo 15 (Ponto de Entrada da Aplicação)
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <h1>Dashboard Final de Gestão de Transportes & Frotas</h1>
      </div>
    </QueryClientProvider>
  </React.StrictMode>
);
