import type { Metadata } from 'next';
import { urlFor } from './sanity';

export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: any;
  noIndex?: boolean;
}

/**
 * Merges Sanity SEO fields with hardcoded fallbacks into a Next.js Metadata object.
 * If a Sanity value exists it takes priority; otherwise the fallback is used.
 */
export function buildMetadata(
  sanity: SeoFields | null | undefined,
  fallback: {
    title: string;
    description: string;
    url: string;
    noIndex?: boolean;
  }
): Metadata {
  const title = sanity?.metaTitle || fallback.title;
  const description = sanity?.metaDescription || fallback.description;
  const noIndex = sanity?.noIndex ?? fallback.noIndex ?? false;

  const ogImageUrl =
    sanity?.ogImage?.asset?._ref
      ? urlFor(sanity.ogImage).width(1200).height(630).url()
      : undefined;

  return {
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url: fallback.url,
      ...(ogImageUrl && { images: [{ url: ogImageUrl, width: 1200, height: 630 }] }),
    },
    alternates: { canonical: fallback.url },
  };
}
