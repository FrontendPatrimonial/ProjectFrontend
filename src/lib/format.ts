export function brl(n?: number) {
  return typeof n === "number"
    ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n)
    : "—";
}

export function percent(n?: number, sign = true) {
  if (typeof n !== "number") return "—";
  const s = n >= 0 && sign ? "+" : "";
  return `${s}${n.toFixed(2)}%`;
}

export function dateBR(iso?: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(+d) ? "—" : d.toLocaleDateString("pt-BR");
}
