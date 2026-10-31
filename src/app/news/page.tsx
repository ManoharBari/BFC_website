import type { Metadata } from "next";
import { NewsClient, type NewsArticle } from "./news-client";
import { news as fallbackNews } from "@/lib/bfc-data";
import { client } from "@/sanity/client";
import { POSTS_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";

export const metadata: Metadata = {
  title: "News & Bulletins | Battle For Champions (BFC)",
  description:
    "Official BFC news — Fight card releases, athlete camp reports, medical commission updates, and championship results.",
  openGraph: {
    title: "News & Bulletins | Battle For Champions",
    description:
      "Official BFC news — Fight card releases, athlete camp reports, medical commission updates, and championship results.",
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

  return <NewsClient initialArticles={newsItems} />;
}
