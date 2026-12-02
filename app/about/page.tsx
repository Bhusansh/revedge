import type { Metadata } from "next";
import { Camera, Quote, User } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";
import { ABOUT_CONTENT } from "@/data/home";
import {
  ABOUT_STORY,
  FEATURED_BRANDS,
  STORE_GALLERY_PHOTOS,
  STORY_MILESTONES,
  TEAM_MEMBERS,
} from "@/data/pages";

export const metadata: Metadata = {
  title: "About | RevEdge Sikkim",
  description:
    "The RevEdge Sikkim story, store photo gallery, staff and team in Majitar, Sikkim 737136.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <PageBanner
          eyebrow="About RevEdge Sikkim"
          title="Story, Store & Team"
          description="A motorsports retail and wholesale store in Majitar, Sikkim (737136), built around dependable riding gear and direct rider support."
        />

        {/* Story Section */}
        <section className="bg-black border-b border-neutral-800 py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-8">
            <FadeIn onMount className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {ABOUT_STORY.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                {ABOUT_STORY.title}
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-white">
                {ABOUT_STORY.lead}
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-white">
                {ABOUT_STORY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>

            <FadeIn onMount delay={0.1} className="lg:col-span-5 flex flex-col justify-between gap-6">
              <blockquote className="border border-neutral-800 bg-black p-6">
                <Quote className="mb-3 h-5 w-5 text-white" />
                <p className="text-lg font-medium leading-snug text-white">
                  &ldquo;{ABOUT_CONTENT.quote}&rdquo;
                </p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-widest text-white">
                  {ABOUT_CONTENT.quoteAttribution}
                </footer>
              </blockquote>

              <div className="border border-neutral-800 bg-black">
                {STORY_MILESTONES.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`p-5 ${
                      idx !== STORY_MILESTONES.length - 1
                        ? "border-b border-neutral-800"
                        : ""
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
                      {item.phase}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Photos Area */}
        <section className="bg-black border-b border-neutral-800 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeIn className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Store Gallery
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Store &amp; Gear Photos
              </h2>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {STORE_GALLERY_PHOTOS.map((photo) => (
                <StaggerItem key={photo.id}>
                  <div className="border border-neutral-800 bg-black">
                    <div className="flex aspect-[16/10] flex-col items-center justify-center border-b border-neutral-800 p-8 text-center">
                      <span className="border border-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                        {photo.tag}
                      </span>
                      <Camera className="mt-5 h-10 w-10 stroke-[1.25] text-white" />
                      <p className="mt-3 text-xs uppercase tracking-widest text-white">
                        Photo Placeholder
                      </p>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-white">
                        {photo.title}
                      </h3>
                      <p className="mt-1 text-sm text-white">{photo.caption}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Staff & Team Section */}
        <section className="bg-black border-b border-neutral-800 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeIn className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Staff &amp; Team
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                People Behind the Counter
              </h2>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <StaggerItem key={member.id} className="h-full">
                  <article className="flex h-full flex-col border border-neutral-800 bg-black">
                    <div className="flex aspect-[4/3] items-center justify-center border-b border-neutral-800 bg-black p-8">
                      <User className="h-14 w-14 stroke-[1.25] text-white" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-white">
                          {member.role}
                        </p>
                        <h3 className="mt-2 text-xl font-bold text-white">
                          {member.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white">
                          {member.bio}
                        </p>
                      </div>
                      <div className="mt-6 border-t border-neutral-800 pt-4">
                        <span className="inline-block border border-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                          {member.specialty}
                        </span>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Featured Brands Strip */}
        <section className="bg-black py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Brands We Carry
              </p>
            </FadeIn>
            <StaggerGrid className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {FEATURED_BRANDS.map((brand) => (
                <StaggerItem key={brand}>
                  <div className="flex items-center justify-center border border-neutral-800 bg-black px-4 py-5 text-center text-sm font-semibold uppercase tracking-wider text-white">
                    {brand}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
