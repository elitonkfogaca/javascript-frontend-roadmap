// GABARITO DE REFERÊNCIA - Módulo 14
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { CardMotorista } from "./CardMotorista";

test("renderiza informacoes do motorista e responde ao clique", async () => {
  const handleInativar = vi.fn();
  const user = userEvent.setup();

  const motoristaMock = { id: "123", nome: "Carlos", cnh: "9999", ativo: true };

  render(<CardMotorista motorista={motoristaMock} onInativar={handleInativar} />);

  expect(screen.getByText("Carlos")).toBeInTheDocument();

  const btnInativar = screen.getByRole("button", { name: /inativar/i });
  await user.click(btnInativar);

  expect(handleInativar).toHaveBeenCalledWith("123");
});
