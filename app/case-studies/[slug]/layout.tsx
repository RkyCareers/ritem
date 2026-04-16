import type { Metadata } from "next";
import { client, queries } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = await client.fetch(queries.caseStudy, { slug });

  if (!cs) {
    return { title: "Case Study Not Found" };
  }

  const title = cs.seo?.metaTitle || cs.title;
  const description =
    cs.seo?.metaDescription ||
    cs.summary ||
    `${cs.title} — a Ritem Consulting case study.`;
  const noIndex = cs.seo?.noIndex ?? false;
  const ogImageUrl = cs.seo?.ogImage?.asset?._ref
    ? urlFor(cs.seo.ogImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url: `/case-studies/${slug}`,
      ...(ogImageUrl && {
        images: [{ url: ogImageUrl, width: 1200, height: 630 }],
      }),
    },
    alternates: { canonical: `/case-studies/${slug}` },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
