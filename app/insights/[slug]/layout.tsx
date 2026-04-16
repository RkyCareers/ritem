import type { Metadata } from "next";
import { client, queries } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await client.fetch(queries.article, { slug });

  if (!article) {
    return { title: "Article Not Found" };
  }

  const title = article.seo?.metaTitle || article.title;
  const description =
    article.seo?.metaDescription ||
    article.excerpt ||
    `Read ${article.title} on the Ritem Consulting Insights blog.`;
  const noIndex = article.seo?.noIndex ?? false;
  const ogImageUrl = article.seo?.ogImage?.asset?._ref
    ? urlFor(article.seo.ogImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url: `/insights/${slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: article.author?.name ? [article.author.name] : undefined,
      ...(ogImageUrl && {
        images: [{ url: ogImageUrl, width: 1200, height: 630 }],
      }),
    },
    alternates: { canonical: `/insights/${slug}` },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
