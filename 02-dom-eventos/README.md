# 📚 Módulo 02 — Manipulação de DOM & Eventos (Vanilla JS)

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Manipular a Árvore DOM nativa com máxima performance, compreender o mecanismo de Event Delegation, capturar eventos de teclado/formulário e criar interfaces dinâmicas sem depender de frameworks.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a estrutura da **DOM Tree (Document Object Model)** e o impacto de manipulações de DOM no ciclo de renderização do navegador (**Reflow e Repaint**).
2. Utilizar seletores nativos modernos com precisão: `querySelector`, `querySelectorAll`, `closest`, `matches`.
3. Dominar o padrão de alta performance **Event Delegation**: registrar manipuladores de eventos no elemento pai para economizar memória e lidar com elementos criados dinamicamente.
4. Compreender as três fases dos eventos: **Capturing Phase, Target Phase e Bubbling Phase**.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Seletores Modernos e o método `closest()`

Em vez de encadear navegações frágeis pelo DOM como `element.parentElement.parentElement`, o JavaScript moderno oferece o método `.closest(seletor)`:

```javascript
// Busca o ancestral mais próximo que atenda ao seletor CSS especificado:
const cardLinha = evento.target.closest(".card-motorista");
```

---

## 🔬 2. Bastidores & Sob o Capô: Reflow, Repaint & Event Delegation

### 1. Reflow vs Repaint

Toda vez que você altera a estrutura geométrica do DOM (largura, altura, adição/remoção de nós), o navegador executa um **Reflow** (re-cálculo da posição física de cada elemento na tela), seguido de um **Repaint** (re-pintura de pixels).

* **Reflow é caro!** Alterar a propriedade `.innerHTML` dentro de um laço `for` de 1.000 itens causa 1.000 Reflows e trava o navegador.
* **Solução:** Use `DocumentFragment` ou acumule as alterações em memória para realizar uma única alteração no DOM.

### 2. Event Delegation

Em vez de pendurar 1.000 event listeners individuais em uma tabela com 1.000 linhas:

```
Padrão Ruim (1000 Listeners):
[ <tr> Listener ] [ <tr> Listener ] ... [ <tr> Listener ] -> Alto consumo de memória!

Event Delegation (1 Listener no <tbody>):
[ <tbody> LISTENER ÚNICO ] ◄── Intercepta o evento subindo via Bubbling!
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Tabela Interativa de Motoristas com Exclusão Dinâmica

#### ❌ Como a IA normalmente faz (Vazamento de memória com listeners individuais):
```javascript
// Adiciona um listener para CADA botão de exclusão:
document.querySelectorAll(".btn-excluir").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.parentElement.parentElement.remove();
  });
});
```
*Problema:* Se novos motoristas forem adicionados dinamicamente à tabela via AJAX/Fetch, os novos botões NÃO terão o listener associado e o clique não funcionará!

#### ✅ Como um Engenheiro Frontend Sênior faz (Event Delegation no Tbody):
```javascript
const tbody = document.querySelector("#tabela-motoristas-body");

// Um único listener intercepta cliques em botões atuais E FUTUROS:
tbody.addEventListener("click", (event) => {
  const btnExcluir = event.target.closest("[data-acao='excluir']");
  if (!btnExcluir) return;

  const idMotorista = btnExcluir.dataset.id;
  excluirMotoristaPorId(idMotorista);

  const linhaTr = btnExcluir.closest("tr");
  linhaTr?.remove();
});
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Event Delegation por Padrão":** Sempre que houver listas, tabelas ou galerias dinâmicas, registre o ouvinte de eventos no elemento container ancestral.
2. **"Evite InnerHTML para Conteúdo de Usuário":** Utilizar `element.innerHTML = inputDoUsuario` expõe sua aplicação a vulnerabilidades críticas de **XSS (Cross-Site Scripting)**. Use `textContent` ou `createElement`.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Explique a diferença entre Event Bubbling e Event Capturing.**  
   *Resposta esperada:* No Event Capturing (fase de descida), o evento viaja do nó raiz `window` até o nó alvo. No Event Bubbling (fase de subida), o evento se propaga do nó alvo de volta até a raiz `window`. O padrão do `addEventListener` é escutar na fase de Bubbling.

2. **Para que serve o método `e.preventDefault()` e `e.stopPropagation()`?**  
   *Resposta esperada:* `preventDefault()` cancela o comportamento padrão que o navegador executaria para aquele evento (ex: impede a submissão e reload de um formulário ou a navegação de um link `<a>`). `stopPropagation()` impede que o evento continue subindo na árvore DOM para os elementos pais (interrompe o Bubbling).

---

## 📋 6. Checklist de Revisão

- [ ] Sei a diferença entre Reflow e Repaint e como evitar Reflows em laços.
- [ ] Sei usar `.closest(seletor)` para navegar com segurança pela árvore DOM.
- [ ] Sei implementar o padrão Event Delegation usando atributos `data-*`.
- [ ] Sei capturar a submissão de formulários com `e.preventDefault()`.
