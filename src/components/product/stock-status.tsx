import { stockState } from "@/lib/catalog";

/**
 * Availability line. Stays monochrome like the rest of the interface: the
 * marker is a filled square when available, an outlined one when sold out.
 */
export function StockStatus({ stock }: { stock: number }) {
  const { status, label } = stockState(stock);

  const marker = {
    in_stock: "bg-ink",
    low_stock: "bg-ink",
    sold_out: "border border-mute",
  }[status];

  return (
    <p className={`flex items-center gap-2.5 text-sm ${status === "sold_out" ? "text-mute" : ""}`}>
      <span aria-hidden="true" className={`size-2 shrink-0 ${marker}`} />
      {label}
      {status === "low_stock" && <span className="text-mute">&mdash; order soon</span>}
    </p>
  );
}
