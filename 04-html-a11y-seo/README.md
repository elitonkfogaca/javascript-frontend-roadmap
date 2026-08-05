# 📚 Módulo 04 — HTML5 Semântico, Acessibilidade (a11y) & SEO

> **Tempo estimado:** 8 a 10 horas  
> **Objetivo:** Construir páginas acessíveis para leitores de tela e motores de busca (SEO), dominando HTML5 semântico, diretrizes **WCAG 2.1**, atributos **WAI-ARIA** (`aria-label`, `aria-live`, `aria-expanded`) e métricas **Core Web Vitals**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Eliminar a "Div-soup" (uso excessivo de `<div>`) substituindo por elementos semânticos (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<aside>`).
2. Garantir navegação 100% por teclado (`Tab`, `Enter`, `Space`) com foco visível e ordem de tabulação lógica (`tabindex`).
3. Aplicar atributos ARIA para componentes dinâmicos (ex: `aria-expanded` para menus sanfona/modais e `aria-live="polite"` para alertas de telemetria).
4. Otimizar SEO e acessibilidade com meta tags essenciais, OpenGraph e hierarquia estrita de títulos (`<h1>` único por página).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Elementos Semânticos vs Elementos Genéricos

* **Elementos Semânticos**: Informam ao navegador, ao leitor de tela e aos robôs de busca (Googlebot) o **significado exato do seu conteúdo**.
* **`<main>`**: O conteúdo principal exclusivo da página. Deve existir APENAS UM por página.
* **`<article>`**: Um bloco de conteúdo independente e reutilizável (ex: um card de motorista, um post).
* **`<section>`**: Um agrupamento temático de conteúdo, geralmente iniciado por um título (`<h2>` a `<h6>`).

---

## 🔬 2. Bastidores & Sob o Capô: Accessibility Tree & ARIA

### 1. A Árvore de Acessibilidade (Accessibility Tree)

Assim como o navegador cria a **DOM Tree** a partir do HTML, ele cria em paralelo a **Accessibility Tree**, que é consumida por leitores de tela (ex: NVDA, JAWS, VoiceOver).

```
HTML Semântico:
<button aria-label="Excluir Motorista Carlos">🗑️</button>

Accessibility Tree gerada:
Role: button
Name: "Excluir Motorista Carlos"
State: focusable
```

### 2. Região Viva (ARIA Live Regions)

Quando o JavaScript insere um novo alerta de sucesso na tela sem recarregar a página, um usuário cego utilizando leitor de tela não saberá que o alerta apareceu.

```html
<!-- aria-live="polite" faz o leitor de tela narrar a mensagem assim que o usuário terminar a fala atual -->
<div id="alerta-status" aria-live="polite" class="sr-only"></div>
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Componente de Modal / Menu Sanfona Acessível

#### ❌ Como a IA normalmente faz (Inacessível para leitores de tela e teclado):
```html
<!-- Péssima acessibilidade: Div clicável, sem suporte a teclado e invisível para leitor de tela! -->
<div class="menu-item" onclick="toggleMenu()">
  Opções da Frota
</div>
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Nativo & Acessível):
```html
<!-- Botão nativo com estado ARIA que avisa leitores de tela se o menu está aberto ou fechado! -->
<button 
  type="button"
  class="btn-menu"
  aria-expanded="false"
  aria-controls="menu-frota-dropdown"
  onclick="toggleMenu()"
>
  Opções da Frota
</button>

<ul id="menu-frota-dropdown" hidden>
  <li><a href="/motoristas">Motoristas</a></li>
  <li><a href="/relatorios">Relatórios</a></li>
</ul>
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Keyboard First":** Desconecte o mouse e navegue por toda a sua aplicação usando apenas `Tab`, `Shift+Tab`, `Enter`, `Space` e as setas do teclado. Se você não conseguir utilizar alguma funcionalidade, sua aplicação falhou na acessibilidade.
2. **"Never Remove Focus Outline":** NUNCA use `outline: none` no CSS sem fornecer um estilo de foco visível alternativo (`:focus-visible`).

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que o atributo `alt` em imagens é obrigatório e qual a diferença entre `alt="imagem"` e `alt=""`?**  
   *Resposta esperada:* O `alt` descreve o conteúdo da imagem para leitores de tela e quando a imagem falha ao carregar. `alt="imagem"` é ruim pois não descreve nada. `alt=""` (string vazia) indica que a imagem é puramente decorativa e deve ser ignorada pelos leitores de tela.

2. **O que são os indicadores Core Web Vitals do Google (LCP, INP, CLS)?**  
   *Resposta esperada:* **LCP (Largest Contentful Paint)** mede o tempo de carregamento do maior bloco visual. **INP (Interaction to Next Paint)** mede a capacidade de resposta da página aos cliques/teclas do usuário. **CLS (Cumulative Layout Shift)** mede a estabilidade visual (elementos pulando na tela durante o carregamento).

---

## 📋 6. Checklist de Revisão

- [ ] Existe exatamente UM único tag `<h1>` por página.
- [ ] Todas as imagens possuem o atributo `alt` adequado.
- [ ] Formulários usam `<label for="id">` associados aos `<input id="id">`.
- [ ] Botões dinâmicos usam `aria-expanded` e `aria-label`.
- [ ] Navegação por teclado é 100% funcional com foco visível (`:focus-visible`).
