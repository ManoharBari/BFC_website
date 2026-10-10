import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/bfc/site";
import { athletes } from "@/lib/bfc-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return athletes.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = athletes.find((item) => item.slug === slug);
  if (!a) {
    return {
      title: "Athlete Not Found",
      robots: "noindex",
    };
  }

  const title = `${a.name} — Athlete Profile`;
  const description = `${a.name} "${a.nickname}" — ${a.discipline}, ${a.weight}, ${a.team}. Record ${a.record.w}-${a.record.l}-${a.record.d}.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Battle For Champions`,
      description,
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function AthleteDetailPage({ params }: Props) {
  const { slug } = await params;
  const a = athletes.find((item) => item.slug === slug);

  if (!a) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-border pt-28">
        <div aria-hidden className="footer-dots absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <div className="pb-16">
            <Link
              href="/athletes"
              className="flex items-center gap-2 text-xs font-black uppercase text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> All athletes
            </Link>
            <p className="mt-8 text-xs font-black uppercase tracking-widest text-primary">Athlete profile</p>
            <h1 className="mt-3 text-7xl leading-[.85] md:text-9xl">{a.name}</h1>
            <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-muted-foreground">
              &ldquo;{a.nickname}&rdquo;
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-px border border-border bg-border text-sm">
              {[
                ["Country", "Mauritius 🇲🇺"],
                ["Team", a.team],
                ["Discipline", a.discipline],
                ["Weight class", a.weight],
              ].map(([k, v]) => (
                <div key={k} className="bg-background p-4">
                  <dt className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{k}</dt>
                  <dd className="mt-1 font-display text-xl font-black uppercase">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={a.image}
            alt={a.name}
            width={768}
            height={1152}
            className="mx-auto h-[560px] w-auto object-contain object-bottom"
          />
        </div>
      </section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <h2 className="text-5xl">About</h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{a.bio}</p>
            <h3 className="mt-12 text-3xl">Career highlights & championships</h3>
            <ul className="mt-4 space-y-2">
              {a.highlights.map((h) => (
                <li key={h} className="border-l-2 border-primary pl-4">
                  {h}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-3xl">Previous BFC appearances</h3>
            <ul className="mt-4 space-y-2">
              {a.appearances.map((h) => (
                <li key={h} className="border-l-2 border-primary pl-4">
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start bg-card-light p-8 text-card-light-foreground">
            <p className="text-xs font-black uppercase tracking-widest text-primary">Record</p>
            <div className="mt-6 grid grid-cols-3 text-center">
              {[
                ["Wins", a.record.w],
                ["Losses", a.record.l],
                ["Draws", a.record.d],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <p className="font-display text-7xl font-black leading-none">{v}</p>
                  <p className="mt-2 text-xs font-black uppercase">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
