export function formatLoopPrice(price: number | null): string {
  if (price === null || !Number.isFinite(price)) return "Price unavailable";
  return `₦${price.toLocaleString("en-NG")}`;
}
