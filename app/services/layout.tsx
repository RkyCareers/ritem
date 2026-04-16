import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(queries.siteSettings);
  return buildMetadata(settings?.servicesSeo, {
    title: 'Our Services',
    description: "Explore Ritem Consulting's three specialist services: career consultancy, corporate training, and staff recruitment. Expert-led. Results-driven. London-based.",
    url: '/services',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
