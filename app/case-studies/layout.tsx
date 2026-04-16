import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(queries.siteSettings);
  return buildMetadata(settings?.caseStudiesSeo, {
    title: 'Case Studies',
    description:
      "Real results for real clients. Explore Ritem Consulting's case studies across career consultancy, corporate training, and staff recruitment.",
    url: '/case-studies',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
