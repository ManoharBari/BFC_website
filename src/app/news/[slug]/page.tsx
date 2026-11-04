import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'
import { PortableText } from 'next-sanity'
import { Section } from '@/components/bfc/site'
import { client } from '@/sanity/client'
import { POST_QUERY } from '@/sanity/queries'
import { urlFor } from '@/sanity/image'
import { news as fallbackNews } from '@/lib/bfc-data'
import { JsonLd } from "@/components/seo/json-ld"
import { getBreadcrumbSchema, getNewsArticleSchema } from "@/lib/schema"

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    const posts = await client
      .withConfig({ useCdn: false })
      .fetch<Array<{ slug: string }>>(
        `*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`
      )
    if (posts && posts.length > 0) {
      return posts.map((post) => ({ slug: post.slug }))
    }
  } catch (e) {
    // Sanity API offline or unresolvable: fall back to static data
  }
  return fallbackNews.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  let post: any = null
  try {
    post = await client.fetch(POST_QUERY, { slug })
  } catch (e) {
    // Sanity offline
  }

  if (!post) {
    const fallback = fallbackNews.find((n) => n.slug === slug)
    if (fallback) {
      post = {
        title: fallback.title,
        excerpt: `Read ${fallback.title} on Battle For Champions, Mauritius.`,
        category: fallback.category,
      }
    }
  }

  if (!post) {
    return {
      title: 'Article Not Found | Battle For Champions',
      robots: 'noindex',
    }
  }

  const title = `${post.title} | Battle For Champions`
  const description = post.excerpt || `Read ${post.title} on Battle For Champions, Mauritius.`
  const canonicalUrl = `https://bfcsports.mu/news/${slug}`
  const ogImage = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : 'https://bfcsports.mu/assets/og-image.jpg'

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let post: any = null
  try {
    post = await client.fetch(POST_QUERY, { slug })
  } catch (e) {
    // Sanity offline
  }

  if (!post) {
    const fallback = fallbackNews.find((n) => n.slug === slug)
    if (fallback) {
      post = {
        title: fallback.title,
        excerpt: `Read ${fallback.title} on Battle For Champions, Mauritius.`,
        category: fallback.category,
        publishedAt: "2026-06-01T10:00:00+04:00",
      }
    }
  }

  if (!post) {
    notFound()
  }

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null

  const ogImage = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "News", url: "/news" },
    { name: post.title, url: `/news/${slug}` },
  ]);

  const articleSchema = getNewsArticleSchema({
    title: post.title,
    slug,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    image: ogImage,
    excerpt: post.excerpt,
    category: post.category,
  });

  return (
    <article className="min-h-screen bg-background text-foreground pb-20">
      <JsonLd schema={[breadcrumbs, articleSchema]} />
      {/* Header Banner */}
      <div className="relative border-b border-foreground/10 bg-surface-deep py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary transition-transform hover:-translate-x-1 mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to News
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">
            {post.category && (
              <span className="flex items-center gap-1.5 text-primary">
                <Tag className="h-3.5 w-3.5" />
                {post.category}
              </span>
            )}
            {formattedDate && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-4 text-base sm:text-lg text-foreground/80 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          )}
        </div>
      </div>

      {/* Main image & Content */}
      <Section>
        <div className="mx-auto max-w-4xl">
          {post.mainImage && (
            <div className="mb-10 overflow-hidden rounded-lg shadow-fight">
              <img
                src={urlFor(post.mainImage).width(1200).height(675).url()}
                alt={post.mainImage.alt || post.title || 'Article image'}
                className="w-full h-auto object-cover max-h-[500px]"
              />
            </div>
          )}

          <div className="prose prose-invert prose-red max-w-none text-foreground/90 leading-relaxed text-base sm:text-lg">
            {Array.isArray(post.body) && post.body.length > 0 ? (
              <PortableText
                value={post.body}
                components={{
                  block: {
                    h2: ({ children }) => (
                      <h2 className="font-display text-2xl sm:text-3xl font-black uppercase mt-8 mb-4 text-primary">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="font-display text-xl sm:text-2xl font-black uppercase mt-6 mb-3 text-foreground">
                        {children}
                      </h3>
                    ),
                    normal: ({ children }) => (
                      <p className="mb-4 text-foreground/80 leading-relaxed">{children}</p>
                    ),
                  },
                }}
              />
            ) : (
              <p className="text-foreground/60 italic">Full article coverage coming soon.</p>
            )}
          </div>
        </div>
      </Section>
    </article>
  )
}
