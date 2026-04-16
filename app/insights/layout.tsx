import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(queries.siteSettings);
  return buildMetadata(settings?.insightsSeo, {
    title: 'Insights',
    description: 'Expert articles on career development, leadership, recruitment, and workplace culture from the Ritem Consulting team.',
    url: '/insights',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
