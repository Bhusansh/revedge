"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/Motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-black border-b border-neutral-800">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-3/5 select-none"
      >
        <Image
          src="/heroobg.png"
          alt="Racing helmet on black background"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-contain object-right opacity-25 md:opacity-95"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl items-center px-6 py-24 lg:min-h-[640px] lg:px-8">
        <div className="max-w-xl text-left">
          <FadeIn onMount delay={0.05} y={10}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Majitar, Sikkim — Retail &amp; Wholesale
            </p>
          </FadeIn>

          <FadeIn onMount delay={0.12} y={14}>
            <h1 className="text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]">
              <span className="text-red-600">Motorsports</span> Gear Built For Every Mile.
            </h1>
          </FadeIn>

          <FadeIn onMount delay={0.18} y={12}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white">
              Helmets, riding protection, auxiliary lighting, and performance parts. Available in Majitar and shipped across India.
            </p>
          </FadeIn>

          <FadeIn onMount delay={0.24} y={10}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
              >
                <span>Shop Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center border border-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
              >
                Visit Store
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
