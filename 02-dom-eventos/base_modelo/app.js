// GABARITO DE REFERÊNCIA - Módulo 02
// Manipulação de DOM performática com DocumentFragment e Event Delegation

let listaMotoristas = [
  { id: "1", nome: "Carlos Eduardo", cpf: "111.222.333-44", cnh: "123456789" },
  { id: "2", nome: "Ana Maria Silva", cpf: "555.666.777-88", cnh: "987654321" },
];

const form = document.querySelector("#form-motorista");
const tbody = document.querySelector("#tabela-body");
const inputBusca = document.querySelector("#input-busca");

// 1. Renderização Performática usando DocumentFragment e textContent (Seguro contra XSS)
function renderizarTabela(motoristas = listaMotoristas) {
  tbody.textContent = "";

  const fragmento = document.createDocumentFragment();

  motoristas.forEach((m) => {
    const tr = document.createElement("tr");

    const tdNome = document.createElement("td");
    tdNome.textContent = m.nome;

    const tdCpf = document.createElement("td");
    tdCpf.textContent = m.cpf;

    const tdCnh = document.createElement("td");
    tdCnh.textContent = m.cnh;

    const tdAcao = document.createElement("td");
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn-excluir";
    btnExcluir.dataset.action = "excluir";
    btnExcluir.dataset.id = m.id;
    btnExcluir.textContent = "Excluir";

    tdAcao.appendChild(btnExcluir);
    tr.appendChild(tdNome);
    tr.appendChild(tdCpf);
    tr.appendChild(tdCnh);
    tr.appendChild(tdAcao);

    fragmento.appendChild(tr);
  });

  tbody.appendChild(fragmento);
}

// 2. Submissão de Formulário com preventDefault
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.querySelector("#input-nome").value.trim();
  const cpf = document.querySelector("#input-cpf").value.trim();
  const cnh = document.querySelector("#input-cnh").value.trim();

  if (!nome || !cpf || !cnh) return;

  const novoMotorista = {
    id: crypto.randomUUID(),
    nome,
    cpf,
    cnh,
  };

  listaMotoristas.push(novoMotorista);
  renderizarTabela();
  form.reset();
});

// 3. EVENT DELEGATION no Tbody para Botão Excluir (Trata botões atuais e futuros!)
tbody.addEventListener("click", (e) => {
  const btnExcluir = e.target.closest("[data-action='excluir']");
  if (!btnExcluir) return;

  const idParaExcluir = btnExcluir.dataset.id;
  listaMotoristas = listaMotoristas.filter((m) => m.id !== idParaExcluir);

  // Remove a linha do DOM diretamente com animação suave
  const linhaTr = btnExcluir.closest("tr");
  linhaTr?.remove();
});

// 4. Busca em Tempo Real
inputBusca.addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase().trim();
  const filtrados = listaMotoristas.filter((m) => m.nome.toLowerCase().includes(termo));
  renderizarTabela(filtrados);
});

// Inicializa a tabela
renderizarTabela();
