export function onlyDigits(v: string) {
  return v.replace(/\D+/g, "");
}

export function formatBRLFromDigits(digits: string) {
  if (!digits) return "";
  const n = (Number(digits) / 100).toFixed(2);
  const [int, frac] = n.split(".");
  const intFmt = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${intFmt},${frac}`;
}

export function unformatBRL(v: string) {
  return Number(v.replace(/\./g, "").replace(",", "."));
}
