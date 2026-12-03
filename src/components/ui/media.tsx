import Image from "next/image";
import type { Img } from "@/lib/catalog";

/**
 * Image frame. Holds a fixed aspect ratio (or fills a sized parent) on a
 * `bone` ground so layouts don't shift while photography loads.
 */
export function Media({
  image,
  sizes,
  ratio = "aspect-[4/5]",
  preload = false,
  className = "",
  imgClassName = "",
  children,
}: {
  image: Img;
  sizes: string;
  ratio?: string;
  preload?: boolean;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden bg-bone ${ratio} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}
