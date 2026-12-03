/**
 * Seeds the catalogue with the sample storefront range.
 * Idempotent: categories and products are upserted on their slug.
 *
 *   npm run db:seed
 *
 * Photography: Unsplash (https://unsplash.com/license).
 */
import { sql } from "drizzle-orm";

import { db } from "./index";
import { categories, products, type NewProductRow, type ProductImage } from "./schema";

function unsplash(id: string, alt: string): ProductImage {
  return {
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`,
    alt,
  };
}

/**
 * A close crop of the same photograph, centred on (x, y) as fractions of the
 * frame. Stands in for dedicated detail shots until real product photography
 * exists.
 */
function unsplashDetail(id: string, alt: string, x: number, y: number, zoom: number): ProductImage {
  return {
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&w=2400&q=80`,
    alt,
  };
}

const seedCategories = [
  { slug: "women", name: "Women" },
  { slug: "men", name: "Men" },
  { slug: "bags", name: "Bags" },
  { slug: "shoes", name: "Shoes" },
  { slug: "accessories", name: "Accessories" },
] as const;

type CategorySlug = (typeof seedCategories)[number]["slug"];

type ProductSeed = {
  slug: string;
  name: string;
  material: string;
  /** Whole US dollars. */
  price: number;
  badge?: string;
  category: CategorySlug;
  /** Units available. 0 means sold out. */
  stock: number;
  photo: string;
  alt: string;
  /** Detail crops: [x, y, zoom, alt]. */
  crops: [number, number, number, string][];
  description: string;
  details: string[];
};

const seedProducts: ProductSeed[] = [
  {
    slug: "biker-jacket",
    name: "Leather biker jacket",
    material: "Lambskin",
    price: 2450,
    badge: "New",
    category: "women",
    stock: 6,
    photo: "1551028719-00167b16eac5",
    alt: "Black leather biker jacket on a white sheet",
    crops: [
      [0.5, 0.3, 2.2, "Asymmetric zip and notched lapel of the leather biker jacket"],
      [0.55, 0.7, 2.4, "Lambskin grain and zip pocket detail"],
    ],
    description:
      "Cut close to the body from supple lambskin, with an asymmetric front zip, notched lapels and zipped cuffs. The leather is finished by hand so it softens and takes on the shape of the wearer.",
    details: [
      "100% lambskin; cupro lining",
      "Silver-tone hardware",
      "Two zip pockets, one interior pocket",
      "Specialist leather clean only",
      "Made in Italy",
    ],
  },
  {
    slug: "flap-shoulder-bag",
    name: "Flap shoulder bag",
    material: "Smooth calfskin",
    price: 1690,
    category: "bags",
    stock: 2,
    photo: "1566150905458-1bf1fc113f0d",
    alt: "Pink leather flap bag with chain strap",
    crops: [
      [0.5, 0.55, 2.2, "Turn-lock closure on the calfskin flap"],
      [0.5, 0.2, 2.4, "Chain strap threaded with leather"],
    ],
    description:
      "A structured flap bag in smooth calfskin with a turn-lock closure and a chain strap that wears on the shoulder or doubled by hand.",
    details: [
      "Calfskin; lambskin lining",
      "Gold-tone chain, 52 cm drop",
      "Interior slip pocket",
      "W 23 × H 15 × D 7 cm",
      "Made in France",
    ],
  },
  {
    slug: "perforated-derby",
    name: "Perforated derby",
    material: "Burnished leather",
    price: 890,
    category: "shoes",
    stock: 14,
    photo: "1614252235316-8c857d38b5f4",
    alt: "Tan leather derby shoes",
    crops: [
      [0.45, 0.45, 2.2, "Broguing along the toe cap"],
      [0.6, 0.6, 2.6, "Burnished finish on the heel counter"],
    ],
    description:
      "A Goodyear-welted derby in calf leather, burnished by hand to deepen the tone at the toe and heel. Open lacing makes it an easy fit across the instep.",
    details: [
      "Calf leather upper and lining",
      "Leather sole, Goodyear welted",
      "Resoleable",
      "Fits true to size",
      "Made in Spain",
    ],
  },
  {
    slug: "round-sunglasses",
    name: "Round sunglasses",
    material: "Gold metal frame",
    price: 420,
    badge: "New",
    category: "accessories",
    stock: 9,
    photo: "1511499767150-a48a237f0083",
    alt: "Round gold-frame sunglasses with green lenses",
    crops: [
      [0.35, 0.5, 2.4, "Green mineral glass lens"],
      [0.55, 0.4, 2.6, "Keyhole bridge in gold-tone metal"],
    ],
    description:
      "Slim round frames in gold-tone metal with a keyhole bridge and green mineral glass lenses that cut glare without dulling colour.",
    details: [
      "Gold-plated metal frame",
      "Category 3 mineral glass lenses, 100% UV protection",
      "Adjustable nose pads",
      "Supplied with leather case",
      "Made in Japan",
    ],
  },
  {
    slug: "satin-bomber",
    name: "Satin bomber",
    material: "Technical satin",
    price: 1350,
    category: "men",
    stock: 0,
    photo: "1591047139829-d91aecb6caea",
    alt: "Rust satin bomber jacket on a hanger",
    crops: [
      [0.5, 0.25, 2.2, "Ribbed collar of the satin bomber"],
      [0.5, 0.75, 2.4, "Ribbed hem and sheen of the technical satin"],
    ],
    description:
      "A relaxed bomber in water-repellent technical satin with ribbed collar, cuffs and hem. Lightly padded for warmth without bulk.",
    details: [
      "Polyamide satin; recycled polyester wadding",
      "Two-way front zip",
      "Welt pockets",
      "Machine wash cold",
      "Made in Portugal",
    ],
  },
  {
    slug: "floral-stiletto",
    name: "Floral stiletto",
    material: "Printed silk",
    price: 980,
    badge: "Limited",
    category: "shoes",
    stock: 1,
    photo: "1543163521-1bf539c55dd2",
    alt: "Blue floral pointed-toe stiletto pumps",
    crops: [
      [0.4, 0.5, 2.2, "Floral print on the silk upper"],
      [0.65, 0.45, 2.4, "Pointed toe of the stiletto"],
    ],
    description:
      "A pointed-toe pump on a 95 mm stiletto heel, covered in silk printed with a hand-painted floral from our archive. Produced in a numbered run.",
    details: [
      "Printed silk upper; leather lining",
      "Leather sole",
      "95 mm heel",
      "Fits small; we suggest a half size up",
      "Made in Italy",
    ],
  },
  {
    slug: "crochet-poncho",
    name: "Crochet poncho",
    material: "Cotton crochet",
    price: 760,
    category: "women",
    stock: 4,
    photo: "1434389677669-e08b4cac3105",
    alt: "Cream crochet poncho with fringe on a hanger",
    crops: [
      [0.5, 0.4, 2.4, "Open crochet stitch in cream cotton"],
      [0.5, 0.8, 2.2, "Hand-knotted fringe"],
    ],
    description:
      "Hand-crocheted in organic cotton by a cooperative in Peru, with an open lace stitch and knotted fringe. One size, worn loose over knits or alone.",
    details: [
      "100% organic cotton",
      "One size",
      "Hand wash cold, dry flat",
      "Handmade in Peru",
    ],
  },
  {
    slug: "chambray-shirt",
    name: "Chambray shirt",
    material: "Washed cotton",
    price: 450,
    category: "men",
    stock: 22,
    photo: "1558171813-4c088753af8f",
    alt: "Light blue chambray shirt draped over a chair",
    crops: [
      [0.5, 0.3, 2.2, "Soft collar of the chambray shirt"],
      [0.45, 0.6, 2.4, "Washed cotton chambray weave"],
    ],
    description:
      "A soft-collared shirt in garment-washed cotton chambray, cut with a straight hem to wear tucked or loose.",
    details: [
      "100% cotton",
      "Mother-of-pearl buttons",
      "Regular fit",
      "Machine wash 30°C",
      "Made in Portugal",
    ],
  },
];

async function main() {
  const categoryRows = await db
    .insert(categories)
    .values([...seedCategories])
    .onConflictDoUpdate({
      target: categories.slug,
      set: { name: sql`excluded.name` },
    })
    .returning({ id: categories.id, slug: categories.slug });

  const categoryId = new Map(categoryRows.map((c) => [c.slug, c.id]));

  // Stagger created_at so "New in" (newest first) keeps the order listed above.
  const now = Date.now();
  const rows: NewProductRow[] = seedProducts.map(
    ({ photo, alt, crops, price, category, badge, ...p }, i) => {
      const id = categoryId.get(category);
      if (!id) throw new Error(`Unknown category "${category}" for product "${p.slug}"`);
      return {
        ...p,
        badge: badge ?? null,
        categoryId: id,
        priceCents: price * 100,
        images: [
          unsplash(photo, alt),
          ...crops.map(([x, y, zoom, cropAlt]) => unsplashDetail(photo, cropAlt, x, y, zoom)),
        ],
        createdAt: new Date(now - i * 1000),
      };
    },
  );

  await db
    .insert(products)
    .values(rows)
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        categoryId: sql`excluded.category_id`,
        name: sql`excluded.name`,
        material: sql`excluded.material`,
        description: sql`excluded.description`,
        priceCents: sql`excluded.price_cents`,
        stock: sql`excluded.stock`,
        badge: sql`excluded.badge`,
        images: sql`excluded.images`,
        details: sql`excluded.details`,
        updatedAt: sql`now()`,
      },
    });

  console.log(`Seeded ${categoryRows.length} categories and ${rows.length} products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
