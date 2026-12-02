"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { FAQ_ITEMS, FaqEntry } from "@/data/pages";
import { FadeIn } from "@/components/Motion";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

const FAQ_CATEGORIES: Array<"All" | FaqEntry["category"]> = [
  "All",
  "Ordering",
  "Shipping",
  "Products",
  "Wholesale",
  "Store",
];

export function FaqAccordion() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | FaqEntry["category"]
  >("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleItems =
    selectedCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section className="bg-black py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <FadeIn onMount className="mb-8 flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((category) => {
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
        </FadeIn>

        <FadeIn onMount delay={0.08} className="border border-neutral-800 bg-black">
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={
                  idx !== visibleItems.length - 1
                    ? "border-b border-neutral-800"
                    : ""
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-widest text-white">
                      {item.category}
                    </span>
                    <span className="mt-1 block text-base font-semibold text-white">
                      {item.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-white" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-white" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-neutral-800"
                    >
                      <div className="px-6 py-5 text-sm leading-relaxed text-white">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </FadeIn>

        <FadeIn delay={0.1} className="mt-10 flex flex-col items-start justify-between gap-4 border border-neutral-800 bg-black p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Still have a question?
            </h2>
            <p className="mt-1 text-sm text-white">
              Message the store directly on WhatsApp for quick stock or fitment answers.
            </p>
          </div>
          <a
            href={buildWhatsAppEnquiryUrl(
              "Hello RevEdge Sikkim, I have a question about a product or order.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
