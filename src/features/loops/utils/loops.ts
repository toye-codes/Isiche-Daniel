export function formatLoopPrice(price: string | null): string {
  if (price === null || !/^\d+(\.\d{1,2})?$/.test(price)) return "Price unavailable";
  const [whole, fraction = ""] = price.split(".");
  const formattedWhole = new Intl.NumberFormat("en-NG").format(BigInt(whole));
  return `₦${formattedWhole}.${(fraction + "00").slice(0, 2)}`;
}
