 // GABARITO DE REFERÊNCIA - Módulo 03
async function buscarComTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const idTimeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(idTimeout);

    if (!response.ok) {
      throw new Error(`Erro HTTP Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.error("⏱️ Requisição cancelada por Timeout!");
    } else {
      console.error("❌ Erro de conexão:", error.message);
    }
    return null;
  }
}
