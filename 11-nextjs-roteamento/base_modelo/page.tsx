// GABARITO DE REFERÊNCIA - Módulo 11 (Server Component Next.js App Router)
export default async function DashboardPage() {
  // Executado 100% no Servidor Node.js
  const res = await fetch("https://api.exemplo.com/frota", { cache: "no-store" });
  const dados = await res.json();

  return (
    <div>
      <h1>Painel de Frota em Tempo Real</h1>
      <p>Veículos Monitorados: {dados.length}</p>
    </div>
  );
}
