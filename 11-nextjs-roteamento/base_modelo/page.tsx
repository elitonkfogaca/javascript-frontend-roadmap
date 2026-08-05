// GABARITO DE REFERÊNCIA - Módulo 11 (App Router Page - React Server Component)

export interface Veiculo {
  placa: string;
  modelo: string;
  status: string;
}

// Renderizado 100% no Servidor Node.js (Zero bytes de JS enviados ao client!)
export default async function DashboardPage() {
  // Fetch direto sem expor segredos no browser:
  const res = await fetch("http://api-backend/frotas", { cache: "no-store" });
  const veiculos: Veiculo[] = res.ok ? await res.json() : [];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Painel de Veículos em Operação</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {veiculos.map((v) => (
          <div key={v.placa} className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
            <h3 className="font-bold text-lg">{v.placa}</h3>
            <p className="text-slate-400">{v.modelo}</p>
            <span className="text-xs px-2 py-1 bg-sky-500/20 text-sky-300 rounded font-bold">
              {v.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
