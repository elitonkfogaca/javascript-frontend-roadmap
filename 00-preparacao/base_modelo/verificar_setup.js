// GABARITO DE REFERÊNCIA - Módulo 00
// Script de verificação de setup do ambiente Frontend (Node, Pnpm/Npm, Vite)

console.log("==================================================");
console.log("🟨 VERIFICAÇÃO DE SETUP DE AMBIENTE FRONTEND");
console.log("==================================================");

function verificarAmbiente() {
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.replace("v", "").split(".")[0], 10);

  console.log(`📌 Versão do Node.js instalada: ${nodeVersion}`);
  console.log(`📌 Sistema Operacional: ${process.platform} (${process.arch})`);

  if (majorVersion >= 18) {
    console.log("✅ Node.js 18+ detectado! Compatível com Vite e React 19.");
  } else {
    console.warn("⚠️ Recomenda-se atualizar o Node.js para a versão 22 LTS.");
  }

  console.log("\n🚀 Comandos para criar seu primeiro projeto Vite com React e TS:");
  console.log("   pnpm create vite projeto --template react-ts");
  console.log("   cd projeto && pnpm install && pnpm dev");
  console.log("==================================================");
}

verificarAmbiente();
