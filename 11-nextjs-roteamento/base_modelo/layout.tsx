// GABARITO DE REFERÊNCIA - Módulo 11 (App Router Layout - Server Component)
import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {/* Sidebar Compartilhada que não re-renderiza entre trocas de aba */}
      <aside className="w-64 border-r border-slate-800 p-6 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-sky-400">Gestão de Frotas</h2>
        <nav className="flex flex-col gap-2">
          <a href="/dashboard" className="p-2 rounded hover:bg-slate-800">📊 Dashboard</a>
          <a href="/dashboard/motoristas" className="p-2 rounded hover:bg-slate-800">🚛 Motoristas</a>
          <a href="/dashboard/telemetria" className="p-2 rounded hover:bg-slate-800">📡 Telemetria</a>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
