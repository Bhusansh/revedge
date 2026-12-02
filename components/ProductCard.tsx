"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Gauge,
  Hand,
  HardHat,
  Shirt,
  Sun,
  Wind,
} from "lucide-react";
import { ProductItem } from "@/data/home";
import { formatPriceInr } from "@/lib/whatsapp";

const PRODUCT_ICONS: Record<ProductItem["iconKey"], typeof HardHat> = {
  helmet: HardHat,
  light: Sun,
  filter: Wind,
  exhaust: Gauge,
  jacket: Shirt,
  gloves: Hand,
  luggage: Briefcase,
};

interface ProductCardProps {
  product: ProductItem;
  actionHref: string;
  actionLabel: string;
  externalAction?: boolean;
  showDetails?: boolean;
}

export function ProductCard({
  product,
  actionHref,
  actionLabel,
  externalAction = false,
  showDetails = false,
}: ProductCardProps) {
  const Icon = PRODUCT_ICONS[product.iconKey];

  const cardBody = (
    <>
      <div className="flex aspect-[4/3] items-center justify-center border-b border-neutral-800 bg-black p-8">
        <Icon className="h-14 w-14 stroke-[1.5] text-white transition-transform duration-200 group-hover:scale-105" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-white">
            <span>{product.brand}</span>
            <span className="border border-white px-2 py-0.5 text-[11px]">
              {product.availability}
            </span>
          </div>
          <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
            {product.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-white">
            {product.category}
          </p>

          {showDetails && (
            <>
              <p className="mt-3 text-xs leading-relaxed text-white">
                {product.description}
              </p>
              <ul className="mt-3 space-y-1 border-t border-neutral-800 pt-3 text-[11px] text-white">
                {product.specs.map((spec) => (
                  <li key={spec}>- {spec}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-neutral-800 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-white">
              {formatPriceInr(product.priceInr)}
            </span>
            {product.originalPriceInr && (
              <span className="text-xs line-through text-white">
                {formatPriceInr(product.originalPriceInr)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-white">
            {actionLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      {externalAction ? (
        <a
          href={actionHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-full flex-col border border-neutral-800 bg-black transition-colors hover:border-white"
        >
          {cardBody}
        </a>
      ) : (
        <Link
          href={actionHref}
          className="group flex h-full flex-col border border-neutral-800 bg-black transition-colors hover:border-white"
        >
          {cardBody}
        </Link>
      )}
    </motion.div>
  );
}
