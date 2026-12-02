"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CATALOGUE_PRODUCTS } from "@/data/home";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/Motion";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

export function ProductsCatalogue() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(CATALOGUE_PRODUCTS.map((p) => p.category)))],
    [],
  );

  const brands = useMemo(
    () => ["All", ...Array.from(new Set(CATALOGUE_PRODUCTS.map((p) => p.brand)))],
    [],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [query, selectedCategory, selectedBrand]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedBrand("All");
  };

  return (
    <section className="bg-black py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn onMount className="border border-neutral-800 bg-black p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search helmets, lights, filters, brands..."
                aria-label="Search products"
                className="w-full border border-neutral-800 bg-black py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-wider text-white">
              <span>
                Showing {filteredProducts.length} of {CATALOGUE_PRODUCTS.length} items
              </span>
              {(query || selectedCategory !== "All" || selectedBrand !== "All") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 border border-white px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-black"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-neutral-800 pt-6">
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-white">
                Category
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-neutral-800 bg-black text-white hover:border-white"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-white">
                Brand
              </p>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => {
                  const active = selectedBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-neutral-800 bg-black text-white hover:border-white"
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>

        {filteredProducts.length === 0 ? (
          <FadeIn onMount className="mt-12 border border-neutral-800 bg-black p-12 text-center">
            <p className="text-lg font-semibold text-white">
              No matching products found.
            </p>
            <p className="mt-2 text-sm text-white">
              Try clearing your filters or message us on WhatsApp for custom stock enquiries.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
            >
              Show All Products
            </button>
          </FadeIn>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProductCard
                    product={product}
                    actionHref={buildProductWhatsAppUrl(product.name, product.priceInr)}
                    actionLabel="Enquire"
                    externalAction
                    showDetails
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
