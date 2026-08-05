// GABARITO DE REFERÊNCIA - Módulo 13
export function debounce<T extends (...args: any[]) => any>(fn: T, delayMs: number) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>) {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delayMs);
  };
}
