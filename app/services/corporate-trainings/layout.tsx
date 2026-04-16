import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.corporateTraining);
  return buildMetadata(data?.seo, {
    title: 'Corporate Training',
    description: 'Bespoke corporate training programmes for leadership, communication, and team effectiveness. Expert facilitators. Certification provided. In-person or online.',
    url: '/services/corporate-trainings',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
