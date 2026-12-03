import Link from "next/link";
import { formatPrice, stockState, type Product } from "@/lib/catalog";
import { Media } from "@/components/ui/media";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = stockState(product.stock).status === "sold_out";
  const badge = soldOut ? "Sold out" : product.badge;

  return (
    <Link href={product.href} className="group block">
      <Media
        image={product.image}
        sizes="(min-width: 768px) 25vw, 50vw"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        {badge && (
          <span className="label absolute top-3 left-3 bg-paper px-2 py-1 text-[10px]">
            {badge}
          </span>
        )}
      </Media>
      <div className="mt-4 space-y-1 text-center">
        <h3 className="label font-medium">{product.name}</h3>
        <p className="text-xs text-mute">{product.material}</p>
        <p className="pt-1 text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
