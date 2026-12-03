import Link from "next/link";
import { primaryNav } from "@/lib/catalog";
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from "@/components/ui/icons";
import { MobileMenu } from "./mobile-menu";

export function Wordmark({ className = "text-xl sm:text-2xl" }: { className?: string }) {
  return (
    <span className={`font-display tracking-wordmark uppercase ${className}`}>
      Atelier
    </span>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="bg-ink text-paper">
        <p className="label shell py-2.5 text-center">
          Complimentary shipping &amp; returns<span className="hidden sm:inline"> on all orders</span>
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="shell grid h-header grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center gap-2">
            <MobileMenu items={primaryNav} />
            <Link href="/search" aria-label="Search" className="p-2 lg:-ml-2">
              <SearchIcon />
            </Link>
          </div>

          <Link href="/" aria-label="Atelier, home">
            <Wordmark />
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <Link href="/account" aria-label="Account" className="hidden p-2 sm:block">
              <UserIcon />
            </Link>
            <Link href="/saved" aria-label="Saved items" className="hidden p-2 sm:block">
              <HeartIcon />
            </Link>
            <Link href="/bag" aria-label="Shopping bag, 0 items" className="-mr-2 p-2">
              <BagIcon />
            </Link>
          </div>
        </div>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="shell flex h-11 items-center justify-center gap-10">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label relative py-3 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
