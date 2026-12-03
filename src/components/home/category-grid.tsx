import Link from "next/link";
import { categories } from "@/lib/catalog";
import { Media } from "@/components/ui/media";
import { SectionHeading } from "./section-heading";

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="shell py-section">
      <SectionHeading id="categories-title" eyebrow="Explore" title="Shop by category" />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
        {categories.map((cat) => (
          <li key={cat.href}>
            <Link href={cat.href} className="group block">
              <Media
                image={cat.image}
                sizes="(min-width: 768px) 25vw, 50vw"
                ratio="aspect-[3/4]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <p className="label mt-4 text-center font-medium">{cat.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
