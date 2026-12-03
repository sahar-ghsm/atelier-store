import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { heroImages } from "@/lib/catalog";

/**
 * Full-bleed campaign diptych. One image on small screens, two side by side
 * from `md`, with the campaign line and calls to action laid over the seam.
 */
export function Hero() {
  const height =
    "h-[calc(100svh-6.25rem)] min-h-[34rem] max-h-[60rem] lg:h-[calc(100svh-9rem)]";

  return (
    <section aria-labelledby="hero-title" className={`relative ${height}`}>
      <div className="grid h-full md:grid-cols-2">
        <Media
          image={heroImages.women}
          sizes="(min-width: 768px) 50vw, 100vw"
          ratio="h-full"
          imgClassName="object-[50%_30%]"
          preload
        />
        <Media
          image={heroImages.men}
          sizes="50vw"
          ratio="h-full"
          className="hidden md:block"
          imgClassName="object-[50%_25%]"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />

      <div className="shell absolute inset-x-0 bottom-0 flex flex-col items-center pb-14 text-center text-paper sm:pb-20">
        <p className="label mb-5">Autumn&ndash;Winter Collection</p>
        <h1
          id="hero-title"
          className="max-w-4xl font-display text-[2.75rem] leading-[1.02] text-balance sm:text-6xl lg:text-7xl"
        >
          The quiet <em>weight</em> of things made well
        </h1>
        <div className="mt-10 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <ButtonLink href="/shop/women" variant="light">
            Shop women
          </ButtonLink>
          <ButtonLink href="/shop/men" variant="light">
            Shop men
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
