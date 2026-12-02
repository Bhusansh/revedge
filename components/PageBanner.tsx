import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FadeIn } from "@/components/Motion";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-black border-b border-neutral-800 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn onMount delay={0.02} y={8}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </FadeIn>

        <FadeIn onMount delay={0.08} y={12}>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white">
            {description}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
