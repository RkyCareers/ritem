import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.contactUs);
  return buildMetadata(data?.seo, {
    title: 'Contact Us',
    description: "Get in touch with Ritem Consulting. Reach our career consultancy, corporate training, or recruitment teams. London office — 20 King's Road, SW1A 1AA.",
    url: '/contact',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
