import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.aboutUs);
  return buildMetadata(data?.seo, {
    title: 'About Us',
    description: 'Learn about Ritem Consulting — a London-based HR consultancy founded in 2014. Meet our leadership team and discover our mission to pioneer excellence in UK strategic consulting.',
    url: '/about',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
