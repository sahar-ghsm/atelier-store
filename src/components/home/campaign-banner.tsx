import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { campaignImage } from "@/lib/catalog";

/** Full-bleed landscape campaign image with a left-aligned caption. */
export function CampaignBanner() {
  return (
    <section aria-labelledby="campaign-title">
      <Media
        image={campaignImage}
        sizes="100vw"
        ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
        imgClassName="object-[60%_50%]"
      >
        <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent sm:bg-linear-to-r sm:from-black/45 sm:via-black/10" />
        <div className="shell absolute inset-0 flex items-end pb-12 sm:items-center sm:pb-0">
          <div className="max-w-md text-paper">
            <p className="label mb-4">Resort 2027</p>
            <h2 id="campaign-title" className="font-display text-4xl leading-tight sm:text-5xl">
              Light linens for long <em>afternoons</em>
            </h2>
            <ButtonLink href="/collections/resort" variant="light" className="mt-8">
              Explore the collection
            </ButtonLink>
          </div>
        </div>
      </Media>
    </section>
  );
}
