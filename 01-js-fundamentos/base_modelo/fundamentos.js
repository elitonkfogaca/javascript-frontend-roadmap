// GABARITO DE REFERÊNCIA - Módulo 01 (Apenas para consulta visual!)

const FROTA_INICIAL = [
  { placa: "ABC1234", motorista: "Carlos", status: "EM_TRANSITO", km: 45000 },
  { placa: "XYZ9999", motorista: "Ana", status: "DISPONIVEL", km: 120000 },
];

// 1. Adicionar Veículo (Imutável)
function adicionarVeiculo(frota, novoVeiculo) {
  return [...frota, { ...novoVeiculo, id: crypto.randomUUID() }];
}

// 2. Filtrar Em Trânsito
function filtrarVeiculosEmTransito(frota) {
  return frota.filter((v) => v.status === "EM_TRANSITO");
}

// 3. Calcular KM Total
function calcularKmTotalFrota(frota) {
  return frota.reduce((acc, v) => acc + v.km, 0);
}

// 4. Atualizar Status (Imutável)
function atualizarStatusVeiculo(frota, placa, novoStatus) {
  return frota.map((v) => (v.placa === placa ? { ...v, status: novoStatus } : v));
}

console.log("--- Testando Referência Módulo 01 ---");
console.log("KM Total:", calcularKmTotalFrota(FROTA_INICIAL));
