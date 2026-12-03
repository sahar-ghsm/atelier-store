import type { Img } from "@/lib/catalog";
import { Media } from "@/components/ui/media";

/**
 * Large product imagery. On small screens the frames sit in a full-bleed,
 * swipeable scroll-snap row; from `lg` they become an editorial grid with the
 * hero frame across both columns and detail frames side by side beneath it.
 * No client JavaScript.
 */
export function ProductGallery({ images, badge }: { images: Img[]; badge?: string }) {
  return (
    <div className="relative">
      <ul
        aria-label="Product images"
        className="-mx-gutter flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible"
      >
        {images.map((image, i) => (
          <li
            key={image.src}
            className={`w-full shrink-0 snap-start ${i === 0 ? "lg:col-span-2" : ""}`}
          >
            <Media
              image={image}
              sizes={i === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 29vw, 100vw"}
              ratio="aspect-[4/5]"
              preload={i === 0}
            />
          </li>
        ))}
      </ul>

      {badge && (
        <span className="label pointer-events-none absolute top-3 left-3 bg-paper px-2 py-1 text-[10px]">
          {badge}
        </span>
      )}

      {images.length > 1 && (
        <p className="label mt-3 text-center text-mute lg:hidden" aria-hidden="true">
          {images.length} images &middot; swipe
        </p>
      )}
    </div>
  );
}
