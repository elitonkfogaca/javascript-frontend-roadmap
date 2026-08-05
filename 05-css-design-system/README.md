# 📚 Módulo 05 — CSS Moderno, Layouts & Design System (Vanilla CSS / Tailwind)

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Dominar técnicas de estilização modernas (Flexbox, CSS Grid avançado, Variáveis CSS para temas Dark/Light, HSL, Glassmorphism, Micro-animações na GPU e Tipografia fluida com `clamp()`).

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Criar sistemas de temas dinâmicos (Dark / Light Mode) usando **Custom Properties (CSS Variables)**.
2. Dominar a diferença entre **Flexbox** (layouts 1D / alinhamento de itens) e **CSS Grid** (layouts 2D de dashboards complexos).
3. Construir interfaces modernas com **Glassmorphism**, sombras suaves baseadas em **HSL** e micro-animações CSS aceleradas na GPU (`transform` e `opacity`).
4. Utilizar tipografia fluida responsiva com a função `clamp(min, val, max)` e fontes modernas de alta legibilidade (ex: *Inter*, *Outfit*).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Sistema de Cores HSL (Hue, Saturation, Lightness)

Diferente do formato Hexadecimal (`#38bdf8`), a notação **HSL** permite criar variações de opacidade, hover e temas de forma matemática e legível:

```css
:root {
  /* HSL: Matiz (0-360), Saturação (0-100%), Luminosidade (0-100%) */
  --primary-h: 210;
  --primary-s: 100%;
  --primary-l: 50%;
  
  --color-primary: hsl(var(--primary-h), var(--primary-s), var(--primary-l));
  /* Hover escurecendo a luminosidade em 10%: */
  --color-primary-hover: hsl(var(--primary-h), var(--primary-s), calc(var(--primary-l) - 10%));
}
```

---

## 🔬 2. Bastidores & Sob o Capô: Flexbox vs CSS Grid Matrix

| Funcionalidade | Flexbox | CSS Grid |
| :--- | :--- | :--- |
| **Dimensão** | 1 Dimension (Linha OU Coluna) | 2 Dimensions (Linhas E Colunas simultâneas) |
| **Foco** | Conteúdo empurrando os limites (*Content-First*) | Layout ditando a posição dos itens (*Layout-First*) |
| **Alinhamento** | Alinhamento perfeito de ícones, botões, navbars | Estruturação de Dashboards com cards responsivos |
| **Auto Responsivo** | Exige `flex-wrap: wrap` | `repeat(auto-fit, minmax(280px, 1fr))` (Sem Media Queries!) |

```css
/* Layout de Dashboard Auto-Responsivo sem Media Queries! */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Configuração de Tema Dark & Glassmorphism no Dashboard

#### ❌ Como a IA normalmente faz (Valores de cor estáticos e hardcoded no CSS):
```css
/* Cores fixas em hexadecimais - Impossível alternar para Dark Mode sem duplicar código! */
.card-metrica {
  background-color: #ffffff;
  color: #333333;
  border: 1px solid #e0e0e0;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Design Tokens com CSS Variables):
```css
:root {
  --font-family: 'Inter', system-ui, sans-serif;
  --bg-primary: hsl(220, 15%, 98%);
  --text-primary: hsl(220, 20%, 10%);
  --card-bg: rgba(255, 255, 255, 0.7);
  --card-border: rgba(255, 255, 255, 0.3);
}

[data-theme="dark"] {
  --bg-primary: hsl(220, 20%, 10%);
  --text-primary: hsl(220, 15%, 98%);
  --card-bg: rgba(20, 25, 35, 0.7);
  --card-border: rgba(255, 255, 255, 0.1);
}

.card-metrica {
  background: var(--card-bg);
  color: var(--text-primary);
  border: 1px solid var(--card-border);
  backdrop-filter: blur(12px); /* Glassmorphism! */
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease;
  will-change: transform; /* Avisa o navegador para promover a camada para a GPU! */
}

.card-metrica:hover {
  transform: translateY(-4px); /* Micro-animação hover fluida! */
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Mobile-First Approach":** Escreva o CSS base pensando nas telas pequenas primeiro (dispositivos móveis), e adicione pontos de quebra (`@media (min-width: 768px)`) para expandir para tablets e desktops.
2. **"Fluid Typography":** Use `font-size: clamp(1rem, 2vw + 0.5rem, 2rem)` para que a tipografia escale suavemente conforme o tamanho da janela sem sobressaltos.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Qual é a vantagem da propriedade `box-sizing: border-box` no reset global de CSS?**  
   *Resposta esperada:* Por padrão (`content-box`), adicionar `padding` ou `border` aumenta a largura total calculada do elemento. Com `border-box`, a largura declarada (`width`) inclui o padding e a borda, facilitando o cálculo preciso de layouts.

2. **O que faz o seletor `repeat(auto-fit, minmax(250px, 1fr))` no CSS Grid?**  
   *Resposta esperada:* Cria o número máximo de colunas que couberem na tela com no mínimo 250px de largura cada. Se a tela diminuir, o CSS Grid automaticamente reposiciona os cards para a linha de baixo sem precisar de nenhuma Media Query manual!

---

## 📋 6. Checklist de Revisão

- [ ] Variáveis CSS (`:root`) definidas para cores, espaçamentos e tipografia.
- [ ] Suporte a Dark Mode implementado via atributo `data-theme="dark"`.
- [ ] Dashboard estruturado com `display: grid` e `repeat(auto-fit, minmax(...))`.
- [ ] Micro-animações e transições suaves configuradas na GPU com `transform`.
