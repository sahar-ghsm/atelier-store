import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "./section-heading";

export async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <section aria-labelledby="new-in-title" className="shell py-section">
      <SectionHeading
        id="new-in-title"
        eyebrow="This season"
        title="New in"
        link={{ href: "/shop/new", label: "View all" }}
      />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-4 lg:gap-y-14">
        {featuredProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
