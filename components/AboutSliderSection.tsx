"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { ABOUT_CONTENT, STORE_SLIDES } from "@/data/home";
import { FadeIn } from "@/components/Motion";

export function AboutSliderSection() {
  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([
    0,
    1,
  ]);
  const totalSlides = STORE_SLIDES.length;
  const currentSlide = STORE_SLIDES[activeIndex];

  const handlePrev = () => {
    setSlideState(([prev]) => [
      prev === 0 ? totalSlides - 1 : prev - 1,
      -1,
    ]);
  };

  const handleNext = () => {
    setSlideState(([prev]) => [
      prev === totalSlides - 1 ? 0 : prev + 1,
      1,
    ]);
  };

  const handleSelect = (idx: number) => {
    setSlideState(([prev]) => [idx, idx >= prev ? 1 : -1]);
  };

  return (
    <section id="about" className="bg-black border-b border-neutral-800 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <FadeIn className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
            About RevEdge
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {ABOUT_CONTENT.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white">
            {ABOUT_CONTENT.summary}
          </p>

          <blockquote className="mt-8 border-l-2 border-white pl-5">
            <Quote className="mb-3 h-5 w-5 text-white" />
            <p className="text-lg font-medium leading-snug text-white">
              &ldquo;{ABOUT_CONTENT.quote}&rdquo;
            </p>
            <footer className="mt-3 text-xs font-semibold uppercase tracking-widest text-white">
              {ABOUT_CONTENT.quoteAttribution}
            </footer>
          </blockquote>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-7">
          <div className="border border-neutral-800 bg-black overflow-hidden">
            <div className="flex aspect-[16/10] flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <span className="border border-white px-2.5 py-1 text-xs font-semibold uppercase tracking-widest text-white">
                  {currentSlide.tag}
                </span>
                <span className="font-mono text-xs text-white">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalSlides).padStart(2, "0")}
                </span>
              </div>

              <div className="relative my-auto flex min-h-[160px] items-center justify-center overflow-hidden py-6 text-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center"
                  >
                    <Camera className="mb-4 h-12 w-12 stroke-[1.25] text-white" />
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {currentSlide.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-white">
                      {currentSlide.subtitle}
                    </p>
                    <p className="mt-4 text-[11px] uppercase tracking-widest text-white">
                      Store photography placeholder
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-neutral-800 pt-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Store slides">
                  {STORE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                      aria-selected={idx === activeIndex}
                      onClick={() => handleSelect(idx)}
                      className={`h-1.5 transition-all ${
                        idx === activeIndex ? "w-8 bg-white" : "w-4 bg-neutral-700"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous store image"
                    className="inline-flex h-9 w-9 items-center justify-center border border-neutral-700 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next store image"
                    className="inline-flex h-9 w-9 items-center justify-center border border-neutral-700 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
