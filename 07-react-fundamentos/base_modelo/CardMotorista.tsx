// GABARITO DE REFERÊNCIA - Módulo 07
// Componente React 19 Funcional Tipado com Props e Estado Imutável

import React, { useState } from "react";

export interface Motorista {
  id: string;
  nome: string;
  cnh: string;
  ativo: boolean;
}

interface CardMotoristaProps {
  motorista: Motorista;
  onInativar: (id: string) => void;
}

export const CardMotorista: React.FC<CardMotoristaProps> = ({ motorista, onInativar }) => {
  return (
    <div className={`card-motorista ${!motorista.ativo ? "inativo" : ""}`}>
      <h3>{motorista.nome}</h3>
      <p>CNH: {motorista.cnh}</p>
      <span className={`badge ${motorista.ativo ? "badge-sucesso" : "badge-perigo"}`}>
        {motorista.ativo ? "Ativo" : "Inativo"}
      </span>

      {motorista.ativo && (
        <button
          type="button"
          onClick={() => onInativar(motorista.id)}
          className="btn-inativar"
          aria-label={`Inativar motorista ${motorista.nome}`}
        >
          Inativar
        </button>
      )}
    </div>
  );
};

// Componente Conteiner Principal (Gerenciador de Estado Imutável)
export const ListaMotoristasContainer: React.FC = () => {
  const [motoristas, setMotoristas] = useState<Motorista[]>([
    { id: "1", nome: "Carlos Eduardo", cnh: "123456789", ativo: true },
    { id: "2", nome: "Ana Maria", cnh: "987654321", ativo: true },
  ]);

  const [novoNome, setNovoNome] = useState("");
  const [novaCnh, setNovaCnh] = useState("");

  const handleAdicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome.trim() || !novaCnh.trim()) return;

    // Atualização de Estado 100% Imutável:
    setMotoristas((prev) => [
      ...prev,
      { id: crypto.randomUUID(), nome: novoNome.trim(), cnh: novaCnh.trim(), ativo: true },
    ]);

    setNovoNome("");
    setNovaCnh("");
  };

  const handleInativar = (id: string) => {
    setMotoristas((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ativo: false } : m))
    );
  };

  const ativos = motoristas.filter((m) => m.ativo).length;
  const inativos = motoristas.length - ativos;

  return (
    <div className="container">
      <h2>Painel da Frota — {ativos} Ativos / {inativos} Inativos</h2>

      <form onSubmit={handleAdicionar} className="form-inline">
        <input
          type="text"
          value={novoNome}
          onChange={(e) => setNovoNome(e.target.value)}
          placeholder="Nome do Motorista"
          required
        />
        <input
          type="text"
          value={novaCnh}
          onChange={(e) => setNovaCnh(e.target.value)}
          placeholder="CNH"
          required
        />
        <button type="submit">Cadastrar</button>
      </form>

      <div className="grid-cards">
        {motoristas.map((m) => (
          // Key única e estável com ID do banco!
          <CardMotorista key={m.id} motorista={m} onInativar={handleInativar} />
        ))}
      </div>
    </div>
  );
};
