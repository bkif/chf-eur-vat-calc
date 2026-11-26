export function computeVat(net: number, ratePct: number): { vat: number; gross: number } {
  const vat = Number((net * (ratePct / 100)).toFixed(2));
  const gross = Number((net + vat).toFixed(2));
  return { vat, gross };
}
