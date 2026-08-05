// GABARITO DE REFERÊNCIA - Módulo 14
// Suíte de Teste de Componente com Vitest, React Testing Library e UserEvent

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { CardMotorista, Motorista } from "./CardMotorista";

test("deve renderizar informacoes do motorista e disparar callback de inativação", async () => {
  const handleInativarMock = vi.fn();
  const user = userEvent.setup();

  const motoristaAtivoMock: Motorista = {
    id: "motorista-123",
    nome: "Carlos Eduardo",
    cnh: "123456789",
    ativo: true,
  };

  render(<CardMotorista motorista={motoristaAtivoMock} onInativar={handleInativarMock} />);

  // 1. Asserção por Seletores Acessíveis
  expect(screen.getByText("Carlos Eduardo")).toBeInTheDocument();
  expect(screen.getByText("CNH: 123456789")).toBeInTheDocument();

  // 2. Interação de Usuário com UserEvent
  const btnInativar = screen.getByRole("button", { name: /inativar/i });
  await user.click(btnInativar);

  // 3. Validação do Callback
  expect(handleInativarMock).toHaveBeenCalledTimes(1);
  expect(handleInativarMock).toHaveBeenCalledWith("motorista-123");
});

test("nao deve exibir o botao de inativar quando o motorista ja estiver inativo", () => {
  const handleInativarMock = vi.fn();

  const motoristaInativoMock: Motorista = {
    id: "motorista-999",
    nome: "Ana Maria",
    cnh: "987654321",
    ativo: false,
  };

  render(<CardMotorista motorista={motoristaInativoMock} onInativar={handleInativarMock} />);

  // Valida que o botão NÃO está presente na tela (queryByRole retorna null)
  expect(screen.queryByRole("button", { name: /inativar/i })).toBeNull();
});
