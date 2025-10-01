// Converte qualquer erro (Axios, fetch, zod, desconhecido) em string amigável
export function parseApiError(err: unknown): string {
  // @ts-expect-error best-effort
  const resp = err?.response?.data;
  if (resp && typeof resp === "object") {
    if (typeof resp.message === "string" && resp.message.trim()) return resp.message;
    if (typeof resp.error === "string" && resp.error.trim()) return resp.error;
  }
  // @ts-expect-error best-effort
  const msg = err?.message;
  if (typeof msg === "string" && msg.trim()) return msg;

  try {
    return JSON.stringify(err);
  } catch {
    return "Ocorreu um erro inesperado.";
  }
}
