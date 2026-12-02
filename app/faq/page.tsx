import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ | RevEdge Sikkim",
  description:
    "Frequently asked questions about ordering via WhatsApp, India-wide shipping, wholesale supply, and visiting RevEdge Sikkim in Majitar.",
};

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <PageBanner
          eyebrow="Help & Information"
          title="Frequently Asked Questions"
          description="Answers on WhatsApp ordering, Pan-India shipping, sizing, wholesale orders, and visiting our Majitar store."
        />
        <FaqAccordion />
      </main>
      <Footer />
    </div>
  );
}
