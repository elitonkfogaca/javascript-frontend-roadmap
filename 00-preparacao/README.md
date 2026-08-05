# 📚 Módulo 00 — Ambiente Frontend & Ferramental Moderno

> **Tempo estimado:** 4 a 6 horas  
> **Objetivo:** Configurar um ambiente de desenvolvimento Frontend de nível profissional com Node.js 22+, `pnpm`/`npm`, Vite, VS Code, ESLint, Prettier, Chrome DevTools e auditoria de performance com Lighthouse.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o papel do **Node.js** como ambiente de execução JavaScript fora do navegador e o gerenciamento de dependências com **`pnpm`** / `npm`.
2. Entender a diferença arquitetural de por que o **Vite** (baseado em Native ES Modules) é até 100x mais rápido em DevServer do que ferramentas legadas como Webpack ou Create React App.
3. Padronizar qualidade de código com **ESLint** e formatação automática com **Prettier**.
4. Dominar as ferramentas de inspeção do **Chrome DevTools** (Elements, Console, Network, Performance, Application, Lighthouse).

---

## 📖 1. Teoria & Conceitos Avançados

### Afinal, como o código Frontend é processado em Desenvolvimento?

No desenvolvimento Frontend moderno, não abrimos mais o arquivo `index.html` diretamente do arquivo local (`file:///`). Utilizamos um **Servidor de Desenvolvimento HTTP** (DevServer) gerenciado pelo **Vite**.

* **Node.js**: Executa a ferramenta de build e o servidor Dev local.
* **pnpm / npm**: Baixa e organiza os pacotes da aplicação na pasta `node_modules`.
* **Vite**: Atua como o servidor HTTP de ultrabaixa latência que serve os arquivos para o navegador via ES Modules nativos (`import / export`).

---

## 🔬 2. Bastidores & Sob o Capô: Vite vs Webpack

### Por que o Vite é absurdamente mais rápido?

Antigamente, bundlers como o Webpack precisavam percorrer todos os arquivos do seu projeto, transpilar e juntar tudo em um arquivo gigante `bundle.js` **antes** que você pudesse ver qualquer mudança no navegador.

```
Webpack Legado (Lento):
[Entrada] ──► [Analisa Todos os 1000 Arquivos] ──► [Gera Bundle Único] ──► [DevServer Prontos (30s)]

Vite Moderno (Nativo & Instantâneo):
[DevServer Inicia em 100ms!] ──► [Navegador pede '/src/App.tsx'] ──► [Esbuild Transpila APENAS esse arquivo (2ms)]
```

* **Esbuild**: Desenvolvido em Go, o Esbuild (usado pelo Vite para pre-bundling de dependências) é de 10 a 100 vezes mais rápido que compiladores baseados em JS (Babel).
* **Native ESM**: O navegador moderno lida nativamente com as instruções `import` e `export`, requisitando apenas os módulos afetados.

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Configuração de Scripts e Qualidade de Código no `package.json`

#### ❌ Como a IA normalmente faz (Sem checagem estática de tipos ou linter rigoroso):
```json
{
  "name": "meu-projeto",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```
*Problema:* Se houver um erro de digitação no código TypeScript, o `vite build` padrão pode não interromper o build em alguns casos, enviando código quebrado para produção.

#### ✅ Como um Engenheiro Frontend Sênior faz (Pipeline Fail-Fast):
```json
{
  "name": "dashboard-frotas",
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
*Vantagem:* `tsc -b` força a validação estática do compilador TypeScript antes de permitir a minificação do bundle pelo Vite.

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Audit Early, Audit Often":** Um Engenheiro Sênior executa auditorias do **Lighthouse** no Chrome DevTools desde o primeiro dia de projeto para garantir pontuação > 90 em Performance, Acessibilidade e SEO.
2. **"Fail-Fast no Linter":** Erros de sintaxe ou variáveis não utilizadas devem ser capturados pelo ESLint no momento da digitação ou no commit (`pre-commit hook` com `husky`), e não descobertos pelo cliente.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que o Vite utiliza o Esbuild para pré-empacotamento de dependências e o Rollup para a compilação final de produção?**  
   *Resposta esperada:* O Esbuild é ultrarrápido em Go para converter dependências de CommonJS/UMD para ESM durante o dev, enquanto o Rollup possui um ecossistema maduro e otimizado de plugins para Tree-shaking e splitting de código para produção.

2. **Qual é a função do arquivo `.prettierrc` e como ele se diferencia das regras configuradas no `.eslintrc.cjs`?**  
   *Resposta esperada:* O Prettier cuida exclusivamente da formatação estética do código (aspas, ponto e vírgula, largura da linha). O ESLint cuida da qualidade sintática e lógica (variáveis não usadas, desestruturação segura, regras de hooks).

---

## 📋 6. Checklist de Revisão

- [ ] Node.js 22+ instalado no sistema (`node -v`).
- [ ] Gerenciador de pacotes `pnpm` ou `npm` testado.
- [ ] Extensões `ESLint`, `Prettier` e `Tailwind CSS IntelliSense` ativas no VS Code.
- [ ] Projeto Vite criado e executado (`pnpm dev`).
- [ ] Chrome DevTools testado nas abas Network, Console e Lighthouse.
