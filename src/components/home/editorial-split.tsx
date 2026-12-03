import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { workshopImage } from "@/lib/catalog";

export function EditorialSplit() {
  return (
    <section aria-labelledby="editorial-title" className="bg-bone">
      <div className="grid md:grid-cols-2">
        <Media
          image={workshopImage}
          sizes="(min-width: 768px) 50vw, 100vw"
          ratio="aspect-[4/5] md:aspect-auto md:min-h-[44rem]"
        />
        <div className="flex items-center justify-center px-gutter py-section">
          <div className="max-w-md text-center md:text-left">
            <p className="label mb-5 text-mute">From the workshop</p>
            <h2 id="editorial-title" className="font-display text-3xl leading-tight sm:text-5xl">
              Cut by hand, finished over <em>forty</em> hours
            </h2>
            <p className="mt-6 leading-relaxed text-mute">
              Every piece is made in small runs by independent workshops. Cloth
              is chosen bolt by bolt, cut so the weave runs true across each
              panel, and pressed between every stage of construction.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <ButtonLink href="/shop/new">Shop new in</ButtonLink>
              <ButtonLink href="/about" variant="outline">
                Our workshops
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
