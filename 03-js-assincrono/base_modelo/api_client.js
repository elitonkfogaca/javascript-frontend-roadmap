// GABARITO DE REFERÊNCIA - Módulo 03
// Cliente HTTP Assíncrono com AbortController e Concorrência Resiliente (Promise.allSettled)

// 1. Busca com Timeout & Cancelamento por AbortController
async function buscarComTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const idTimeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(idTimeout);

    if (!response.ok) {
      throw new Error(`Erro HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(idTimeout);
    if (error.name === "AbortError") {
      console.error(`⏱️ Requisição para '${url}' excedeu o tempo limite de ${timeoutMs}ms e foi cancelada.`);
    } else {
      console.error(`❌ Erro ao buscar '${url}':`, error.message);
    }
    return null;
  }
}

// 2. Carregamento do Dashboard Paralelo & Resiliente com Promise.allSettled
async function carregarDashboardParalelo() {
  console.log("🚀 Iniciando carregamento do Dashboard de Transportes...");

  // Mocks de endpoints assíncronos simulados:
  const pMotoristas = new Promise((resolve) =>
    setTimeout(() => resolve([{ id: 1, nome: "Carlos" }, { id: 2, nome: "Ana" }]), 500)
  );

  const pFrotas = new Promise((resolve) =>
    setTimeout(() => resolve([{ placa: "ABC1234", status: "EM_TRANSITO" }]), 800)
  );

  const pAlertasFalhos = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("API de Alertas Temporariamente Fora do Ar")), 300)
  );

  // Executa em PARALELO sem que a falha de um painel derrube os outros:
  const [resMotoristas, resFrotas, resAlertas] = await Promise.allSettled([
    pMotoristas,
    pFrotas,
    pAlertasFalhos,
  ]);

  const motoristas = resMotoristas.status === "fulfilled" ? resMotoristas.value : [];
  const frotas = resFrotas.status === "fulfilled" ? resFrotas.value : [];
  const alertas = resAlertas.status === "fulfilled" ? resAlertas.value : [];

  if (resAlertas.status === "rejected") {
    console.warn("⚠️ Widget de Alertas indisponível:", resAlertas.reason.message);
  }

  console.log("✅ Dashboard Carregado com Sucesso!");
  console.log(`📌 Motoristas: ${motoristas.length} carregados`);
  console.log(`📌 Frotas: ${frotas.length} veículos carregados`);
  console.log(`📌 Alertas: ${alertas.length} ativos`);

  return { motoristas, frotas, alertas };
}

// Execução de teste do gabarito
carregarDashboardParalelo();
