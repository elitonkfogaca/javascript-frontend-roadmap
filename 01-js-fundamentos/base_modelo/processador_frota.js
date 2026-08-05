// GABARITO DE REFERÊNCIA - Módulo 01
// Mini-Projeto: Processador Imutável de Frota em Vanilla JS (ES6+)

const FROTA_INICIAL = [
  { placa: "ABC1234", motorista: "Carlos Eduardo", status: "EM_TRANSITO", km: 45000, telemetria: { velocidade: 80 } },
  { placa: "XYZ9999", motorista: "Ana Maria", status: "DISPONIVEL", km: 120000, telemetria: { velocidade: 0 } },
  { placa: "KGT5544", motorista: "Roberto Silva", status: "EM_TRANSITO", km: 89000, telemetria: { velocidade: 75 } },
];

// 1. Adicionar Veículo (Imutável com Spread Operator)
function adicionarVeiculo(frota, novoVeiculo) {
  return [
    ...frota,
    {
      ...novoVeiculo,
      id: crypto.randomUUID(),
      cadastradoEm: new Date().toISOString(),
    },
  ];
}

// 2. Filtrar Veículos em Trânsito
function filtrarVeiculosEmTransito(frota) {
  return frota.filter((v) => v.status === "EM_TRANSITO");
}

// 3. Calcular KM Total da Frota (.reduce)
function calcularKmTotalFrota(frota) {
  return frota.reduce((acumulado, v) => acumulado + v.km, 0);
}

// 4. Atualizar Status do Veículo de Forma Imutável
function atualizarStatusVeiculo(frota, placa, novoStatus) {
  return frota.map((v) => (v.placa === placa ? { ...v, status: novoStatus } : v));
}

// 5. Cópia Profunda da Frota (Deep Copy com structuredClone)
function clonarFrotaSemVazamento(frota) {
  return structuredClone(frota);
}

// EXECUÇÃO E TESTE DO GABARITO
console.log("=== GABARITO MÓDULO 01 — PROCESSADOR DE FROTA ===");

console.log("\n1. Frota Inicial:", FROTA_INICIAL.length, "veículos");
console.log("KM Total Inicial:", calcularKmTotalFrota(FROTA_INICIAL), "km");

const novaFrota = adicionarVeiculo(FROTA_INICIAL, {
  placa: "NEW8888",
  motorista: "Juliana Lima",
  status: "DISPONIVEL",
  km: 1500,
  telemetria: { velocidade: 0 },
});

console.log("\n2. Nova Frota após adição (Imutável):", novaFrota.length, "veículos");
console.log("Frota original intacta?", FROTA_INICIAL.length === 3 ? "✅ SIM" : "❌ NÃO");

const emTransito = filtrarVeiculosEmTransito(novaFrota);
console.log("\n3. Veículos em Trânsito:", emTransito.map((v) => `${v.placa} (${v.motorista})`));

const frotaAtualizada = atualizarStatusVeiculo(novaFrota, "XYZ9999", "EM_TRANSITO");
console.log("\n4. Status atualizado do XYZ9999:", frotaAtualizada.find((v) => v.placa === "XYZ9999")?.status);

console.log("\n==================================================");
