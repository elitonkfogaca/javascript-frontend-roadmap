// GABARITO DE REFERÊNCIA - Módulo 07
import React from "react";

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
    <div className={`card ${!motorista.ativo ? "inativo" : ""}`}>
      <h3>{motorista.nome}</h3>
      <p>CNH: {motorista.cnh}</p>
      <span className="badge">{motorista.ativo ? "Ativo" : "Inativo"}</span>
      {motorista.ativo && (
        <button type="button" onClick={() => onInativar(motorista.id)}>
          Inativar
        </button>
      )}
    </div>
  );
};
