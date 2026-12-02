import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";

export const metadata: Metadata = {
  title: "Products | RevEdge Sikkim",
  description:
    "Browse dummy catalogue products across helmets, riding jackets, gloves, auxiliary lights, performance parts, and touring accessories.",
};

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <PageBanner
          eyebrow="Catalogue"
          title="Products"
          description="Sample motorsports inventory across helmets, riding apparel, lighting, and performance parts. Click Enquire on any item to coordinate stock and Pan-India shipping via WhatsApp."
        />
        <ProductsCatalogue />
      </main>
      <Footer />
    </div>
  );
}
