import Link from "next/link";
import { formatPrice, services, stockState, type Product } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { HeartIcon, PlusIcon } from "@/components/ui/icons";
import { StockStatus } from "./stock-status";

/** Purchase panel: category, name, price, availability, actions, details. */
export function ProductInfo({ product }: { product: Product }) {
  const soldOut = stockState(product.stock).status === "sold_out";

  return (
    <div>
      <Link
        href={product.category.href}
        className="label text-mute transition-colors hover:text-ink"
      >
        {product.category.name}
      </Link>

      <h1 className="mt-4 font-display text-4xl leading-[1.05] text-balance sm:text-5xl">
        {product.name}
      </h1>
      <p className="mt-3 text-sm text-mute">{product.material}</p>

      <p className="mt-6 text-lg">{formatPrice(product.price)}</p>

      <div className="mt-8 border-t border-line pt-6">
        <StockStatus stock={product.stock} />
      </div>

      {/* The bag has no backend yet; wire these to a server action when it does. */}
      <div className="mt-6 flex gap-3">
        <Button className="flex-1" disabled={soldOut}>
          {soldOut ? "Sold out" : "Add to bag"}
        </Button>
        <Button variant="outline" className="px-0! w-12" aria-label={`Save ${product.name}`}>
          <HeartIcon width={18} height={18} />
        </Button>
      </div>
      {soldOut && (
        <p className="mt-3 text-xs text-mute">
          A client advisor can let you know if this piece returns.{" "}
          <Link href="/help/contact" className="border-b border-mute text-ink">
            Contact us
          </Link>
        </p>
      )}

      <p className="mt-10 text-sm leading-relaxed text-pretty">{product.description}</p>

      <div className="mt-10 border-t border-line">
        <Disclosure title="Details & composition" defaultOpen>
          <ul className="space-y-2">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Shipping & returns">
          <ul className="space-y-3">
            {services.slice(0, 2).map((s) => (
              <li key={s.title}>
                <span className="text-ink">{s.title}.</span> {s.body}
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Care & repairs">
          <p>
            Every piece is covered by our workshop repair service. Bring it to any store, or
            arrange a collection through client services.
          </p>
        </Disclosure>
      </div>
    </div>
  );
}

function Disclosure({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-line">
      <summary className="label flex cursor-pointer list-none items-center justify-between py-5 font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <PlusIcon
          width={14}
          height={14}
          className="transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <div className="pb-6 text-sm leading-relaxed text-mute">{children}</div>
    </details>
  );
}
