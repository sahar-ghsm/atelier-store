import Link from "next/link";
import { collections } from "@/lib/catalog";
import { Media } from "@/components/ui/media";
import { SectionHeading } from "./section-heading";

/** Three tall editorial tiles, each leading into a curated collection. */
export function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-title" className="shell py-section">
      <SectionHeading
        id="collections-title"
        eyebrow="Featured collections"
        title="Dressed for the season"
      />
      <ul className="grid gap-3 sm:gap-4 md:grid-cols-3">
        {collections.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group block">
              <Media
                image={c.image}
                sizes="(min-width: 768px) 33vw, 100vw"
                ratio="aspect-[4/5] md:aspect-[2/3]"
                imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              >
                <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-paper sm:p-8">
                  <p className="label mb-2 opacity-90">{c.kicker}</p>
                  <h3 className="font-display text-3xl">{c.title}</h3>
                  <span className="label mt-4 inline-block border-b border-paper pb-1">
                    Discover
                  </span>
                </div>
              </Media>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
