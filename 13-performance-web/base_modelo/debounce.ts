// GABARITO DE REFERÊNCIA - Módulo 13
// Utilitários Nativos de Performance: Debounce e Throttle em TypeScript

// 1. Debounce: Atrasa a execução até que o usuário pare de acionar o evento por `delayMs`
export function debounce<T extends (...args: any[]) => any>(fn: T, delayMs = 300) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: any, ...args: Parameters<T>) {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delayMs);
  };
}

// 2. Throttle: Limita a execução da função a no máximo 1 vez a cada `limitMs`
export function throttle<T extends (...args: any[]) => any>(fn: T, limitMs = 500) {
  let emEspera = false;
  let ultimosArgs: Parameters<T> | null = null;

  return function (this: any, ...args: Parameters<T>) {
    if (emEspera) {
      ultimosArgs = args;
      return;
    }

    fn.apply(this, args);
    emEspera = true;

    setTimeout(() => {
      emEspera = false;
      if (ultimosArgs) {
        fn.apply(this, ultimosArgs);
        ultimosArgs = null;
      }
    }, limitMs);
  };
}
