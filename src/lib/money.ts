export function formatVnd(value: string) {
  if (!/^(0|[1-9][0-9]{0,11})$/.test(value)) throw new Error("INVALID_MONEY_VND");
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(BigInt(value));
}
