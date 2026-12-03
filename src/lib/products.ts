/**
 * Product data access for the storefront. Server-only: reads Postgres through
 * Drizzle and maps rows to the `Product` shape the components already use.
 *
 * Every read is cached and tagged "products". Stock can change, so entries
 * revalidate on the "minutes" profile; a server action that changes products
 * or stock can call `updateTag("products")` to refresh them immediately.
 */
import { eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/db";
import { products, type CategoryRow, type ProductRow } from "@/db/schema";
import type { Product } from "@/lib/catalog";

export const PRODUCTS_CACHE_TAG = "products";

function cacheProducts() {
  cacheTag(PRODUCTS_CACHE_TAG);
  cacheLife("minutes");
}

type ProductWithCategory = ProductRow & { category: CategoryRow };

function toProduct(row: ProductWithCategory): Product {
  const [image, ...gallery] = row.images;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    material: row.material,
    price: row.priceCents / 100,
    href: `/product/${row.slug}`,
    category: { name: row.category.name, href: `/shop/${row.category.slug}` },
    image,
    gallery,
    description: row.description,
    details: row.details,
    stock: row.stock,
    badge: row.badge ?? undefined,
  };
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheProducts();
  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map((r) => r.slug);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheProducts();
  const row = await db.query.products.findFirst({
    where: (p, { eq }) => eq(p.slug, slug),
    with: { category: true },
  });
  return row && toProduct(row);
}

/** Newest products first, for the homepage "New in" section. */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  "use cache";
  cacheProducts();
  const rows = await db.query.products.findMany({
    with: { category: true },
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    limit,
  });
  return rows.map(toProduct);
}

/** Same-category products first, then the rest of the range, newest first. */
export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  "use cache";
  cacheProducts();
  const [source] = await db
    .select({ categoryId: products.categoryId })
    .from(products)
    .where(eq(products.id, productId));
  if (!source) return [];

  const rows = await db.query.products.findMany({
    where: (p, { ne }) => ne(p.id, productId),
    with: { category: true },
    orderBy: (p, { desc }) => [
      desc(sql`${p.categoryId} = ${source.categoryId}`),
      desc(p.createdAt),
    ],
    limit,
  });
  return rows.map(toProduct);
}
