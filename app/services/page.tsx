import type { Metadata } from "next";
import {
  ArrowUpRight,
  Boxes,
  Check,
  MessageCircle,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";
import { ServiceItem, SERVICES_LIST } from "@/data/home";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services | RevEdge Sikkim",
  description:
    "Retail storefront, wholesale motorsports supply, riding gear fitment guidance, and shipping across India from Majitar, Sikkim.",
};

const SERVICE_ICONS: Record<ServiceItem["iconKey"], typeof Store> = {
  store: Store,
  wholesale: Boxes,
  guidance: ShieldCheck,
  shipping: Truck,
};

const WHATSAPP_STEPS = [
  {
    step: "01",
    title: "Select Your Gear",
    detail:
      "Browse the product catalogue or send us the exact motorcycle model and item you need.",
  },
  {
    step: "02",
    title: "Confirm Stock & Sizing",
    detail:
      "Our store team confirms real-time availability, sizing options, and delivery charges on WhatsApp.",
  },
  {
    step: "03",
    title: "Direct Payment & Dispatch",
    detail:
      "Complete payment directly with the shop and receive dispatch details for pickup or India-wide shipping.",
  },
];

export default function ServicesPage() {
  const enquiryUrl = buildWhatsAppEnquiryUrl(
    "Hello RevEdge Sikkim, I would like to enquire about your retail/wholesale services and shipping.",
  );

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <PageBanner
          eyebrow="What We Offer"
          title="Services"
          description="Retail and wholesale motorsports support from our Majitar showroom, backed by practical fitment guidance and nationwide shipping."
        />

        <section className="bg-black border-b border-neutral-800 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <StaggerGrid onMount className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES_LIST.map((service) => {
                const Icon = SERVICE_ICONS[service.iconKey];
                return (
                  <StaggerItem key={service.id} className="h-full">
                    <article className="flex h-full flex-col justify-between border border-neutral-800 bg-black p-8">
                      <div>
                        <Icon className="h-8 w-8 stroke-[1.5] text-white" />
                        <h2 className="mt-5 text-2xl font-bold text-white">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-white">
                          {service.description}
                        </p>

                        <ul className="mt-6 space-y-2.5 border-t border-neutral-800 pt-5">
                          {service.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2.5 text-sm text-white"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 pt-2">
                        <a
                          href={buildWhatsAppEnquiryUrl(
                            `Hello RevEdge Sikkim, I have an enquiry regarding ${service.title}.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                        >
                          <span>Enquire via WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        <section className="bg-black py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeIn className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  Order Coordination
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  How WhatsApp Ordering Works
                </h2>
              </div>
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white self-start sm:self-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Start WhatsApp Chat</span>
              </a>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {WHATSAPP_STEPS.map((item) => (
                <StaggerItem key={item.step} className="h-full">
                  <div className="h-full border border-neutral-800 bg-black p-6">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                      Step {item.step}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
