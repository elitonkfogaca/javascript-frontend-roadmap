// GABARITO DE REFERÊNCIA - Módulo 12
export async function fetchComAuth(url: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem("access_token");

  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    console.warn("⚠️ Access token expirado. Redirecionando...");
    localStorage.removeItem("access_token");
    window.location.href = "/login";
  }

  return response;
}
