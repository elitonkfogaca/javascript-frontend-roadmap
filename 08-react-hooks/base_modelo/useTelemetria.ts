// GABARITO DE REFERÊNCIA - Módulo 08
// Custom Hooks Profissionais com Cleanup Functions e Polling Resiliente

import { useState, useEffect } from "react";

// 1. Custom Hook: useDebounce
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    // CLEANUP FUNCTION OBRIGATÓRIA: Cancela o timer anterior a cada nova tecla!
    return () => {
      clearTimeout(timerId);
    };
  }, [value, delayMs]);

  return debouncedValue;
}

export interface TelemetriaVeiculo {
  placa: string;
  velocidadeKm: number;
  latitude: number;
  longitude: number;
  atualizadoEm: string;
}

// 2. Custom Hook: useTelemetria (Polling com Cleanup Function e AbortController)
export function useTelemetria(placaVeiculo: string, intervaloMs = 5000) {
  const [telemetria, setTelemetria] = useState<TelemetriaVeiculo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    const controller = new AbortController();

    async function buscarTelemetria() {
      try {
        const res = await fetch(`/api/telemetria/${placaVeiculo}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        
        const dados: TelemetriaVeiculo = await res.json();
        if (ativo) {
          setTelemetria(dados);
          setErro(null);
        }
      } catch (err: any) {
        if (err.name !== "AbortError" && ativo) {
          setErro("Falha ao atualizar telemetria do veículo");
        }
      } finally {
        if (ativo) setLoading(false);
      }
    }

    buscarTelemetria();
    const intervalId = setInterval(buscarTelemetria, intervaloMs);

    // CLEANUP FUNCTION OBRIGATÓRIA: Desativa flag, aborta fetch e limpa o timer ao desmontar!
    return () => {
      ativo = false;
      controller.abort();
      clearInterval(intervalId);
    };
  }, [placaVeiculo, intervaloMs]);

  return { telemetria, loading, erro };
}
