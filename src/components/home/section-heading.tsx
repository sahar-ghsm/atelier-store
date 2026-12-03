import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";

export function SectionHeading({
  id,
  eyebrow,
  title,
  link,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 flex flex-col items-center gap-4 text-center sm:mb-14">
      {eyebrow && <p className="label text-mute">{eyebrow}</p>}
      <h2 id={id} className="font-display text-3xl sm:text-4xl">
        {title}
      </h2>
      {link && (
        <Link
          href={link.href}
          className="label group inline-flex items-center gap-2 border-b border-ink pb-1"
        >
          {link.label}
          <ArrowIcon
            width={14}
            height={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
