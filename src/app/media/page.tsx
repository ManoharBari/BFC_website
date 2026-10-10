import type { Metadata } from "next";
import { Play } from "lucide-react";
import { PageHero, Section } from "@/components/bfc/site";
import { images, mediaItems } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Media",
  description:
    "BFC media — official highlights, fight night gallery, athlete moments and behind the scenes.",
  openGraph: {
    title: "Media | Battle For Champions",
    description:
      "BFC media — official highlights, fight night gallery, athlete moments and behind the scenes.",
  },
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        label="BFC media"
        title={
          <>
            Relive the moments.
            <br />
            <span className="text-primary">Feel the energy.</span>
          </>
        }
        sub="Witness the battles — photos, videos and highlights from every BFC event."
        image={images.actionImage}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {mediaItems.map((m) => (
            <article key={m.title} className="group relative aspect-video overflow-hidden">
              <img
                src={m.image}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-deep via-surface-deep/30 to-transparent" />
              {m.kind === "Video" ? (
                <span className="subscribe-cut absolute left-1/2 top-1/2 flex h-12 w-12 sm:h-16 sm:w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground">
                  <Play className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" />
                </span>
              ) : null}
              <div className="absolute bottom-0 p-4 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                  {m.kind === "Video" ? "🎥 Video" : "📸 Photos"}
                </p>
                <h2 className="mt-1.5 sm:mt-2 text-2xl sm:text-4xl leading-none break-words">{m.title}</h2>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
