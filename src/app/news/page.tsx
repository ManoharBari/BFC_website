import type { Metadata } from "next";
import { NewsClient, type NewsArticle } from "./news-client";
import { news as fallbackNews } from "@/lib/bfc-data";
import { client } from "@/sanity/client";
import { POSTS_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getNewsCollectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "MMA & Combat Sports News Mauritius | BFC Bulletins",
  description:
    "Latest Battle For Champions combat news in Mauritius. Fight card announcements, athlete interviews, tournament updates, and championship coverage.",
  alternates: {
    canonical: "https://bfcsports.mu/news",
  },
  openGraph: {
    title: "MMA & Combat Sports News Mauritius | BFC Bulletins",
    description:
      "Latest Battle For Champions combat news in Mauritius. Fight card announcements, athlete interviews, tournament updates, and championship coverage.",
    url: "https://bfcsports.mu/news",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC MMA News Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMA & Combat Sports News Mauritius | BFC Bulletins",
    description:
      "Latest combat sports news, fight announcements, and tournament reports from Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default async function NewsPage() {
  let posts: any[] = [];
  try {
    posts = await client.fetch(POSTS_QUERY);
  } catch (e) {
    posts = [];
  }

  const newsItems: NewsArticle[] =
    posts && posts.length > 0
      ? posts.map((post) => ({
          slug: post.slug?.current || post._id,
          title: post.title || "Untitled",
          category: post.category || "General",
          date: post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Recent",
          image: post.mainImage ? urlFor(post.mainImage).width(800).height(500).url() : undefined,
          excerpt: post.excerpt || undefined,
        }))
      : fallbackNews.map((n) => ({
          slug: n.slug,
          title: n.title,
          category: n.category,
          date: n.date,
          image: n.image,
        }));

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "News", url: "/news" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getNewsCollectionSchema(newsItems)]} />
      <NewsClient initialArticles={newsItems} />
    </>
  );
}
