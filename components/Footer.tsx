import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { NAV_LINKS, STORE_CONTACT } from "@/data/home";
import { FadeIn } from "@/components/Motion";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1={17.5} x2={17.51} y1={6.5} y2={6.5} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-black py-16 text-white">
      <FadeIn className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-[#E5232E]"
            >
              RevEdge
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white">
              Motorsports retail and wholesale store in Majitar, Sikkim. Shipping riding gear and performance parts across India.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Contact &amp; Store
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{STORE_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-white" />
                <span>{STORE_CONTACT.phoneDisplay}</span>
              </li>
              <li>
                <a
                  href={STORE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:underline"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:underline"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>{STORE_CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-white sm:flex-row sm:items-center">
          <p>&copy; 2026 {STORE_CONTACT.brandName}. All rights reserved.</p>
          <p>Majitar, Sikkim 737136</p>
        </div>
      </FadeIn>
    </footer>
  );
}
