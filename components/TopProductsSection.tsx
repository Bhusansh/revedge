import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TOP_SELLING_PRODUCTS } from "@/data/home";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";

export function TopProductsSection() {
  return (
    <section id="products" className="bg-black border-b border-neutral-800 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Catalogue Highlights
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Top Selling Products
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black self-start sm:self-auto"
          >
            <span>All Products</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOP_SELLING_PRODUCTS.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard
                product={product}
                actionHref="/products"
                actionLabel="View"
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
