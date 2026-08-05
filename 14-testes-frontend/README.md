# 📚 Módulo 14 — Testes Automatizados no Frontend: Vitest, React Testing Library & Playwright

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Escrever suítes de testes automatizados robustas no Frontend, dominando testes unitários/integração com **Vitest** + **React Testing Library (RTL)**, simulação de APIs remotas com **MSW (Mock Service Worker)** e testes End-to-End (E2E) com **Playwright**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a Filosofia de Testes do RTL: **"Quanto mais seus testes se parecerem com a forma como seu software é usado, mais confiança eles poderão lhe dar."**
2. Evitar testes frágeis baseados em detalhes de implementação (nomes de classes CSS) utilizando a **Hierarquia de Seletores Acessíveis** (`getByRole`, `getByLabelText`).
3. Interceptar e simular chamadas de rede no nível de Service Worker usando o **MSW (Mock Service Worker)**.
4. Escrever testes E2E com **Playwright** navegando pela aplicação em browsers reais (Chromium, Firefox, WebKit).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Hierarquia Prioritária de Seletores no React Testing Library

```
1. 🥇 getByRole(role, { name })     <-- SEMPRE a 1ª opção! Testa acessibilidade e o que o usuário/leitor enxerga.
2. 🥈 getByLabelText(text)          <-- Excelente para formulários.
3. 🥉 getByPlaceholderText(text)    <-- Boa alternativa para inputs.
4. 🏅 getByText(text)               <-- Para elementos não interativos (parágrafos, spans).
5. ⚠️ getByTestId('id')             <-- ÚLTIMO RECURSO! Usar apenas quando não houver papel semântico claro.
```

---

## 🔬 2. Bastidores & Sob o Capô: MSW (Mock Service Worker) vs Mocks Tradicionais

```
Mocks Tradicionais (vi.spyOn / jest.mock):
[ Componente React ] ──► [ Sobrescreve 'fetch' global no JS ] -> Não testa o comportamento real do browser!

MSW (Mock Service Worker - Nível de Rede Real):
[ Componente React ] ──► [ Dispara fetch() NATIVO no Browser ]
                                     │ (Interceptado pelo Service Worker nativo)
                                     ▼
                    [ MSW Handler Devolve Resposta Mock ] -> Aplicação roda 100% real sem saber que é mock!
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Teste de Componente de Cadastro de Motorista

#### ❌ Como a IA normalmente faz (Teste frágil buscando por classe CSS interna):
```tsx
// Ruim: Se o desenvolvedor mudar a classe 'btn-blue' para Tailwind 'bg-blue-500', o teste QUEBRA mesmo o botão funcionando!
test("deve clicar no botao", () => {
  render(<FormMotorista />);
  const btn = document.querySelector(".btn-blue");
  fireEvent.click(btn);
});
```

#### ✅ Como um Engenheiro Frontend Sênior faz (React Testing Library + User Event):
```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormMotorista } from "./FormMotorista";
import { expect, test, vi } from "vitest";

test("deve submeter o formulário com o nome digitado", async () => {
  const handleSalvar = vi.fn();
  const user = userEvent.setup();

  render(<FormMotorista onSalvar={handleSalvar} />);

  // Seletores Acessíveis que imitam um usuário real com leitor de tela:
  const inputNome = screen.getByRole("textbox", { name: /nome completo/i });
  const botaoSalvar = screen.getByRole("button", { name: /cadastrar/i });

  await user.type(inputNome, "Carlos Eduardo");
  await user.click(botaoSalvar);

  expect(handleSalvar).toHaveBeenCalledWith(expect.objectContaining({ nome: "Carlos Eduardo" }));
});
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Test Behavior, Not Implementation":** Não teste o nome das variáveis internas de um componente ou se o `useState` mudou de valor. Teste o que aparece impresso na tela ou o evento que foi disparado.
2. **"Use UserEvent over FireEvent":** O `userEvent` simula com precisão todos os sub-eventos reais disparados pelo navegador (ex: `hover`, `focus`, `keydown`, `keyup`, `change`) em vez de um clique sintético isolado do `fireEvent`.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Qual é a diferença entre `getByRole`, `queryByRole` e `findByRole` no React Testing Library?**  
   *Resposta esperada:* `getByRole` retorna o elemento ou lança erro síncrono imediatamente se não encontrar (ideal para asserções normais). `queryByRole` retorna `null` se não encontrar (ideal para testar se um elemento NÃO deve estar visível: `expect(queryByRole(...)).toBeNull()`). `findByRole` retorna uma Promise que espera o elemento aparecer na tela (ideal para elementos assíncronos que surgem após um fetch).

2. **Por que o Playwright é superior a ferramentas antigas de testes E2E como o Selenium?**  
   *Resposta esperada:* O Playwright executa em navegadores modernos via protocolo de DevTools nativo, possui *Auto-waiting* inteligente (espera botões ficarem visíveis e clicáveis antes de interagir), executa testes em paralelo nativamente e tem suporte a rastreamento visual de execução (Trace Viewer).

---

## 📋 6. Checklist de Revisão

- [ ] Testes unitários de funções puras configurados com Vitest.
- [ ] Testes de componentes com React Testing Library utilizando seletores acessíveis (`getByRole`).
- [ ] Mocks de rede configurados com MSW sem poluir os testes unitários.
- [ ] Testes E2E de login e navegação rodando em Playwright.
