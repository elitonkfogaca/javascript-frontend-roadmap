# 📚 Módulo 02 — Manipulação de DOM & Eventos (Vanilla JS)

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Manipular a Árvore DOM nativa com alta performance, compreender o mecanismo de Event Delegation, capturar eventos de teclado/formulário e entender o ciclo de renderização do navegador (**Reflow, Repaint & Composite**).

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a relação entre a **DOM Tree**, a **CSSOM Tree** e a **Render Tree** no motor de renderização dos navegadores (Blink/Gecko).
2. Distinguir o custo de performance entre operações que disparam **Reflow** (Layout), **Repaint** (Pintura) ou apenas **Composite** (Composição via GPU).
3. Utilizar seletores nativos modernos com precisão: `querySelector`, `querySelectorAll`, `closest`, `matches`.
4. Dominar o padrão **Event Delegation**: registrar manipuladores no pai para economizar memória e tratar nós criados dinamicamente.
5. Entender as três fases dos eventos: **Capturing Phase, Target Phase e Bubbling Phase**.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Como o Navegador Renderiza uma Página Web

```
[HTML]  ──► [DOM Tree]   ──┐
                           ├──► [Render Tree] ──► [Layout / Reflow] ──► [Paint / Repaint] ──► [Composite (GPU)]
[CSS]   ──► [CSSOM Tree] ──┘
```

### 2. O Custo das Alterações no DOM

| Operação CSS | Altera Geometria? | Dispara Reflow? | Dispara Repaint? | Custo no Browser |
| :--- | :---: | :---: | :---: | :--- |
| Alterar `width`, `height`, `margin`, `fontSize` | ✅ Sim | ✅ **SIM** | ✅ **SIM** | 🔴 Péssimo (Re-calcula o layout de toda a página) |
| Alterar `color`, `background-color`, `box-shadow` | ❌ Não | ❌ Não | ✅ **SIM** | 🟡 Moderado (Re-pinta pixels na tela) |
| Alterar `transform: translate(...)`, `opacity` | ❌ Não | ❌ Não | ❌ Não | 🟢 **Ultrarrápido** (Processado direto na Placa de Vídeo / GPU) |

---

## 🔬 2. Bastidores & Sob o Capô: Event Delegation & Event Bubbling

### 1. As 3 Fases de um Evento no DOM

Quando você clica em um botão dentro de uma linha de tabela, o evento realiza um caminho em forma de "U":

```
[ window ] ──────────────────────────┐ (1. Capturing Phase - Descida)
   │                                 │
   ▼                                 ▲
[ document ]                         │
   │                                 │
   ▼                                 │ (3. Bubbling Phase - Subida)
[ <tbody> ]                          │  ◄── O Event Delegation escuta AQUI!
   │                                 │
   ▼                                 │
[ <button id="btn"> ] ───────────────┘ (2. Target Phase - Alvo do Clique)
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Renderização e Exclusão Dinâmica de Tabela de Motoristas

#### ❌ Como a IA normalmente faz (Inner HTML desprotegido contra XSS e múltiplos Reflows no loop):
```javascript
function renderizarTabelaRuim(motoristas) {
  const tbody = document.querySelector("#tbody");
  tbody.innerHTML = "";

  // BUG 1: Reflow a cada iteração! BUG 2: Vulnerabilidade a XSS se motorista.nome contiver scripts!
  motoristas.forEach((m) => {
    tbody.innerHTML += `<tr><td>${m.nome}</td><td><button onclick="excluir('${m.id}')">X</button></td></tr>`;
  });
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (DocumentFragment + Event Delegation):
```javascript
function renderizarTabelaPerformática(motoristas) {
  const tbody = document.querySelector("#tbody");
  tbody.textContent = ""; // Limpa sem interpretar HTML!

  // DocumentFragment acumula alterações em memória RAM sem disparar Reflow no DOM real:
  const fragmento = document.createDocumentFragment();

  motoristas.forEach((m) => {
    const tr = document.createElement("tr");
    
    const tdNome = document.createElement("td");
    tdNome.textContent = m.nome; // Seguro contra XSS!

    const tdAcao = document.createElement("td");
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.dataset.action = "excluir";
    btnExcluir.dataset.id = m.id;
    btnExcluir.textContent = "Excluir";

    tdAcao.appendChild(btnExcluir);
    tr.appendChild(tdNome);
    tr.appendChild(tdAcao);
    fragmento.appendChild(tr);
  });

  // Insere todas as linhas de uma única vez (APENAS 1 REFLOW!):
  tbody.appendChild(fragmento);
}

// Event Delegation no Tbody para tratar cliques atuais E FUTUROS:
document.querySelector("#tbody").addEventListener("click", (event) => {
  const btn = event.target.closest("[data-action='excluir']");
  if (!btn) return;

  const id = btn.dataset.id;
  excluirMotorista(id);
  btn.closest("tr")?.remove();
});
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Use GPU-Accelerated Animations":** Para micro-animações de hover ou cards deslizando, use APENAS `transform` e `opacity`. Elas rodam na GPU e não travam a thread principal do JavaScript.
2. **"Never Trust Input Data in innerHTML":** Ao exibir dados digitados por usuários ou vindos de APIs externas, use `element.textContent` para evitar **Cross-Site Scripting (XSS)**.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é o `IntersectionObserver` e por que ele é muito mais performático que ouvir o evento `window.addEventListener('scroll')`?**  
   *Resposta esperada:* O evento de `scroll` dispara centenas de vezes por segundo na thread principal, exigindo cálculos manuais com `getBoundingClientRect()` que forçam Reflows. O `IntersectionObserver` é uma API nativa assíncrona otimizada pelo browser que avisa quando um elemento entra ou sai da tela sem travar a UI (ideal para Lazy Loading de imagens e Infinite Scroll).

2. **Qual é a diferença entre `e.target` e `e.currentTarget` em um manipulador de evento?**  
   *Resposta esperada:* `e.target` é o elemento exato que disparou o evento (o nó mais profundo no Target Phase). `e.currentTarget` é o elemento no qual o event listener foi registrado (o elemento pai no Event Delegation).

---

## 📋 6. Checklist de Revisão

- [ ] Entendo o fluxo de renderização: DOM -> CSSOM -> Render Tree -> Reflow -> Repaint -> Composite.
- [ ] Sei criar listas dinâmicas usando `DocumentFragment` para evitar múltiplos Reflows.
- [ ] Sei implementar o padrão Event Delegation usando atributos `data-*`.
- [ ] Entendo a diferença entre `e.target` e `e.currentTarget`.
- [ ] Evito o uso desprotegido de `innerHTML` para prevenir ataques XSS.
