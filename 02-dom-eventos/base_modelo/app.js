// GABARITO DE REFERÊNCIA - Módulo 02
const tbody = document.querySelector("#tabela-body");
const form = document.querySelector("#form-motorista");

// Event Delegation no Tbody para Botão Excluir
if (tbody) {
  tbody.addEventListener("click", (e) => {
    const btnExcluir = e.target.closest("[data-action='excluir']");
    if (btnExcluir) {
      const linha = btnExcluir.closest("tr");
      linha.remove();
    }
  });
}
