/**
 * Storefront types, helpers and editorial content (navigation, hero and
 * campaign imagery, collections, services, footer).
 *
 * Products, categories and stock live in Postgres: see src/db/schema/catalog.ts
 * for the tables and src/lib/products.ts for the cached reads.
 * Photography: Unsplash (https://unsplash.com/license).
 */

export type Img = { src: string; alt: string };

export type NavItem = { label: string; href: string };

export type Category = { name: string; href: string; image: Img };

export type Collection = {
  title: string;
  kicker: string;
  href: string;
  image: Img;
};

export type ProductCategory = { name: string; href: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  material: string;
  price: number;
  href: string;
  category: ProductCategory;
  /** Primary image, used on cards and as the first gallery frame. */
  image: Img;
  /** Additional frames for the product page. */
  gallery: Img[];
  description: string;
  details: string[];
  /** Units available. 0 means sold out. */
  stock: number;
  badge?: string;
};

export type StockState =
  | { status: "in_stock"; label: string }
  | { status: "low_stock"; label: string }
  | { status: "sold_out"; label: string };

export const LOW_STOCK_THRESHOLD = 3;

export function stockState(stock: number): StockState {
  if (stock <= 0) return { status: "sold_out", label: "Sold out" };
  if (stock <= LOW_STOCK_THRESHOLD) {
    return { status: "low_stock", label: `Only ${stock} left` };
  }
  return { status: "in_stock", label: "In stock" };
}

function unsplash(id: string, alt: string): Img {
  return {
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`,
    alt,
  };
}

export const primaryNav: NavItem[] = [
  { label: "New In", href: "/shop/new" },
  { label: "Women", href: "/shop/women" },
  { label: "Men", href: "/shop/men" },
  { label: "Bags", href: "/shop/bags" },
  { label: "Shoes", href: "/shop/shoes" },
  { label: "Accessories", href: "/shop/accessories" },
];

export const heroImages = {
  women: unsplash("1539109136881-3be0616acf4b", "Woman in a pale blue wool coat and silk scarf in a cathedral square"),
  men: unsplash("1617137968427-85924c800a22", "Man in a navy suit and brown leather shoes"),
};

export const campaignImage = unsplash(
  "1496747611176-843222e1e57c",
  "Woman in a floral wrap dress by the sea, holding a straw bag",
);

export const workshopImage = unsplash(
  "1523381210434-271e8be1f52b",
  "Green cotton shirts hanging on wooden hangers",
);

export const collections: Collection[] = [
  {
    title: "Outerwear",
    kicker: "Coats & jackets",
    href: "/collections/outerwear",
    image: unsplash("1539533018447-63fcce2678e3", "Camel wrap coat with a tie belt"),
  },
  {
    title: "Tailoring",
    kicker: "Suits & shirting",
    href: "/collections/tailoring",
    image: unsplash("1507679799987-c73779587ccf", "Man buttoning a dark suit jacket"),
  },
  {
    title: "The Knit Edit",
    kicker: "Cashmere & wool",
    href: "/collections/knitwear",
    image: unsplash("1558769132-cb1aea458c5e", "Neutral knitwear on a rail beside dried pampas grass"),
  },
];

/** Homepage "Shop by category" grid: an editorial selection, not the category table. */
export const categories: Category[] = [
  { name: "Women", href: "/shop/women", image: unsplash("1581044777550-4cfa60707c03", "Woman in an off-shoulder dotted dress in a field") },
  { name: "Men", href: "/shop/men", image: unsplash("1487222477894-8943e31ef7b2", "Man in a tan leather jacket and round sunglasses") },
  { name: "Bags", href: "/shop/bags", image: unsplash("1485968579580-b6d095142e6e", "Woman in a tartan coat carrying a studded burgundy bag") },
  { name: "Ready-to-Wear", href: "/shop/ready-to-wear", image: unsplash("1490481651871-ab68de25d43d", "Neutral garments hanging on a rail") },
];

export const services = [
  { title: "Complimentary shipping", body: "On every order, with signature delivery." },
  { title: "Returns within 30 days", body: "Free collection from your door." },
  { title: "Book an appointment", body: "In store or by video with a client advisor." },
  { title: "Signature wrapping", body: "Every order arrives in our archival box." },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Client services",
    links: [
      { label: "Contact us", href: "/help/contact" },
      { label: "Shipping", href: "/help/shipping" },
      { label: "Returns", href: "/help/returns" },
      { label: "FAQ", href: "/help" },
    ],
  },
  {
    title: "The house",
    links: [
      { label: "Our workshops", href: "/about" },
      { label: "Sustainability", href: "/about/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Stores",
    links: [
      { label: "Store locator", href: "/stores" },
      { label: "Book an appointment", href: "/appointments" },
    ],
  },
];

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return priceFormat.format(amount);
}
