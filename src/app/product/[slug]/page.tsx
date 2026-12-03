import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SectionHeading } from "@/components/home/section-heading";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { stockState } from "@/lib/catalog";
import { getProduct, getProductSlugs, getRelatedProducts } from "@/lib/products";

// Cache Components needs at least one param here; every known product is
// prerendered, and unknown slugs fall through to notFound().
export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image.src, alt: product.image.alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.id);
  const soldOut = stockState(product.stock).status === "sold_out";

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="py-5">
            <ol className="label flex flex-wrap items-center gap-2 text-mute">
              <li>
                <Link href="/" className="hover:text-ink">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={product.category.href} className="hover:text-ink">
                  {product.category.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{product.name}</li>
            </ol>
          </nav>

          <div className="grid gap-10 pb-section lg:grid-cols-12 lg:gap-12 xl:gap-20">
            <div className="lg:col-span-7">
              <ProductGallery
                images={[product.image, ...product.gallery]}
                badge={soldOut ? "Sold out" : product.badge}
              />
            </div>

            <div className="lg:col-span-5">
              {/* Clears the sticky header and its nav row at lg. */}
              <div className="lg:sticky lg:top-36 lg:max-w-md">
                <ProductInfo product={product} />
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="border-t border-line">
            <div className="shell py-section">
              <SectionHeading
                id="related-title"
                eyebrow={product.category.name}
                title="You may also like"
                link={{ href: product.category.href, label: `Shop ${product.category.name}` }}
              />
              <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-4 lg:gap-y-14">
                {related.map((p) => (
                  <li key={p.id}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
