# 📚 Módulo 04 — HTML5 Semântico, Acessibilidade (a11y) & SEO

> **Tempo estimado:** 8 a 10 horas  
> **Objetivo:** Construir páginas acessíveis para leitores de tela e motores de busca (SEO), dominando HTML5 semântico, diretrizes **WCAG 2.1**, atributos **WAI-ARIA** (`aria-label`, `aria-live`, `aria-expanded`) e métricas **Core Web Vitals**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Eliminar a "Div-soup" (uso desmedido de `<div>`) organizando a página com HTML5 semântico (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<aside>`).
2. Garantir navegação 100% por teclado (`Tab`, `Enter`, `Space`) com foco visível e ordem lógica de tabulação (`tabindex`).
3. Aplicar atributos ARIA para componentes dinâmicos (ex: `aria-expanded` para menus/modais e `aria-live="polite"` para alertas de telemetria).
4. Compreender as métricas **Core Web Vitals** (LCP, INP, CLS) do Google e sua influência direta no posicionamento de SEO.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Mapeamento de Tags Semânticas & WAI-ARIA Default Roles

| Tag HTML5 | Papel WAI-ARIA Nativo (Default Role) | Significado Semântico | Comportamento do Leitor de Tela |
| :--- | :--- | :--- | :--- |
| `<header>` | `banner` | Cabeçalho do documento ou seção | Anuncia início da área de topo |
| `<main>` | `main` | Conteúdo principal (APENAS 1 por página) | Permite ao usuário pular direto para o conteúdo |
| `<nav>` | `navigation` | Bloco de links de navegação | Permite navegação por atalho entre menus |
| `<article>` | `article` | Bloco auto-contido e independente | Anuncia um item completo de informação |
| `<aside>` | `complementary` | Conteúdo secundário/lateral | Anuncia bloco complementar |
| `<footer>` | `contentinfo` | Rodapé com informações legais/créditos | Anuncia dados de rodapé |

---

## 🔬 2. Bastidores & Sob o Capô: Métricas Core Web Vitals

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              CORE WEB VITALS (META DE QUALIDADE)                       │
├────────────────────────────────┬──────────────────────────┬────────────────────────────┤
│ LCP (Largest Contentful Paint) │ INP (Interaction to Next Paint) │ CLS (Cumulative Layout Shift) │
├────────────────────────────────┼──────────────────────────┼────────────────────────────┤
│ Carregamento do maior bloco    │ Resposta ao clique/tecla │ Estabilidade visual        │
│ 🟢 Ideal: < 2.5s               │ 🟢 Ideal: < 200ms        │ 🟢 Ideal: < 0.1            │
└────────────────────────────────┴──────────────────────────┴────────────────────────────┘
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Componente Modal Acessível com Trava de Foco (Focus Trap)

#### ❌ Como a IA normalmente faz (Div flutuante inacessível por leitor de tela ou teclado):
```html
<!-- Ruim: Div sem papel ARIA, invisível para teclado e sem aria-modal! -->
<div class="modal" onclick="fecharModal()">
  <div class="conteudo">
    <h3>Confirmar Exclusão</h3>
    <span onclick="confirmar()">Sim</span>
  </div>
</div>
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Modal WAI-ARIA Completo):
```html
<!-- Dialog Nativo com papel ARIA, título associado e controle de escopo: -->
<div 
  id="modal-confirmacao" 
  role="dialog" 
  aria-modal="true" 
  aria-labelledby="modal-titulo"
  aria-describedby="modal-descricao"
  class="modal-backdrop"
>
  <div class="modal-card">
    <h2 id="modal-titulo">Confirmar Exclusão de Motorista</h2>
    <p id="modal-descricao">Esta ação desativará o motorista no sistema. Deseja continuar?</p>

    <div class="flex gap-4">
      <button type="button" id="btn-cancelar" onclick="fecharModal()">Cancelar</button>
      <button type="button" id="btn-confirmar" onclick="confirmarExclusao()" class="btn-danger">
        Sim, Confirmar
      </button>
    </div>
  </div>
</div>
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Keyboard First":** Desconecte o mouse e navegue por toda a sua aplicação usando apenas `Tab`, `Shift+Tab`, `Enter`, `Space` e as setas do teclado. Se você não conseguir utilizar alguma funcionalidade, sua aplicação falhou na acessibilidade.
2. **"Never Remove Focus Outline":** NUNCA use `outline: none` no CSS sem fornecer um estilo de foco visível alternativo (`:focus-visible`).

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que você não deve usar `tabindex="5"` (valores maiores que 0)?**  
   *Resposta esperada:* Atribuir valores maiores que 0 força uma ordem de tabulação arbitrária que ignora a estrutura visual do DOM. Isso confunde usuários que navegam por teclado e quebra o fluxo natural da página. Use `tabindex="0"` para tornar um elemento focável na ordem natural ou `tabindex="-1"` para permitir foco programático via JS.

2. **O que é o indicador CLS (Cumulative Layout Shift) e como evitar que ele aconteça?**  
   *Resposta esperada:* CLS mede mudanças inesperadas no layout durante o carregamento. Para evitá-lo, defina sempre `width` e `height` explícitos em elementos `<img>` e `<iframe>`, reserve espaço em tela para anúncios ou skeletons e evite inserir elementos acima de conteúdos já renderizados.

---

## 📋 6. Checklist de Revisão

- [ ] Existe exatamente UM único tag `<h1>` por página.
- [ ] Todas as imagens possuem o atributo `alt` adequado.
- [ ] Formulários usam `<label for="id">` associados aos `<input id="id">`.
- [ ] Botões dinâmicos usam `aria-expanded` e `aria-label`.
- [ ] Navegação por teclado é 100% funcional com foco visível (`:focus-visible`).
