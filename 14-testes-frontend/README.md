# 📚 Módulo 14 — Testes Automatizados no Frontend: Vitest, React Testing Library & Playwright

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Escrever suítes de testes automatizados robustas no Frontend, dominando testes unitários/integração com **Vitest** + **React Testing Library (RTL)**, simulação de APIs remotas com **MSW (Mock Service Worker)** e testes End-to-End (E2E) com **Playwright**.

---

## 🎯 Objetivos de Aprendizagem

1. Compreender a Filosofia de Testes do RTL: **"Quanto mais seus testes se parecerem com a forma como seu software é usado, mais confiança eles poderão lhe dar."**
2. Evitar testes frágeis baseados em detalhes de implementação (ex: buscar por nome de classe CSS) e utilizar seletores acessíveis baseados em `Role` e `Text` (`getByRole('button', { name: /salvar/i })`).
3. Interceptar e simular chamadas de rede no nível de Service Worker usando o **MSW (Mock Service Worker)**.
4. Escrever testes E2E com **Playwright** navegando pela aplicação em browsers reais (Chromium, Firefox, WebKit).

---

## 🔬 Bastidores: A Pirâmide de Testes no Frontend

```
        / \
       /   \     E2E (Playwright) -> Poucos testes, cobrem fluxos críticos completos do usuário.
      /-----\
     /       \   Integração (Vitest + RTL + MSW) -> Maior quantidade! Testam a interação entre componentes e APIs.
    /---------\
   /           \ Unitários (Vitest) -> Testam funções puras, reducers e utilitários.
  /-------------\
```

---

## 💻 Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Teste de Componente React de Cadastro de Motorista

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

## 📋 Checklist do Módulo 14

- [ ] Testes unitários de funções puras configurados com Vitest.
- [ ] Testes de componentes com React Testing Library utilizando seletores acessíveis (`getByRole`).
- [ ] Mocks de rede configurados com MSW sem poluir os testes unitários.
- [ ] Testes E2E de login e navegação rodando em Playwright.
