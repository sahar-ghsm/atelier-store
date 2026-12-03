import Link from "next/link";
import { footerColumns } from "@/lib/catalog";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { Wordmark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper">
      <div className="shell grid gap-12 py-section md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <h2 className="label mb-4">Newsletter</h2>
          <p className="mb-6 text-sm leading-relaxed text-mute">
            New collections, workshop stories and private events, a few times a season.
          </p>
          <NewsletterForm />
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h2 className="label mb-5">{col.title}</h2>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-mute transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-center gap-4 py-8 md:flex-row md:justify-between">
          <Wordmark className="text-lg" />
          <ul className="label flex flex-wrap justify-center gap-x-6 gap-y-2 text-mute">
            <li><Link href="/legal/privacy" className="hover:text-ink">Privacy</Link></li>
            <li><Link href="/legal/terms" className="hover:text-ink">Terms</Link></li>
            <li><Link href="/legal/accessibility" className="hover:text-ink">Accessibility</Link></li>
            <li><Link href="/legal/cookies" className="hover:text-ink">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
