# 📚 Módulo 00 — Ambiente Frontend & Ferramental Moderno

> **Tempo estimado:** 4 a 6 horas  
> **Objetivo:** Configurar um ambiente de desenvolvimento Frontend de nível profissional com Node.js 22+, `pnpm`/`npm`, Vite, VS Code, ESLint, Prettier, Chrome DevTools e auditoria de performance com Lighthouse.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a diferença arquitetural entre gerenciadores de pacotes (**`npm`**, **`pnpm`**, **`yarn`** e **`bun`**) e como a estrutura de `node_modules` com hard links do `pnpm` economiza gigabytes em disco.
2. Entender por que o **Vite** (baseado em Native ES Modules e Esbuild em Go) é até 100x mais rápido em DevServer do que bundlers legados baseados em compilação completa como o Webpack.
3. Padronizar qualidade de código estática com **ESLint** e formatação automática determinística com **Prettier**.
4. Dominar as abas do **Chrome DevTools** (Elements, Console, Network Waterfall, Performance Timeline, Memory Heap Snapshots e Lighthouse).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Comparativo Arquitetural de Gerenciadores de Pacotes

| Gerenciador | Arquitetura de Armazenamento | Velocidade | Uso de Disco |
| :--- | :--- | :--- | :--- |
| **`npm`** | `node_modules` aninhado e duplicado a cada projeto | 🐢 Moderada | 💾 Baixa eficiência (giga de cópias duplicadas) |
| **`yarn v1`** | `node_modules` plano (*hoisted*) | ⚡ Rápida | 💾 Baixa eficiência |
| **`pnpm`** | **Store Global por Hash + Hard Links** | 🚀 Ultrarrápida | 💎 Máxima (o mesmo pacote só existe 1x no HD!) |
| **`bun`** | Binário nativo em Zig com cache global | ⚡⚡ Extrema | 💎 Alta eficiência |

---

## 🔬 2. Bastidores & Sob o Capô: Vite Native ESM vs Webpack Bundling

### Como o Vite serve módulos sem compilar a aplicação inteira?

No modelo antigo com Webpack ou Create React App (CRA):

```
Webpack Legado (Lento):
[Módulo A] ──┐
[Módulo B] ──┼──► [Bundler Compila & Empacota Tudo (30s)] ──► [Gera bundle.js no Disco] ──► [Servidor HTTP]
[Módulo C] ──┘
```

No modelo moderno com **Vite** e **ES Modules (ESM) Nativos**:

```
Vite DevServer (Instantâneo - < 200ms):
[DevServer Sobe em 100ms] ──► [Navegador envia: GET /src/App.tsx via import nativo]
                                       │
                                       ▼
                       [Esbuild em Go Transpila Apenas /src/App.tsx (2ms)]
```

```
┌────────────────────────────────────────────────────────┐
│               VITE DEV SERVER (POR DENTRO)             │
├──────────────────────────┬─────────────────────────────┤
│ Dependências (node_modules)│ Pré-empacotadas via Esbuild (Go - 100x mais rápido que Babel)
├──────────────────────────┼─────────────────────────────┤
│ Código-fonte da App (src)│ Servido via Native ES Modules (`import/export` do browser)
└──────────────────────────┴─────────────────────────────┘
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Automação de Qualidade no `package.json` com Git Hooks

#### ❌ Como a IA normalmente faz (Configuração ingênua sem validação de tipos ou linter no commit):
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```
*Problema:* Se o desenvolvedor cometer um erro de tipo ou deixar uma variável não declarada, o código vai para o repositório sem qualquer bloqueio.

#### ✅ Como um Engenheiro Frontend Sênior faz (Fail-Fast Pipeline com TypeScript & Linter):
```json
{
  "name": "dashboard-transportes",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,html}\"",
    "preview": "vite preview"
  }
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Never Ignore Network Waterfall":** Na aba Network do Chrome DevTools, o Engenheiro Sênior analisa a cascata de requisições (*waterfall*). Se um arquivo `.js` só começa a ser baixado após o download de outro terminar, há um gargalo de dependência sequencial que precisa ser otimizado.
2. **"Audit Performance on Day One":** Execute auditorias do **Lighthouse** no início do projeto para garantir pontuação > 90 nos indicadores de Performance, Acessibilidade e SEO.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que o `pnpm` é significativamente mais rápido e economiza mais espaço em disco do que o `npm` tradicional?**  
   *Resposta esperada:* O `pnpm` utiliza uma loja de conteúdo endereçável global no computador e cria *hard links* simbólicos para a pasta `node_modules` de cada projeto. Se 10 projetos usam o React 19, a biblioteca é gravada apenas 1 vez no disco rígido.

2. **O que é a aba Performance do Chrome DevTools e o que representa o indicador "Long Task"?**  
   *Resposta esperada:* É a ferramenta de profilagem que grava a execução da CPU do navegador. Uma "Long Task" é qualquer tarefa de JavaScript que leve mais de 50 milissegundos para rodar na thread principal, congelando a interface e prejudicando o indicador INP (Interaction to Next Paint).

---

## 📋 6. Checklist de Revisão

- [ ] Node.js 22+ instalado e verificado (`node -v`).
- [ ] Gerenciador `pnpm` ou `npm` configurado.
- [ ] Extensões `ESLint` e `Prettier` ativas no VS Code.
- [ ] Projeto Vite inicializado com TypeScript (`pnpm dev`).
- [ ] Abas Network e Lighthouse testadas no Chrome DevTools.
