import type { Metadata } from "next";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { StoreHoursSection } from "@/components/StoreHoursSection";
import { FadeIn } from "@/components/Motion";
import { STORE_CONTACT } from "@/data/home";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact | RevEdge Sikkim",
  description:
    "Contact RevEdge Sikkim in Majitar, Sikkim 737136 via WhatsApp, phone, Instagram, or visit during weekly store hours.",
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    "Hello RevEdge Sikkim, I would like to connect with the store.",
  );

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <PageBanner
          eyebrow="Get In Touch"
          title="Contact"
          description="Visit our motorsports store in Majitar, Sikkim or reach out on WhatsApp for product pricing, availability, and nationwide shipping."
        />

        <section className="bg-black border-b border-neutral-800 py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <FadeIn onMount className="lg:col-span-6 space-y-6">
              <div className="border border-neutral-800 bg-black p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  Direct Channels
                </p>
                <ul className="mt-6 space-y-5 text-sm text-white">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <div>
                      <p className="font-semibold text-white">Store Address</p>
                      <p className="mt-1">{STORE_CONTACT.address}</p>
                      <p className="mt-1 text-xs">{STORE_CONTACT.landmark}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <p className="mt-1">{STORE_CONTACT.phoneDisplay}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="mt-1">{STORE_CONTACT.emailDisplay}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-4 border-t border-neutral-800 pt-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <a
                    href={STORE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <span>Instagram {STORE_CONTACT.instagramHandle}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn onMount delay={0.1} className="lg:col-span-6">
              <div className="flex h-full min-h-[320px] flex-col justify-between border border-neutral-800 bg-black p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Location
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Majitar, Sikkim 737136
                  </h2>
                </div>

                <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
                  <MapPin className="h-12 w-12 stroke-[1.25] text-white" />
                  <p className="mt-4 max-w-sm text-sm text-white">
                    Exact store entrance map pin will be embedded once confirmed by the owner.
                  </p>
                </div>

                <div className="flex justify-end border-t border-neutral-800 pt-5">
                  <a
                    href={STORE_CONTACT.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <span>Open Majitar in Maps</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <StoreHoursSection />
      </main>
      <Footer />
    </div>
  );
}
