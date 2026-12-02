import { Star } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/home";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-black border-b border-neutral-800 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Customer Feedback
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Rider Reviews
          </h2>
        </FadeIn>

        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <StaggerItem key={review.id} className="h-full">
              <article className="flex h-full flex-col justify-between border border-neutral-800 bg-black p-6">
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-white text-white"
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-white">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-neutral-800 pt-4">
                  <p className="text-sm font-semibold text-white">
                    {review.author}
                  </p>
                  <p className="text-xs text-white">{review.location}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
